<?php
if (!defined('ABSPATH')) exit;

/**
 * Create custom MySQL tables for Customer Activity (Logins/Signups) and Orders
 */
function poshvik_create_tables() {
  global $wpdb;
  $charset = $wpdb->get_charset_collate();
  require_once ABSPATH . 'wp-admin/includes/upgrade.php';

  $table_logs = $wpdb->prefix . 'poshvik_customer_logs';
  $sql_logs = "CREATE TABLE $table_logs (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    user_id BIGINT UNSIGNED NOT NULL DEFAULT 0,
    customer_name VARCHAR(150) NOT NULL DEFAULT '',
    customer_email VARCHAR(190) NOT NULL DEFAULT '',
    customer_phone VARCHAR(30) NOT NULL DEFAULT '',
    event_type VARCHAR(40) NOT NULL DEFAULT 'login',
    auth_provider VARCHAR(30) NOT NULL DEFAULT 'mobile_otp',
    ip_address VARCHAR(64) NOT NULL DEFAULT '',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_email (customer_email),
    KEY idx_phone (customer_phone),
    KEY idx_event (event_type)
  ) $charset;";
  dbDelta($sql_logs);

  $table_orders = $wpdb->prefix . 'poshvik_orders';
  $sql_orders = "CREATE TABLE $table_orders (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    order_code VARCHAR(40) NOT NULL,
    user_id BIGINT UNSIGNED NOT NULL DEFAULT 0,
    customer_name VARCHAR(150) NOT NULL,
    customer_email VARCHAR(190) NOT NULL DEFAULT '',
    customer_phone VARCHAR(30) NOT NULL,
    pincode VARCHAR(15) NOT NULL DEFAULT '',
    delivery_address TEXT NOT NULL,
    items_json LONGTEXT NOT NULL,
    total_amount INT NOT NULL DEFAULT 0,
    payment_method VARCHAR(40) NOT NULL DEFAULT 'COD',
    status VARCHAR(30) NOT NULL DEFAULT 'Pending',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY idx_order_code (order_code),
    KEY idx_user (user_id)
  ) $charset;";
  dbDelta($sql_orders);
}
add_action('after_switch_theme', 'poshvik_create_tables');
add_action('init', function () {
  if (get_option('poshvik_tables_v2') !== '1') {
    poshvik_create_tables();
    update_option('poshvik_tables_v2', '1');
  }
});

/**
 * Helper to log customer registration / login events
 */
function poshvik_log_activity($user_id, $name, $email, $event_type, $provider = 'mobile_otp', $phone = '') {
  global $wpdb;
  $ip = isset($_SERVER['REMOTE_ADDR']) ? sanitize_text_field($_SERVER['REMOTE_ADDR']) : '';
  $wpdb->insert(
    $wpdb->prefix . 'poshvik_customer_logs',
    [
      'user_id'        => (int) $user_id,
      'customer_name'  => sanitize_text_field($name),
      'customer_email' => sanitize_email($email),
      'customer_phone' => sanitize_text_field($phone),
      'event_type'     => sanitize_text_field($event_type),
      'auth_provider'  => sanitize_text_field($provider),
      'ip_address'     => $ip,
      'created_at'     => current_time('mysql'),
    ],
    ['%d', '%s', '%s', '%s', '%s', '%s', '%s', '%s']
  );
}

/**
 * Send OTP via Fast2SMS or MSG91 if configured in WP Admin -> Settings
 */
function poshvik_send_sms_otp($phone10, $otp) {
  $fast2sms_key = get_option('poshvik_fast2sms_key', '');
  if (!empty($fast2sms_key)) {
    $resp = wp_remote_post('https://www.fast2sms.com/dev/bulkV2', [
      'headers' => ['authorization' => $fast2sms_key, 'Content-Type' => 'application/json'],
      'body'    => wp_json_encode([
        'variables_values' => (string) $otp,
        'route'            => 'otp',
        'numbers'          => $phone10,
      ]),
      'timeout' => 12,
    ]);
    return !is_wp_error($resp) && wp_remote_retrieve_response_code($resp) === 200;
  }

  $msg91_key = get_option('poshvik_msg91_key', '');
  $msg91_tpl = get_option('poshvik_msg91_template', '');
  if (!empty($msg91_key) && !empty($msg91_tpl)) {
    $url = 'https://control.msg91.com/api/v5/otp?template_id=' . rawurlencode($msg91_tpl) . '&mobile=91' . rawurlencode($phone10) . '&otp=' . rawurlencode($otp);
    $resp = wp_remote_post($url, ['headers' => ['authkey' => $msg91_key], 'timeout' => 12]);
    return !is_wp_error($resp) && wp_remote_retrieve_response_code($resp) === 200;
  }

  return false;
}

/**
 * Enqueue Theme Styles, Scripts & Google Identity Services
 */
add_action('wp_enqueue_scripts', function () {
  $ver = '1.0.2';
  wp_enqueue_style('poshvik-fonts', 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@500;600;700&family=Lilita+One&family=Noto+Sans+Devanagari:wght@600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap', [], null);
  wp_enqueue_style('poshvik-store', get_template_directory_uri() . '/assets/store.css', [], $ver);

  $google_client_id = get_option('poshvik_google_client_id', '');
  if (!empty($google_client_id)) {
    wp_enqueue_script('google-gsi', 'https://accounts.google.com/gsi/client', [], null, true);
  }

  wp_enqueue_script('poshvik-app', get_template_directory_uri() . '/assets/store.js', [], $ver, true);

  $user = wp_get_current_user();
  wp_localize_script('poshvik-app', 'POSHVIK_WP', [
    'restUrl'        => esc_url_raw(rest_url('poshvik/v1')),
    'nonce'          => wp_create_nonce('wp_rest'),
    'themeUri'       => get_template_directory_uri(),
    'googleClientId' => $google_client_id,
    'user'           => $user->exists() ? [
      'id'    => $user->ID,
      'name'  => $user->display_name,
      'email' => $user->user_email,
      'phone' => get_user_meta($user->ID, 'poshvik_phone', true),
    ] : null,
  ]);
});

/**
 * Register REST API Endpoints: Mobile OTP + Google Auth + Orders
 */
add_action('rest_api_init', function () {
  register_rest_route('poshvik/v1', '/auth/otp-send', [
    'methods'             => 'POST',
    'permission_callback' => '__return_true',
    'callback'            => function (WP_REST_Request $req) {
      $phone = preg_replace('/\D+/', '', (string) $req->get_param('phone'));
      if (strlen($phone) === 12 && substr($phone, 0, 2) === '91') $phone = substr($phone, 2);
      if (strlen($phone) !== 10) {
        return new WP_Error('invalid_phone', 'Please enter a valid 10-digit mobile number.', ['status' => 400]);
      }

      $otp = (string) wp_rand(100000, 999999);
      set_transient('poshvik_otp_' . $phone, $otp, 5 * MINUTE_IN_SECONDS);
      $sms_sent = poshvik_send_sms_otp($phone, $otp);

      return [
        'sent'     => true,
        'sms_mode' => $sms_sent ? 'live' : 'test',
        'demo_otp' => $sms_sent ? null : $otp,
      ];
    },
  ]);

  register_rest_route('poshvik/v1', '/auth/otp-verify', [
    'methods'             => 'POST',
    'permission_callback' => '__return_true',
    'callback'            => function (WP_REST_Request $req) {
      $phone = preg_replace('/\D+/', '', (string) $req->get_param('phone'));
      if (strlen($phone) === 12 && substr($phone, 0, 2) === '91') $phone = substr($phone, 2);
      $otp = trim((string) $req->get_param('otp'));
      $saved = get_transient('poshvik_otp_' . $phone);

      if (!$saved || $saved !== $otp) {
        return new WP_Error('invalid_otp', 'Invalid or expired OTP. Please try again.', ['status' => 401]);
      }
      delete_transient('poshvik_otp_' . $phone);

      $login = '91' . $phone;
      $user  = get_user_by('login', $login);
      $event = 'login';

      if (!$user) {
        $email   = $login . '@customer.poshvik.com';
        $user_id = wp_create_user($login, wp_generate_password(24, true), $email);
        if (is_wp_error($user_id)) return $user_id;
        wp_update_user(['ID' => $user_id, 'display_name' => '+91 ' . $phone, 'role' => 'subscriber']);
        update_user_meta($user_id, 'poshvik_phone', $phone);
        $user  = get_user_by('id', $user_id);
        $event = 'register';
      }

      wp_set_current_user($user->ID);
      wp_set_auth_cookie($user->ID, true);
      poshvik_log_activity($user->ID, $user->display_name, $user->user_email, $event, 'mobile_otp', $phone);

      return [
        'user' => [
          'id'    => $user->ID,
          'name'  => $user->display_name,
          'email' => $user->user_email,
          'phone' => $phone,
        ],
      ];
    },
  ]);
  register_rest_route('poshvik/v1', '/auth/register', [
    'methods'             => 'POST',
    'permission_callback' => '__return_true',
    'callback'            => function (WP_REST_Request $req) {
      $name  = sanitize_text_field($req->get_param('name'));
      $email = sanitize_email($req->get_param('email'));
      $pass  = (string) $req->get_param('password');

      if (!$name || !is_email($email) || strlen($pass) < 6) {
        return new WP_Error('invalid_input', 'Please enter name, valid email, and password (6+ chars).', ['status' => 400]);
      }
      if (email_exists($email)) {
        return new WP_Error('email_exists', 'Email already registered. Please login.', ['status' => 409]);
      }

      $user_id = wp_create_user($email, $pass, $email);
      if (is_wp_error($user_id)) return $user_id;

      wp_update_user(['ID' => $user_id, 'display_name' => $name, 'role' => 'subscriber']);
      wp_set_current_user($user_id);
      wp_set_auth_cookie($user_id, true);

      poshvik_log_activity($user_id, $name, $email, 'register', 'email');
      return ['user' => ['id' => $user_id, 'name' => $name, 'email' => $email]];
    },
  ]);

  register_rest_route('poshvik/v1', '/auth/login', [
    'methods'             => 'POST',
    'permission_callback' => '__return_true',
    'callback'            => function (WP_REST_Request $req) {
      $email = sanitize_email($req->get_param('email'));
      $pass  = (string) $req->get_param('password');
      $user  = wp_signon(['user_login' => $email, 'user_password' => $pass, 'remember' => true], is_ssl());

      if (is_wp_error($user)) {
        return new WP_Error('auth_failed', 'Invalid email or password.', ['status' => 401]);
      }

      poshvik_log_activity($user->ID, $user->display_name, $user->user_email, 'login', 'email');
      return ['user' => ['id' => $user->ID, 'name' => $user->display_name, 'email' => $user->user_email]];
    },
  ]);

  register_rest_route('poshvik/v1', '/auth/google', [
    'methods'             => 'POST',
    'permission_callback' => '__return_true',
    'callback'            => function (WP_REST_Request $req) {
      $id_token = sanitize_text_field($req->get_param('credential'));
      $client_id = get_option('poshvik_google_client_id', '');
      if (!$id_token || !$client_id) {
        return new WP_Error('google_not_configured', 'Google Login is not configured.', ['status' => 400]);
      }

      $resp = wp_remote_get('https://oauth2.googleapis.com/tokeninfo?id_token=' . rawurlencode($id_token));
      if (is_wp_error($resp)) return $resp;

      $data = json_decode(wp_remote_retrieve_body($resp), true);
      if (empty($data['email']) || empty($data['aud']) || $data['aud'] !== $client_id) {
        return new WP_Error('invalid_google_token', 'Google token verification failed.', ['status' => 401]);
      }

      $email = sanitize_email($data['email']);
      $name  = sanitize_text_field($data['name'] ?? $email);
      $user  = get_user_by('email', $email);
      $event = 'login';

      if (!$user) {
        $user_id = wp_create_user($email, wp_generate_password(24, true), $email);
        if (is_wp_error($user_id)) return $user_id;
        wp_update_user(['ID' => $user_id, 'display_name' => $name, 'role' => 'subscriber']);
        $user  = get_user_by('id', $user_id);
        $event = 'register';
      }

      wp_set_current_user($user->ID);
      wp_set_auth_cookie($user->ID, true);
      poshvik_log_activity($user->ID, $user->display_name, $email, $event, 'google');

      return ['user' => ['id' => $user->ID, 'name' => $user->display_name, 'email' => $email]];
    },
  ]);

  register_rest_route('poshvik/v1', '/auth/logout', [
    'methods'             => 'POST',
    'permission_callback' => '__return_true',
    'callback'            => function () {
      wp_logout();
      return ['ok' => true];
    },
  ]);

  register_rest_route('poshvik/v1', '/orders', [
    'methods'             => 'POST',
    'permission_callback' => '__return_true',
    'callback'            => function (WP_REST_Request $req) {
      global $wpdb;
      $name    = sanitize_text_field($req->get_param('name'));
      $email   = sanitize_email($req->get_param('email'));
      $phone   = sanitize_text_field($req->get_param('phone'));
      $pin     = sanitize_text_field($req->get_param('pincode'));
      $address = sanitize_textarea_field($req->get_param('address'));
      $items   = $req->get_param('items');
      $total   = (int) $req->get_param('total');
      $payment = sanitize_text_field($req->get_param('payment_method') ?: 'COD');

      if (!$name || !$phone || !$address || empty($items)) {
        return new WP_Error('missing_fields', 'Please fill name, phone, address & cart items.', ['status' => 400]);
      }

      $order_code = 'POSH-' . wp_rand(100000, 999999);
      $user_id    = get_current_user_id();

      $wpdb->insert(
        $wpdb->prefix . 'poshvik_orders',
        [
          'order_code'       => $order_code,
          'user_id'          => $user_id,
          'customer_name'    => $name,
          'customer_email'   => $email,
          'customer_phone'   => $phone,
          'pincode'          => $pin,
          'delivery_address' => $address,
          'items_json'       => wp_json_encode($items),
          'total_amount'     => $total,
          'payment_method'   => $payment,
          'status'           => 'Pending',
          'created_at'       => current_time('mysql'),
        ]
      );

      return ['order_code' => $order_code, 'total' => $total];
    },
  ]);
});

/**
 * Easy-to-Use WordPress Admin Panel: Orders, Customer Activity Database & Settings
 */
add_action('admin_menu', function () {
  add_menu_page('Poshvik Store', 'Poshvik Store', 'manage_options', 'poshvik-store', 'poshvik_admin_orders_page', 'dashicons-store', 26);
  add_submenu_page('poshvik-store', 'Orders', 'Customer Orders', 'manage_options', 'poshvik-store', 'poshvik_admin_orders_page');
  add_submenu_page('poshvik-store', 'Customer Logins & Signups', 'Customer Database', 'manage_options', 'poshvik-customers', 'poshvik_admin_customers_page');
  add_submenu_page('poshvik-store', 'Google Login Settings', 'Settings', 'manage_options', 'poshvik-settings', 'poshvik_admin_settings_page');
});

function poshvik_admin_orders_page() {
  global $wpdb;
  $table = $wpdb->prefix . 'poshvik_orders';

  if (isset($_POST['poshvik_update_status'], $_POST['order_id'], $_POST['status']) && check_admin_referer('poshvik_order_status')) {
    $wpdb->update($table, ['status' => sanitize_text_field($_POST['status'])], ['id' => (int) $_POST['order_id']]);
    echo '<div class="notice notice-success"><p>Order status updated.</p></div>';
  }

  $orders = $wpdb->get_results("SELECT * FROM $table ORDER BY id DESC LIMIT 100");
  echo '<div class="wrap"><h1>Poshvik Customer Orders</h1>';
  echo '<table class="widefat striped"><thead><tr><th>Order ID</th><th>Customer</th><th>Phone / Email</th><th>Address &amp; Pin</th><th>Items</th><th>Total</th><th>Payment</th><th>Status</th><th>Date</th></tr></thead><tbody>';
  foreach ($orders as $o) {
    $items = json_decode($o->items_json, true) ?: [];
    $summary = implode(', ', array_map(fn($i) => esc_html(($i['name'] ?? $i['id']) . ' (' . ($i['pack'] ?? '') . ') ×' . ($i['qty'] ?? 1)), $items));
    echo '<tr>';
    echo '<td><strong>' . esc_html($o->order_code) . '</strong></td>';
    echo '<td>' . esc_html($o->customer_name) . '</td>';
    echo '<td>' . esc_html($o->customer_phone) . '<br/><small>' . esc_html($o->customer_email) . '</small></td>';
    echo '<td>' . esc_html($o->delivery_address) . ' (' . esc_html($o->pincode) . ')</td>';
    echo '<td>' . $summary . '</td>';
    echo '<td><strong>₹' . (int) $o->total_amount . '</strong></td>';
    echo '<td>' . esc_html($o->payment_method) . '</td>';
    echo '<td><form method="post" style="display:flex;gap:4px;">';
    wp_nonce_field('poshvik_order_status');
    echo '<input type="hidden" name="order_id" value="' . (int) $o->id . '" />';
    echo '<select name="status">';
    foreach (['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'] as $st) {
      echo '<option value="' . esc_attr($st) . '"' . selected($o->status, $st, false) . '>' . esc_html($st) . '</option>';
    }
    echo '</select><button class="button button-small" name="poshvik_update_status" value="1">Save</button></form></td>';
    echo '<td>' . esc_html($o->created_at) . '</td>';
    echo '</tr>';
  }
  if (!$orders) echo '<tr><td colspan="9">No orders yet.</td></tr>';
  echo '</tbody></table></div>';
}

function poshvik_admin_customers_page() {
  global $wpdb;
  $table = $wpdb->prefix . 'poshvik_customer_logs';
  $logs = $wpdb->get_results("SELECT * FROM $table ORDER BY id DESC LIMIT 200");
  echo '<div class="wrap"><h1>Customer Registrations &amp; Login Activity</h1>';
  echo '<table class="widefat striped"><thead><tr><th>ID</th><th>User ID</th><th>Name</th><th>Mobile / Email</th><th>Event</th><th>Provider</th><th>IP Address</th><th>Date &amp; Time</th></tr></thead><tbody>';
  foreach ($logs as $l) {
    $contact = !empty($l->customer_phone) ? '+91 ' . esc_html($l->customer_phone) : esc_html($l->customer_email);
    echo '<tr>';
    echo '<td>' . (int) $l->id . '</td>';
    echo '<td>' . (int) $l->user_id . '</td>';
    echo '<td>' . esc_html($l->customer_name) . '</td>';
    echo '<td>' . $contact . '</td>';
    echo '<td><strong>' . esc_html(strtoupper($l->event_type)) . '</strong></td>';
    echo '<td>' . esc_html($l->auth_provider) . '</td>';
    echo '<td>' . esc_html($l->ip_address) . '</td>';
    echo '<td>' . esc_html($l->created_at) . '</td>';
    echo '</tr>';
  }
  if (!$logs) echo '<tr><td colspan="8">No customer activity recorded yet.</td></tr>';
  echo '</tbody></table></div>';
}

function poshvik_admin_settings_page() {
  if (isset($_POST['poshvik_save_settings']) && check_admin_referer('poshvik_settings_nonce')) {
    update_option('poshvik_fast2sms_key', sanitize_text_field($_POST['fast2sms_key'] ?? ''));
    update_option('poshvik_msg91_key', sanitize_text_field($_POST['msg91_key'] ?? ''));
    update_option('poshvik_msg91_template', sanitize_text_field($_POST['msg91_template'] ?? ''));
    update_option('poshvik_google_client_id', sanitize_text_field($_POST['google_client_id'] ?? ''));
    echo '<div class="notice notice-success"><p>Settings saved.</p></div>';
  }
  $f2s = get_option('poshvik_fast2sms_key', '');
  $m91 = get_option('poshvik_msg91_key', '');
  $tpl = get_option('poshvik_msg91_template', '');
  $cid = get_option('poshvik_google_client_id', '');
  echo '<div class="wrap"><h1>Poshvik Store Settings (SMS OTP &amp; Google Login)</h1><form method="post">';
  wp_nonce_field('poshvik_settings_nonce');
  echo '<table class="form-table">';
  echo '<tr><th>Fast2SMS API Key (Recommended India)</th><td><input type="text" name="fast2sms_key" value="' . esc_attr($f2s) . '" class="regular-text" placeholder="Your Fast2SMS API Key" /><p class="description">Leave blank for Test OTP mode, or paste Fast2SMS key for live SMS OTPs.</p></td></tr>';
  echo '<tr><th>MSG91 AuthKey (Optional)</th><td><input type="text" name="msg91_key" value="' . esc_attr($m91) . '" class="regular-text" placeholder="MSG91 AuthKey" /></td></tr>';
  echo '<tr><th>MSG91 OTP Template ID</th><td><input type="text" name="msg91_template" value="' . esc_attr($tpl) . '" class="regular-text" placeholder="MSG91 Template ID" /></td></tr>';
  echo '<tr><th>Google OAuth Client ID (Optional)</th><td><input type="text" name="google_client_id" value="' . esc_attr($cid) . '" class="regular-text" placeholder="1234567890-abc.apps.googleusercontent.com" /></td></tr>';
  echo '</table><p><button type="submit" name="poshvik_save_settings" value="1" class="button button-primary">Save Settings</button></p></form></div>';
}

<?php
/**
 * Plugin Name: Audio Order Notifier
 * Description: Παίζει ήχο όταν έρχεται νέα παραγγελία στο WooCommerce.
 * Version: 1.2
 * Author: Christos Tsilis
 */

// Αποτρέπει την άμεση πρόσβαση στο αρχείο
if (!defined('ABSPATH')) {
    exit;
}

// Ελέγχει αν το WooCommerce είναι ενεργό
if (!in_array('woocommerce/woocommerce.php', apply_filters('active_plugins', get_option('active_plugins')))) {
    return;
}

class AudioOrderNotifier {

    public function __construct() {
        add_action('init', array($this, 'init'));
    }

    public function init() {
        // Hook για όταν δημιουργείται νέα παραγγελία
        add_action('woocommerce_new_order', array($this, 'mark_new_order'));

        // Προσθέτει JavaScript στο admin, στο σωστό hook
        add_action('admin_enqueue_scripts', array($this, 'enqueue_admin_scripts'));

        // AJAX για έλεγχο νέων παραγγελιών
        add_action('wp_ajax_check_new_orders', array($this, 'check_new_orders'));
    }

    // Σημειώνει ότι υπάρχει νέα παραγγελία
    public function mark_new_order($order_id) {
        // Αποθηκεύουμε το ID της παραγγελίας για 5 λεπτά (300 δευτερόλεπτα)
        set_transient('new_order_notification', $order_id, 300);
    }

    // Ελέγχει αν υπάρχουν νέες παραγγελίες (AJAX)
    public function check_new_orders() {
        // Έλεγχος ασφαλείας nonce
        check_ajax_referer('audio_notifier_nonce', 'nonce');

        $new_order_id = get_transient('new_order_notification');

        if ($new_order_id) {
            // Σβήνουμε το transient για να μην παίζει ο ήχος επ' άπειρον
            delete_transient('new_order_notification');
            wp_send_json_success(array('new_order' => true, 'order_id' => $new_order_id));
        } else {
            wp_send_json_success(array('new_order' => false));
        }
    }

    // Φορτώνει τα JavaScript αρχεία (Η ΤΕΛΙΚΗ ΣΩΣΤΗ ΕΚΔΟΣΗ)
    public function enqueue_admin_scripts($hook_suffix) {
        $screen = get_current_screen();

        // Στοχεύουμε τη σελίδα παραγγελιών χρησιμοποιώντας το ID που βρήκαμε
        if (isset($screen->id) && $screen->id === 'edit-shop_order') {

            // Φορτώνουμε το script
           wp_enqueue_script('audio-order-notifier', plugin_dir_url(__FILE__) . 'notification.js', array('jquery'), filemtime(plugin_dir_path(__FILE__) . 'notification.js'), true);

            // Περνάμε τις μεταβλητές στο JavaScript
            wp_localize_script('audio-order-notifier', 'audioNotifier', array(
                'ajax_url' => admin_url('admin-ajax.php'),
                'nonce' => wp_create_nonce('audio_notifier_nonce'),
                'sound_url' => plugin_dir_url(__FILE__) . 'sound.mp3'
            ));
        }
    }
}

// Δημιουργία instance της κλάσης
new AudioOrderNotifier();

// Σημείωση: Το Permissions-Policy header αφαιρέθηκε γιατί προκαλούσε conflicts
// Τα browser notifications θα λειτουργούν κανονικά χωρίς αυτό το header
add_filter('wc_order_statuses', function($statuses) {
    // Αφαίρεσε καταστάσεις που δεν θες να εμφανίζονται
    unset($statuses['wc-pending']);     // Pending payment
    #unset($statuses['wc-on-hold']);     // On hold
    unset($statuses['wc-refunded']);    // Refunded
    unset($statuses['wc-failed']);   // Cancelled
	unset($statuses['wc-Draft']);
    return $statuses;
});

// Woo Orders: φίλτρο "Today" στη λίστα παραγγελιών
add_action('restrict_manage_posts', function () {
    global $typenow;
    if ($typenow !== 'shop_order') return;

    $selected = isset($_GET['order_date']) ? $_GET['order_date'] : '';
    echo '<select name="order_date" style="max-width:140px;">';
    echo '<option value="">' . esc_html__('All dates','woocommerce') . '</option>';
    echo '<option value="today" ' . selected($selected,'today',false) . '>' . esc_html__('Today','woocommerce') . '</option>';
    echo '</select>';
});

add_action('pre_get_posts', function ($q) {
    if (!is_admin()) return;
    if ($q->get('post_type') !== 'shop_order') return;

    if (isset($_GET['order_date']) && $_GET['order_date'] === 'today') {
        $ts = current_time('timestamp'); // respects WP timezone
        $q->set('date_query', [[
            'year'  => (int) date('Y', $ts),
            'month' => (int) date('m', $ts),
            'day'   => (int) date('d', $ts),
        ]]);
    }
});


// Προσθήκη στήλης "Πληρωμή" στη λίστα παραγγελιών (Woo Orders)
add_filter('manage_edit-shop_order_columns', function($cols){
    $new = [];
    foreach ($cols as $key => $label) {
        if ($key === 'order_total') {
            // Βάλε τη στήλη πριν το Σύνολο
            $new['payment_method'] = 'Πληρωμή';
        }
        $new[$key] = $label;
    }
    return $new;
}, 20);

add_action('manage_shop_order_posts_custom_column', function($col, $post_id){
    if ($col !== 'payment_method') return;
    $order = wc_get_order($post_id);
    if (!$order) { echo '—'; return; }

    $title = $order->get_payment_method_title(); // π.χ. "Μετρητά", "Stripe", "PayPal"
    $txid  = $order->get_transaction_id();

    echo esc_html($title ? $title : '—');
    if ($txid) {
        echo '<br><small style="color:#777">TX: ' . esc_html($txid) . '</small>';
    }
}, 10, 2);

// (προαιρετικό) Λίγο πλάτος στη στήλη
add_action('admin_head', function(){
    echo '<style>.wp-list-table .column-payment_method{width:14%}</style>';
});

/**
 * WooCommerce: Print Order (thermal receipt style)
 * - Action button "Print" on Orders list
 * - Minimal receipt layout for 80mm printers (SAM4S κ.λπ.)
 */

add_filter('woocommerce_admin_order_actions', function($actions, $order){
    if (!$order instanceof WC_Order) return $actions;
    $url = wp_nonce_url(
        add_query_arg(['action'=>'print_order','order_id'=>$order->get_id()], admin_url('admin-post.php')),
        'print_order_'.$order->get_id()
    );
    $actions['print_order'] = ['url'=>$url,'name'=>__('Print order','yourtext'),'action'=>'view print-order'];
    return $actions;
}, 20, 2);

add_action('admin_head', function(){
    echo '<style>.wc-action-button-print_order{background:#2271b1;color:#fff}.wc-action-button-print_order:before{content:"\f469";font-family:dashicons}</style>';
});

add_action('admin_post_print_order', function(){
    if (empty($_GET['order_id'])) wp_die('Missing order.');
    $order_id = absint($_GET['order_id']);
    if (!wp_verify_nonce($_GET['_wpnonce'] ?? '', 'print_order_'.$order_id)) wp_die('Invalid nonce.');
    if (!current_user_can('edit_shop_orders')) wp_die('No permission.');
    $order = wc_get_order($order_id);
    if (!$order) wp_die('Order not found.');

    $address_html = $order->get_formatted_shipping_address();
    if (!$address_html) $address_html = $order->get_formatted_billing_address();
    $pay_title   = $order->get_payment_method_title();
    $ship_method = $order->get_shipping_method();



    ?>
    <!doctype html>
    <html <?php language_attributes(); ?>>
    <head>
      <meta charset="<?php bloginfo('charset'); ?>">
      <title><?php echo 'Order #'.$order->get_order_number().' - Print'; ?></title>
      <style>
        /* ===== Thermal Receipt Layout =====
           80mm paper -> printable ~72mm
        */
        @page { size: 80mm auto; margin: 2mm; }      /* για 58mm δες παρακάτω */
        body{
          width:72mm; margin:0 auto; color:#000 !important; font-weight:700 !important;
          /* Monospace βοηθά την καθαρότητα & στοίχιση σε θερμικούς */
          font:18px/1.70 "Arial", monospace;
          color:#000; -webkit-print-color-adjust:exact; print-color-adjust:exact;
        }
        h1{ font-size:20px; font-weight:900; margin:0 0 4px; color:#000 !important; }
        .muted{ font-size:18px; color:#000 !important; font-weight:700 !important; }
        .section-title{
          font-weight:900; text-transform:uppercase; margin:10px 0 6px; border-bottom:1px dashed #000; padding-bottom:3px;
        }
        .line{ display:flex; justify-content:space-between; gap:8px; padding:3px 0; font-weight:700 !important; }
        .qtyprice{ font-size:14px; }
        .totals .line{ font-weight:900; }
        .totals .line:not(:last-child){ border-bottom:1px dashed #000; }
        .hr{ border-bottom:1px dashed #000; margin:6px 0; }
        .noprint{ margin:6px 0; }
        @media print{ .noprint{display:none!important} body{margin:0} }
        /* περιπτώσεις μεγάλων λέξεων/διευθύνσεων */
        .wrap{ white-space:normal; word-break:break-word; }
        /* Extra Toppings styling */
        .item-meta{ font-size:14px; margin-left:10px; color:#000; font-weight:700; }
        .item-meta p{ margin:2px 0; }
      </style>
    </head>
    <body>
      <div class="noprint"><button onclick="window.print()">🖨️ Εκτύπωση</button></div>

      <h1>Παραγγελία #<?php echo esc_html($order->get_order_number()); ?></h1>
      <div class="muted wrap">
        Ημ/νία: <?php echo esc_html( wc_format_datetime( $order->get_date_created() ) ); ?><br>
        Status: <?php echo esc_html( wc_get_order_status_name( $order->get_status() ) ); ?><br>
        Πληρωμή: <?php echo esc_html($pay_title ?: '—'); ?> · Αποστολή: <?php echo esc_html($ship_method ?: '—'); ?>
      </div>

      <div class="section-title">Διεύθυνση παραλήπτη</div>
      <div class="wrap"><?php echo $address_html ? wp_kses_post($address_html) : '—'; ?></div>
      <div class="muted">Τηλ: <?php echo esc_html($order->get_billing_phone()); ?> · Email: <?php echo esc_html($order->get_billing_email()); ?></div>

		<?php
$customer_note = $order->get_customer_note();
if ( !empty($customer_note) ):
?>
  <div class="section-title">Σημειώσεις Πελάτη</div>
  <div class="wrap muted"><?php echo esc_html($customer_note); ?></div>
<?php endif; ?>

      <div class="section-title">Προϊόντα</div>
      <?php foreach ($order->get_items('line_item') as $item_id => $item):
          $qty  = $item->get_quantity();
          $line_total = (float)$item->get_total() + (float)$item->get_total_tax(); // με φόρο
          $unit = $qty ? $line_total / $qty : 0;
      ?>
        <div class="line">
          <div class="wrap"><strong><?php echo esc_html($item->get_name()); ?></strong></div>
          <div><strong><?php echo wc_price($line_total, ['currency'=>$order->get_currency()]); ?></strong></div>
        </div>
        <div class="qtyprice">x<?php echo esc_html($qty); ?> × <?php echo wc_price($unit, ['currency'=>$order->get_currency()]); ?></div>

        <?php
        // Εμφάνιση Extra Toppings / Product Add-ons / Variations
        $item_meta = $item->get_formatted_meta_data('');
        if ( ! empty($item_meta) ) {
            echo '<div class="item-meta">';
            foreach ( $item_meta as $meta_id => $meta ) {
                // Φιλτράρισμα internal metadata - προσθέσαμε περισσότερα keys
                if ( in_array($meta->key, ['_qty', '_tax_class', '_product_id', '_variation_id', '_line_subtotal', '_line_total', '_line_tax', '_line_subtotal_tax'], true) ) {
                    continue;
                }

                $display_key   = wp_kses_post($meta->display_key);
                $display_value = wp_kses_post($meta->display_value);

                echo '<p><strong>' . esc_html($display_key) . ':</strong> ' . $display_value . '</p>';
            }
            echo '</div>';
        }
        ?>

      <?php endforeach; ?>

      <div class="section-title">Σύνολα</div>
      <div class="totals">
        <?php if ( $order->get_discount_total() > 0 ): ?>
          <div class="line"><div>Έκπτωση</div><div>-<?php echo wc_price($order->get_discount_total(), ['currency'=>$order->get_currency()]); ?></div></div>
        <?php endif; ?>
        <?php if ( $order->get_shipping_total() + $order->get_shipping_tax() > 0 ): ?>
          <div class="line"><div>Μεταφορικά</div><div><?php echo wc_price($order->get_shipping_total() + $order->get_shipping_tax(), ['currency'=>$order->get_currency()]); ?></div></div>
        <?php endif; ?>
        <?php if ( $order->get_total_tax() > 0 ): ?>
          <div class="line"><div>Φόροι</div><div><?php echo wc_price($order->get_total_tax(), ['currency'=>$order->get_currency()]); ?></div></div>
        <?php endif; ?>
        <div class="line"><div>Σύνολο</div><div><?php echo wc_price($order->get_total(), ['currency'=>$order->get_currency()]); ?></div></div>
      </div>

      <script>window.print();</script>
    </body>
    </html>
    <?php
    exit;
});

// 1) Dropdown στο admin
add_action('woocommerce_admin_order_data_after_order_details', function($order){
    $order_id = $order->get_id();
    $value = get_post_meta($order_id, '_prep_time_minutes', true);

    if (!function_exists('woocommerce_wp_select')) return;

    woocommerce_wp_select([
        'id'            => 'prep_time_minutes',
        'label'         => __('Χρόνος (λεπτά)', 'site'),
        'wrapper_class' => 'form-field form-field-wide',
        'options'       => [
            ''=>'— Επιλογή —','15'=>'15','20'=>'20','25'=>'25','30'=>'30','35'=>'35','40'=>'40','50'=>'50','60'=>'60',
        ],
        'value'         => $value,
    ]);
});

// 2) Αποθήκευση
add_action('woocommerce_process_shop_order_meta', function($post_id){
    $val = isset($_POST['prep_time_minutes']) ? sanitize_text_field(wp_unslash($_POST['prep_time_minutes'])) : '';
    $val === '' ? delete_post_meta($post_id, '_prep_time_minutes')
                : update_post_meta($post_id, '_prep_time_minutes', $val);
});

// 3) Εμφάνιση ΚΑΤΩ από το heading (μόνο στο processing)
add_action('woocommerce_email_header', function($email_heading, $email){
    if (empty($email->id) || $email->id !== 'customer_processing_order') return;
    $order = isset($email->object) ? $email->object : null;
    if (!$order || !is_a($order, 'WC_Order')) return;

    $val = get_post_meta($order->get_id(), '_prep_time_minutes', true);
    if (!$val) return;

    echo '<p style="margin:12px 0 0; font-weight:600;">'
       . sprintf(esc_html__('Χρόνος Παράδοσης: %s λεπτά', 'site'), esc_html($val))
       . '</p>';
    // Αν δεν θέλεις το αγγλικό, σβήστο:
    echo '<p style="margin:4px 0 0; font-weight:600;">'
       . sprintf(esc_html__('Delivery Time: %s minutes', 'site'), esc_html($val))
       . '</p>';
}, 20, 2);
/**
 * Dropdown "Χρόνος" στη λίστα παραγγελιών + AJAX save
 * (δουλεύει σε classic orders & HPOS)
 */

/* κοινές επιλογές */
function prep_time_minutes_options(){
    return [
        ''   => '—',
        '15' => '15', '20' => '20', '25' => '25',
        '30' => '30', '35' => '35', '40' => '40',
        '50' => '50', '60' => '60',
    ];
}

/* --- Classic orders table --- */
add_filter('manage_edit-shop_order_columns', function($cols){
    $new = [];
    foreach ($cols as $k=>$v){
        $new[$k] = $v;
        if ($k === 'order_status') $new['prep_time_minutes'] = 'Χρόνος';
    }
    return $new;
}, 20);

add_action('manage_shop_order_posts_custom_column', function($column, $post_id){
    if ($column !== 'prep_time_minutes') return;
    $val = get_post_meta($post_id, '_prep_time_minutes', true);
    echo '<select class="prep-time-select" data-order-id="'.esc_attr($post_id).'">';
    foreach (prep_time_minutes_options() as $k=>$label){
        echo '<option value="'.esc_attr($k).'" '.selected($val,$k,false).'>'.esc_html($label).'</option>';
    }
    echo '</select><span class="prep-time-status"></span>';
}, 10, 2);

/* --- HPOS list table --- */
add_filter('woocommerce_shop_order_list_table_columns', function($cols){
    $new = [];
    foreach ($cols as $k=>$v){
        $new[$k] = $v;
        if ($k === 'order_status') $new['prep_time_minutes'] = 'Χρόνος';
    }
    return $new;
}, 20);

add_action('woocommerce_shop_order_list_table_custom_column', function($column, $order){
    if ($column !== 'prep_time_minutes' || ! $order instanceof WC_Order) return;
    $val = $order->get_meta('_prep_time_minutes');
    echo '<select class="prep-time-select" data-order-id="'.esc_attr($order->get_id()).'">';
    foreach (prep_time_minutes_options() as $k=>$label){
        echo '<option value="'.esc_attr($k).'" '.selected($val,$k,false).'>'.esc_html($label).'</option>';
    }
    echo '</select><span class="prep-time-status"></span>';
}, 10, 2);

/* --- AJAX save --- */
add_action('wp_ajax_set_prep_time_minutes', function(){
    if ( ! current_user_can('edit_shop_orders') ) wp_send_json_error('no-cap');
    check_ajax_referer('set_prep_time_minutes', 'nonce');

    $order_id = absint($_POST['order_id'] ?? 0);
    $val = sanitize_text_field(wp_unslash($_POST['value'] ?? ''));
    if ( ! $order_id ) wp_send_json_error('no-id');

    $order = wc_get_order($order_id);
    if ( ! $order ) wp_send_json_error('no-order');

    if ($val === '') {
        $order->delete_meta_data('_prep_time_minutes');
    } else {
        $order->update_meta_data('_prep_time_minutes', $val);
    }
    $order->save();

    wp_send_json_success(['value'=>$val]);
});

/* --- JS + CSS μόνο στη σελίδα Orders (classic & HPOS) --- */
add_action('admin_footer', function(){
    $screen = get_current_screen();
    if ( ! $screen ) return;
    if ( ! in_array($screen->id, ['edit-shop_order','woocommerce_page_wc-orders'], true) ) return;
    $nonce = wp_create_nonce('set_prep_time_minutes');
    ?>
    <style>
      .prep-time-select{width:80px; min-width:80px}
      .prep-time-status{margin-left:6px; font-weight:700}
    </style>
    <script>
    document.addEventListener('change', function(e){
      var el = e.target;
      if(!el.classList.contains('prep-time-select')) return;
      var data = new FormData();
      data.append('action','set_prep_time_minutes');
      data.append('order_id', el.dataset.orderId);
      data.append('value', el.value);
      data.append('nonce','<?php echo esc_js($nonce); ?>');

      var status = el.nextElementSibling; if(status) status.textContent='…';
      el.disabled = true;

      fetch(ajaxurl, {method:'POST', credentials:'same-origin', body:data})
        .then(r=>r.json())
        .then(resp => { if(status) status.textContent = resp.success ? '✓' : '×'; })
        .catch(()=>{ if(status) status.textContent='×'; })
        .finally(()=>{ el.disabled=false; setTimeout(()=>{ if(status) status.textContent=''; }, 1200); });
    });
		// Μην ανοίγει η παραγγελία όταν κλικάρω το dropdown
['click','mousedown','mouseup','dblclick','touchstart','touchend','keydown'].forEach(function(evt){
  document.addEventListener(evt, function(e){
    var el = e.target.closest('.prep-time-select');
    if (el) {
      e.stopPropagation();              // σταματά τη "γραμμή-λινκ"
      // Μην μπλοκάρεις το default του select (δεν κάνουμε preventDefault)
    }
  }, true); // capture για να προηγείται από το WooCommerce handler
});

    </script>
    <?php
});
/**
 * Κράτα ΜΟΝΟ WooCommerce → Παραγγελίες για χρήστες με ρόλο "Simple2".
 * (δουλεύει και με HPOS και με κλασικές παραγγελίες)
 */

function _user_has_role_simple2() {
    $u = wp_get_current_user();
    $roles = array_map('strtolower', (array) $u->roles);
    return in_array('simple2', $roles, true); // αν το slug του ρόλου διαφέρει, άλλαξέ το εδώ
}

add_action('admin_menu', function () {
    if ( ! _user_has_role_simple2() ) return;

    global $menu, $submenu;

    // Άφησε μόνο το top-level WooCommerce
    foreach ( (array) $menu as $m ) {
        $slug = isset($m[2]) ? $m[2] : '';
        if ( $slug !== 'woocommerce' ) {
            remove_menu_page($slug);
        }
    }

    // Στα submenus του WooCommerce κράτα μόνο "Παραγγελίες"
    $allowed_sub = ['wc-orders', 'edit.php?post_type=shop_order']; // HPOS & Classic
    if ( isset($submenu['woocommerce']) ) {
        foreach ( $submenu['woocommerce'] as $item ) {
            $slug = $item[2];
            if ( ! in_array($slug, $allowed_sub, true) ) {
                remove_submenu_page('woocommerce', $slug);
            }
        }
    }
}, 999);

// (προαιρετικό) Αν πάνε κάπου αλλού, γύρνα τους πίσω στις Παραγγελίες
add_action('current_screen', function($screen){
    if ( ! _user_has_role_simple2() ) return;

    $allowed = ['woocommerce_page_wc-orders', 'edit-shop_order', 'shop_order']; // HPOS & Classic
    if ( ! in_array($screen->id, $allowed, true) ) {
        $url = admin_url('admin.php?page=wc-orders');
        if ( ! function_exists('wc_get_container') ) { // χωρίς HPOS
            $url = admin_url('edit.php?post_type=shop_order');
        }
        wp_safe_redirect($url);
        exit;
    }
});
// Κρύψε συγκεκριμένα controls στη λίστα Παραγγελιών για ρόλο Simple2
if ( ! function_exists('_user_has_role_simple2') ) {
    function _user_has_role_simple2() {
        $u = wp_get_current_user();
        return $u && in_array('simple2', (array) $u->roles, true);
    }
}

add_action('admin_head', function () {
    if ( ! _user_has_role_simple2() ) return;

    $screen = get_current_screen();
    if ( ! $screen || ! in_array($screen->id, ['edit-shop_order','woocommerce_page_wc-orders'], true) ) return;

    // CSS selectors για classic Orders και για HPOS (wc-admin)
    echo '<style>
      /* Classic list table filters */
      #filter-by-date, label[for="filter-by-date"]{display:none!important;}
      #filter-by-created-via, label[for="filter-by-created-via"]{display:none!important;}

      /* WooCommerce wc-admin (HPOS) activity tab & toggle */
      #activity-panel-tab-activity,
      .woocommerce-layout__activity-panel-toggle {display:none!important;}

      /* WordPress Help (πάνω δεξιά) */
      #contextual-help-link{display:none!important;}
    </style>';
});
/* Helper: έλεγχος ρόλου Simple2 */
if ( ! function_exists('_user_has_role_simple2') ) {
  function _user_has_role_simple2(){
    $u = wp_get_current_user();
    return $u && in_array('simple2', (array)$u->roles, true);
  }
}

/* 1) Κρύψε το «Προσθήκη νέας παραγγελίας» στη σελίδα Orders */
add_action('admin_head', function () {
  if ( ! _user_has_role_simple2() ) return;
  $screen = get_current_screen();
  if ( ! $screen || ! in_array($screen->id, ['edit-shop_order','woocommerce_page_wc-orders'], true) ) return;

  echo '<style>
    .page-title-action[href*="post-new.php?post_type=shop_order"]{display:none!important;}
  </style>';
});

/* 2) Καθάρισε items της admin bar (site name, add new, polylang κ.λπ.) */
add_action('admin_bar_menu', function($bar){
  if ( ! _user_has_role_simple2() ) return;

  // Συνήθη IDs
  foreach (['site-name','new-content','new-shop_order'] as $id) {
    if ( $bar->get_node($id) ) $bar->remove_node($id);
  }
  // Polylang / language switchers (διαφέρουν ανά εγκατάσταση)
  foreach (['pll-switcher','languages','polylang'] as $id) {
    if ( $bar->get_node($id) ) $bar->remove_node($id);
  }

  // Φιλτράρισμα με βάση URL (πιο "σίγουρο")
  foreach ( (array) $bar->get_nodes() as $node ) {
    $href = $node->href ?? '';
    if ( strpos($href,'post-new.php?post_type=shop_order') !== false
      || strpos($href,'edit.php?post_type=shop_order') !== false
      || strpos($href,'lang=all') !== false ) {
      $bar->remove_node($node->id);
    }
  }
}, 999);

/* 3) Προαιρετικό CSS fallback στην admin bar */
add_action('admin_head', function(){
  if ( ! _user_has_role_simple2() ) return;
  echo '<style id="simple2-hide-adminbar">
    #wp-admin-bar-site-name,
    #wp-admin-bar-new-content,
    #wp-admin-bar-new-shop_order,
    #wpadminbar a.ab-item[href*="post-new.php?post_type=shop_order"],
    #wpadminbar a.ab-item[href*="edit.php?post_type=shop_order"],
    #wpadminbar a.ab-item[href*="lang="] {display:none!important;}
  </style>';
});


?>

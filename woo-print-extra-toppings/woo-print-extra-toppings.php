<?php
/**
 * Plugin Name: WooCommerce Print Extra Toppings
 * Description: Προσθέτει τα Extra Toppings στην υπάρχουσα θερμική εκτύπωση
 * Version: 1.0
 * Author: Your Name
 */

if (!defined('ABSPATH')) exit;

// Προσθήκη των Extra Toppings στο υπάρχον print template
add_action('woocommerce_order_item_meta_start', 'woo_print_show_extra_toppings', 10, 4);
function woo_print_show_extra_toppings($item_id, $item, $order, $plain_text) {
    // Ελέγχουμε αν είμαστε στο print view
    if (!isset($_GET['action']) || $_GET['action'] !== 'print_order') {
        return;
    }

    // Παίρνουμε τα formatted metadata (Size, Extra Toppings κ.λπ.)
    $item_meta = $item->get_formatted_meta_data('');

    if (empty($item_meta)) {
        return;
    }

    // Inline CSS
    echo '<style>
        .woo-item-extras {
            font-size: 14px;
            margin-left: 10px;
            color: #000 !important;
            font-weight: 700 !important;
            margin-top: 3px;
        }
        .woo-item-extras p {
            margin: 2px 0;
            color: #000 !important;
        }
    </style>';

    echo '<div class="woo-item-extras">';

    foreach ($item_meta as $meta_id => $meta) {
        // Φιλτράρισμα WooCommerce internal metadata
        if (in_array($meta->key, ['_qty', '_tax_class', '_product_id', '_variation_id', '_line_subtotal', '_line_total'], true)) {
            continue;
        }

        $display_key = wp_kses_post($meta->display_key);
        $display_value = wp_kses_post($meta->display_value);

        echo '<p><strong>' . esc_html($display_key) . ':</strong> ' . $display_value . '</p>';
    }

    echo '</div>';
}
?>

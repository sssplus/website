<?php
defined( 'ABSPATH' ) || exit;

/* ─────────────────────────────────────────────────────────────
   Theme setup
───────────────────────────────────────────────────────────── */
function primebrio_setup() {
    add_theme_support( 'title-tag' );
    add_theme_support( 'post-thumbnails' );
    add_theme_support( 'html5', [ 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption' ] );
    add_theme_support( 'custom-logo', [
        'height'      => 60,
        'width'       => 200,
        'flex-height' => true,
        'flex-width'  => true,
    ] );

    register_nav_menus( [
        'primary' => __( 'Primary Navigation', 'primebrio' ),
        'footer'  => __( 'Footer Navigation',  'primebrio' ),
    ] );
}
add_action( 'after_setup_theme', 'primebrio_setup' );

/* ─────────────────────────────────────────────────────────────
   Enqueue scripts & styles
───────────────────────────────────────────────────────────── */
function primebrio_enqueue() {
    // Tailwind CSS CDN (no build step required on managed hosting)
    wp_enqueue_script(
        'tailwindcss',
        'https://cdn.tailwindcss.com',
        [],
        null,
        false // load in <head> so Tailwind scans classes before paint
    );

    // Tailwind runtime config (primary + accent colours, custom font)
    wp_add_inline_script( 'tailwindcss', '
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        primary: { DEFAULT: "#003366", foreground: "#ffffff" },
                        accent:  { DEFAULT: "#FF5722", hover:     "#E64A19" },
                    },
                    fontFamily: {
                        sans: ["-apple-system","BlinkMacSystemFont","Segoe UI","Roboto","Oxygen","Ubuntu","Cantarell","sans-serif"],
                    },
                }
            }
        };
    ' );

    // Theme CSS (custom properties + WP alignment helpers)
    wp_enqueue_style(
        'primebrio-theme',
        get_template_directory_uri() . '/assets/css/theme.css',
        [],
        '1.0.0'
    );

    // Theme JS
    wp_enqueue_script(
        'primebrio-theme',
        get_template_directory_uri() . '/assets/js/theme.js',
        [],
        '1.0.0',
        true // footer
    );

    // Pass AJAX url + nonce to JS
    wp_localize_script( 'primebrio-theme', 'primebrioAjax', [
        'ajaxUrl' => admin_url( 'admin-ajax.php' ),
        'nonce'   => wp_create_nonce( 'primebrio_contact_nonce' ),
    ] );
}
add_action( 'wp_enqueue_scripts', 'primebrio_enqueue' );

/* ─────────────────────────────────────────────────────────────
   Page templates (shows in WP Page Attributes panel)
───────────────────────────────────────────────────────────── */
function primebrio_page_templates( $templates ) {
    $templates['page-templates/template-about.php']        = __( 'About',         'primebrio' );
    $templates['page-templates/template-capabilities.php'] = __( 'Capabilities',  'primebrio' );
    $templates['page-templates/template-quality.php']      = __( 'Quality',       'primebrio' );
    $templates['page-templates/template-contact.php']      = __( 'Contact / RFQ', 'primebrio' );
    $templates['page-templates/template-careers.php']      = __( 'Careers',       'primebrio' );
    $templates['page-templates/template-products.php']     = __( 'Products',      'primebrio' );
    $templates['page-templates/template-research.php']     = __( 'Research',      'primebrio' );
    return $templates;
}
add_filter( 'theme_page_templates', 'primebrio_page_templates' );

/* ─────────────────────────────────────────────────────────────
   AJAX: Contact / RFQ form
───────────────────────────────────────────────────────────── */
function primebrio_handle_contact() {
    check_ajax_referer( 'primebrio_contact_nonce', 'nonce' );

    $company = sanitize_text_field( $_POST['companyName']    ?? '' );
    $contact = sanitize_text_field( $_POST['contactName']    ?? '' );
    $email   = sanitize_email(      $_POST['email']          ?? '' );
    $phone   = sanitize_text_field( $_POST['phone']          ?? '' );
    $details = sanitize_textarea_field( $_POST['projectDetails'] ?? '' );

    if ( ! $company || ! $contact || ! $email || ! $details ) {
        wp_send_json_error( [ 'message' => 'Please fill in all required fields.' ] );
    }

    if ( ! is_email( $email ) ) {
        wp_send_json_error( [ 'message' => 'Please enter a valid email address.' ] );
    }

    $to      = get_option( 'admin_email' );
    $subject = sprintf( '[RFQ] New enquiry from %s', $company );
    $body    = sprintf(
        "Company: %s\nContact: %s\nEmail: %s\nPhone: %s\n\nProject Details:\n%s",
        $company, $contact, $email, $phone, $details
    );
    $headers = [
        'Content-Type: text/plain; charset=UTF-8',
        sprintf( 'Reply-To: %s <%s>', $contact, $email ),
    ];

    $sent = wp_mail( $to, $subject, $body, $headers );

    if ( $sent ) {
        wp_send_json_success( [ 'message' => 'Thank you! We will get back to you shortly.' ] );
    } else {
        wp_send_json_error( [ 'message' => 'Your message could not be sent. Please email us directly.' ] );
    }
}
add_action( 'wp_ajax_primebrio_contact',        'primebrio_handle_contact' );
add_action( 'wp_ajax_nopriv_primebrio_contact', 'primebrio_handle_contact' );

/* ─────────────────────────────────────────────────────────────
   Excerpt length
───────────────────────────────────────────────────────────── */
add_filter( 'excerpt_length', fn() => 30 );
add_filter( 'excerpt_more',   fn() => '&hellip;' );

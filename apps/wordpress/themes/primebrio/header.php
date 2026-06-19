<!doctype html>
<html <?php language_attributes(); ?>>
<head>
  <meta charset="<?php bloginfo( 'charset' ); ?>">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="profile" href="https://gmpg.org/xfn/11">
  <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<header class="bg-[#003366] border-b border-gray-700 sticky top-0 z-40">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
    <nav class="flex items-center justify-between" aria-label="Primary navigation">

      <!-- Logo / site name -->
      <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="flex items-center gap-3 no-underline">
        <?php if ( has_custom_logo() ) : ?>
          <?php the_custom_logo(); ?>
        <?php else : ?>
          <div class="w-10 h-10 bg-[#FF5722] flex items-center justify-center shrink-0">
            <span class="text-white font-bold text-xl">P</span>
          </div>
          <div class="flex flex-col">
            <span class="text-white font-bold text-lg leading-tight">PRIMEBRIO INDUSTRIES</span>
            <span class="text-gray-300 text-xs">Pvt Ltd</span>
          </div>
        <?php endif; ?>
      </a>

      <!-- Desktop nav -->
      <div class="hidden md:flex items-center gap-8">
        <?php
          wp_nav_menu( [
            'theme_location'  => 'primary',
            'container'       => false,
            'menu_class'      => 'flex items-center gap-8',
            'fallback_cb'     => 'primebrio_fallback_nav',
            'link_before'     => '<span class="text-gray-300 hover:text-white transition-colors text-sm font-medium">',
            'link_after'      => '</span>',
            'depth'           => 1,
          ] );
        ?>
      </div>

      <!-- Mobile toggle -->
      <button
        id="nav-toggle"
        class="md:hidden text-gray-300 hover:text-white focus:outline-none"
        aria-controls="nav-menu"
        aria-expanded="false"
        aria-label="Toggle menu"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
        </svg>
      </button>

    </nav>

    <!-- Mobile nav menu -->
    <div id="nav-menu" class="hidden md:hidden mt-4 pb-2">
      <?php
        wp_nav_menu( [
          'theme_location' => 'primary',
          'container'      => false,
          'menu_class'     => 'flex flex-col gap-3',
          'fallback_cb'    => 'primebrio_fallback_nav_mobile',
          'link_before'    => '<span class="text-gray-300 hover:text-white transition-colors text-sm font-medium">',
          'link_after'     => '</span>',
          'depth'          => 1,
        ] );
      ?>
    </div>
  </div>
</header>

<?php
function primebrio_fallback_nav() {
    echo '<ul class="flex items-center gap-8">';
    echo '<li><a href="#capabilities"><span class="text-gray-300 hover:text-white transition-colors text-sm font-medium">Capabilities</span></a></li>';
    echo '<li><a href="#quality"><span class="text-gray-300 hover:text-white transition-colors text-sm font-medium">Quality</span></a></li>';
    echo '<li><a href="#inquiry"><span class="text-gray-300 hover:text-white transition-colors text-sm font-medium">Request Quote</span></a></li>';
    echo '</ul>';
}
function primebrio_fallback_nav_mobile() {
    echo '<ul class="flex flex-col gap-3">';
    echo '<li><a href="#capabilities"><span class="text-gray-300 hover:text-white transition-colors text-sm font-medium">Capabilities</span></a></li>';
    echo '<li><a href="#quality"><span class="text-gray-300 hover:text-white transition-colors text-sm font-medium">Quality</span></a></li>';
    echo '<li><a href="#inquiry"><span class="text-gray-300 hover:text-white transition-colors text-sm font-medium">Request Quote</span></a></li>';
    echo '</ul>';
}
?>

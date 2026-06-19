<?php get_header(); ?>

<main id="main" class="min-h-[60vh] flex items-center justify-center px-4 py-20">
  <div class="text-center">
    <p class="text-[#FF5722] font-semibold text-lg mb-4">404</p>
    <h1 class="text-4xl md:text-5xl font-bold text-[#003366] mb-6">Page not found</h1>
    <p class="text-gray-600 text-lg mb-8 max-w-md mx-auto">
      Sorry, we couldn&rsquo;t find the page you&rsquo;re looking for.
    </p>
    <a href="<?php echo esc_url( home_url( '/' ) ); ?>"
       class="inline-flex items-center justify-center px-8 py-4 bg-[#FF5722] text-white font-semibold hover:bg-[#E64A19] transition-colors">
      Go back home
    </a>
  </div>
</main>

<?php get_footer(); ?>

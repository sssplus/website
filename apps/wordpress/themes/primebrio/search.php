<?php get_header(); ?>

<main id="main" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">

  <header class="mb-12">
    <h1 class="text-3xl font-bold text-[#003366]">
      <?php printf( 'Search results for: <em>%s</em>', esc_html( get_search_query() ) ); ?>
    </h1>
  </header>

  <?php if ( have_posts() ) : ?>
    <div class="space-y-8">
      <?php while ( have_posts() ) : the_post(); ?>
        <article id="post-<?php the_ID(); ?>" <?php post_class( 'border-b border-gray-200 pb-8' ); ?>>
          <h2 class="text-xl font-bold text-[#003366] mb-2">
            <a href="<?php the_permalink(); ?>" class="hover:text-[#FF5722] transition-colors">
              <?php the_title(); ?>
            </a>
          </h2>
          <p class="text-sm text-gray-500 mb-3"><?php echo get_the_date(); ?></p>
          <div class="text-gray-600 text-sm leading-relaxed"><?php the_excerpt(); ?></div>
        </article>
      <?php endwhile; ?>
    </div>
    <div class="mt-12 flex justify-center">
      <?php the_posts_pagination( [ 'prev_text' => '&larr; Previous', 'next_text' => 'Next &rarr;' ] ); ?>
    </div>
  <?php else : ?>
    <p class="text-gray-600">No results found for &ldquo;<?php echo esc_html( get_search_query() ); ?>&rdquo;.</p>
  <?php endif; ?>

</main>

<?php get_footer(); ?>

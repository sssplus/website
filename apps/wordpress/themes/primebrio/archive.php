<?php get_header(); ?>

<main id="main" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">

  <header class="mb-12">
    <h1 class="text-3xl font-bold text-[#003366]">
      <?php the_archive_title(); ?>
    </h1>
    <?php the_archive_description( '<p class="text-gray-600 mt-2">', '</p>' ); ?>
  </header>

  <?php if ( have_posts() ) : ?>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <?php while ( have_posts() ) : the_post(); ?>
        <article id="post-<?php the_ID(); ?>" <?php post_class( 'bg-white border-2 border-gray-200 p-6 hover:border-[#FF5722] transition-colors' ); ?>>
          <?php if ( has_post_thumbnail() ) : ?>
            <a href="<?php the_permalink(); ?>">
              <?php the_post_thumbnail( 'medium', [ 'class' => 'w-full h-48 object-cover mb-4' ] ); ?>
            </a>
          <?php endif; ?>
          <h2 class="text-xl font-bold text-[#003366] mb-2">
            <a href="<?php the_permalink(); ?>" class="hover:text-[#FF5722] transition-colors no-underline">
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
    <p class="text-gray-600">No posts found.</p>
  <?php endif; ?>

</main>

<?php get_footer(); ?>

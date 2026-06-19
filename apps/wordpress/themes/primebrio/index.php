<?php get_header(); ?>

<main id="main" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">

  <?php if ( have_posts() ) : ?>

    <?php if ( is_home() && ! is_front_page() ) : ?>
      <h1 class="text-3xl font-bold text-[#003366] mb-10">
        <?php single_post_title(); ?>
      </h1>
    <?php endif; ?>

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

          <div class="text-gray-600 text-sm leading-relaxed">
            <?php the_excerpt(); ?>
          </div>

          <a href="<?php the_permalink(); ?>"
             class="inline-flex items-center mt-4 text-[#FF5722] text-sm font-semibold hover:underline">
            Read more &rarr;
          </a>

        </article>
      <?php endwhile; ?>
    </div>

    <div class="mt-12 flex justify-center gap-4">
      <?php the_posts_pagination( [
        'mid_size'  => 2,
        'prev_text' => '&larr; Previous',
        'next_text' => 'Next &rarr;',
        'class'     => 'flex gap-2',
      ] ); ?>
    </div>

  <?php else : ?>
    <p class="text-gray-600">No posts found.</p>
  <?php endif; ?>

</main>

<?php get_footer(); ?>

<?php get_header(); ?>

<main id="main" class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">

  <?php while ( have_posts() ) : the_post(); ?>

    <article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>

      <header class="mb-8">
        <?php if ( has_post_thumbnail() ) : ?>
          <?php the_post_thumbnail( 'large', [ 'class' => 'w-full h-64 object-cover mb-6' ] ); ?>
        <?php endif; ?>

        <div class="flex items-center gap-3 text-sm text-gray-500 mb-3">
          <time datetime="<?php echo get_the_date( 'c' ); ?>"><?php echo get_the_date(); ?></time>
          <?php if ( get_the_category() ) : ?>
            <span>&bull;</span>
            <?php the_category( ', ' ); ?>
          <?php endif; ?>
        </div>

        <h1 class="text-3xl md:text-4xl font-bold text-[#003366]">
          <?php the_title(); ?>
        </h1>
      </header>

      <div class="prose max-w-none text-gray-600 leading-relaxed">
        <?php the_content(); ?>
      </div>

      <footer class="mt-12 pt-8 border-t border-gray-200">
        <a href="<?php echo esc_url( get_permalink( get_option( 'page_for_posts' ) ) ); ?>"
           class="text-[#FF5722] font-semibold hover:underline">
          &larr; Back to all posts
        </a>
      </footer>

    </article>

  <?php endwhile; ?>

</main>

<?php get_footer(); ?>

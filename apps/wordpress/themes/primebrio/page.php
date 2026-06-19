<?php get_header(); ?>

<main id="main" class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">

  <?php while ( have_posts() ) : the_post(); ?>

    <article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>

      <header class="mb-8">
        <h1 class="text-3xl md:text-4xl font-bold text-[#003366]">
          <?php the_title(); ?>
        </h1>
      </header>

      <div class="prose prose-slate max-w-none text-gray-600 leading-relaxed">
        <?php the_content(); ?>
      </div>

    </article>

  <?php endwhile; ?>

</main>

<?php get_footer(); ?>

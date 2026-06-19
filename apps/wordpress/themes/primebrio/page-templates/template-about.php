<?php
/**
 * Template Name: About
 */
get_header(); ?>

<main id="main">
  <section class="py-20 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h1 class="text-3xl md:text-4xl font-bold text-[#003366] mb-4">About Primebrio Industries</h1>
        <p class="text-lg text-gray-600 max-w-2xl mx-auto">
          A trusted manufacturer of precision cable assemblies and wire harnesses based in Ahmedabad, India.
        </p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <?php if ( have_posts() ) : while ( have_posts() ) : the_post(); ?>
            <div class="text-gray-600 leading-relaxed"><?php the_content(); ?></div>
          <?php endwhile; endif; ?>
          <?php if ( ! have_posts() ) : ?>
            <h2 class="text-2xl font-bold text-[#003366] mb-4">Our Story</h2>
            <p class="text-gray-600 leading-relaxed mb-4">
              Primebrio Industries Pvt Ltd was founded with a commitment to delivering precision interconnect solutions that meet the most demanding industrial specifications.
            </p>
            <p class="text-gray-600 leading-relaxed">
              With expertise spanning custom wire harnessing, robotic drag chain assembly, and electromechanical integration, we serve clients across aerospace, defence, and industrial automation sectors.
            </p>
          <?php endif; ?>
        </div>
        <div class="bg-gray-50 p-8 border-l-4 border-[#FF5722]">
          <h3 class="text-xl font-bold text-[#003366] mb-4">Our Mission</h3>
          <p class="text-gray-600 leading-relaxed">
            To deliver reliable, high-quality interconnect solutions that power the next generation of industrial and defence systems, built to the highest standards of workmanship and traceability.
          </p>
        </div>
      </div>
    </div>
  </section>
</main>

<?php get_footer(); ?>

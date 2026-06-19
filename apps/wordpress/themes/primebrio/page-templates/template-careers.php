<?php
/**
 * Template Name: Careers
 */
get_header(); ?>

<main id="main">
  <section class="py-20 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h1 class="text-3xl md:text-4xl font-bold text-[#003366] mb-4">Careers</h1>
        <p class="text-lg text-gray-600 max-w-2xl mx-auto">
          Join our team and help build precision interconnect solutions for industries that matter.
        </p>
      </div>
      <?php if ( have_posts() ) : while ( have_posts() ) : the_post(); ?>
        <div class="text-gray-600 leading-relaxed mb-12"><?php the_content(); ?></div>
      <?php endwhile; endif; ?>
      <div class="space-y-6">
        <?php
        $jobs = [
          [ 'title' => 'Cable Assembly Technician', 'type' => 'Full-time', 'location' => 'Ahmedabad, India', 'desc' => 'Assemble and test cable harnesses to IPC/WHMA-A-620 standards.' ],
          [ 'title' => 'Quality Inspector',          'type' => 'Full-time', 'location' => 'Ahmedabad, India', 'desc' => 'Inspect and verify cable assemblies for compliance with customer specifications.' ],
          [ 'title' => 'Process Engineer',           'type' => 'Full-time', 'location' => 'Ahmedabad, India', 'desc' => 'Develop and optimise manufacturing processes for wire harness production.' ],
        ];
        foreach ( $jobs as $job ) : ?>
          <div class="bg-white border-2 border-gray-200 p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h3 class="text-lg font-bold text-[#003366]"><?php echo esc_html( $job['title'] ); ?></h3>
              <p class="text-sm text-gray-500 mt-1"><?php echo esc_html( $job['type'] ); ?> &bull; <?php echo esc_html( $job['location'] ); ?></p>
              <p class="text-gray-600 mt-2"><?php echo esc_html( $job['desc'] ); ?></p>
            </div>
            <a href="#inquiry" class="inline-flex items-center justify-center px-6 py-3 bg-[#FF5722] hover:bg-[#E64A19] text-white font-semibold transition-colors shrink-0">
              Apply Now
            </a>
          </div>
        <?php endforeach; ?>
      </div>
    </div>
  </section>
</main>

<?php get_footer(); ?>

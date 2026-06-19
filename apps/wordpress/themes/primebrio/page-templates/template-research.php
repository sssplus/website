<?php
/**
 * Template Name: Research
 */
get_header(); ?>

<main id="main">
  <section class="py-20 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h1 class="text-3xl md:text-4xl font-bold text-[#003366] mb-4">Research &amp; Insights</h1>
        <p class="text-lg text-gray-600 max-w-2xl mx-auto">Technical papers and industry insights from our engineering team.</p>
      </div>
      <?php if ( have_posts() ) : while ( have_posts() ) : the_post(); ?>
        <div class="text-gray-600 leading-relaxed mb-12"><?php the_content(); ?></div>
      <?php endwhile; endif; ?>
      <?php
      $papers = [
        [ 'title' => 'Reliability of High-Flex Cable Assemblies in Robotic Drag Chain Applications', 'year' => '2024', 'summary' => 'An analysis of failure modes and design strategies for continuous-flex cable applications in industrial automation.' ],
        [ 'title' => 'IPC/WHMA-A-620 Compliance in Defence Interconnect Manufacturing',              'year' => '2023', 'summary' => 'Best practices for maintaining workmanship standards in small-batch defence cable assembly production.' ],
        [ 'title' => 'RoHS Material Traceability in Complex Wire Harness Supply Chains',              'year' => '2023', 'summary' => 'A framework for end-to-end material traceability in multi-tier interconnect manufacturing.' ],
      ];
      ?>
      <div class="space-y-6">
        <?php foreach ( $papers as $paper ) : ?>
          <div class="bg-white border-2 border-gray-200 p-6 hover:border-[#FF5722] transition-colors">
            <div class="flex items-start justify-between gap-4">
              <div>
                <h3 class="text-lg font-bold text-[#003366] mb-2"><?php echo esc_html( $paper['title'] ); ?></h3>
                <p class="text-gray-600"><?php echo esc_html( $paper['summary'] ); ?></p>
              </div>
              <span class="text-sm text-gray-400 shrink-0"><?php echo esc_html( $paper['year'] ); ?></span>
            </div>
          </div>
        <?php endforeach; ?>
      </div>
    </div>
  </section>
</main>

<?php get_footer(); ?>

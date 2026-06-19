<?php
/**
 * Template Name: Products
 */
get_header(); ?>

<main id="main">
  <section class="py-20 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h1 class="text-3xl md:text-4xl font-bold text-[#003366] mb-4">Products</h1>
        <p class="text-lg text-gray-600 max-w-2xl mx-auto">Standard and custom interconnect products built to your specifications.</p>
      </div>
      <?php if ( have_posts() ) : while ( have_posts() ) : the_post(); ?>
        <div class="text-gray-600 leading-relaxed mb-12"><?php the_content(); ?></div>
      <?php endwhile; endif; ?>
      <?php
      $groups = [
        [ 'category' => 'Wire Harnesses', 'items' => [
          [ 'name' => 'Automotive Grade Harness',  'spec' => 'UL/CSA rated, -40°C to +125°C' ],
          [ 'name' => 'Military Spec Harness',      'spec' => 'MIL-DTL-27500, shielded' ],
          [ 'name' => 'Industrial Control Harness', 'spec' => 'IEC 60227, drag-chain rated' ],
        ]],
        [ 'category' => 'Cable Assemblies', 'items' => [
          [ 'name' => 'High-Flex Drag Chain Cable', 'spec' => '10M+ flex cycles guaranteed' ],
          [ 'name' => 'Overmoulded Assembly',        'spec' => 'IP67 rated, custom profiles' ],
          [ 'name' => 'Coaxial RF Assembly',         'spec' => 'Up to 18GHz, SMA/N/BNC' ],
        ]],
      ];
      ?>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
        <?php foreach ( $groups as $group ) : ?>
          <div>
            <h2 class="text-xl font-bold text-[#003366] mb-6 border-b-2 border-[#FF5722] pb-2"><?php echo esc_html( $group['category'] ); ?></h2>
            <div class="space-y-4">
              <?php foreach ( $group['items'] as $item ) : ?>
                <div class="bg-gray-50 p-4 border border-gray-200">
                  <p class="font-semibold text-[#003366]"><?php echo esc_html( $item['name'] ); ?></p>
                  <p class="text-sm text-gray-500 mt-1"><?php echo esc_html( $item['spec'] ); ?></p>
                </div>
              <?php endforeach; ?>
            </div>
          </div>
        <?php endforeach; ?>
      </div>
    </div>
  </section>
</main>

<?php get_footer(); ?>

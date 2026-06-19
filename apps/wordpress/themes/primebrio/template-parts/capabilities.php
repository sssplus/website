<section id="capabilities" class="py-20 bg-gray-50">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    <div class="text-center mb-16">
      <h2 class="text-3xl md:text-4xl font-bold text-[#003366] mb-4">Our Capabilities</h2>
      <p class="text-lg text-gray-600 max-w-2xl mx-auto">
        End-to-end manufacturing services for mission-critical interconnect solutions
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">

      <?php
      $capabilities = [
        [
          'icon' => '<svg class="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/></svg>',
          'title'       => 'Custom Wire Harnessing',
          'description' => 'Precision-engineered wire harnesses tailored to your exact specifications. From simple point-to-point connections to complex multi-branch assemblies with overmolding and shielding options.',
        ],
        [
          'icon' => '<svg class="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93l-1.41 1.41M5.34 18.66l-1.41 1.41M3 12H1M23 12h-2M19.07 19.07l-1.41-1.41M5.34 5.34L3.93 3.93M12 1v2M12 21v2"/></svg>',
          'title'       => 'Robotic Drag Chain Assembly',
          'description' => 'High-flex cable assemblies designed for continuous motion applications. Engineered for durability in automated systems, robotics, and CNC machinery with strain relief optimisation.',
        ],
        [
          'icon' => '<svg class="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="2" width="14" height="20" rx="2"/><path d="M9 7h6M9 12h6M9 17h4"/></svg>',
          'title'       => 'Electromechanical Integration',
          'description' => 'Complete box build and system integration services. We combine electrical assemblies with mechanical components, sensors, and control systems for turnkey solutions.',
        ],
      ];

      foreach ( $capabilities as $cap ) : ?>
        <div class="bg-white border-2 border-gray-200 p-8 hover:border-[#FF5722] transition-colors">
          <div class="w-16 h-16 bg-[#003366] flex items-center justify-center mb-6">
            <?php echo $cap['icon']; ?>
          </div>
          <h3 class="text-xl font-bold text-[#003366] mb-4"><?php echo esc_html( $cap['title'] ); ?></h3>
          <p class="text-gray-600 leading-relaxed"><?php echo esc_html( $cap['description'] ); ?></p>
        </div>
      <?php endforeach; ?>

    </div>
  </div>
</section>

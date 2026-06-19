<section id="quality" class="py-20 bg-white">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    <div class="text-center mb-16">
      <h2 class="text-3xl md:text-4xl font-bold text-[#003366] mb-4">Quality Assurance</h2>
      <p class="text-lg text-gray-600 max-w-2xl mx-auto">
        Uncompromising quality standards backed by rigorous testing and certification
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">

      <?php
      $standards = [
        [
          'icon' => '<svg class="w-12 h-12 text-[#FF5722]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
          'title'       => 'Built to IPC/WHMA-A-620 Standards',
          'description' => 'All assemblies manufactured in strict compliance with IPC/WHMA-A-620 workmanship standards for cable and wire harness assemblies.',
        ],
        [
          'icon' => '<svg class="w-12 h-12 text-[#FF5722]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
          'title'       => 'RoHS Compliant Material Sourcing',
          'description' => 'Environmentally responsible manufacturing with RoHS-compliant materials. Full traceability and documentation for all components.',
        ],
        [
          'icon' => '<svg class="w-12 h-12 text-[#FF5722]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>',
          'title'       => 'Designed for JSS-51034 Applications',
          'description' => 'Engineering expertise in high-reliability applications meeting JSS-51034 space-level requirements and military-grade specifications.',
        ],
      ];

      foreach ( $standards as $std ) : ?>
        <div class="border-l-4 border-[#FF5722] bg-gray-50 p-8">
          <div class="flex items-start gap-4">
            <div class="flex-shrink-0"><?php echo $std['icon']; ?></div>
            <div>
              <h3 class="text-lg font-bold text-[#003366] mb-3"><?php echo esc_html( $std['title'] ); ?></h3>
              <p class="text-gray-600 leading-relaxed"><?php echo esc_html( $std['description'] ); ?></p>
            </div>
          </div>
        </div>
      <?php endforeach; ?>

    </div>
  </div>
</section>

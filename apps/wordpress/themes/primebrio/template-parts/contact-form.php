<section id="inquiry" class="py-20 bg-gray-50">
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

    <div class="text-center mb-12">
      <h2 class="text-3xl md:text-4xl font-bold text-[#003366] mb-4">Request Engineering Quote</h2>
      <p class="text-lg text-gray-600">
        Submit your engineering drawings and project specifications for a detailed RFQ response
      </p>
    </div>

    <div class="bg-white border-2 border-gray-200 p-8 md:p-12">

      <!-- JS populates this notice div -->
      <div id="form-notice" class="form-notice" style="display:none"></div>

      <form id="primebrio-contact-form" novalidate>
        <?php wp_nonce_field( 'primebrio_contact_nonce', '_wpnonce', true, true ); ?>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div class="space-y-1">
            <label for="companyName" class="block text-sm font-semibold text-[#003366]">Company Name <span aria-hidden="true">*</span></label>
            <input type="text" id="companyName" name="companyName" required
              class="w-full h-10 rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#003366] focus:border-[#003366]">
          </div>
          <div class="space-y-1">
            <label for="contactName" class="block text-sm font-semibold text-[#003366]">Contact Name <span aria-hidden="true">*</span></label>
            <input type="text" id="contactName" name="contactName" required
              class="w-full h-10 rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#003366] focus:border-[#003366]">
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div class="space-y-1">
            <label for="email" class="block text-sm font-semibold text-[#003366]">Email Address <span aria-hidden="true">*</span></label>
            <input type="email" id="email" name="email" required
              class="w-full h-10 rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#003366] focus:border-[#003366]">
          </div>
          <div class="space-y-1">
            <label for="phone" class="block text-sm font-semibold text-[#003366]">Phone Number</label>
            <input type="tel" id="phone" name="phone"
              class="w-full h-10 rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#003366] focus:border-[#003366]">
          </div>
        </div>

        <div class="space-y-1 mb-6">
          <label for="projectDetails" class="block text-sm font-semibold text-[#003366]">Project Details &amp; Specifications <span aria-hidden="true">*</span></label>
          <textarea id="projectDetails" name="projectDetails" rows="6" required
            placeholder="Please provide details about your project requirements, quantities, timeline, and any specific standards or certifications needed..."
            class="w-full min-h-[120px] rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#003366] focus:border-[#003366] resize-y"></textarea>
        </div>

        <div class="pt-2">
          <button type="submit"
            class="inline-flex items-center bg-[#FF5722] hover:bg-[#E64A19] text-white font-semibold px-8 py-3 text-base transition-colors disabled:opacity-60">
            <svg xmlns="http://www.w3.org/2000/svg" class="inline w-5 h-5 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </svg>
            Submit RFQ
          </button>
        </div>
      </form>
    </div>
  </div>
</section>

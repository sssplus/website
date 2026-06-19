import React from 'react';

const AboutPage = () => {
  return (
    <section className='py-20 bg-white'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center mb-16'>
          <h2 className='text-3xl md:text-4xl font-bold text-[#003366] mb-4'>About Primebrio Industries</h2>
          <p className='text-lg text-gray-600 max-w-2xl mx-auto'>
            A trusted manufacturer of precision cable assemblies and wire harnesses based in Ahmedabad, India.
          </p>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-12 items-center'>
          <div>
            <h3 className='text-2xl font-bold text-[#003366] mb-4'>Our Story</h3>
            <p className='text-gray-600 leading-relaxed mb-4'>
              Primebrio Industries Pvt Ltd was founded with a commitment to delivering precision interconnect solutions that meet the most demanding industrial specifications.
            </p>
            <p className='text-gray-600 leading-relaxed'>
              With expertise spanning custom wire harnessing, robotic drag chain assembly, and electromechanical integration, we serve clients across aerospace, defence, and industrial automation sectors.
            </p>
          </div>
          <div className='bg-gray-50 p-8 border-l-4 border-[#FF5722]'>
            <h3 className='text-xl font-bold text-[#003366] mb-4'>Our Mission</h3>
            <p className='text-gray-600 leading-relaxed'>
              To deliver reliable, high-quality interconnect solutions that power the next generation of industrial and defence systems, built to the highest standards of workmanship and traceability.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;

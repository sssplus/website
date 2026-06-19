import React from 'react';

const products = [
  {
    category: 'Wire Harnesses',
    items: [
      { name: 'Automotive Grade Harness', spec: 'UL/CSA rated, -40°C to +125°C' },
      { name: 'Military Spec Harness', spec: 'MIL-DTL-27500, shielded' },
      { name: 'Industrial Control Harness', spec: 'IEC 60227, drag-chain rated' },
    ]
  },
  {
    category: 'Cable Assemblies',
    items: [
      { name: 'High-Flex Drag Chain Cable', spec: '10M+ flex cycles guaranteed' },
      { name: 'Overmoulded Assembly', spec: 'IP67 rated, custom profiles' },
      { name: 'Coaxial RF Assembly', spec: 'Up to 18GHz, SMA/N/BNC' },
    ]
  }
];

const ProductsPage = () => {
  return (
    <section className='py-20 bg-white'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center mb-16'>
          <h2 className='text-3xl md:text-4xl font-bold text-[#003366] mb-4'>Products</h2>
          <p className='text-lg text-gray-600 max-w-2xl mx-auto'>
            Standard and custom interconnect products built to your specifications.
          </p>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-10'>
          {products.map((group, i) => (
            <div key={i}>
              <h3 className='text-xl font-bold text-[#003366] mb-6 border-b-2 border-[#FF5722] pb-2'>{group.category}</h3>
              <div className='space-y-4'>
                {group.items.map((item, j) => (
                  <div key={j} className='bg-gray-50 p-4 border border-gray-200'>
                    <p className='font-semibold text-[#003366]'>{item.name}</p>
                    <p className='text-sm text-gray-500 mt-1'>{item.spec}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsPage;

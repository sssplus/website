import React from 'react';
import { Button } from '@/components/ui/button';

const CareersPage = () => {
  const openings = [
    {
      title: 'Cable Assembly Technician',
      type: 'Full-time',
      location: 'Ahmedabad, India',
      description: 'Assemble and test cable harnesses to IPC/WHMA-A-620 standards.'
    },
    {
      title: 'Quality Inspector',
      type: 'Full-time',
      location: 'Ahmedabad, India',
      description: 'Inspect and verify cable assemblies for compliance with customer specifications.'
    },
    {
      title: 'Process Engineer',
      type: 'Full-time',
      location: 'Ahmedabad, India',
      description: 'Develop and optimise manufacturing processes for wire harness production.'
    }
  ];

  return (
    <section className='py-20 bg-gray-50'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center mb-16'>
          <h2 className='text-3xl md:text-4xl font-bold text-[#003366] mb-4'>Careers</h2>
          <p className='text-lg text-gray-600 max-w-2xl mx-auto'>
            Join our team and help build precision interconnect solutions for industries that matter.
          </p>
        </div>
        <div className='space-y-6'>
          {openings.map((job, index) => (
            <div key={index} className='bg-white border-2 border-gray-200 p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4'>
              <div>
                <h3 className='text-lg font-bold text-[#003366]'>{job.title}</h3>
                <p className='text-sm text-gray-500 mt-1'>{job.type} &bull; {job.location}</p>
                <p className='text-gray-600 mt-2'>{job.description}</p>
              </div>
              <Button className='bg-[#FF5722] hover:bg-[#E64A19] text-white shrink-0'>
                Apply Now
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CareersPage;

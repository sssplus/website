import React from 'react';

const papers = [
  {
    title: 'Reliability of High-Flex Cable Assemblies in Robotic Drag Chain Applications',
    summary: 'An analysis of failure modes and design strategies for continuous-flex cable applications in industrial automation.',
    year: '2024'
  },
  {
    title: 'IPC/WHMA-A-620 Compliance in Defence Interconnect Manufacturing',
    summary: 'Best practices for maintaining workmanship standards in small-batch defence cable assembly production.',
    year: '2023'
  },
  {
    title: 'RoHS Material Traceability in Complex Wire Harness Supply Chains',
    summary: 'A framework for end-to-end material traceability in multi-tier interconnect manufacturing.',
    year: '2023'
  }
];

const ResearchPage = () => {
  return (
    <section className='py-20 bg-gray-50'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center mb-16'>
          <h2 className='text-3xl md:text-4xl font-bold text-[#003366] mb-4'>Research &amp; Insights</h2>
          <p className='text-lg text-gray-600 max-w-2xl mx-auto'>
            Technical papers and industry insights from our engineering team.
          </p>
        </div>
        <div className='space-y-6'>
          {papers.map((paper, index) => (
            <div key={index} className='bg-white border-2 border-gray-200 p-6 hover:border-[#FF5722] transition-colors'>
              <div className='flex items-start justify-between gap-4'>
                <div>
                  <h3 className='text-lg font-bold text-[#003366] mb-2'>{paper.title}</h3>
                  <p className='text-gray-600'>{paper.summary}</p>
                </div>
                <span className='text-sm text-gray-400 shrink-0'>{paper.year}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResearchPage;

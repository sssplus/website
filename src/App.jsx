import React from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import Capabilities from '@/components/Capabilities';
import QualityAssurance from '@/components/QualityAssurance';
import InquiryForm from '@/components/InquiryForm';
import Footer from '@/components/Footer';
import { Toaster } from '@/components/ui/toaster';

function App() {
  return (
    <div className='min-h-screen bg-white'>
      <Header />
      <main>
        <Hero />
        <Stats />
        <Capabilities />
        <QualityAssurance />
        <InquiryForm />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}

export default App;

import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import { Toaster } from '@/components/ui/toaster';
import HomePage from '@/pages/HomePage';
import CapabilitiesPage from '@/pages/CapabilitiesPage';
import QualityPage from '@/pages/QualityPage';
import ContactPage from '@/pages/ContactPage';

function App() {
  return (
    <>
      <Helmet>
        <title>Primebrio Industries - Custom Wire Harness &amp; Cable Assembly Manufacturer</title>
        <meta name='description' content='Precision interconnect solutions from prototype to production. Custom wire harnessing, robotic drag chain assembly, and electromechanical integration built to IPC/WHMA-A-620 standards in Ahmedabad, India.' />
      </Helmet>
      <div className='min-h-screen bg-white'>
        <Header />
        <main>
          <HomePage />
          <CapabilitiesPage />
          <QualityPage />
          <ContactPage />
        </main>
        <Footer />
        <Toaster />
        <ScrollToTop />
      </div>
    </>
  );
}

export default App;

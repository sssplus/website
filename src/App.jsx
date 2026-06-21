import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from '@/components/Layout';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Capabilities from '@/pages/Capabilities';
import Quality from '@/pages/Quality';
import Industries from '@/pages/Industries';
import Solutions from '@/pages/Solutions';
import RequestQuote from '@/pages/RequestQuote';
import Contact from '@/pages/Contact';
import NotFound from '@/pages/NotFound';
import { Toaster } from '@/components/ui/toaster';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/capabilities' element={<Capabilities />} />
          <Route path='/quality' element={<Quality />} />
          <Route path='/industries' element={<Industries />} />
          <Route path='/solutions' element={<Solutions />} />
          <Route path='/rfq' element={<RequestQuote />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='*' element={<NotFound />} />
        </Route>
      </Routes>
      <Toaster />
    </BrowserRouter>
  );
}

export default App;

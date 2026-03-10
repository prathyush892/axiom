import React, { useEffect } from 'react';
import './styles/global.css';
import { useCursor, useScrollReveal } from './hooks/useAnimations';

import Navbar       from './components/Navbar/Navbar';
import Hero         from './components/Hero/Hero';
import Marquee      from './components/Marquee/Marquee';
import Work         from './components/Work/Work';
import Services     from './components/Services/Services';
import Process      from './components/Process/Process';
import Testimonials from './components/Testimonials/Testimonials';
import Contact      from './components/Contact/Contact';
import Footer       from './components/Footer/Footer';

export default function App() {
  useCursor();
  useScrollReveal();

  return (
    <>
      {/* Custom cursor */}
      <div className="cursor-dot" />
      <div className="cursor-ring" />

      <Navbar />
      <Hero />
      <Marquee />
      <Work />
      <Services />
      <Process />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}

import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Process from './components/Process';
import WhyUs from './components/WhyUs';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppBtn from './components/WhatsAppBtn';

const App: React.FC = () => {
  return (
    <div className="font-sans text-slate-800 bg-brand-navy selection:bg-brand-orange selection:text-white">
      <Header />
      <main className="w-full relative">
        {/* Hero is sticky inside main */}
        <Hero />
        
        {/* This wrapper slides over the sticky Hero */}
        <div className="relative z-10 bg-white shadow-2xl rounded-t-[2.5rem]">
          <Services />
          <About />
          <Process />
          <WhyUs />
          <Portfolio />
          <Testimonials />
          <Contact />
          <Footer />
        </div>
      </main>
      <WhatsAppBtn />
    </div>
  );
};

export default App;
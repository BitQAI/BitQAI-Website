import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Timeline } from './components/Timeline';
import { Solutions } from './components/Solutions';
import { CaseStudies } from './components/CaseStudies';
import { Process } from './components/Process';
import { Partners } from './components/Partners';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { WeChatWidget } from './components/WeChatWidget';
import { AllProductsModal } from './components/AllProductsModal';

export default function App() {
  const [showAllProducts, setShowAllProducts] = useState(false);

  return (
    <div className="bg-white min-h-screen">
      <Header />
      <main>
        <Hero />
        <Projects onExploreAll={() => setShowAllProducts(true)} />
        <Timeline />
        <Process />
        {/* <Solutions /> */}
        {/* <CaseStudies /> */}
        <About />
        <Contact />
        <Partners />
      </main>
      <Footer />
      <WeChatWidget />
      <AllProductsModal isOpen={showAllProducts} onClose={() => setShowAllProducts(false)} />
    </div>
  );
}

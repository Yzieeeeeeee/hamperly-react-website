import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from './components/Header';
import HeroVideo1 from './components/HeroVideo1';
import WhatIsApp from './components/WhatIsApp';
import CustomizationVideo2 from './components/CustomizationVideo2';
import WhyChooseUs from './components/WhyChooseUs';
import CustomerReviews from './components/CustomerReviews';
import DeliveryVideo3 from './components/DeliveryVideo3';
import DownloadCTA from './components/DownloadCTA';
import MinimalFooter from './components/MinimalFooter';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Bulletproof ResizeObserver to refresh GSAP ScrollTrigger on any layout reflow
    // This handles late-loading fonts, images, and content resizing, preventing overlapping sections.
    const resizeObserver = new ResizeObserver(() => {
      ScrollTrigger.refresh();
    });
    
    resizeObserver.observe(document.body);
    
    // Also keep the window resize listener as a fallback
    window.addEventListener('resize', () => ScrollTrigger.refresh());
    
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', () => ScrollTrigger.refresh());
    };
  }, []);

  return (
    <div className="app">
      <Header />
      <HeroVideo1 />
      <WhatIsApp />
      <CustomizationVideo2 />
      <WhyChooseUs />
      <CustomerReviews />
      <DeliveryVideo3 />
      <DownloadCTA />
      <MinimalFooter />
    </div>
  );
}

export default App;

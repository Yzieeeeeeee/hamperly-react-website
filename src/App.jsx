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
    let resizeTimeout;
    
    // Throttled/Debounced layout refreshes to prevent layout thrashing and scrolling lag
    const refreshScrollTriggers = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 150);
    };

    const resizeObserver = new ResizeObserver(refreshScrollTriggers);
    resizeObserver.observe(document.body);
    
    window.addEventListener('resize', refreshScrollTriggers);
    
    return () => {
      clearTimeout(resizeTimeout);
      resizeObserver.disconnect();
      window.removeEventListener('resize', refreshScrollTriggers);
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

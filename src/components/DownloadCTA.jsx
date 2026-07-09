import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Apple, Play, Gift } from 'lucide-react';
import './DownloadCTA.css';

// Simple magnetic button component
const MagneticButton = ({ children, className }) => {
  const buttonRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = buttonRef.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.2, y: middleY * 0.2 });
  };

  const reset = () => setPosition({ x: 0, y: 0 });

  return (
    <motion.button
      ref={buttonRef}
      className={className}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
    >
      {children}
    </motion.button>
  );
};

const DownloadCTA = () => {
  return (
    <section className="download-cta" id="download">
      <div className="download-cta__background"></div>
      
      <div className="container download-cta__inner">
        <motion.div 
          className="download-cta__content"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="download-cta__title">Start Creating Beautiful Gifts Today</h2>
          <p className="download-cta__subtitle">
            Download the Hamperly app and curate your first premium gift hamper in minutes.
          </p>
          
          <div className="download-cta__actions">
            <MagneticButton className="btn btn-primary btn-lg download-cta__btn">
              <Play size={20} fill="currentColor" /> Download on Google Play
            </MagneticButton>
            
            <MagneticButton className="btn btn-glass btn-lg download-cta__btn download-cta__btn--apple">
              <Apple size={20} /> Coming Soon to App Store
            </MagneticButton>
          </div>
        </motion.div>

        {/* Premium Phone Mockup */}
        <motion.div 
          className="download-cta__mockup-wrapper"
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, type: "spring" }}
        >
          <motion.div 
            className="phone-mockup"
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="phone-mockup__notch"></div>
            <div className="phone-mockup__screen">
              {/* Abstract App UI representation */}
              <div className="app-ui__header">
                <Gift size={24} color="#C9A227" />
                <span>Hamperly</span>
              </div>
              <div className="app-ui__hero"></div>
              <div className="app-ui__grid">
                <div className="app-ui__card"></div>
                <div className="app-ui__card"></div>
                <div className="app-ui__card"></div>
                <div className="app-ui__card"></div>
              </div>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default DownloadCTA;

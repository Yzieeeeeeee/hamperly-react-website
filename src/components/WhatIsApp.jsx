import React from 'react';
import { motion } from 'framer-motion';
import { Gift, ShieldCheck, Truck, Package, Heart, Search, CheckCircle } from 'lucide-react';
import './WhatIsApp.css';

const features = [
  { icon: <Heart />, text: "Personalized gift hampers" },
  { icon: <Search />, text: "Choose from hundreds of premium gifts" },
  { icon: <Gift />, text: "Customize every item" },
  { icon: <ShieldCheck />, text: "Secure ordering" },
  { icon: <Truck />, text: "Fast delivery" },
  { icon: <Package />, text: "Beautiful packaging" },
  { icon: <CheckCircle />, text: "Real-time order tracking" }
];

const WhatIsApp = () => {
  return (
    <section className="what-is-app" id="about">
      <div className="container what-is-app__inner">
        
        {/* Left Column - Visual */}
        <motion.div 
          className="what-is-app__visual"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="what-is-app__glass-card">
            <motion.div 
              className="what-is-app__icon-wrapper"
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <Gift size={80} strokeWidth={1} />
            </motion.div>
            <div className="what-is-app__glow"></div>
          </div>
        </motion.div>

        {/* Right Column - Content */}
        <div className="what-is-app__content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-tag">About Hamperly</span>
            <h2 className="section-title">The New Standard of Gifting</h2>
            <p className="section-subtitle">
              Hamperly takes the stress out of gifting by providing a seamless, premium mobile experience to curate, customize, and deliver stunning hampers.
            </p>
          </motion.div>

          <div className="what-is-app__features">
            {features.map((item, index) => (
              <motion.div 
                key={index}
                className="what-is-app__feature-item"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
                whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.8)" }}
              >
                <div className="feature-item__icon">{item.icon}</div>
                <span className="feature-item__text">{item.text}</span>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default WhatIsApp;

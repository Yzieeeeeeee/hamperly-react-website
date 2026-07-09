import React from 'react';
import { motion } from 'framer-motion';
import { Star, Zap, Settings, CreditCard, Shield, Package } from 'lucide-react';
import './WhyChooseUs.css';

const reasons = [
  { icon: <Star />, title: "Premium Quality", desc: "Hand-picked luxury items sourced globally." },
  { icon: <Zap />, title: "Fast Delivery", desc: "Same-day or scheduled delivery at your convenience." },
  { icon: <Settings />, title: "100% Customizable", desc: "Build your hamper exactly how you envision it." },
  { icon: <CreditCard />, title: "Affordable Pricing", desc: "Luxury experiences tailored to every budget." },
  { icon: <Shield />, title: "Secure Payments", desc: "Bank-grade encryption for all transactions." },
  { icon: <Package />, title: "Beautiful Packaging", desc: "Unboxing experiences that feel like magic." }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
};

const WhyChooseUs = () => {
  return (
    <section className="why-choose-us" id="features">
      <div className="container">
        
        <div className="why-choose-us__header">
          <motion.span 
            className="section-tag"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            Features
          </motion.span>
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
          >
            Why Choose Hamperly
          </motion.h2>
        </div>

        <motion.div 
          className="why-choose-us__grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {reasons.map((reason, index) => (
            <motion.div 
              key={index}
              className="why-card"
              variants={itemVariants}
              whileHover={{ 
                y: -10, 
                boxShadow: "0 25px 50px rgba(0,0,0,0.06)",
                backgroundColor: "rgba(255,255,255,0.9)"
              }}
            >
              <div className="why-card__icon">
                {reason.icon}
              </div>
              <h3 className="why-card__title">{reason.title}</h3>
              <p className="why-card__desc">{reason.desc}</p>
            </motion.div>
          ))}
        </motion.div>
        
      </div>
    </section>
  );
};

export default WhyChooseUs;

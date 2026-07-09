import React from 'react';
import './Showcase.css';

const steps = [
  {
    num: '01',
    title: 'Choose a Collection',
    desc: 'Select from curated themes like Birthday, Wedding, Corporate, or build from scratch.',
    emoji: '🎯'
  },
  {
    num: '02',
    title: 'Personalize It',
    desc: 'Add a heartfelt message, select premium wrapping, and preview the final look in real-time.',
    emoji: '✨'
  },
  {
    num: '03',
    title: 'Track & Delight',
    desc: 'Get real-time updates from dispatch to the magical unboxing moment at their doorstep.',
    emoji: '🚀'
  }
];

const Showcase = () => {
  return (
    <section id="how-it-works" className="showcase">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-tag">How It Works</span>
          <h2 className="section-title">Gifting Made Effortless</h2>
          <p className="section-desc">
            Three simple steps to create and send the perfect gift hamper to anyone, anywhere.
          </p>
        </div>

        <div className="showcase__steps">
          {steps.map((step, i) => (
            <div className="showcase__step" key={i}>
              <div className="showcase__step-emoji">{step.emoji}</div>
              <div className="showcase__step-num">{step.num}</div>
              <h3 className="showcase__step-title">{step.title}</h3>
              <p className="showcase__step-desc">{step.desc}</p>
              {i < steps.length - 1 && <div className="showcase__connector"></div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Showcase;

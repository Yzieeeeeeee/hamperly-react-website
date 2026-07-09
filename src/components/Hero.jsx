import React, { useEffect, useRef } from 'react';
import { Download, Sparkles } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!heroRef.current) return;
      const scrollY = window.scrollY;
      const parallaxElements = heroRef.current.querySelectorAll('.hero__float');
      parallaxElements.forEach((el, i) => {
        const speed = 0.15 + (i * 0.05);
        el.style.transform = `translateY(${scrollY * speed}px)`;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="home" className="hero" ref={heroRef}>
      {/* Background Gradient Orbs */}
      <div className="hero__bg">
        <div className="hero__orb hero__orb--rose"></div>
        <div className="hero__orb hero__orb--lavender"></div>
        <div className="hero__orb hero__orb--gold"></div>
      </div>

      {/* Floating Elements */}
      <div className="hero__float hero__float--1">🎁</div>
      <div className="hero__float hero__float--2">🌸</div>
      <div className="hero__float hero__float--3">🍫</div>
      <div className="hero__float hero__float--4">💐</div>
      <div className="hero__float hero__float--5">🎀</div>
      <div className="hero__float hero__float--6">✨</div>

      <div className="container hero__inner">
        {/* Left Content */}
        <div className="hero__content">
          <div className="hero__badge animate-fade-in">
            <Sparkles size={14} />
            <span>#1 Gift Hamper App</span>
          </div>

          <h1 className="hero__title animate-fade-in" style={{ animationDelay: '0.15s' }}>
            Create Beautiful<br />
            Gift Hampers for<br />
            <span className="hero__title-accent">Every Occasion</span>
          </h1>

          <p className="hero__subtitle animate-fade-in" style={{ animationDelay: '0.3s' }}>
            Choose from expertly curated hampers or build your own personalized gift hamper 
            with chocolates, flowers, perfumes, cakes, teddy bears, greeting cards, and much more.
          </p>

          <div className="hero__buttons animate-fade-in" style={{ animationDelay: '0.45s' }}>
            <a href="#download" className="btn btn-primary btn-lg hero__btn">
              <Download size={20} />
              Download App
            </a>
            <a href="#download" className="btn btn-gold btn-lg hero__btn">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
              </svg>
              Get it on Google Play
            </a>
          </div>

          <div className="hero__stats animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <div className="hero__stat">
              <span className="hero__stat-number">50K+</span>
              <span className="hero__stat-label">Happy Users</span>
            </div>
            <div className="hero__stat-divider"></div>
            <div className="hero__stat">
              <span className="hero__stat-number">4.9</span>
              <span className="hero__stat-label">App Rating</span>
            </div>
            <div className="hero__stat-divider"></div>
            <div className="hero__stat">
              <span className="hero__stat-number">200+</span>
              <span className="hero__stat-label">Hamper Designs</span>
            </div>
          </div>
        </div>

        {/* Right — Phone Mockup */}
        <div className="hero__mockup animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <div className="hero__phone">
            <div className="hero__phone-notch"></div>
            <div className="hero__phone-screen">
              {/* Simulated app screen */}
              <div className="phone-app">
                <div className="phone-app__header">
                  <span className="phone-app__greeting">Good Morning 👋</span>
                  <span className="phone-app__name">Find the perfect gift</span>
                </div>
                <div className="phone-app__search">
                  <span>🔍 Search hampers...</span>
                </div>
                <div className="phone-app__categories">
                  <div className="phone-cat" style={{ background: 'linear-gradient(135deg, #F5C7CF, #f8a4b3)' }}>🎂<br /><small>Birthday</small></div>
                  <div className="phone-cat" style={{ background: 'linear-gradient(135deg, #DCC6F0, #c9a5e8)' }}>💍<br /><small>Wedding</small></div>
                  <div className="phone-cat" style={{ background: 'linear-gradient(135deg, #C9A227, #E8C547)' }}>🎄<br /><small>Festival</small></div>
                  <div className="phone-cat" style={{ background: 'linear-gradient(135deg, #a8e6cf, #7dd3b0)' }}>💼<br /><small>Corporate</small></div>
                </div>
                <div className="phone-app__featured">
                  <span className="phone-app__featured-title">Popular Hampers</span>
                  <div className="phone-card">
                    <div className="phone-card__img" style={{ background: 'linear-gradient(135deg, #F5C7CF, #DCC6F0)' }}>🎁</div>
                    <div className="phone-card__info">
                      <span className="phone-card__name">Royal Gift Box</span>
                      <span className="phone-card__price">₹2,499</span>
                    </div>
                  </div>
                  <div className="phone-card">
                    <div className="phone-card__img" style={{ background: 'linear-gradient(135deg, #DCC6F0, #C9A227)' }}>🌹</div>
                    <div className="phone-card__info">
                      <span className="phone-card__name">Rose & Chocolate</span>
                      <span className="phone-card__price">₹1,799</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Glow behind phone */}
          <div className="hero__phone-glow"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

import React, { useEffect, useRef } from 'react';
import { Apple, Play } from 'lucide-react';
import gsap from 'gsap';
import './CinematicHero.css';

const CinematicHero = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    // Simple fade in for the hero elements on load
    const elements = containerRef.current.children;
    gsap.fromTo(
      elements,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: "power3.out" }
    );
  }, []);

  return (
    <section className="cinematic-hero">
      <div className="cinematic-hero__content-container" ref={containerRef}>
        <span className="cinematic-hero__tag">Premium Quality</span>
        
        <h1 className="cinematic-hero__headline">
          Create Beautiful<br/>Gift Hampers
        </h1>
        
        <p className="cinematic-hero__desc">
          Choose from fine chocolates, exotic flowers, luxury perfumes, artisanal cakes, 
          and premium packaging to make every gift unforgettable.
        </p>
        
        <div className="cinematic-hero__actions">
          <button className="cinematic-hero__btn cinematic-hero__btn--primary">
            <Apple size={20} />
            Download App
          </button>
          <button className="cinematic-hero__btn cinematic-hero__btn--secondary">
            <Play size={20} fill="currentColor" />
            Google Play
          </button>
        </div>
      </div>
      
      {/* Scroll Hint */}
      <div className="cinematic-hero__scroll-hint">
        <div className="cinematic-hero__mouse">
          <div className="cinematic-hero__wheel"></div>
        </div>
        Scroll to explore
      </div>
    </section>
  );
};

export default CinematicHero;

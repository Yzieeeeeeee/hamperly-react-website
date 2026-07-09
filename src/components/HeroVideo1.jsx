import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Apple, Play, ChevronDown } from 'lucide-react';
import './HeroVideo1.css';

gsap.registerPlugin(ScrollTrigger);

const HeroVideo1 = () => {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const contentRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    
    const setupScrollTrigger = () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=400%', 
          scrub: 0.5, 
          pin: true,
          invalidateOnRefresh: true, // Crucial: recalculates function-based tweens on refresh
        },
      });

      tl.fromTo(video, 
        { currentTime: 0 }, 
        { 
          currentTime: () => video.duration || 5, // Evaluated dynamically on layout refresh
          duration: 1, 
          ease: "none" 
        },
        0
      );

      tl.to(contentRef.current, {
        opacity: 0,
        y: -50,
        duration: 0.3,
        ease: "power1.out"
      }, 0); 
    };

    // Create trigger synchronously so it stays in exact DOM order with other sections
    setupScrollTrigger();
    
    // If metadata loads later, we can optionally refresh, but the trigger itself holds the layout space
    const handleMetadata = () => {
      ScrollTrigger.refresh();
    };
    video.addEventListener('loadedmetadata', handleMetadata);

    return () => {
      ScrollTrigger.getAll().forEach(t => {
        if(t.trigger === sectionRef.current) t.kill();
      });
      if (video) video.removeEventListener('loadedmetadata', setupScrollTrigger);
    };
  }, []);

  return (
    <section className="hero-video-1" ref={sectionRef}>
      <div className="hero-video-1__container" ref={containerRef}>
        <video
          ref={videoRef}
          className="hero-video-1__media"
          muted
          playsInline
          preload="auto"
        >
          <source
            src="/video/Luxury_gift_hamper_reveal_1080p_202607061818.mp4"
            type="video/mp4"
          />
        </video>
        
        {/* Subtle Dark Gradient Overlay */}
        <div className="hero-video-1__overlay"></div>

        <div className="hero-video-1__content" ref={contentRef}>
          <h1 className="hero-video-1__title">
            Create Beautiful Memories with Personalized Gift Hampers
          </h1>
          <p className="hero-video-1__subtitle">
            Customize premium gift hampers for birthdays, anniversaries, weddings, baby showers, corporate gifting, and every special moment.
          </p>
          <div className="hero-video-1__actions">
            <button className="btn btn-primary btn-lg">
              <Play size={20} fill="currentColor" /> Download on Google Play
            </button>
            <button className="btn btn-glass btn-lg">
              Learn More
            </button>
          </div>
        </div>

        <div className="hero-video-1__scroll-indicator">
          <ChevronDown size={32} />
        </div>
      </div>
    </section>
  );
};

export default HeroVideo1;

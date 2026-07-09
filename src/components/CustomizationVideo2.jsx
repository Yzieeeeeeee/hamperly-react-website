import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './CustomizationVideo2.css';

gsap.registerPlugin(ScrollTrigger);

const CustomizationVideo2 = () => {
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
    <section className="customization-video-2" ref={sectionRef}>
      <div className="customization-video-2__container" ref={containerRef}>
        <video
          ref={videoRef}
          className="customization-video-2__media"
          muted
          playsInline
          preload="auto"
        >
          <source
            src="/video/Initial_Scene_-_2026-07-06_202607061859_2.mp4"
            type="video/mp4"
          />
        </video>
        
        <div className="customization-video-2__overlay"></div>

        <div className="customization-video-2__content" ref={contentRef}>
          <h2 className="customization-video-2__title">
            Endless Customization
          </h2>
          <p className="customization-video-2__subtitle">
            Build your dream hamper item by item with premium chocolates, fresh flowers, and luxury perfumes.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CustomizationVideo2;

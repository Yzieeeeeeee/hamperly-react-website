import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './DeliveryVideo3.css';

gsap.registerPlugin(ScrollTrigger);

const DeliveryVideo3 = () => {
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
    <section className="delivery-video-3" ref={sectionRef}>
      <div className="delivery-video-3__container" ref={containerRef}>
        <video
          ref={videoRef}
          className="delivery-video-3__media"
          muted
          playsInline
          preload="auto"
        >
          <source
            src="/video/Initial_Scene_-_2026-07-06_202607061859_3.mp4"
            type="video/mp4"
          />
        </video>
        
        <div className="delivery-video-3__overlay"></div>

        <div className="delivery-video-3__content" ref={contentRef}>
          <h2 className="delivery-video-3__title">
            The Delivery Experience
          </h2>
          <p className="delivery-video-3__subtitle">
            From our expert curations straight to your loved ones' hands, perfectly packaged and always on time.
          </p>
        </div>
      </div>
    </section>
  );
};

export default DeliveryVideo3;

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
    if (!video) return;

    let targetTime = 0;
    let frameId;

    // High performance video seek rendering loop (throttles seeks to avoid blocking main thread)
    const updateVideoTime = () => {
      if (video.duration && !video.seeking) {
        const diff = targetTime - video.currentTime;
        if (Math.abs(diff) > 0.04) {
          video.currentTime = targetTime;
        }
      }
      frameId = requestAnimationFrame(updateVideoTime);
    };

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=200%', // Optimized pin scroll height (less fatiguing)
        scrub: 0.5,
        pin: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (video.duration) {
            targetTime = self.progress * video.duration;
          }
        }
      },
    });

    tl.to(contentRef.current, {
      opacity: 0,
      y: -50,
      duration: 0.3,
      ease: "power1.out"
    }, 0);

    frameId = requestAnimationFrame(updateVideoTime);
    
    const handleMetadata = () => {
      ScrollTrigger.refresh();
    };
    video.addEventListener('loadedmetadata', handleMetadata);

    return () => {
      cancelAnimationFrame(frameId);
      tl.scrollTrigger?.kill();
      tl.kill();
      if (video) video.removeEventListener('loadedmetadata', handleMetadata);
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

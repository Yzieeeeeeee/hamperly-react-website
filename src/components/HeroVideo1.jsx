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

import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './VideoBackground.css';

gsap.registerPlugin(ScrollTrigger);

const VideoBackground = () => {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    
    const setupScrollTrigger = () => {
      ScrollTrigger.create({
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.5, // 0.5s delay for smooth scrubbing
        onUpdate: (self) => {
          if (video && video.duration) {
            requestAnimationFrame(() => {
              video.currentTime = video.duration * self.progress;
            });
          }
        },
      });
    };

    if (video.readyState >= 1) {
      setupScrollTrigger();
    } else {
      video.addEventListener('loadedmetadata', setupScrollTrigger);
    }

    return () => {
      // Cleanup specifically the body scroll triggers
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === document.body) t.kill();
      });
      if (video) {
        video.removeEventListener('loadedmetadata', setupScrollTrigger);
      }
    };
  }, []);

  return (
    <div className="video-background">
      <video
        ref={videoRef}
        className="video-background__media"
        muted
        playsInline
        preload="auto"
      >
        <source
          src="/video/Luxury_gift_hamper_reveal_1080p_202607061818.mp4"
          type="video/mp4"
        />
      </video>
      <div className="video-background__overlay"></div>
    </div>
  );
};

export default VideoBackground;

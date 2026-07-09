import React, { useRef, useEffect, useState } from 'react';
import './ScrollVideo.css';

const ScrollVideo = () => {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      title: 'Curate',
      subtitle: 'Handpick from 500+ premium products',
      description: 'Chocolates, flowers, perfumes, cakes, and more — all in one place.'
    },
    {
      title: 'Personalize',
      subtitle: 'Make every gift uniquely yours',
      description: 'Custom messages, premium packaging, and beautiful greeting cards.'
    },
    {
      title: 'Deliver',
      subtitle: 'Same-day delivery, right to their door',
      description: 'Real-time tracking from our fulfillment center to the magical unboxing moment.'
    },
    {
      title: 'Delight',
      subtitle: 'Create memories that last forever',
      description: 'Every hamper is a story of love, care, and thoughtfulness.'
    }
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const rect = section.getBoundingClientRect();
          const sectionHeight = section.offsetHeight - window.innerHeight;
          const scrolled = -rect.top;
          const progress = Math.max(0, Math.min(1, scrolled / sectionHeight));

          // Sync video playback to scroll position
          if (video.duration && isFinite(video.duration)) {
            video.currentTime = progress * video.duration;
          }

          // Determine which slide to show based on scroll progress
          const slideIndex = Math.min(
            slides.length - 1,
            Math.floor(progress * slides.length)
          );
          setActiveSlide(slideIndex);

          ticking = false;
        });
        ticking = true;
      }
    };

    // Preload video metadata
    video.preload = 'auto';

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [slides.length]);

  return (
    <section id="categories" className="scroll-video" ref={sectionRef}>
      {/* Sticky container — stays fixed while user scrolls through the tall section */}
      <div className="scroll-video__sticky">
        {/* Video Layer */}
        <div className="scroll-video__media">
          <video
            ref={videoRef}
            className="scroll-video__video"
            muted
            playsInline
            preload="auto"
            poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1920' height='1080'%3E%3Crect fill='%23222222' width='1920' height='1080'/%3E%3C/svg%3E"
          >
            <source
              src="/video/Luxury_gift_hamper_reveal_1080p_202607061818.mp4"
              type="video/mp4"
            />
          </video>
          <div className="scroll-video__overlay"></div>
        </div>

        {/* Text Slides */}
        <div className="scroll-video__content">
          <div className="scroll-video__progress">
            {slides.map((_, i) => (
              <div
                key={i}
                className={`scroll-video__dot ${i === activeSlide ? 'active' : ''} ${i < activeSlide ? 'past' : ''}`}
              />
            ))}
          </div>

          {slides.map((slide, i) => (
            <div
              key={i}
              className={`scroll-video__slide ${i === activeSlide ? 'active' : ''}`}
            >
              <span className="scroll-video__tag">0{i + 1}</span>
              <h2 className="scroll-video__title">{slide.title}</h2>
              <p className="scroll-video__subtitle">{slide.subtitle}</p>
              <p className="scroll-video__desc">{slide.description}</p>
            </div>
          ))}
        </div>

        {/* Scroll Indicator (only visible at the start) */}
        <div className="scroll-video__scroll-hint">
          <div className="scroll-video__mouse">
            <div className="scroll-video__wheel"></div>
          </div>
          <span>Scroll to explore</span>
        </div>
      </div>
    </section>
  );
};

export default ScrollVideo;

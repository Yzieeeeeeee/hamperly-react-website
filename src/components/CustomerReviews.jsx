import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star } from 'lucide-react';
import './CustomerReviews.css';

gsap.registerPlugin(ScrollTrigger);

const reviews = [
  {
    name: "Eleanor Vance",
    review: "The most beautiful gift hamper I've ever received. The attention to detail in the packaging and the quality of the products was simply breathtaking.",
    photo: "https://i.pravatar.cc/150?img=1"
  },
  {
    name: "James Sterling",
    review: "I ordered a customized corporate hamper and it exceeded all expectations. Fast delivery, secure tracking, and a premium unboxing experience.",
    photo: "https://i.pravatar.cc/150?img=11"
  },
  {
    name: "Sophia Rossi",
    review: "Building my own hamper was such a joy! The app's interface is flawless, and the final product looked exactly like the premium photos.",
    photo: "https://i.pravatar.cc/150?img=5"
  },
  {
    name: "Michael Chen",
    review: "Luxury gifting made effortless. Hamperly has completely changed how I buy gifts for anniversaries and special occasions. Highly recommended.",
    photo: "https://i.pravatar.cc/150?img=8"
  }
];

const CustomerReviews = () => {
  const sectionRef = useRef(null);
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const scrollContainer = scrollContainerRef.current;

    // We want to translate the container to the left by the amount it overflows the viewport
    const getScrollAmount = () => {
      let containerWidth = scrollContainer.scrollWidth;
      return -(containerWidth - window.innerWidth);
    };

    const tween = gsap.to(scrollContainer, {
      x: getScrollAmount,
      ease: "none"
    });

    ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: () => `+=${getScrollAmount() * -1}`,
      pin: true,
      animation: tween,
      scrub: 1,
      invalidateOnRefresh: true
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => {
        if (t.trigger === section) t.kill();
      });
    };
  }, []);

  return (
    <section className="customer-reviews" ref={sectionRef} id="testimonials">
      
      <div className="customer-reviews__header container">
        <span className="section-tag">Testimonials</span>
        <h2 className="section-title">Loved by Thousands</h2>
      </div>

      <div className="customer-reviews__scroll-wrapper">
        <div className="customer-reviews__track" ref={scrollContainerRef}>
          
          {/* Intro Card */}
          <div className="review-card review-card--intro">
            <h3>Swipe to<br/>read their<br/>stories</h3>
          </div>

          {reviews.map((review, index) => (
            <div key={index} className="review-card">
              <div className="review-card__stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} fill="#C9A227" color="#C9A227" />
                ))}
              </div>
              <p className="review-card__text">"{review.review}"</p>
              <div className="review-card__author">
                <img src={review.photo} alt={review.name} className="review-author__photo" />
                <span className="review-author__name">{review.name}</span>
              </div>
            </div>
          ))}

          {/* Outro Padding Card */}
          <div className="review-card review-card--outro"></div>

        </div>
      </div>

    </section>
  );
};

export default CustomerReviews;

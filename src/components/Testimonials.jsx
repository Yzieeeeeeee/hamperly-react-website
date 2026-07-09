import React from 'react';
import { Star } from 'lucide-react';
import './Testimonials.css';

const reviews = [
  {
    name: 'Sarah Jenkins',
    role: 'Event Planner',
    review: 'Hamperly has completely changed how I manage corporate gifting. The curation is impeccable and delivery is always on time.',
    rating: 5,
    avatar: 'SJ',
    gradient: 'linear-gradient(135deg, #F5C7CF, #f8a4b3)'
  },
  {
    name: 'David Chen',
    role: 'Frequent Sender',
    review: 'I love the ability to customize every little detail. My wife was thrilled with her anniversary hamper. The app is so easy to use!',
    rating: 5,
    avatar: 'DC',
    gradient: 'linear-gradient(135deg, #DCC6F0, #c9a5e8)'
  },
  {
    name: 'Elena Rodriguez',
    role: 'Small Business Owner',
    review: 'Premium quality products that actually look like the pictures. The packaging is absolutely stunning. Highly recommend to everyone!',
    rating: 5,
    avatar: 'ER',
    gradient: 'linear-gradient(135deg, #C9A227, #E8C547)'
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-tag">Testimonials</span>
          <h2 className="section-title">Don't Just Take Our Word For It</h2>
          <p className="section-desc">Thousands of happy customers trust Hamperly for their gifting needs.</p>
        </div>

        <div className="testimonials__grid">
          {reviews.map((r, i) => (
            <div className="testimonials__card" key={i}>
              <div className="testimonials__stars">
                {[...Array(5)].map((_, si) => (
                  <Star key={si} size={16} className={si < r.rating ? 'star--filled' : 'star--empty'} />
                ))}
              </div>
              <p className="testimonials__text">"{r.review}"</p>
              <div className="testimonials__author">
                <div className="testimonials__avatar" style={{ background: r.gradient }}>
                  {r.avatar}
                </div>
                <div>
                  <div className="testimonials__name">{r.name}</div>
                  <div className="testimonials__role">{r.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

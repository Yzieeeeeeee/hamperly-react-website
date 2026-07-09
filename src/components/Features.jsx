import React from 'react';
import { Gift, Clock, ShieldCheck, Heart } from 'lucide-react';
import './Features.css';

const features = [
  {
    icon: <Gift size={32} />,
    title: 'Premium Curation',
    description: 'Handpicked artisanal products sourced from the finest brands globally, ensuring every hamper feels luxurious.',
    gradient: 'linear-gradient(135deg, #F5C7CF, #f8a4b3)'
  },
  {
    icon: <Clock size={32} />,
    title: 'Same-Day Delivery',
    description: 'Forgot an important date? We\'ve got you covered with our expedited same-day delivery service in select cities.',
    gradient: 'linear-gradient(135deg, #DCC6F0, #c9a5e8)'
  },
  {
    icon: <ShieldCheck size={32} />,
    title: 'Quality Guaranteed',
    description: 'Every hamper undergoes a strict 5-point quality check before it leaves our fulfillment centers.',
    gradient: 'linear-gradient(135deg, #C9A227, #E8C547)'
  },
  {
    icon: <Heart size={32} />,
    title: 'Personalized Touch',
    description: 'Add customized greeting cards, engrave gifts, or choose the wrapping paper to make it truly theirs.',
    gradient: 'linear-gradient(135deg, #a8e6cf, #7dd3b0)'
  }
];

const Features = () => {
  return (
    <section className="features">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-tag">Why Hamperly</span>
          <h2 className="section-title">Elevate Your Gifting Experience</h2>
          <p className="section-desc">
            We've reimagined the art of gifting. From curation to unboxing,
            every step is designed to delight.
          </p>
        </div>

        <div className="features__grid">
          {features.map((f, i) => (
            <div className="features__card" key={i}>
              <div className="features__card-icon" style={{ background: f.gradient }}>
                {f.icon}
              </div>
              <h3 className="features__card-title">{f.title}</h3>
              <p className="features__card-desc">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

import React from 'react';
import {
  ShoppingBag, Palette, Package, FileText,
  CalendarClock, MapPin, Heart
} from 'lucide-react';
import './About.css';

const aboutFeatures = [
  {
    icon: <ShoppingBag size={28} />,
    title: 'Browse Ready-Made Hampers',
    description: 'Explore hundreds of expertly curated hampers for birthdays, weddings, festivals, and every celebration.',
    color: '#F5C7CF'
  },
  {
    icon: <Palette size={28} />,
    title: 'Customize Your Own Hamper',
    description: 'Handpick every item — chocolates, perfumes, flowers, teddy bears — and build a truly personal gift.',
    color: '#DCC6F0'
  },
  {
    icon: <Package size={28} />,
    title: 'Premium Packaging',
    description: 'Choose from luxury gift boxes, ribbons, and eco-friendly wrapping to make your hamper unforgettable.',
    color: 'rgba(201, 162, 39, 0.25)'
  },
  {
    icon: <FileText size={28} />,
    title: 'Add Greeting Cards',
    description: 'Personalize your gift with beautiful greeting cards and custom messages for that extra special touch.',
    color: '#F5C7CF'
  },
  {
    icon: <CalendarClock size={28} />,
    title: 'Schedule Deliveries',
    description: 'Plan ahead! Schedule your hamper delivery for the perfect date and time — never miss an occasion.',
    color: '#DCC6F0'
  },
  {
    icon: <MapPin size={28} />,
    title: 'Track Orders',
    description: 'Real-time tracking from dispatch to doorstep. Know exactly when your gift will arrive.',
    color: 'rgba(201, 162, 39, 0.25)'
  },
  {
    icon: <Heart size={28} />,
    title: 'Save Favorite Hampers',
    description: 'Bookmark your favorite hampers and quickly reorder them for future celebrations.',
    color: '#F5C7CF'
  }
];

const About = () => {
  return (
    <section id="features" className="about">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-tag">App Features</span>
          <h2 className="section-title">Everything You Need to Create<br />the Perfect Gift</h2>
          <p className="section-desc">
            From browsing to delivery, Hamperly makes every step of gifting an absolute delight.
          </p>
        </div>

        <div className="about__grid">
          {aboutFeatures.map((feature, index) => (
            <div className="about__card" key={index}>
              <div className="about__card-icon" style={{ backgroundColor: feature.color }}>
                {feature.icon}
              </div>
              <h3 className="about__card-title">{feature.title}</h3>
              <p className="about__card-desc">{feature.description}</p>
              <div className="about__card-shine"></div>
            </div>
          ))}
        </div>

        {/* Alternating Image + Text Section */}
        <div className="about__showcase">
          <div className="about__showcase-row">
            <div className="about__showcase-visual">
              <div className="about__showcase-img" style={{ background: 'linear-gradient(135deg, #F5C7CF, #DCC6F0)' }}>
                <span className="about__showcase-emoji">🎁</span>
                <div className="about__showcase-float-card glass" style={{ top: '20px', right: '-20px' }}>
                  <span style={{ fontSize: '1.2rem' }}>✨</span>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.8rem' }}>Premium Quality</div>
                    <div style={{ fontSize: '0.7rem', opacity: 0.6 }}>Hand-curated items</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="about__showcase-text">
              <span className="section-tag">Curate & Create</span>
              <h3 className="about__showcase-title">Build Your Dream Hamper in Minutes</h3>
              <p className="about__showcase-desc">
                Our intuitive builder lets you drag and drop items, preview packaging in real-time,
                and create a hamper that's uniquely yours. Choose from 500+ premium products including
                imported chocolates, artisanal flowers, designer perfumes, and handcrafted greeting cards.
              </p>
              <ul className="about__checklist">
                <li>✓ 500+ premium products to choose from</li>
                <li>✓ Live hamper preview as you build</li>
                <li>✓ Multiple packaging styles available</li>
              </ul>
            </div>
          </div>

          <div className="about__showcase-row about__showcase-row--reverse">
            <div className="about__showcase-visual">
              <div className="about__showcase-img" style={{ background: 'linear-gradient(135deg, #DCC6F0, rgba(201,162,39,0.3))' }}>
                <span className="about__showcase-emoji">🚀</span>
                <div className="about__showcase-float-card glass" style={{ bottom: '20px', left: '-20px' }}>
                  <span style={{ fontSize: '1.2rem' }}>📦</span>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.8rem' }}>Delivered!</div>
                    <div style={{ fontSize: '0.7rem', opacity: 0.6 }}>Just now</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="about__showcase-text">
              <span className="section-tag">Track & Deliver</span>
              <h3 className="about__showcase-title">Schedule, Ship & Surprise</h3>
              <p className="about__showcase-desc">
                Schedule deliveries for the perfect moment. Our same-day and next-day delivery options
                ensure your gift arrives right on time. Track every step from our fulfillment center
                to the magical unboxing moment.
              </p>
              <ul className="about__checklist">
                <li>✓ Same-day & scheduled delivery</li>
                <li>✓ Real-time GPS tracking</li>
                <li>✓ Surprise delivery notifications</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

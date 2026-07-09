import React from 'react';
import { Gift } from 'lucide-react';
import './MinimalFooter.css';

const MinimalFooter = () => {
  return (
    <footer className="minimal-footer">
      <div className="container minimal-footer__inner">
        
        <div className="minimal-footer__brand">
          <div className="minimal-footer__logo">
            <Gift size={28} />
            <span>Hamperly</span>
          </div>
          <p className="minimal-footer__desc">
            Elevating the art of gifting through curated experiences and premium products.
          </p>
          <div className="minimal-footer__socials">
            <a href="#instagram">IG</a>
            <a href="#twitter">X</a>
            <a href="#linkedin">IN</a>
          </div>
        </div>

        <div className="minimal-footer__links">
          <div className="footer-links__column">
            <h4>Explore</h4>
            <a href="#collections">Collections</a>
            <a href="#corporate">Corporate Gifting</a>
            <a href="#story">Our Story</a>
            <a href="#blog">Blog</a>
          </div>
          
          <div className="footer-links__column">
            <h4>Support</h4>
            <a href="#faq">FAQ</a>
            <a href="#shipping">Shipping & Returns</a>
            <a href="#track">Track Order</a>
            <a href="#contact">Contact Us</a>
          </div>
        </div>

      </div>

      <div className="container minimal-footer__bottom">
        <p>© 2026 Hamperly Inc. All rights reserved.</p>
        <div className="minimal-footer__legal">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default MinimalFooter;

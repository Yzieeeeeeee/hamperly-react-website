import React, { useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Gift, Menu, X, Download, ChevronRight } from 'lucide-react';
import './Header.css';

gsap.registerPlugin(ScrollTrigger);

const Header = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: ".what-is-app",
      start: "top top", // Triggers exactly when the next section hits the top, meaning the hero has fully left
      onEnter: () => setIsVisible(true),
      onLeaveBack: () => setIsVisible(false)
    });

    return () => {
      trigger.kill();
    };
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Features', href: '#features' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Categories', href: '#categories' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ];

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <header className={`navbar ${isVisible ? 'navbar--visible' : ''}`}>
        <div className="container navbar__inner">
          {/* Logo */}
          <a href="#home" className="navbar__logo">
            <div className="navbar__logo-icon">
              <Gift size={22} />
            </div>
            <span className="navbar__logo-text">Hamperly</span>
          </a>

          {/* Desktop Nav */}
          <nav className="navbar__nav">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="navbar__link">
                {link.label}
                <span className="navbar__link-bar"></span>
              </a>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="navbar__actions">
            <a href="#download" className="btn btn-primary btn-sm navbar__btn-download">
              <Download size={16} />
              Download App
            </a>
            <a href="#download" className="btn btn-gold btn-sm navbar__btn-play">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
              </svg>
              Google Play
            </a>
          </div>

          {/* Mobile Toggle */}
          <button className="navbar__toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${mobileOpen ? 'mobile-drawer--open' : ''}`}>
        <div className="mobile-drawer__overlay" onClick={closeMobile}></div>
        <div className="mobile-drawer__panel">
          <div className="mobile-drawer__header">
            <a href="#home" className="navbar__logo" onClick={closeMobile}>
              <div className="navbar__logo-icon">
                <Gift size={22} />
              </div>
              <span className="navbar__logo-text">Hamperly</span>
            </a>
            <button onClick={closeMobile} className="mobile-drawer__close" aria-label="Close menu">
              <X size={24} />
            </button>
          </div>
          <nav className="mobile-drawer__nav">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="mobile-drawer__link" onClick={closeMobile}>
                {link.label}
                <ChevronRight size={18} />
              </a>
            ))}
          </nav>
          <div className="mobile-drawer__cta">
            <a href="#download" className="btn btn-primary btn-lg" style={{ width: '100%' }} onClick={closeMobile}>
              <Download size={18} /> Download App
            </a>
            <a href="#download" className="btn btn-gold btn-lg" style={{ width: '100%' }} onClick={closeMobile}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
              </svg>
              Google Play
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;

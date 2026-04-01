import React from 'react';
import './Footer.css';

const Footer = () => {
  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <div className="footer__logo">
            <div className="footer__logo-mark">
              <div className="footer__logo-dot" />
            </div>
            <span className="footer__logo-text">Moments & Milestones</span>
          </div>
          <p className="footer__tagline">
            Crafting experiences that leave lasting impressions — one milestone at a time.
          </p>
        </div>

        <div className="footer__links">
          <div className="footer__col">
            <div className="footer__col-title">Navigate</div>
            {['About', 'Services', 'Portfolio', 'Testimonials', 'Contact'].map(l => (
              <button key={l} className="footer__link" onClick={() => scrollTo(`#${l.toLowerCase()}`)}>{l}</button>
            ))}
          </div>
          <div className="footer__col">
            <div className="footer__col-title">Services</div>
            {['Luxury Weddings', 'Corporate Events', 'Private Celebrations', 'Gala Dinners'].map(l => (
              <span key={l} className="footer__link">{l}</span>
            ))}
          </div>
          <div className="footer__col">
            <div className="footer__col-title">Connect</div>
            {['Instagram', 'Pinterest', 'Facebook', 'LinkedIn'].map(l => (
              <a key={l} href="#!" className="footer__link">{l}</a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <span className="footer__copy">© {new Date().getFullYear()} Moments & Milestones. All rights reserved.</span>
        <span className="footer__sub">Mumbai, India</span>
      </div>
    </footer>
  );
};

export default Footer;

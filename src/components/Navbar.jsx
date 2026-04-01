import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const navLinks = ['About', 'Services', 'Portfolio', 'Testimonials', 'Contact'];

  const handleNav = (e, target) => {
    e.preventDefault();
    setMenuOpen(false);
    setTimeout(() => {
      document.querySelector(`#${target.toLowerCase()}`)?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  return (
    <>
      {/* Full-screen mobile overlay — separate from nav so z-index stacking is clean */}
      <div
        className={`mobile-menu ${menuOpen ? 'mobile-menu--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <ul className="mobile-menu__links">
          {navLinks.map(link => (
            <li key={link}>
              <a href={`#${link.toLowerCase()}`} onClick={e => handleNav(e, link)}>
                {link}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="mobile-menu__cta"
              onClick={e => handleNav(e, 'contact')}
            >
              Get in Touch
            </a>
          </li>
        </ul>
      </div>

      <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="navbar__inner">
          <a href="#hero" className="navbar__logo" onClick={e => handleNav(e, 'hero')}>
            <div className="navbar__logo-mark">
              <div className="navbar__logo-dot" />
            </div>
            <span className="navbar__logo-text">Moments & Milestones</span>
          </a>

          {/* Desktop links */}
          <ul className="navbar__links">
            {navLinks.map(link => (
              <li key={link}>
                <a href={`#${link.toLowerCase()}`} onClick={e => handleNav(e, link)}>
                  {link}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                className="navbar__cta"
                onClick={e => handleNav(e, 'contact')}
              >
                Get in Touch
              </a>
            </li>
          </ul>

          {/* Hamburger — always on top */}
          <button
            className={`navbar__hamburger ${menuOpen ? 'navbar__hamburger--open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
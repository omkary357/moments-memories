import React, { useEffect, useRef } from 'react';
import './Hero.css';

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const onScroll = () => {
      const y = window.scrollY;
      el.style.setProperty('--parallax-y', `${y * 0.4}px`);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="hero" ref={heroRef}>
      {/* Background image with parallax */}
      <div className="hero__bg">
        <img
          src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1800&q=80"
          alt="Elegant event hall"
          className="hero__bg-img"
        />
        <div className="hero__overlay" />
      </div>

      {/* Decorative grid */}
      <div className="hero__grid" />

      {/* Content */}
      <div className="hero__content">
        <div className="hero__eyebrow">
          <span className="hero__eyebrow-line" />
          Crafting Unforgettable Experiences
        </div>

        <h1 className="hero__title">
          Where every detail<br />
          becomes <em>a lasting<br />impression.</em>
        </h1>

        <p className="hero__subtitle">
          From intimate luxury weddings to landmark corporate galas —<br />
          we design, plan, and execute experiences that transcend the ordinary.
        </p>

        <div className="hero__actions">
          <button className="hero__btn-primary" onClick={() => scrollTo('#contact')}>
            Begin Your Journey
          </button>
          <button className="hero__btn-secondary" onClick={() => scrollTo('#portfolio')}>
            <span className="hero__btn-line" />
            View Our Work
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll">
        <div className="hero__scroll-line" />
        <span className="hero__scroll-text">Scroll</span>
      </div>

      {/* Stats bar */}
      <div className="hero__stats">
        {[
          { num: '500+', label: 'Events Executed' },
          { num: '14', label: 'Years of Excellence' },
          { num: '98%', label: 'Client Satisfaction' },
          { num: '40+', label: 'Trusted Vendors' },
        ].map(({ num, label }) => (
          <div className="hero__stat" key={label}>
            <div className="hero__stat-num">{num}</div>
            <div className="hero__stat-label">{label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hero;

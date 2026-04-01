import React from 'react';
import './About.css';

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about__inner">

        {/* Left: Image stack */}
        <div className="about__images">
          <div className="about__img-main">
            <img
              src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&q=80"
              alt="Luxury wedding reception"
            />
          </div>
          <div className="about__img-accent">
            <img
              src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=500&q=80"
              alt="Elegant table setting"
            />
          </div>
          <div className="about__img-badge">
            <span className="about__badge-year">Est.</span>
            <span className="about__badge-num">2010</span>
          </div>
        </div>

        {/* Right: Content */}
        <div className="about__content">
          <div className="about__tag">
            <span className="about__tag-line" />
            Our Story
          </div>

          <h2 className="about__title">
            Born from a passion for<br />
            <em>perfectly crafted moments.</em>
          </h2>

          <p className="about__text">
            Moments & Milestones was founded on a single belief — that every celebration 
            deserves to be extraordinary. For over a decade, we have worked alongside 
            couples, families, and corporations to transform their visions into living, 
            breathing experiences.
          </p>

          <p className="about__text">
            Our team of seasoned planners, designers, and coordinators brings unmatched 
            attention to detail and a calm, confident presence — so you can be fully 
            present in the moments that matter most.
          </p>

          <div className="about__pillars">
            {[
              { icon: '◆', title: 'Meticulous Planning', desc: 'Every timeline, vendor, and detail accounted for — weeks before the day arrives.' },
              { icon: '◈', title: 'Artistic Vision', desc: 'Aesthetic direction that reflects your unique story and personal style.' },
              { icon: '◇', title: 'Flawless Execution', desc: 'Day-of coordination that runs like clockwork, invisibly and effortlessly.' },
            ].map(({ icon, title, desc }) => (
              <div className="about__pillar" key={title}>
                <span className="about__pillar-icon">{icon}</span>
                <div>
                  <div className="about__pillar-title">{title}</div>
                  <div className="about__pillar-desc">{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

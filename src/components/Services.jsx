import React from 'react';
import './Services.css';

const services = [
  {
    num: '01',
    title: 'Luxury Weddings',
    desc: 'From venue curation to floral artistry, we craft ceremonies and receptions that reflect your love story in every detail — breathtaking, personal, and timeless.',
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=700&q=80',
    tags: ['Venue Sourcing', 'Floral Design', 'Day Coordination'],
  },
  {
    num: '02',
    title: 'Corporate Events',
    desc: 'Conferences, product launches, and galas that make a lasting impression — seamlessly organized, beautifully executed, and aligned with your brand identity.',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=700&q=80',
    tags: ['Brand Activations', 'AV & Production', 'Guest Management'],
  },
  {
    num: '03',
    title: 'Private Celebrations',
    desc: 'Milestone birthdays, anniversaries, and intimate gatherings elevated into extraordinary experiences that your guests will talk about for years.',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=700&q=80',
    tags: ['Bespoke Themes', 'Catering Curation', 'Entertainment'],
  },
  {
    num: '04',
    title: 'Gala Dinners',
    desc: 'Opulent multi-course affairs with immersive atmospheres — from table design and lighting to entertainment and culinary journeys.',
    image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=700&q=80',
    tags: ['Table Design', 'Ambient Lighting', 'Live Entertainment'],
  },
];

const Services = () => {
  return (
    <section className="services" id="services">
      {/* Marquee strip */}
      <div className="services__marquee">
        <div className="services__marquee-track">
          {[...Array(2)].map((_, i) =>
            ['Luxury Weddings', 'Corporate Events', 'Gala Dinners', 'Brand Activations', 'Milestone Celebrations', 'Private Parties'].map((item) => (
              <React.Fragment key={`${i}-${item}`}>
                <span className="services__marquee-item">{item}</span>
                <span className="services__marquee-dot" />
              </React.Fragment>
            ))
          )}
        </div>
      </div>

      <div className="services__inner">
        <div className="services__header">
          <div className="services__tag">
            <span className="services__tag-line" />
            What We Do
          </div>
          <h2 className="services__title">
            Every occasion, handled<br />
            with <em>precision and grace.</em>
          </h2>
        </div>

        <div className="services__grid">
          {services.map(({ num, title, desc, image, tags }) => (
            <div className="services__card" key={num}>
              <div className="services__card-img">
                <img src={image} alt={title} />
                <div className="services__card-img-overlay" />
              </div>
              <div className="services__card-body">
                <div className="services__card-num">{num}</div>
                <h3 className="services__card-title">{title}</h3>
                <p className="services__card-desc">{desc}</p>
                <div className="services__card-tags">
                  {tags.map(tag => (
                    <span className="services__tag-chip" key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

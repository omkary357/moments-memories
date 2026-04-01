import React, { useState } from 'react';
import './Portfolio.css';

const categories = ['All', 'Weddings', 'Corporate', 'Celebrations', 'Galas'];

const projects = [
  {
    id: 1, category: 'Weddings',
    title: 'The Sharma Wedding', location: 'Udaipur, Rajasthan',
    image: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&q=80',
    span: 'wide',
  },
  {
    id: 2, category: 'Corporate',
    title: 'Tech Summit 2024', location: 'Mumbai, Maharashtra',
    image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&q=80',
  },
  {
    id: 3, category: 'Galas',
    title: 'Monsoon Gala Dinner', location: 'Bandra, Mumbai',
    image: 'https://images.unsplash.com/photo-1478146059778-26028b07395a?w=600&q=80',
  },
  {
    id: 4, category: 'Celebrations',
    title: 'Golden Anniversary', location: 'Bangalore',
    image: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=600&q=80',
    span: 'tall',
  },
  {
    id: 5, category: 'Weddings',
    title: 'The Patel Ceremony', location: 'Jaipur',
    image: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=600&q=80',
  },
  {
    id: 6, category: 'Corporate',
    title: 'Annual Awards Night', location: 'Delhi',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80',
    span: 'wide',
  },
];

const Portfolio = () => {
  const [active, setActive] = useState('All');

  const filtered = active === 'All'
    ? projects
    : projects.filter(p => p.category === active);

  return (
    <section className="portfolio" id="portfolio">
      <div className="portfolio__inner">
        <div className="portfolio__header">
          <div className="portfolio__tag">
            <span className="portfolio__tag-line" />
            Our Work
          </div>
          <h2 className="portfolio__title">
            Stories we've had the<br />
            <em>privilege of telling.</em>
          </h2>

          {/* Filter tabs */}
          <div className="portfolio__filters">
            {categories.map(cat => (
              <button
                key={cat}
                className={`portfolio__filter ${active === cat ? 'portfolio__filter--active' : ''}`}
                onClick={() => setActive(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry-style grid */}
        <div className="portfolio__grid">
          {filtered.map(({ id, title, location, image, span }) => (
            <div
              className={`portfolio__item ${span ? `portfolio__item--${span}` : ''}`}
              key={id}
            >
              <img src={image} alt={title} />
              <div className="portfolio__item-overlay">
                <div className="portfolio__item-info">
                  <div className="portfolio__item-title">{title}</div>
                  <div className="portfolio__item-loc">{location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;

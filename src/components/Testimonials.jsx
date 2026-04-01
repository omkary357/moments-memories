import React, { useState, useEffect } from 'react';
import './Testimonials.css';

const testimonials = [
  {
    id: 1,
    quote: "Moments & Milestones turned our vision into something beyond what we imagined. Every detail was perfect — from the flowers to the lighting. Our guests are still talking about it.",
    name: 'Priya & Arjun Sharma',
    event: 'Wedding, Udaipur 2023',
    avatar: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=120&q=80',
  },
  {
    id: 2,
    quote: "Our annual summit had never run so smoothly. The team anticipated every need before we even voiced it. Professional, calm, and exceptionally talented.",
    name: 'Ravi Mehta',
    event: 'Corporate Summit, Mumbai 2024',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80',
  },
  {
    id: 3,
    quote: "Planning our 25th anniversary from abroad felt daunting — until we found this team. They took every wish seriously and executed with elegance we couldn't have dreamed of.",
    name: 'Sunita & Vikram Patel',
    event: 'Anniversary, Bangalore 2023',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=120&q=80',
  },
  {
    id: 4,
    quote: "The gala dinner was absolutely spectacular. Guests couldn't believe the transformation of the venue. World-class in every sense.",
    name: 'Aisha Kapoor',
    event: 'Gala Dinner, Delhi 2024',
    avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=120&q=80',
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(c => (c + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const { quote, name, event, avatar } = testimonials[current];

  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonials__bg-text">Moments</div>

      <div className="testimonials__inner">
        <div className="testimonials__tag">
          <span className="testimonials__tag-line" />
          Client Stories
        </div>

        <div className="testimonials__stage">
          <div className="testimonials__quote-mark">"</div>

          <blockquote className="testimonials__quote" key={current}>
            {quote}
          </blockquote>

          <div className="testimonials__author">
            <div className="testimonials__avatar">
              <img src={avatar} alt={name} />
            </div>
            <div className="testimonials__author-info">
              <div className="testimonials__name">{name}</div>
              <div className="testimonials__event">{event}</div>
            </div>
          </div>

          {/* Dots */}
          <div className="testimonials__dots">
            {testimonials.map((_, i) => (
              <button
                key={i}
                className={`testimonials__dot ${i === current ? 'testimonials__dot--active' : ''}`}
                onClick={() => setCurrent(i)}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Side images */}
        <div className="testimonials__side-imgs">
          <div className="testimonials__side-img">
            <img src="https://images.unsplash.com/photo-1478146059778-26028b07395a?w=400&q=80" alt="Event" />
          </div>
          <div className="testimonials__side-img testimonials__side-img--offset">
            <img src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400&q=80" alt="Wedding" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

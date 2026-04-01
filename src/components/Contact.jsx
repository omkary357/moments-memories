import React, { useState } from 'react';
import './Contact.css';

const eventTypes = ['Luxury Wedding', 'Corporate Event', 'Private Celebration', 'Gala Dinner', 'Other'];

const Contact = () => {
  const [form, setForm] = useState({
    name: '', email: '', phone: '',
    eventType: '', eventDate: '', guestCount: '', message: '',
  });
  const [status, setStatus] = useState(null); // 'sending' | 'success' | 'error'
  const [focused, setFocused] = useState('');

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate form submission (replace with real API call later)
    setTimeout(() => {
      setStatus('success');
      setForm({ name: '', email: '', phone: '', eventType: '', eventDate: '', guestCount: '', message: '' });
    }, 1800);
  };

  return (
    <section className="contact" id="contact">
      <div className="contact__inner">

        {/* Left info panel */}
        <div className="contact__info">
          <div className="contact__tag">
            <span className="contact__tag-line" />
            Get In Touch
          </div>

          <h2 className="contact__title">
            Let's create something<br />
            <em>truly unforgettable.</em>
          </h2>

          <p className="contact__text">
            Every extraordinary event begins with a conversation. 
            Tell us about your vision and we'll craft a bespoke proposal tailored to you.
          </p>

          <div className="contact__details">
            {[
              { label: 'Email', value: 'hello@momentsandmilestones.in' },
              { label: 'Phone', value: '+91 98765 43210' },
              { label: 'Studio', value: 'Bandra West, Mumbai 400050' },
              { label: 'Hours', value: 'Mon – Sat, 10am – 7pm IST' },
            ].map(({ label, value }) => (
              <div className="contact__detail" key={label}>
                <div className="contact__detail-label">{label}</div>
                <div className="contact__detail-value">{value}</div>
              </div>
            ))}
          </div>

          <div className="contact__socials">
            {['Instagram', 'Pinterest', 'Facebook'].map(s => (
              <a key={s} href="#!" className="contact__social">{s}</a>
            ))}
          </div>

          {/* Decorative image */}
          <div className="contact__img">
            <img
              src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600&q=80"
              alt="Elegant setting"
            />
            <div className="contact__img-overlay" />
          </div>
        </div>

        {/* Right form */}
        <div className="contact__form-wrap">
          {status === 'success' ? (
            <div className="contact__success">
              <div className="contact__success-icon">✦</div>
              <h3 className="contact__success-title">Thank you, we've received your enquiry.</h3>
              <p className="contact__success-text">
                A member of our team will be in touch within 24 hours to discuss your vision.
              </p>
              <button className="contact__success-btn" onClick={() => setStatus(null)}>
                Send Another Enquiry
              </button>
            </div>
          ) : (
            <form className="contact__form" onSubmit={handleSubmit} noValidate>
              <div className="contact__form-title">Tell us about your event</div>

              <div className="contact__row">
                <div className={`contact__field ${focused === 'name' ? 'contact__field--focused' : ''} ${form.name ? 'contact__field--filled' : ''}`}>
                  <label>Full Name *</label>
                  <input
                    type="text" name="name" value={form.name}
                    onChange={handleChange}
                    onFocus={() => setFocused('name')}
                    onBlur={() => setFocused('')}
                    required
                  />
                </div>
                <div className={`contact__field ${focused === 'email' ? 'contact__field--focused' : ''} ${form.email ? 'contact__field--filled' : ''}`}>
                  <label>Email Address *</label>
                  <input
                    type="email" name="email" value={form.email}
                    onChange={handleChange}
                    onFocus={() => setFocused('email')}
                    onBlur={() => setFocused('')}
                    required
                  />
                </div>
              </div>

              <div className="contact__row">
                <div className={`contact__field ${focused === 'phone' ? 'contact__field--focused' : ''} ${form.phone ? 'contact__field--filled' : ''}`}>
                  <label>Phone Number</label>
                  <input
                    type="tel" name="phone" value={form.phone}
                    onChange={handleChange}
                    onFocus={() => setFocused('phone')}
                    onBlur={() => setFocused('')}
                  />
                </div>
                <div className={`contact__field contact__field--select ${focused === 'eventType' ? 'contact__field--focused' : ''} ${form.eventType ? 'contact__field--filled' : ''}`}>
                  <label>Event Type *</label>
                  <select
                    name="eventType" value={form.eventType}
                    onChange={handleChange}
                    onFocus={() => setFocused('eventType')}
                    onBlur={() => setFocused('')}
                    required
                  >
                    <option value="" disabled></option>
                    {eventTypes.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>

              <div className="contact__row">
                <div className={`contact__field ${focused === 'eventDate' ? 'contact__field--focused' : ''} ${form.eventDate ? 'contact__field--filled' : ''}`}>
                  <label>Event Date</label>
                  <input
                    type="date" name="eventDate" value={form.eventDate}
                    onChange={handleChange}
                    onFocus={() => setFocused('eventDate')}
                    onBlur={() => setFocused('')}
                  />
                </div>
                <div className={`contact__field ${focused === 'guestCount' ? 'contact__field--focused' : ''} ${form.guestCount ? 'contact__field--filled' : ''}`}>
                  <label>Approx. Guest Count</label>
                  <input
                    type="number" name="guestCount" value={form.guestCount}
                    onChange={handleChange}
                    onFocus={() => setFocused('guestCount')}
                    onBlur={() => setFocused('')}
                    min="1"
                  />
                </div>
              </div>

              <div className={`contact__field contact__field--full ${focused === 'message' ? 'contact__field--focused' : ''} ${form.message ? 'contact__field--filled' : ''}`}>
                <label>Tell us about your vision *</label>
                <textarea
                  name="message" value={form.message} rows={5}
                  onChange={handleChange}
                  onFocus={() => setFocused('message')}
                  onBlur={() => setFocused('')}
                  required
                />
              </div>

              <button
                type="submit"
                className={`contact__submit ${status === 'sending' ? 'contact__submit--sending' : ''}`}
                disabled={status === 'sending'}
              >
                {status === 'sending' ? 'Sending Enquiry...' : 'Send Enquiry'}
                {status !== 'sending' && <span className="contact__submit-arrow">→</span>}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;

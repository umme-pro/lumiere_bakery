import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="section-title-wrapper">
          <p className="subtitle">Visit & Say Hello</p>
          <h2>Contact & Opening Hours</h2>
        </div>

        <div className="contact-grid">
          {/* Info & Hours Column */}
          <div className="contact-info-col">
            <div className="contact-card">
              <h3 className="contact-card-title">Where to Find Us</h3>
              <div className="contact-details">
                <div className="contact-detail-item">
                  <MapPin className="contact-icon" />
                  <div>
                    <h4>Our Address</h4>
                    <p>42 Artisanal Avenue, French Quarter, Paris, FL 32801</p>
                  </div>
                </div>
                <div className="contact-detail-item">
                  <Phone className="contact-icon" />
                  <div>
                    <h4>Phone Number</h4>
                    <p>+1 (555) 794-2253 (SWT-BAKE)</p>
                  </div>
                </div>
                <div className="contact-detail-item">
                  <Mail className="contact-icon" />
                  <div>
                    <h4>Email Address</h4>
                    <p>bonjour@lumierebakery.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-card">
              <h3 className="contact-card-title">Baking Schedule</h3>
              <div className="hours-list">
                <div className="hours-item">
                  <Clock size={16} className="hours-icon" />
                  <span className="day">Tuesday - Friday</span>
                  <span className="time">6:00 AM - 4:00 PM</span>
                </div>
                <div className="hours-item">
                  <Clock size={16} className="hours-icon" />
                  <span className="day">Saturday - Sunday</span>
                  <span className="time">7:00 AM - 3:00 PM</span>
                </div>
                <div className="hours-item closed">
                  <Clock size={16} className="hours-icon" />
                  <span className="day">Monday</span>
                  <span className="time">Closed (Oven Maintenance)</span>
                </div>
              </div>
              <p className="hours-hint">*We recommend arriving early as our signature breads often sell out by noon.</p>
            </div>
          </div>

          {/* Form & Map Column */}
          <div className="contact-form-col">
            <div className="contact-card form-card">
              <h3 className="contact-card-title">Drop Us a Message</h3>
              <p className="form-intro">Have a custom catering request or want to reserve fresh sourdough? Drop us a line below.</p>
              
              {submitted ? (
                <div className="submission-success">
                  <span className="success-emoji">🥖</span>
                  <h4>Message Sent, Merci!</h4>
                  <p>We've received your note and our bakers will get back to you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Jean Dupont"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. jean@example.com"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="message">Message or Reservation Request</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="4"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us what you'd like to ask or reserve..."
                      required
                    ></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary form-submit-btn">
                    <Send size={16} /> Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Stylized Mock Map */}
            <div className="mock-map">
              <div className="map-accents">
                <div className="map-road horiz-1"></div>
                <div className="map-road horiz-2"></div>
                <div className="map-road vert-1"></div>
                <div className="map-road vert-2"></div>
                <div className="map-pin">
                  <div className="pin-pulse"></div>
                  <MapPin size={24} className="pin-icon" />
                  <span className="pin-label">Lumière</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Styled Contact CSS */}
      <style dangerouslySetInnerHTML={{__html: `
        .contact-section {
          background-color: var(--color-bg-primary);
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--spacing-lg);
          align-items: stretch;
        }

        @media (min-width: 1024px) {
          .contact-grid {
            grid-template-columns: 0.95fr 1.05fr;
          }
        }

        .contact-info-col {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-md);
        }

        .contact-card {
          background: var(--color-bg-secondary);
          border-radius: var(--radius-lg);
          border: 1px solid var(--color-card-border);
          box-shadow: var(--shadow-subtle);
          padding: var(--spacing-md) var(--spacing-lg);
        }

        .contact-card-title {
          font-size: 1.4rem;
          margin-bottom: var(--spacing-md);
          position: relative;
          display: inline-block;
        }

        .contact-card-title::after {
          content: '';
          display: block;
          width: 35px;
          height: 2px;
          background-color: var(--color-accent);
          margin-top: 0.25rem;
        }

        .contact-details {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-md);
        }

        .contact-detail-item {
          display: flex;
          gap: var(--spacing-sm);
          align-items: flex-start;
        }

        .contact-icon {
          color: var(--color-accent);
          flex-shrink: 0;
          margin-top: 0.2rem;
        }

        .contact-detail-item h4 {
          font-family: var(--font-body);
          font-size: 1rem;
          font-weight: 700;
          margin-bottom: 0.15rem;
        }

        .contact-detail-item p {
          font-size: 0.95rem;
          line-height: 1.5;
        }

        /* Baking Schedule */
        .hours-list {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-xs);
        }

        .hours-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.95rem;
          padding: 0.5rem 0;
          border-bottom: 1px solid rgba(44, 27, 24, 0.04);
        }

        .hours-icon {
          color: var(--color-accent);
        }

        .hours-item .day {
          font-weight: 600;
          min-width: 130px;
        }

        .hours-item.closed {
          color: var(--color-text-muted);
          opacity: 0.7;
        }

        .hours-hint {
          font-size: 0.85rem;
          font-style: italic;
          color: var(--color-terracotta);
          margin-top: var(--spacing-sm);
        }

        /* Form Card */
        .form-card {
          margin-bottom: var(--spacing-md);
        }

        .form-intro {
          font-size: 0.95rem;
          line-height: 1.5;
          margin-bottom: var(--spacing-md);
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-sm);
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .form-group label {
          font-size: 0.85rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--color-text-primary);
        }

        .form-group input,
        .form-group textarea {
          background-color: var(--color-bg-primary);
          border: 1px solid var(--color-card-border);
          border-radius: var(--radius-md);
          padding: 0.75rem 1rem;
          font-family: var(--font-body);
          color: var(--color-text-primary);
          transition: var(--transition-fast);
        }

        .form-group input:focus,
        .form-group textarea:focus {
          border-color: var(--color-accent);
          box-shadow: 0 0 0 3px rgba(200, 150, 62, 0.15);
        }

        .form-submit-btn {
          margin-top: 0.5rem;
          width: 100%;
          border: none;
        }

        .submission-success {
          text-align: center;
          padding: var(--spacing-lg) 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
        }

        .success-emoji {
          font-size: 3rem;
          animation: bounce 2s infinite;
        }

        .submission-success h4 {
          font-size: 1.25rem;
          color: var(--color-accent);
        }

        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        /* Mock Map */
        .mock-map {
          height: 160px;
          background: #EAE3DA;
          border: 1px solid var(--color-card-border);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-subtle);
          position: relative;
          overflow: hidden;
        }

        .map-accents {
          width: 100%;
          height: 100%;
          position: relative;
        }

        .map-road {
          background-color: var(--color-bg-primary);
          position: absolute;
        }

        .map-road.horiz-1 { top: 30%; left: 0; width: 100%; height: 8px; }
        .map-road.horiz-2 { top: 75%; left: 0; width: 100%; height: 8px; }
        .map-road.vert-1 { left: 40%; top: 0; width: 8px; height: 100%; }
        .map-road.vert-2 { left: 75%; top: 0; width: 8px; height: 100%; }

        .map-pin {
          position: absolute;
          top: 30%;
          left: 40%;
          transform: translate(-50%, -100%);
          display: flex;
          flex-direction: column;
          align-items: center;
          z-index: 10;
        }

        .pin-icon {
          color: var(--color-terracotta);
          filter: drop-shadow(0 2px 5px rgba(0,0,0,0.15));
        }

        .pin-pulse {
          position: absolute;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: var(--color-terracotta);
          top: 60%;
          transform: scale(1);
          animation: pulse 1.5s infinite ease-out;
          opacity: 0.6;
          z-index: -1;
        }

        .pin-label {
          background: var(--color-text-primary);
          color: var(--color-white);
          font-family: var(--font-heading);
          font-size: 0.75rem;
          font-style: italic;
          padding: 0.1rem 0.5rem;
          border-radius: var(--radius-sm);
          margin-top: 0.15rem;
          box-shadow: var(--shadow-subtle);
        }

        @keyframes pulse {
          0% { transform: scale(0.5); opacity: 0.8; }
          100% { transform: scale(3.5); opacity: 0; }
        }
      `}} />
    </section>
  );
}

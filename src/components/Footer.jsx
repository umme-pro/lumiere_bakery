import React from 'react';
import { Compass } from 'lucide-react';

export default function Footer() {
  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="footer">
      <div className="container footer-container">
        {/* Brand Section */}
        <div className="footer-brand-section">
          <div className="footer-brand" onClick={() => handleScrollTo('home')}>
            <Compass className="footer-brand-icon" />
            <span className="footer-brand-name">Lumière</span>
          </div>
          <p className="footer-tagline">Crafting moments of warmth, one warm sourdough loaf and golden pastry at a time.</p>
          <div className="footer-socials">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="footer-social-link" aria-label="Follow us on Instagram">
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="footer-social-link" aria-label="Follow us on Facebook">
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="footer-social-link" aria-label="Follow us on Twitter">
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
                <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
              </svg>
            </a>
          </div>
        </div>

        {/* Links Section */}
        <div className="footer-links-section">
          <h4 className="footer-section-title">Navigation</h4>
          <ul className="footer-links-list">
            <li><button onClick={() => handleScrollTo('home')}>Home</button></li>
            <li><button onClick={() => handleScrollTo('about')}>About Us</button></li>
            <li><button onClick={() => handleScrollTo('menu')}>Our Menu</button></li>
            <li><button onClick={() => handleScrollTo('gallery')}>Gallery</button></li>
            <li><button onClick={() => handleScrollTo('contact')}>Contact</button></li>
          </ul>
        </div>

        {/* Legals Section */}
        <div className="footer-links-section">
          <h4 className="footer-section-title">Boutique Policy</h4>
          <ul className="footer-links-list">
            <li><a href="#privacy">Privacy & Cookies</a></li>
            <li><a href="#terms">Terms of Service</a></li>
            <li><a href="#allergens">Allergen Information</a></li>
            <li><a href="#orders">Pre-order Guidelines</a></li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="container">
        <div className="footer-bottom-divider"></div>
        <div className="footer-bottom">
          <p className="footer-copyright">&copy; {new Date().getFullYear()} Lumière Bakery. All rights reserved. Made with love for fine patisserie.</p>
          <p className="footer-credits">Crafted beautifully by Antigravity AI.</p>
        </div>
      </div>

      {/* Styled Footer CSS */}
      <style dangerouslySetInnerHTML={{__html: `
        .footer {
          background-color: var(--color-text-primary);
          color: rgba(255, 255, 255, 0.7);
          padding: var(--spacing-xl) 0 var(--spacing-md) 0;
          font-size: 0.95rem;
        }

        .footer-container {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--spacing-lg);
          margin-bottom: var(--spacing-md);
        }

        @media (min-width: 768px) {
          .footer-container {
            grid-template-columns: 2fr 1fr 1fr;
          }
        }

        .footer-brand-section {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-sm);
        }

        .footer-brand {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          cursor: pointer;
          align-self: flex-start;
        }

        .footer-brand-icon {
          color: var(--color-accent);
          width: 1.5rem;
          height: 1.5rem;
        }

        .footer-brand-name {
          font-family: var(--font-heading);
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--color-white);
          letter-spacing: 0.05em;
        }

        .footer-tagline {
          color: rgba(255, 255, 255, 0.55);
          line-height: 1.6;
          max-width: 350px;
          font-size: 0.9rem;
        }

        .footer-socials {
          display: flex;
          gap: 0.75rem;
          margin-top: 0.5rem;
        }

        .footer-social-link {
          color: rgba(255, 255, 255, 0.6);
          background-color: rgba(255, 255, 255, 0.06);
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition-fast);
        }

        .footer-social-link:hover {
          color: var(--color-accent);
          background-color: var(--color-white);
          transform: translateY(-2px);
        }

        /* Links Columns */
        .footer-links-section {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-sm);
        }

        .footer-section-title {
          font-family: var(--font-body);
          font-size: 0.9rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--color-white);
        }

        .footer-links-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .footer-links-list button {
          background: transparent;
          border: none;
          color: rgba(255, 255, 255, 0.6);
          text-align: left;
          cursor: pointer;
          font-size: 0.9rem;
          transition: var(--transition-fast);
          padding: 0;
        }

        .footer-links-list button:hover,
        .footer-links-list a:hover {
          color: var(--color-accent);
          transform: translateX(3px);
        }

        .footer-links-list a {
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.9rem;
          display: inline-block;
        }

        /* Bottom Section */
        .footer-bottom-divider {
          height: 1px;
          background-color: rgba(255, 255, 255, 0.08);
          margin: var(--spacing-md) 0 var(--spacing-sm) 0;
        }

        .footer-bottom {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          font-size: 0.8rem;
          color: rgba(255, 255, 255, 0.4);
        }

        @media (min-width: 768px) {
          .footer-bottom {
            flex-direction: row;
            justify-content: space-between;
          }
        }
      `}} />
    </footer>
  );
}

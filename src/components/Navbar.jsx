import React, { useState, useEffect } from 'react';
import { Menu, X, Compass } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  const navLinks = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Menu', id: 'menu' },
    { label: 'Gallery', id: 'gallery' },
    { label: 'Contact', id: 'contact' }
  ];

  useEffect(() => {
    // 1. Scroll styling trigger
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // 2. Active section detection on scroll
      const scrollPosition = window.scrollY + 160; // Offset for sticky navbar
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Offset for navbar height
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
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        {/* Brand/Logo */}
        <div className="brand" onClick={() => handleNavClick('home')}>
          <Compass className="brand-icon" />
          <span className="brand-name">Lumière</span>
        </div>

        {/* Desktop Links */}
        <ul className="nav-links-desktop">
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => handleNavClick(link.id)}
                className={`nav-btn ${activeSection === link.id ? 'active' : ''}`}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Mobile Hamburger Toggle */}
        <button
          className="mobile-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      <div className={`mobile-drawer ${isOpen ? 'open' : ''}`}>
        <ul className="nav-links-mobile">
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => handleNavClick(link.id)}
                className={`nav-btn-mobile ${activeSection === link.id ? 'active' : ''}`}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Stylized Navbar CSS */}
      <style dangerouslySetInnerHTML={{__html: `
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          padding: 1.5rem 0;
          transition: var(--transition-smooth);
          background: transparent;
          border-bottom: 1px solid transparent;
        }
        
        .navbar.scrolled {
          padding: 1rem 0;
          background: rgba(252, 249, 245, 0.85);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(200, 150, 62, 0.08);
          box-shadow: 0 4px 30px rgba(44, 27, 24, 0.03);
        }

        .nav-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          cursor: pointer;
          transition: var(--transition-fast);
        }

        .brand:hover {
          opacity: 0.85;
        }

        .brand-icon {
          color: var(--color-accent);
          width: 1.75rem;
          height: 1.75rem;
        }

        .brand-name {
          font-family: var(--font-heading);
          font-size: 1.6rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          color: var(--color-text-primary);
        }

        .nav-links-desktop {
          display: none;
          list-style: none;
          gap: 2rem;
          align-items: center;
        }

        @media (min-width: 768px) {
          .nav-links-desktop {
            display: flex;
          }
        }

        .nav-btn {
          background: transparent;
          border: none;
          color: var(--color-text-muted);
          font-weight: 500;
          font-size: 0.95rem;
          letter-spacing: 0.02em;
          cursor: pointer;
          padding: 0.5rem 0.25rem;
          position: relative;
          transition: var(--transition-fast);
        }

        .nav-btn:hover {
          color: var(--color-accent);
        }

        .nav-btn::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 2px;
          background-color: var(--color-accent);
          transform: scaleX(0);
          transform-origin: right;
          transition: transform 0.3s ease;
        }

        .nav-btn:hover::after,
        .nav-btn.active::after {
          transform: scaleX(1);
          transform-origin: left;
        }

        .nav-btn.active {
          color: var(--color-text-primary);
          font-weight: 600;
        }

        .mobile-toggle {
          background: transparent;
          border: none;
          color: var(--color-text-primary);
          cursor: pointer;
          padding: 0.25rem;
          display: block;
          z-index: 1001;
        }

        @media (min-width: 768px) {
          .mobile-toggle {
            display: none;
          }
        }

        /* Mobile Drawer */
        .mobile-drawer {
          position: fixed;
          top: 0;
          right: 0;
          width: 280px;
          height: 100vh;
          background-color: var(--color-bg-secondary);
          z-index: 999;
          transform: translateX(100%);
          transition: var(--transition-smooth);
          box-shadow: -10px 0 30px rgba(44, 27, 24, 0.05);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .mobile-drawer.open {
          transform: translateX(0);
        }

        .nav-links-mobile {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 2rem;
          align-items: center;
          width: 100%;
        }

        .nav-btn-mobile {
          background: transparent;
          border: none;
          font-size: 1.25rem;
          font-family: var(--font-heading);
          color: var(--color-text-muted);
          cursor: pointer;
          padding: 0.5rem 1rem;
          transition: var(--transition-fast);
        }

        .nav-btn-mobile:hover,
        .nav-btn-mobile.active {
          color: var(--color-accent);
          font-weight: 700;
          transform: scale(1.05);
        }
      `}} />
    </nav>
  );
}

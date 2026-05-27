import React from 'react';
import heroBackground from '../assets/hero_background.png';

export default function Hero() {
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
    <header id="home" className="hero-section" style={{ backgroundImage: `url(${heroBackground})` }}>
      <div className="hero-overlay"></div>
      <div className="container hero-container">
        <div className="hero-content animate-fade-in">
          <p className="hero-pretitle">Welcome to Lumière Bakery</p>
          <h1 className="hero-title">Crafted by Hand, Baked with Love</h1>
          <p className="hero-description">
            Experience the exquisite art of traditional French baking. From crusty stone-hearth sourdough to melt-in-your-mouth laminated pastries, we bake happiness fresh every single dawn.
          </p>
          <div className="hero-actions">
            <button onClick={() => handleScrollTo('menu')} className="btn btn-primary">
              Explore Our Menu
            </button>
            <button onClick={() => handleScrollTo('about')} className="btn btn-secondary hero-btn-secondary">
              Our Story
            </button>
          </div>
        </div>
      </div>

      {/* Styled Hero CSS */}
      <style dangerouslySetInnerHTML={{__html: `
        .hero-section {
          height: 100vh;
          min-height: 600px;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          position: relative;
          display: flex;
          align-items: center;
          color: var(--color-white);
        }

        .hero-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            to bottom,
            rgba(44, 27, 24, 0.55) 0%,
            rgba(44, 27, 24, 0.45) 60%,
            rgba(252, 249, 245, 1) 100%
          );
          z-index: 1;
        }

        .hero-container {
          position: relative;
          z-index: 2;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100%;
          text-align: center;
          margin-top: 40px;
        }

        .hero-content {
          max-width: 800px;
          padding: 0 var(--spacing-sm);
        }

        .hero-pretitle {
          font-family: var(--font-heading);
          font-style: italic;
          color: var(--color-accent);
          font-size: clamp(1.1rem, 2vw, 1.5rem);
          margin-bottom: var(--spacing-xs);
          letter-spacing: 0.05em;
        }

        .hero-title {
          font-size: clamp(2.2rem, 5.5vw, 4.5rem);
          color: var(--color-white);
          margin-bottom: var(--spacing-sm);
          text-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
          line-height: 1.15;
        }

        .hero-description {
          font-size: clamp(1rem, 1.25vw, 1.25rem);
          color: rgba(255, 255, 255, 0.9);
          margin: 0 auto var(--spacing-lg) auto;
          line-height: 1.7;
          text-shadow: 0 2px 10px rgba(0, 0, 0, 0.15);
        }

        .hero-actions {
          display: flex;
          justify-content: center;
          gap: 1.25rem;
          flex-wrap: wrap;
        }

        .hero-btn-secondary {
          border-color: var(--color-white);
          color: var(--color-white);
        }

        .hero-btn-secondary:hover {
          background-color: var(--color-white);
          color: var(--color-text-primary);
        }
      `}} />
    </header>
  );
}

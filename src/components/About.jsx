import React from 'react';
import aboutDough from '../assets/about_dough.png';
import { ShieldCheck, Heart, Award } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: <ShieldCheck size={28} />,
      title: "100% Organic Flour",
      desc: "Sourced locally from small, regenerative mills practicing sustainable grain farming."
    },
    {
      icon: <Award size={28} />,
      title: "Traditional Fermentation",
      desc: "Our breads undergo slow, natural cold fermentation up to 36 hours for depth of flavor."
    },
    {
      icon: <Heart size={28} />,
      title: "Hearth Baked",
      desc: "Baked directly on standard stone hearths at blistering heat to achieve the ultimate chewy crust."
    }
  ];

  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="section-title-wrapper">
          <p className="subtitle">The Art of Baking</p>
          <h2>Our Philosophy & Story</h2>
        </div>

        <div className="about-grid">
          {/* Text Story Column */}
          <div className="about-text-col">
            <h3 className="about-subtitle">Slow Bread. Pure Craft.</h3>
            <p className="about-paragraph">
              Founded in the heart of the community, Lumière Bakery was born out of a simple, uncompromising desire: to return to the ancient, honest traditions of artisan baking. We believe that true bread requires only three ingredients—flour, water, and sea salt—elevated through time and patient craftsmanship.
            </p>
            <p className="about-paragraph">
              Every morning, long before the sun kisses the horizon, our bakers are already hard at work. We knead by hand, score under warm lights, and bake in a massive stone hearth. We don't believe in shortcuts, artificial yeast, or industrial speed. Time is our most valuable ingredient, allowing natural wild cultures to develop unparalleled depth of flavor and easily digestible, airy crumbs.
            </p>

            <div className="about-highlights-list">
              {highlights.map((item, idx) => (
                <div key={idx} className="about-highlight-card">
                  <div className="about-highlight-icon-wrapper">
                    {item.icon}
                  </div>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Image Column */}
          <div className="about-image-col">
            <div className="about-image-wrapper zoom-container">
              <img src={aboutDough} alt="Baker hands kneading dough dusted with flour" className="zoom-img about-img" />
              <div className="about-image-overlay">
                <span className="about-overlay-year">EST. 2018</span>
              </div>
            </div>
            <div className="about-decorator-box"></div>
          </div>
        </div>
      </div>

      {/* Styled About CSS */}
      <style dangerouslySetInnerHTML={{__html: `
        .about-section {
          background-color: var(--color-bg-secondary);
          position: relative;
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--spacing-xl);
          align-items: center;
        }

        @media (min-width: 1024px) {
          .about-grid {
            grid-template-columns: 1.1fr 0.9fr;
          }
        }

        .about-text-col {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-md);
        }

        .about-subtitle {
          color: var(--color-text-primary);
          font-size: 1.8rem;
          line-height: 1.3;
        }

        .about-paragraph {
          margin-bottom: 0.5rem;
          line-height: 1.7;
        }

        .about-highlights-list {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-md);
          margin-top: var(--spacing-md);
        }

        .about-highlight-card {
          display: flex;
          gap: var(--spacing-sm);
          align-items: flex-start;
        }

        .about-highlight-icon-wrapper {
          color: var(--color-accent);
          background-color: rgba(200, 150, 62, 0.08);
          padding: 0.75rem;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .about-highlight-card h4 {
          font-family: var(--font-body);
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--color-text-primary);
          margin-bottom: 0.25rem;
        }

        .about-highlight-card p {
          font-size: 0.95rem;
          line-height: 1.5;
        }

        /* Image Styling */
        .about-image-col {
          position: relative;
          padding-bottom: 20px;
          padding-right: 20px;
        }

        .about-image-wrapper {
          position: relative;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-medium);
          z-index: 2;
          aspect-ratio: 4 / 3;
        }

        .about-img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: var(--radius-lg);
        }

        .about-image-overlay {
          position: absolute;
          bottom: 1.5rem;
          right: 1.5rem;
          background-color: var(--color-text-primary);
          color: var(--color-white);
          padding: 0.5rem 1.25rem;
          border-radius: var(--radius-full);
          font-family: var(--font-heading);
          font-style: italic;
          font-size: 0.9rem;
          letter-spacing: 0.05em;
          box-shadow: var(--shadow-subtle);
        }

        .about-decorator-box {
          position: absolute;
          bottom: 0;
          right: 0;
          width: 80%;
          height: 80%;
          border: 2px solid var(--color-accent);
          border-radius: var(--radius-lg);
          z-index: 1;
          opacity: 0.3;
          pointer-events: none;
        }
      `}} />
    </section>
  );
}

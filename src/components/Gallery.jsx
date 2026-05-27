import React from 'react';
import sourdoughLoaf from '../assets/sourdough_loaf.png';
import rusticBaguettes from '../assets/rustic_baguettes.png';
import butterCroissants from '../assets/butter_croissants.png';
import chocolateTarts from '../assets/chocolate_tarts.png';
import macaronAssortment from '../assets/macaron_assortment.png';
import heroBackground from '../assets/hero_background.png';

export default function Gallery() {
  const galleryItems = [
    {
      id: 1,
      image: butterCroissants,
      title: "Laminated Viennoiserie",
      tag: "Croissant Layers"
    },
    {
      id: 2,
      image: sourdoughLoaf,
      title: "Rustic Boule Scoring",
      tag: "Artisan Sourdough"
    },
    {
      id: 3,
      image: chocolateTarts,
      title: "Gourmet Ganache",
      tag: "Fine Patisserie"
    },
    {
      id: 4,
      image: macaronAssortment,
      title: "Pastel Meringues",
      tag: "Macaron Collection"
    },
    {
      id: 5,
      image: rusticBaguettes,
      title: "Stone-Hearth Crust",
      tag: "Traditional Baguettes"
    },
    {
      id: 6,
      image: heroBackground,
      title: "Morning Sunbeams",
      tag: "The Bakery Interior"
    }
  ];

  return (
    <section id="gallery" className="section gallery-section">
      <div className="container">
        <div className="section-title-wrapper">
          <p className="subtitle">Visual Feast</p>
          <h2>Our Baking Gallery</h2>
        </div>

        <div className="gallery-grid">
          {galleryItems.map((item) => (
            <div key={item.id} className="gallery-item zoom-container">
              <img src={item.image} alt={item.title} className="zoom-img gallery-img" />
              <div className="gallery-overlay">
                <span className="gallery-tag">{item.tag}</span>
                <h3 className="gallery-title">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Styled Gallery CSS */}
      <style dangerouslySetInnerHTML={{__html: `
        .gallery-section {
          background-color: var(--color-bg-secondary);
        }

        .gallery-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--spacing-md);
        }

        @media (min-width: 600px) {
          .gallery-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (min-width: 1024px) {
          .gallery-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        .gallery-item {
          aspect-ratio: 1 / 1;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-subtle);
          position: relative;
          cursor: pointer;
        }

        .gallery-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          border-radius: var(--radius-lg);
        }

        .gallery-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            to top,
            rgba(44, 27, 24, 0.85) 0%,
            rgba(44, 27, 24, 0.3) 60%,
            transparent 100%
          );
          opacity: 0;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: var(--spacing-md);
          border-radius: var(--radius-lg);
          transition: var(--transition-smooth);
          z-index: 2;
        }

        .gallery-item:hover .gallery-overlay {
          opacity: 1;
        }

        .gallery-tag {
          font-size: 0.8rem;
          color: var(--color-accent);
          text-transform: uppercase;
          font-weight: 700;
          letter-spacing: 0.05em;
          margin-bottom: 0.25rem;
        }

        .gallery-title {
          font-size: 1.3rem;
          color: var(--color-white);
          font-weight: 700;
        }
      `}} />
    </section>
  );
}

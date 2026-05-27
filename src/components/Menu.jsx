import React, { useState } from 'react';
import sourdoughLoaf from '../assets/sourdough_loaf.png';
import rusticBaguettes from '../assets/rustic_baguettes.png';
import butterCroissants from '../assets/butter_croissants.png';
import chocolateTarts from '../assets/chocolate_tarts.png';
import macaronAssortment from '../assets/macaron_assortment.png';

export default function Menu() {
  const [activeTab, setActiveTab] = useState('all');

  const categories = [
    { key: 'all', label: 'All Creations' },
    { key: 'breads', label: 'Artisanal Breads' },
    { key: 'viennoiserie', label: 'Viennoiserie' },
    { key: 'patisserie', label: 'Fine Patisserie' }
  ];

  const menuItems = [
    {
      id: 1,
      name: "Rustic Sourdough Boule",
      price: "$8.50",
      category: "breads",
      desc: "Our signature wild culture boule, naturally fermented for 36 hours and hearth-baked to deep caramelization.",
      image: sourdoughLoaf,
      badge: "Organic Sourdough"
    },
    {
      id: 2,
      name: "Laminated Butter Croissant",
      price: "$4.50",
      category: "viennoiserie",
      desc: "Light, layered pastry made with 100% fine French butter, boasting a crispy crust and a tender, honeycombed center.",
      image: butterCroissants,
      badge: "House Signature"
    },
    {
      id: 3,
      name: "Artisan French Baguette",
      price: "$4.00",
      category: "breads",
      desc: "Traditional levain baguette featuring a high-hydration interior, crisp, blistered crust, and delicate toasted aroma.",
      image: rusticBaguettes,
      badge: "Freshly Baked"
    },
    {
      id: 4,
      name: "Dark Chocolate Ganache Tart",
      price: "$7.50",
      category: "patisserie",
      desc: "Luxurious single-origin dark chocolate ganache set in a crisp cacao pastry shell, adorned with real gold leaf and fresh raspberries.",
      image: chocolateTarts,
      badge: "Chef's Special"
    },
    {
      id: 5,
      name: "Pastel Macaron Assortment",
      price: "$14.50",
      category: "patisserie",
      desc: "A boutique box of six classic meringue cookies including Madagascar Vanilla, Sicilian Pistachio, and Salted Caramel.",
      image: macaronAssortment,
      badge: "Gluten-Free"
    },
    {
      id: 6,
      name: "Pain au Chocolat",
      price: "$5.25",
      category: "viennoiserie",
      desc: "Flaky puff pastry wrapped around two sticks of bittersweet Valrhona chocolate, served warm.",
      image: butterCroissants, // Reusing laminated pastry for pain au chocolat styling
      badge: "Best Seller"
    }
  ];

  const filteredItems = activeTab === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeTab);

  return (
    <section id="menu" className="section menu-section">
      <div className="container">
        <div className="section-title-wrapper">
          <p className="subtitle">From the Stone Hearth</p>
          <h2>Our Signature Menu</h2>
        </div>

        {/* Filter Navigation */}
        <div className="menu-tabs">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveTab(cat.key)}
              className={`menu-tab-btn ${activeTab === cat.key ? 'active' : ''}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="menu-grid">
          {filteredItems.map((item) => (
            <article key={item.id} className="menu-card animate-fade-in">
              <div className="menu-card-image-wrapper zoom-container">
                <img src={item.image} alt={item.name} className="zoom-img menu-card-img" />
                {item.badge && (
                  <span className="menu-card-badge">{item.badge}</span>
                )}
              </div>
              <div className="menu-card-content">
                <div className="menu-card-header">
                  <h3 className="menu-card-name">{item.name}</h3>
                  <span className="menu-card-price">{item.price}</span>
                </div>
                <p className="menu-card-desc">{item.desc}</p>
                <div className="menu-card-divider"></div>
                <div className="menu-card-footer">
                  <span className="menu-card-tag">{item.category === 'breads' ? 'Stone-Hearth' : item.category === 'viennoiserie' ? 'Viennoiserie' : 'Patisserie'}</span>
                  <span className="menu-card-order-hint">Available Daily</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Styled Menu CSS */}
      <style dangerouslySetInnerHTML={{__html: `
        .menu-section {
          background-color: var(--color-bg-primary);
        }

        .menu-tabs {
          display: flex;
          justify-content: center;
          gap: 0.75rem;
          flex-wrap: wrap;
          margin-bottom: var(--spacing-xl);
        }

        .menu-tab-btn {
          background: var(--color-bg-secondary);
          color: var(--color-text-muted);
          border: 1px solid var(--color-card-border);
          padding: 0.6rem 1.5rem;
          border-radius: var(--radius-full);
          font-weight: 600;
          font-size: 0.85rem;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          cursor: pointer;
          transition: var(--transition-smooth);
        }

        .menu-tab-btn:hover {
          background: rgba(200, 150, 62, 0.08);
          color: var(--color-accent);
        }

        .menu-tab-btn.active {
          background: var(--color-accent);
          color: var(--color-white);
          border-color: var(--color-accent);
          box-shadow: 0 4px 15px rgba(200, 150, 62, 0.2);
        }

        /* Menu Grid */
        .menu-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--spacing-lg);
        }

        @media (min-width: 768px) {
          .menu-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (min-width: 1024px) {
          .menu-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        /* Menu Card */
        .menu-card {
          background: var(--color-bg-secondary);
          border-radius: var(--radius-lg);
          border: 1px solid var(--color-card-border);
          box-shadow: var(--shadow-subtle);
          overflow: hidden;
          transition: var(--transition-smooth);
          display: flex;
          flex-direction: column;
        }

        .menu-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-medium);
          border-color: rgba(200, 150, 62, 0.25);
        }

        .menu-card-image-wrapper {
          width: 100%;
          aspect-ratio: 16 / 10;
          position: relative;
        }

        .menu-card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .menu-card-badge {
          position: absolute;
          top: 1rem;
          left: 1rem;
          background: rgba(44, 27, 24, 0.85);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          color: var(--color-accent);
          border: 1px solid var(--color-accent);
          padding: 0.3rem 0.8rem;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          border-radius: var(--radius-full);
          box-shadow: var(--shadow-subtle);
        }

        .menu-card-content {
          padding: var(--spacing-md);
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }

        .menu-card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 0.5rem;
          margin-bottom: var(--spacing-xs);
        }

        .menu-card-name {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--color-text-primary);
        }

        .menu-card-price {
          font-family: var(--font-heading);
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--color-accent);
          flex-shrink: 0;
        }

        .menu-card-desc {
          font-size: 0.95rem;
          line-height: 1.5;
          margin-bottom: var(--spacing-md);
          flex-grow: 1;
        }

        .menu-card-divider {
          height: 1px;
          background: var(--color-card-border);
          margin-bottom: var(--spacing-sm);
          width: 100%;
        }

        .menu-card-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.8rem;
          color: var(--color-text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          font-weight: 600;
        }

        .menu-card-tag {
          color: var(--color-terracotta);
        }
      `}} />
    </section>
  );
}

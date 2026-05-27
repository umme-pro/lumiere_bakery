# Lumière Bakery 🥖✨
> *Crafted by hand, baked with love.*

Welcome to the official repository for **Lumière Bakery**, a premium, visually stunning single-page scrolling website designed for a boutique artisan French bakery.

---

## 🔗 Open the Website

### Option 1: Live Hosted Site (GitHub Pages)
Once GitHub Actions finishes building, you can open and share your website directly on GitHub:

👉 **[Lumière Bakery Live on GitHub Pages (https://umme-pro.github.io/lumiere_bakery/)](https://umme-pro.github.io/lumiere_bakery/)**

---

### Option 2: Local Development Server
The local server is running in your workspace! You can open and edit the site instantly:

👉 **[Launch Local Development Server (http://localhost:5173/)](http://localhost:5173/)**

If the server is ever stopped, you can boot it back up with:
```powershell
$env:Path = "C:\Program Files\nodejs;" + $env:Path
npm run dev
```

---

## 🎨 Visual Identity & Design System
Lumière's brand is centered around a warm-luxury minimalist aesthetic reminiscent of a cozy, high-end Parisian patisserie.

- **Warm Cream Background (`#FCF9F5`)**: Inviting, soft linen backdrop.
- **Deep Chocolate Text (`#2C1B18`)**: High-contrast, readable dark cocoa tone.
- **Caramel Gold Accents (`#C8963E`)**: Shimmering gold highlights for highlights, buttons, and borders.
- **Terracotta Rose (`#A25A38`)**: Warm clay-red secondary highlight for badges and tags.
- **Typography Scale**:
  - **Headings**: *Playfair Display* (Luxurious, organic, elegant serif)
  - **Body Text**: *Plus Jakarta Sans* (Clean, readable, modern sans-serif)

---

## 🚀 Key Features

- **Sticky Glassmorphic Header**: Adapts dynamic scroll highlights (`backdrop-filter`) as you explore different sections and features a responsive slide-out mobile drawer.
- **Artisan Narrative Hero**: An immersive full-viewport banner highlighting freshly baked stone-hearth goods.
- **About & Philosophy**: An asymmetrical two-column layout showing the bakery's leavening story accompanied by raw flour-kneading details.
- **Filterable Showcase Menu**: Category filter tabs (All, Breads, Viennoiserie, Patisserie) with custom animations and item pricing badges.
- **Masonry Visual Gallery**: A 3-column masonry grid showcasing high-fidelity close-ups of bakery goods with blur overlay tags on hover.
- **Schedule & Reservation Info**: Contains stylized contact information, operating hours, a feedback form, and a customized map layout featuring a pulsing location pin.
- **Print-to-PDF Stylesheet**: Pre-bundled with `@media print` rules, allowing the website to print headlessly to a pixel-perfect PDF without blank animation blocks.

---

## 🛠️ Technology Stack
- **Framework**: React (Vite)
- **Styling**: Vanilla CSS (CSS variables, CSS Grid, Flexbox, resets)
- **Icons**: Lucide React
- **Asset Generation**: Google Antigravity AI Image Studio

---

## 📁 Repository Structure
```bash
c:\umme\
├── src/
│   ├── assets/            # High-fidelity custom AI-generated images
│   ├── components/        # Isolated modular section components
│   │   ├── Navbar.jsx     # Sticky navigation with scroll observer
│   │   ├── Hero.jsx       # Full-screen atmospheric banner
│   │   ├── About.jsx      # Values list & baker knead narrative
│   │   ├── Menu.jsx       # Tabbed pricing list
│   │   ├── Gallery.jsx    # Photo grid with hover blurs
│   │   ├── Contact.jsx    # Form cards & stylized blinking map
│   │   └── Footer.jsx     # Branding copyright & social inline SVGs
│   ├── App.jsx            # App assembler
│   ├── index.css          # Global Design System tokens & transitions
│   └── main.jsx           # Entrypoint compiler
├── public/                # Static assets & browser favicon
├── index.html             # Preconnected SEO & Google Fonts setup
├── package.json           # Scripts & modules dependencies
└── README.md              # Documentation portal
```

---

## 📄 High-Fidelity PDF Export
To view or print a high-quality physical brochure of the website, download the generated PDF:
👉 **[Lumière Bakery Print PDF (lumiere_bakery.pdf)](file:///C:/umme/lumiere_bakery.pdf)**

*Generated using Chromium Edge Headless rendering technology.*
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      {/* Sticky Navigation Bar */}
      <Navbar />

      {/* Main Page Layout */}
      <main>
        {/* Home Banner */}
        <Hero />

        {/* Story Section */}
        <About />

        {/* Signature Products Section */}
        <Menu />

        {/* Masonry Visuals Grid */}
        <Gallery />

        {/* Opening Hours & Custom Request Form */}
        <Contact />
      </main>

      {/* Footer Details */}
      <Footer />
    </>
  );
}

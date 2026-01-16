import React from 'react';

const Navbar = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="navbar" style={{ position: 'sticky', top: 0, zIndex: 20, background: 'linear-gradient(180deg, rgba(0, 0, 0, 0.8), transparent)' }}>
      <ul className="nav-links">
        <li><a href="#hero" onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }}>HOME</a></li>
        <li><a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}>ABOUT</a></li>
        <li><a href="#events" onClick={(e) => { e.preventDefault(); scrollToSection('events'); }}>EVENTS</a></li>
        <li><a href="#sponsors" onClick={(e) => { e.preventDefault(); scrollToSection('sponsors'); }}>SPONSORS</a></li>
        <li><button className="register-btn">REGISTER NOW</button></li>
      </ul>
    </nav>
  );
};

export default Navbar;
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../static/CSS/NavBarPage.css';
import whiteLogo from '../static/images/whitelogo.png';

const NavBarPage = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="container">

        {/* Logo */}
        <Link to="/" className="nav-logo" onClick={closeMenu}>
          <img src={whiteLogo} alt="FlexiCare" />
          <span className="nav-brand-text">FlexiCare</span>
        </Link>

        {/* Links */}
        <ul className={`nav-links${menuOpen ? ' open' : ''}`}>
          <li><a href="#home"  onClick={closeMenu}>Home</a></li>
          <li><a href="#how"   onClick={closeMenu}>How It Works</a></li>
          <li><a href="#about" onClick={closeMenu}>About</a></li>
          <li>
            <Link to="/login" className="btn-book" onClick={closeMenu}>
              Book Now
            </Link>
          </li>
        </ul>

        {/* Hamburger */}
        <button
          className="nav-toggle"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(prev => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

      </div>
    </nav>
  );
};

export default NavBarPage;
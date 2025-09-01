import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import './Navbar.css';
import logo from '../../assets/logo.png';
import menuIcon from '../../assets/menu-icon.png';

const Navbar = () => {
  const [sticky, setSticky] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`container ${sticky ? 'dark-nav' : ''}`}>
      <img src={logo} alt="Logo" className="logo" />

      {/* Hamburger menu for mobile */}
      <img
        src={menuIcon}
        alt="Menu"
        className="menu-icon"
        onClick={() => setMenuOpen(true)}
      />

      {/* Side Drawer Menu */}
      <ul className={`side-menu ${menuOpen ? 'show' : ''}`}>
        {menuOpen && (
          <span className="close-btn" onClick={() => setMenuOpen(false)}>×</span>
        )}
        <li><Link to="hero" smooth={true} offset={0} duration={500} onClick={() => setMenuOpen(false)}>Home</Link></li>
        <li><Link to="program" smooth={true} offset={-260} duration={500} onClick={() => setMenuOpen(false)}>Program</Link></li>
        <li><Link to="about" smooth={true} offset={-150} duration={500} onClick={() => setMenuOpen(false)}>About Us</Link></li>
        <li><Link to="campus" smooth={true} offset={-260} duration={500} onClick={() => setMenuOpen(false)}>Campus</Link></li>
        <li><Link to="testimonal" smooth={true} offset={-260} duration={500} onClick={() => setMenuOpen(false)}>Testimonials</Link></li>
        <li><Link to="contact" smooth={true} offset={-260} duration={500} onClick={() => setMenuOpen(false)}><button className="btn">Contact Us</button></Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;

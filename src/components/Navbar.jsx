import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'glass-panel scrolled' : ''}`}>
      <div className="container nav-container">
        <a href="#home" className="logo">
          NEXUS<span className="text-gradient">3D</span>
        </a>
        <ul className="nav-links">
          <li><a href="#sales">Models</a></li>
          <li><a href="#service">Service</a></li>
          <li><a href="#booking" className="btn-primary">Pre-Order</a></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

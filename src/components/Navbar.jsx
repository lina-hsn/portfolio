import { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };
  
  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo" onClick={() => scrollToSection('hero')}>
          Mon Portfolio
        </div>
        
        <div className={`nav-links ${isOpen ? 'active' : ''}`}>
          <button onClick={() => scrollToSection('hero')}>Accueil</button>
          <button onClick={() => scrollToSection('about')}>À propos</button>
          <button onClick={() => scrollToSection('projects')}>Projets</button>
          <button onClick={() => scrollToSection('contact')}>Contact</button>
        </div>
        
        <div className="burger" onClick={() => setIsOpen(!isOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
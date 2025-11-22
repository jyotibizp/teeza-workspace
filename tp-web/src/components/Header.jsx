import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Header.css'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const scrollToSection = (sectionId) => {
    if (location.pathname !== '/') {
      // If not on home page, navigate to home first then scroll
      window.location.href = `/#${sectionId}`
      return
    }
    
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  const handleNavClick = () => {
    setIsMenuOpen(false)
  }

  return (
    <>
      <div className="pre-header">
        <div className="container">
          <div className="contact-bar">
            <div className="contact-item">
              <a href="mailto:contact@teezaif.com">contact@teezaif.com</a>
            </div>
            <div className="contact-item">
              <a href="tel:+918123988452">+91 8123 988 452</a>
            </div>
          </div>
        </div>
      </div>

      <header className="header">
        <div className="container">
          <div className="nav-brand">
            <Link to="/" onClick={handleNavClick}>
              <h2>Teeza AI Frameworks</h2>
            </Link>
          </div>
        
        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <ul className="nav-list">
            <li><Link to="/" onClick={handleNavClick}>Home</Link></li>
            <li><a href="#services" onClick={() => scrollToSection('services')}>Services</a></li>
            <li><Link to="/specializations" onClick={handleNavClick}>Specializations</Link></li>
            <li><Link to="/tech-stack" onClick={handleNavClick}>Technology</Link></li>
            <li><a href="#about" onClick={() => scrollToSection('about')}>About</a></li>
            <li><a href="#contact" onClick={() => scrollToSection('contact')}>Contact</a></li>
          </ul>
        </nav>

        <button 
          className="menu-toggle"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
    </>
  )
}

export default Header

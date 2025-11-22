import React from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Teeza AI Frameworks</h3>
            <p>
              Your expert partner for RAG systems, NL2SQL bots, and AI agent development. 
              We build intelligent automation solutions that transform how businesses interact with data and knowledge.
            </p>
            {/* <div className="social-links">
              <a href="#" aria-label="LinkedIn">💼</a>
              <a href="#" aria-label="Twitter">🐦</a>
              <a href="#" aria-label="GitHub">🐙</a>
              <a href="#" aria-label="Email">📧</a>
            </div> */}
          </div>

          <div className="footer-section">
            <h4>Services</h4>
            <ul>
              <li><Link to="/specializations">RAG Systems</Link></li>
              <li><Link to="/specializations">NL2SQL Bots</Link></li>
              <li><Link to="/specializations">AI Agents</Link></li>
              <li><Link to="/specializations">Conversational AI</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Technologies</h4>
            <ul>
              <li><Link to="/tech-stack">NL2SQL Engines</Link></li>
              <li><Link to="/tech-stack">RAG (LangChain & LangGraph)</Link></li>
              <li><Link to="/tech-stack">AI Agents</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Company</h4>
            <ul>
              <li><a href="#about" onClick={() => scrollToSection('about')}>About Us</a></li>
              <li><a href="#contact" onClick={() => scrollToSection('contact')}>Contact</a></li>
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link to="/terms-of-service">Terms of Service</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <div className="contact-info">
              <p>📧 contact@teezaif.com</p>
              <p>📱 +91 8123 988 452</p>
              <p>🌍 Global Remote Team</p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-divider"></div>
          <div className="footer-bottom-content">
            <p>&copy; {currentYear} Teeza AI Frameworks. All rights reserved.</p>
            <p>Building intelligent RAG systems and AI agents that work</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

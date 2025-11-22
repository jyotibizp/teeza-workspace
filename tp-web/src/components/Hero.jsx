import React from 'react'
import './Hero.css'

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              We don't just code.
              <span className="highlight"> We architect intelligent solutions that work.</span>
            </h1>
            <p className="hero-subtitle">
              Teeza AI Frameworks specializes in RAG-powered systems, NL2SQL bots, and AI agents. 
              We build enterprise-grade automation solutions with multi-source data integration and compliance controls.
            </p>
            <div className="hero-stats">
              <div className="stat">
                <h3>95%+</h3>
                <p>Project Success Rate</p>
              </div>
              <div className="stat">
                <h3>300%+</h3>
                <p>Average Client ROI</p>
              </div>
              <div className="stat">
                <h3>24/7</h3>
                <p>Production Support</p>
              </div>
            </div>
            <div className="hero-buttons">
              <button className="btn btn-primary" onClick={scrollToContact}>
                Start Your AI Project
              </button>
              <button className="btn btn-secondary" onClick={() => document.getElementById('services').scrollIntoView({ behavior: 'smooth' })}>
                View Our Services
              </button>
            </div>
          </div>
                      <div className="hero-visual">
              <div className="tech-grid">
                <div className="tech-item ai">RAG Systems</div>
                <div className="tech-item data">NL2SQL & UI</div>
                <div className="tech-item cloud">AI Agents</div>
                <div className="tech-item devops">Automation</div>
              </div>
            </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

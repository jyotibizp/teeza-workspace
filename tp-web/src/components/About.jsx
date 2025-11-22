import React from 'react'
import './About.css'

const About = () => {


  const stats = [
    { number: '95%+', label: 'Project Success Rate' },
    { number: '300%+', label: 'Average Client ROI' },
    { number: '5+', label: 'Years AI Experience' },
    { number: '4.8/5', label: 'Client Satisfaction' }
  ]

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <div className="section-header">
              <h2>High-quality specialists who work differently</h2>
              <p>Real solutions for real problems - when budgets are tight and paths aren't clear</p>
            </div>
            
            <div className="about-description">
              <p>
                Let's be honest: most companies need expert technology guidance, but can't afford 
                full-time specialist salaries. Projects often have uncertain outcomes. Budgets are 
                tight but quality can't be compromised.
              </p>
              <p>
                That's where we come in. We start with your actual business challenges, not our favorite technologies. 
                Our engagement models adapt to your budget, timeline, and changing requirements - no rigid contracts 
                or cookie-cutter solutions. We deliver high-quality specialists and enterprise-grade solutions, 
                even when budgets are tight or success paths are uncertain. We become part of your team, sharing both the 
                risks and the rewards. Your success is our success.
              </p>
              <div className="approach-highlights">
                <span className="highlight-badge">🎯 Problem-first approach</span>
                <span className="highlight-badge">💡 Flexible & adaptive models</span>
                <span className="highlight-badge">🔧 Quality without compromise</span>
              </div>
            </div>

            <div className="company-stats">
              {stats.map((stat, index) => (
                <div key={index} className="stat-item">
                  <h3>{stat.number}</h3>
                  <p>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>


        </div>
      </div>
    </section>
  )
}

export default About

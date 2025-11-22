import React from 'react'
import './Services.css'

const Services = () => {
  const serviceModels = [
    {
      icon: '👨‍💼',
      title: 'Part-Time/Remote CTO',
      description: 'Strategic technology leadership tailored to your needs - from shared strategic guidance to full executive support, all without the full-time overhead.',
      features: [
        'Technology Strategy & Roadmap',
        'Architecture & Technical Decisions',
        'Team Leadership & Mentoring',
        'Vendor & Technology Evaluation',
        'Risk Assessment & Mitigation',
        'Board & Stakeholder Communication',
        'Shared Strategic Leadership',
        'Flexible Engagement Terms'
      ]
    },
    {
      icon: '🔧',
      title: 'Plug-Fix-Remove',
      description: 'Deploy high-quality specialists exactly when you need them to solve critical issues and move the needle, then remove them when the job is done.',
      features: [
        'Critical Issue Resolution',
        'Expert Problem Solving',
        'Rapid Deployment & Exit',
        'Cost-Effective Expertise',
        'No Long-term Commitments',
        'Performance-based Engagement',
        'Knowledge Transfer on Exit',
        'Minimal Overhead Impact'
      ]
    },
    {
      icon: '👥',
      title: 'Hired-for-You-Managed-by-Us',
      description: 'Dedicated team augmentation where we handle recruitment, management, and delivery while you focus on your business.',
      features: [
        'Talent Sourcing & Vetting',
        'Team Management & Oversight',
        'Quality Assurance',
        'Performance Monitoring',
        'Regular Progress Updates',
        'Risk & Issue Management'
      ]
    },
    {
      icon: '🏗️',
      title: 'Foundation Building',
      description: 'Establish robust technical architecture and team structures that scale with your business growth.',
      features: [
        'Technical Architecture Design',
        'Development Process Setup',
        'Team Structure & Hiring',
        'Code Quality Standards',
        'Infrastructure Planning',
        'Documentation & Knowledge Transfer'
      ]
    },
    {
      icon: '🎯',
      title: 'Market Fit MVP',
      description: 'Rapid prototype development to validate product-market fit with minimal investment and maximum learning.',
      features: [
        'Rapid Prototyping',
        'User Feedback Integration',
        'Iterative Development',
        'Market Validation Support',
        'Analytics & Metrics Setup',
        'Pivot Strategy Planning'
      ]
    },
    {
      icon: '🚀',
      title: 'Build Deploy Transfer (BDT)',
      description: 'Complete solution development with comprehensive knowledge transfer, ensuring your team can maintain and evolve the system.',
      features: [
        'End-to-end Development',
        'Production Deployment',
        'Comprehensive Documentation',
        'Team Training & Handover',
        'Ongoing Support Period',
        'Maintenance Guidelines'
      ]
    }
  ]



  return (
    <section id="services" className="services">
      <div className="container">
        {/* Service Models Section */}
        <div className="service-models-section">
          <div className="services-grid">
            {serviceModels.map((service, index) => (
              <div key={index} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h4>{service.title}</h4>
                <p>{service.description}</p>
                <ul className="service-features">
                  {service.features.map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>


      </div>
    </section>
  )
}

export default Services

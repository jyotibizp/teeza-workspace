import React from 'react'
import { Link } from 'react-router-dom'
import '../components/Services.css'

const SpecializationsPage = () => {
  const technicalSpecializations = [
    {
      icon: '🔍',
      title: 'RAG Systems & Data Integration',
      description: 'Build intelligent retrieval-augmented generation systems with multi-source data integration. Combine knowledge bases with AI reasoning across diverse enterprise systems.',
      features: [
        'Agentic RAG Systems with LangGraph',
        'Multi-source Data Integration',
        'Hybrid Retrieval Systems',
        'Enterprise System Connectivity',
        'Real-time Knowledge Integration',
        'Unified Data Insights'
      ]
    },
    {
      icon: '🗄️',
      title: 'NL2SQL Bots & UI Modernization',
      description: 'Transform natural language into database queries with modern conversational interfaces. Enable business users to query complex databases using plain English through intuitive UI experiences.',
      features: [
        'Custom NL2SQL Engines',
        'Conversational Database UI',
        'Natural Language Querying',
        'Modern Interface Design',
        'Real-time Query Results',
        'Business Intelligence Dashboards'
      ]
    },
    {
      icon: '🤖',
      title: 'AI Agents & Workflow Automation',
      description: 'Deploy intelligent AI agents with LangGraph multi-actor systems for complex workflow automation, rules validation, and report generation.',
      features: [
        'LangGraph Multi-Actor Systems',
        'Complex Workflow Automation',
        'Rules Validation & Reporting',
        'Intelligent Logging & Dashboards',
        'Knowledge Graph Storage',
        'Multi-step Process Orchestration'
      ]
    },
    {
      icon: '💬',
      title: 'Conversational AI & Support Automation',
      description: 'Build intelligent chatbots and support automation systems with API integration, semantic search, and automated ticket management.',
      features: [
        'Intelligent Chatbots',
        'Support Ticket Automation',
        'Semantic Search Systems',
        'Priority Classification',
        'Multi-language Support',
        'Voice Integration'
      ]
    },
    {
      icon: '📄',
      title: 'Document Processing & OCR',
      description: 'Extract insights from documents using advanced OCR and AI processing. From invoice parsing to resume analysis, we automate document workflows.',
      features: [
        'Advanced OCR Technology',
        'Invoice & Resume Parsing',
        'Data Extraction',
        'Document Classification',
        'Form Processing',
        'Content Analysis'
      ]
    },
    {
      icon: '🕸️',
      title: 'Knowledge Graph Development',
      description: 'Build intelligent knowledge graphs using Neo4j to connect and understand complex relationships between data entities and concepts.',
      features: [
        'Neo4j Graph Database',
        'Entity Relationship Mapping',
        'Semantic Knowledge Graphs',
        'Graph-based AI Reasoning',
        'Knowledge Discovery',
        'Intelligent Data Connections'
      ]
    }
  ]

  const advancedSpecializations = [
    {
      icon: '✅',
      title: 'LangGraph Multi-Actor Automation',
      description: 'Complex workflow automation with rules validation, report generation, and intelligent logging with real-time dashboards and knowledge graph storage.'
    },
    {
      icon: '🔗',
      title: 'AI Powered Intelligent Multi-Source Data Integrations',
      description: 'Connect and automate data flows from diverse enterprise systems, databases, and APIs for unified insights and operations.'
    },
    {
      icon: '🎯',
      title: 'Text & Speech Processing',
      description: 'Comprehensive language processing including text analysis, sentiment detection, ASR, OpenAI Whisper, text-to-speech, and multimodal AI for complete language understanding.'
    },
    {
      icon: '🌐',
      title: 'Browser Extensions',
      description: 'AI-powered Chrome extensions and browser tools that enhance productivity and automate web-based tasks.'
    }
  ]

  return (
    <div style={{ paddingTop: '4rem', marginTop: '2rem' }}>
      <section className="specializations-page">
        <div className="container">
          <div className="section-header" style={{ textAlign: 'center', marginBottom: '3rem' }}>
           </div>

          {/* Technical Specializations Section */}
          <div className="technical-specializations-section">
            <h3> Technical Specializations</h3>
            <p className="section-description">
              Specialized AI development services focused on RAG systems, NL2SQL bots, AI agents, and intelligent automation
            </p>
            <div className="services-grid">
              {technicalSpecializations.map((service, index) => (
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

          {/* Advanced Specializations Section */}
          <div className="advanced-specializations">
            <h3>Advanced Specializations</h3>
            <div className="specializations-grid">
              {advancedSpecializations.map((spec, index) => (
                <div key={index} className="specialization-card">
                  <div className="spec-icon">{spec.icon}</div>
                  <h4>{spec.title}</h4>
                  <p>{spec.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default SpecializationsPage

import React from 'react'
import './TechStack.css'

const TechStack = () => {
  const techStack = [
    {
      category: 'Complete Technology Stack',
      technologies: [
        { name: 'GPT-4.1/Claude 4', icon: '🧠', description: 'Advanced LLMs for reasoning and generation' },
        { name: 'LangChain', icon: '🔗', description: 'Framework for building LLM applications' },
        { name: 'LangGraph', icon: '🕸️', description: 'Multi-actor AI systems and workflows' },
        { name: 'CrewAI', icon: '👥', description: 'Multi-agent collaboration framework' },
        { name: 'Autogen', icon: '🤖', description: 'Conversational AI agent framework' },
        { name: 'OpenAI Whisper', icon: '🎤', description: 'Advanced speech recognition and transcription' },
        { name: 'ASR Systems', icon: '🔊', description: 'Automatic speech recognition technology' },
        { name: 'Hugging Face', icon: '🤗', description: 'Open-source AI models and transformers' },
        { name: 'React.js', icon: '⚛️', description: 'Modern frontend framework for interactive UIs' },
        { name: 'Streamlit', icon: '📊', description: 'Rapid web app development for AI applications' },
        { name: 'FastAPI', icon: '⚡', description: 'High-performance Python web framework' },
        { name: 'Python', icon: '🐍', description: 'Primary development language' },
        { name: 'Node.js', icon: '🟢', description: 'JavaScript runtime for APIs' },
        { name: 'PostgreSQL', icon: '🐘', description: 'Advanced open-source database' },
        { name: 'MongoDB', icon: '🍃', description: 'Document-oriented NoSQL database' },
        { name: 'Neo4j', icon: '🕸️', description: 'Graph database for knowledge graphs' },
        { name: 'Qdrant', icon: '📊', description: 'Vector database for similarity search' },
        { name: 'ERP Integration', icon: '🏢', description: 'Enterprise resource planning systems' },
        { name: 'Cloud Platforms', icon: '☁️', description: 'AWS, Azure, GCP integration' },
        { name: 'LangSmith', icon: '📊', description: 'LLM application monitoring' },
        { name: 'OpenTelemetry', icon: '📈', description: 'Observability framework' },
        { name: 'Prometheus', icon: '📉', description: 'Metrics collection and monitoring' },
        { name: 'Custom Dashboards', icon: '📋', description: 'Real-time performance monitoring' },
        { name: 'Real-time Metrics', icon: '⚡', description: 'Live system performance tracking' },
        { name: 'Multi-Actor Workflows', icon: '✅', description: 'LangGraph-powered complex automation' }
      ]
    }
  ]

  return (
    <section id="tech-stack" className="tech-stack">
      <div className="container">
        <div className="section-header">
          <h2>Tech Stack</h2>
          <p>Cutting-edge AI technologies powering our RAG systems, NL2SQL bots, and intelligent automation</p>
        </div>

        <div className="tech-stack-tables">
          {techStack.map((category, index) => (
            <div key={index} className="tech-category-table">
              <div className="table-container">
                <table className="tech-table">
                  <tbody>
                    {category.technologies.map((tech, idx) => {
                      const isEven = idx % 2 === 0;
                      const nextTech = category.technologies[idx + 1];
                      
                      if (!isEven) return null; // Skip odd indices as they'll be rendered with even indices
                      
                      return (
                        <tr key={idx}>
                          <td className="tech-name-cell">
                            <span className="tech-icon">{tech.icon}</span>
                            <span className="tech-name">{tech.name}</span>
                          </td>
                          <td className="tech-description">{tech.description}</td>
                          {nextTech && (
                            <>
                              <td className="tech-name-cell">
                                <span className="tech-icon">{nextTech.icon}</span>
                                <span className="tech-name">{nextTech.name}</span>
                              </td>
                              <td className="tech-description">{nextTech.description}</td>
                            </>
                          )}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>

        <div className="tech-highlights">
          <div className="highlight-card">
            <h4>🚀 Agentic RAG Systems</h4>
            <p>Multi-step agents with dynamic reasoning and tool calling capabilities</p>
          </div>
          <div className="highlight-card">
            <h4>🔍 Advanced Retrieval</h4>
            <p>Hybrid retrieval systems with real-time knowledge integration</p>
          </div>
          <div className="highlight-card">
            <h4>📊 Production Monitoring</h4>
            <p>LangSmith traces, OpenTelemetry, and real-time performance metrics</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TechStack

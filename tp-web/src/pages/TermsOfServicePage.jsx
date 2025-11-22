import React from 'react'

const TermsOfServicePage = () => {
  return (
    <div style={{ paddingTop: '4rem', marginTop: '2rem' }}>
      <section className="terms-of-service">
        <div className="container">
          <div className="section-header" style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2>Terms of Service</h2>
            <p>Last updated: {new Date().toLocaleDateString()}</p>
          </div>

          <div className="terms-content" style={{ maxWidth: '800px', margin: '0 auto', lineHeight: '1.7' }}>
            <div className="terms-section" style={{ marginBottom: '2rem' }}>
              <h3>1. Acceptance of Terms</h3>
              <p>
                By accessing and using the services provided by Teeza AI Frameworks, you accept and agree to be bound by 
                the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>
            </div>

            <div className="terms-section" style={{ marginBottom: '2rem' }}>
              <h3>2. Description of Service</h3>
              <p>
                Teeza AI Frameworks provides AI development services including but not limited to RAG systems, 
                NL2SQL bots, AI agents, workflow automation, and technical consulting. We offer various engagement 
                models including Remote CTO services, project-based development, and specialized AI solutions.
              </p>
            </div>

            <div className="terms-section" style={{ marginBottom: '2rem' }}>
              <h3>3. Service Engagement</h3>
              <p>
                All services are provided on a project basis or through specific engagement agreements. Terms, 
                deliverables, timelines, and pricing will be outlined in individual service agreements or statements 
                of work. We reserve the right to modify service offerings and pricing with appropriate notice.
              </p>
            </div>

            <div className="terms-section" style={{ marginBottom: '2rem' }}>
              <h3>4. Intellectual Property</h3>
              <p>
                Unless otherwise specified in a service agreement, intellectual property rights in custom-developed 
                solutions will be transferred to the client upon full payment. We retain rights to our proprietary 
                frameworks, methodologies, and general knowledge gained through project work.
              </p>
            </div>

            <div className="terms-section" style={{ marginBottom: '2rem' }}>
              <h3>5. Confidentiality</h3>
              <p>
                We are committed to maintaining the confidentiality of your business information and project details. 
                We will not disclose confidential information to third parties without your explicit consent, 
                except as required by law or as necessary to provide our services.
              </p>
            </div>

            <div className="terms-section" style={{ marginBottom: '2rem' }}>
              <h3>6. Payment Terms</h3>
              <p>
                Payment terms will be specified in individual service agreements. Generally, we require payment 
                according to agreed milestones or upon completion of services. Late payments may result in 
                suspension of services or additional fees.
              </p>
            </div>

            <div className="terms-section" style={{ marginBottom: '2rem' }}>
              <h3>7. Limitation of Liability</h3>
              <p>
                Our liability is limited to the amount paid for the specific service in question. We are not liable 
                for indirect, incidental, or consequential damages. We provide services "as is" and make no warranties 
                beyond those explicitly stated in service agreements.
              </p>
            </div>

            <div className="terms-section" style={{ marginBottom: '2rem' }}>
              <h3>8. Termination</h3>
              <p>
                Either party may terminate service agreements with appropriate notice as specified in the agreement. 
                Upon termination, you will be responsible for payment of services rendered up to the termination date.
              </p>
            </div>

            <div className="terms-section" style={{ marginBottom: '2rem' }}>
              <h3>9. Governing Law</h3>
              <p>
                These terms shall be governed by and construed in accordance with the laws of India. Any disputes 
                arising from these terms or our services shall be resolved through appropriate legal channels.
              </p>
            </div>

            <div className="terms-section" style={{ marginBottom: '2rem' }}>
              <h3>10. Changes to Terms</h3>
              <p>
                We reserve the right to modify these terms at any time. Changes will be effective immediately upon 
                posting on our website. Continued use of our services constitutes acceptance of modified terms.
              </p>
            </div>

            <div className="terms-section" style={{ marginBottom: '2rem' }}>
              <h3>11. Contact Information</h3>
              <p>
                For questions about these terms or our services, please contact us at:
              </p>
              <p style={{ marginTop: '1rem' }}>
                <strong>Email:</strong> contact@teezaif.com<br />
                <strong>Phone:</strong> +91 8123 988 452
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default TermsOfServicePage

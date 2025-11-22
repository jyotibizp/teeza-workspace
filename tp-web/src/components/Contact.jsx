import React from 'react'
import './Contact.css'

const Contact = () => {

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="section-header">
          <h2>Get In Touch</h2>
          <p>Ready to transform your business with RAG systems and AI agents? Let's discuss your project</p>
        </div>

        <div className="contact-content-simple">
          <div className="contact-main">
            <div className="contact-methods">
              <div className="contact-item-large">
                <div className="contact-icon-large">📧</div>
                <div className="contact-details">
                  <h3>Email Us</h3>
                  <p className="contact-value">
                    <a href="mailto:contact@teezaif.com">contact@teezaif.com</a>
                  </p>
                  <p className="contact-description">
                    Send us an email with your RAG system or AI agent project details and we'll get back to you within 24 hours.
                  </p>
                </div>
              </div>

              <div className="contact-item-large">
                <div className="contact-icon-large">📱</div>
                <div className="contact-details">
                  <h3>Call/WhatsApp Us</h3>
                  <p className="contact-value">
                    <a href="tel:+918123988452">+91 8123 988 452</a>
                  </p>
                  <p className="contact-description">
                    Speak directly with our AI development team to discuss your RAG systems, NL2SQL bots, or AI agent needs.
                  </p>
                </div>
              </div>
            </div>




          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact

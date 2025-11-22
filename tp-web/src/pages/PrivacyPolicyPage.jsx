import React from 'react'

const PrivacyPolicyPage = () => {
  return (
    <div style={{ paddingTop: '4rem', marginTop: '2rem' }}>
      <section className="privacy-policy">
        <div className="container">
          <div className="section-header" style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2>Privacy Policy</h2>
            <p>Last updated: {new Date().toLocaleDateString()}</p>
          </div>

          <div className="policy-content" style={{ maxWidth: '800px', margin: '0 auto', lineHeight: '1.7' }}>
            <div className="policy-section" style={{ marginBottom: '2rem' }}>
              <h3>1. Information We Collect</h3>
              <p>
                We collect information you provide directly to us, such as when you contact us through our website, 
                email us, or engage our services. This may include your name, email address, phone number, 
                company information, and any other information you choose to provide.
              </p>
            </div>

            <div className="policy-section" style={{ marginBottom: '2rem' }}>
              <h3>2. How We Use Your Information</h3>
              <p>
                We use the information we collect to provide, maintain, and improve our services, communicate with you, 
                and develop new features. We may also use your information to send you technical notices, updates, 
                security alerts, and support messages.
              </p>
            </div>

            <div className="policy-section" style={{ marginBottom: '2rem' }}>
              <h3>3. Information Sharing</h3>
              <p>
                We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, 
                except as described in this policy. We may share your information with trusted third-party service providers 
                who assist us in operating our website and providing our services.
              </p>
            </div>

            <div className="policy-section" style={{ marginBottom: '2rem' }}>
              <h3>4. Data Security</h3>
              <p>
                We implement appropriate security measures to protect your personal information against unauthorized access, 
                alteration, disclosure, or destruction. However, no method of transmission over the internet or electronic 
                storage is 100% secure.
              </p>
            </div>

            <div className="policy-section" style={{ marginBottom: '2rem' }}>
              <h3>5. Cookies and Tracking</h3>
              <p>
                Our website may use cookies and similar tracking technologies to enhance your experience. You can control 
                cookie settings through your browser preferences.
              </p>
            </div>

            <div className="policy-section" style={{ marginBottom: '2rem' }}>
              <h3>6. Your Rights</h3>
              <p>
                You have the right to access, update, or delete your personal information. You may also opt out of 
                certain communications from us. To exercise these rights, please contact us.
              </p>
            </div>

            <div className="policy-section" style={{ marginBottom: '2rem' }}>
              <h3>7. Changes to This Policy</h3>
              <p>
                We may update this privacy policy from time to time. We will notify you of any changes by posting the 
                new policy on this page and updating the "Last updated" date.
              </p>
            </div>

            <div className="policy-section" style={{ marginBottom: '2rem' }}>
              <h3>8. Contact Us</h3>
              <p>
                If you have any questions about this privacy policy, please contact us at:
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

export default PrivacyPolicyPage

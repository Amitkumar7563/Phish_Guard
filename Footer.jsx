import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      {/* Top CTA Section */}
      <div className="footer-cta">
        <div className="cta-content">
          <h2>🛡️ Stay Safe Online</h2>
          <p>Check suspicious websites before you click. Prevention is the best defense.</p>
          <button className="cta-button">🔍 Analyze URL Now</button>
        </div>
      </div>

      {/* Main Links Section */}
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-col brand">
            <h3>🔐 PhishGuard AI</h3>
            <p>
              AI-powered phishing and malicious website detection built for cyber
              awareness and digital safety.
            </p>
          </div>

          <div className="footer-col links">
            <h4>Quick Links</h4>
            <a href="#home">Home</a>
            <a href="#features">Features</a>
            <a href="#check">Check URL</a>
            <a href="#contact">Support</a>
          </div>

          <div className="footer-col stats">
            <h4>Security Insight</h4>
            <div className="stat-card">
              <p>⚠️ Over <b>3.4 billion</b> phishing emails are sent every day.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="footer-bottom">
        <p>© 2025 PhishGuard AI • Protecting the Digital Frontier</p>
      </div>
    </footer>
  );
}

export default Footer;

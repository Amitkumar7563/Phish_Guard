import "./HeroImage.css";
import securityImg from "../assets/security.jpg";

function HeroImage() {
  return (
    <section className="hero-image">
      <div className="hero-overlay">
        <h2>Own the unknown with AI-ready security</h2>
        <p>
          Stay ahead of phishing and malicious threats with intelligent
          detection powered by AI.
        </p>
      </div>

      <img src={securityImg} alt="AI Security" />
    </section>
  );
}

export default HeroImage;

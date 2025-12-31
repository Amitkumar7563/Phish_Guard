import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-left">
        <h1>🔐 PhishGuard AI</h1>
        <p>AI-powered phishing website detection</p>
      </div>

      <nav className="header-right">
        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Features</a>
        <a href="#">Check URL</a>
        <a href="#">Contact</a>
      </nav>
    </header>
  );
}

export default Header;

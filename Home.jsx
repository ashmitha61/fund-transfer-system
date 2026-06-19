import { Link } from 'react-router-dom';

function Home() {
  return (
    <section className="page-shell hero-page">
      <div className="hero-copy">
        <span className="eyebrow">Secure Banking Demo</span>
        <h1>Transfer Money Securely with a Simple ReactJS Banking Experience</h1>
        <p>
          This beginner-friendly fund transfer system shows login, signup, OTP verification,
          transaction history, and LocalStorage based session handling in a polished banking UI.
        </p>
        <div className="hero-actions">
          <Link className="primary-button" to="/signup">Create Account</Link>
          <Link className="ghost-button" to="/login">Login to Dashboard</Link>
        </div>
        <div className="hero-stats">
          <div><strong>24/7</strong><span>Secure access</span></div>
          <div><strong>OTP</strong><span>Verification layer</span></div>
          <div><strong>Live</strong><span>Balance tracking</span></div>
        </div>
      </div>

      <div className="hero-card">
        <div className="bank-banner">
          <span className="bank-logo">FT</span>
          <div>
            <h3>First Trust Bank</h3>
            <p>Modern, responsive, and easy to explain during viva.</p>
          </div>
        </div>
        <div className="mini-card-grid">
          <article>
            <h4>Fast Transfer</h4>
            <p>Send money with validations and OTP confirmation.</p>
          </article>
          <article>
            <h4>Safe Login</h4>
            <p>Captcha, attempt lock, and inactivity timeout simulation.</p>
          </article>
          <article>
            <h4>History</h4>
            <p>See every transfer stored in LocalStorage.</p>
          </article>
          <article>
            <h4>Help Bot</h4>
            <p>Simple chatbot answers common banking questions.</p>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Home;

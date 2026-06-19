function About() {
  return (
    <section className="page-shell about-page">
      <div className="auth-card">
        <span className="eyebrow">About this project</span>
        <h2>Simple ReactJS fund transfer system</h2>
        <p>
          This project demonstrates frontend banking flows using ReactJS, LocalStorage, validation,
          OTP simulation, and a professional responsive design for college presentation.
        </p>
        <div className="mini-card-grid about-grid">
          <article><h4>Beginner-friendly</h4><p>Uses simple hooks, forms, and routing.</p></article>
          <article><h4>Secure look</h4><p>Password masking, captcha, and OTP modal.</p></article>
          <article><h4>Viva ready</h4><p>Clear UI and easy-to-explain code structure.</p></article>
        </div>
      </div>
    </section>
  );
}

export default About;

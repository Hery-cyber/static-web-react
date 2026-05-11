function Home({ onNavigate }) {
  return (
    <main>
      <section className="hero page">
        <div className="hero-content">
          <p className="tag">Professional Football Training</p>
          <h1>Building Future Champions Through Discipline and Passion</h1>
          <p className="hero-text">
            Structured coaching, tactical development, fitness sessions, and
            match experience for young players who want to grow with confidence.
          </p>
          <div className="hero-actions">
            <button className="primary-btn" onClick={() => onNavigate("contact")} type="button">
              Join Academy
            </button>
            <button className="secondary-btn" onClick={() => onNavigate("programs")} type="button">
              Explore Programs
            </button>
          </div>
        </div>
        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=1200&auto=format&fit=crop"
            alt="Football players training on a field"
          />
        </div>
      </section>

      <section className="page split-section">
        <div>
          <p className="tag">Why Train With Us</p>
          <h2>Focused sessions for every stage of player development.</h2>
        </div>
        <div className="feature-list">
          <article>
            <strong>Technical Skill</strong>
            <span>Ball control, passing, shooting, movement, and finishing.</span>
          </article>
          <article>
            <strong>Game Intelligence</strong>
            <span>Positioning, decision-making, awareness, and team shape.</span>
          </article>
          <article>
            <strong>Player Mindset</strong>
            <span>Confidence, discipline, leadership, and match preparation.</span>
          </article>
        </div>
      </section>
    </main>
  );
}

export default Home;

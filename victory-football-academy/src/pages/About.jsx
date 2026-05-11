import PageTitle from "../components/PageTitle.jsx";

function About() {
  return (
    <main className="page">
      <PageTitle
        eyebrow="About Us"
        title="Developing players with modern football training"
        text="Our academy is built around clear coaching plans, disciplined practice, and a positive environment where young athletes learn how to compete."
      />

      <div className="about-grid">
        <article className="info-card">
          <h3>Professional Coaching</h3>
          <p>Age-appropriate drills, technical correction, tactical learning, and weekly performance feedback.</p>
        </article>
        <article className="info-card">
          <h3>Fitness and Discipline</h3>
          <p>Players build stamina, speed, strength, recovery habits, and the routine needed to train consistently.</p>
        </article>
        <article className="info-card">
          <h3>Competitive Environment</h3>
          <p>Small-sided games and match simulations help players turn training habits into real performance.</p>
        </article>
      </div>
    </main>
  );
}

export default About;

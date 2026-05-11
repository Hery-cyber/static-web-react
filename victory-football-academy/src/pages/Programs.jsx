import PageTitle from "../components/PageTitle.jsx";

const programs = [
  "Youth Football Training",
  "Team Tactical Sessions",
  "Fitness Development",
  "Goalkeeper Coaching",
  "Weekend Match Lab",
  "Holiday Camps",
];

function Programs() {
  return (
    <main className="page">
      <PageTitle
        eyebrow="Programs"
        title="Training programs for growing footballers"
        text="Choose focused coaching for technical skills, tactical awareness, fitness, match confidence, or complete player development."
      />

      <div className="program-grid">
        {programs.map((program) => (
          <article className="program-card" key={program}>
            <h3>{program}</h3>
            <p>
              Purposeful football coaching with clear drills, coach feedback,
              and match-style practice.
            </p>
          </article>
        ))}
      </div>
    </main>
  );
}

export default Programs;

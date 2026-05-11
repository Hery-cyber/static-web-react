function PageTitle({ eyebrow, title, text }) {
  return (
    <section className="page-title">
      <p>{eyebrow}</p>
      <h1>{title}</h1>
      <span>{text}</span>
    </section>
  );
}

export default PageTitle;

export default function About({ t }) {
  return (
    <section id="about" className="section about">
      <h2 className="title">{t.aboutTitle}</h2>
      <div className="about-grid">
        {t.reasons.map(([title, text]) => (
          <article key={title} className="about-card">
            <span className="about-star">✦</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
      <p className="about-author">{t.author}</p>
    </section>
  );
}
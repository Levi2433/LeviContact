export default function Hero({ t }) {
  return (
    <section id="top" className="hero">
      <div>
        <h1 className="hero-title">{t.title.split(" ").map((w, i) => <span key={`${w}-${i}`}>{w} </span>)}</h1>
        <p className="hero-lead">{t.lead}</p>
        <a href="#homework" className="btn hero-btn">{t.send}</a>
      </div>
      <div className="hero-art" aria-hidden="true">
        {[1, 2, 3].map((n) => (
          <div key={n} className={`hero-sheet hero-sheet-${n}`}>
            <i /><i /><i />
            <b>✓</b>
          </div>
        ))}
      </div>
    </section>
  );
}
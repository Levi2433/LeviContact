import { useEffect, useState } from "react";

function Typed({ text }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n >= text.length) return;
    const id = setTimeout(() => setN(n + 1), 45);
    return () => clearTimeout(id);
  }, [n, text]);
  return (
    <p className="rev-text">
      “{text.slice(0, n)}<span className="rev-caret">|</span>”
    </p>
  );
}

export default function Reviews({ t }) {
  const [start, setStart] = useState(0);
  const total = t.reviews.length;

  useEffect(() => {
    const id = setInterval(() => setStart((s) => (s + 1) % total), 6000);
    return () => clearInterval(id);
  }, [total]);

  return (
    <section id="reviews" className="section reviews">
      <h2 className="title">{t.reviewsTitle}</h2>
      <div className="rev-grid">
        {[0, 1, 2].map((k) => {
          const i = (start + k) % total;
          return (
            <figure key={`${i}-${t.parent}`} className="rev-card">
              <Typed text={t.reviews[i]} />
              <figcaption className="rev-author">{t.parent}</figcaption>
            </figure>
          );
        })}
      </div>
      <p className="rev-note">{t.sample}</p>
    </section>
  );
}
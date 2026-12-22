import { useState } from "react";

const LINKS = [
  ["izzatillaabdullayev87@gmail.com", "mailto:izzatillaabdullayev87@gmail.com"],
  ["Telegram: @Abdul1ayevIzzatilla", "https://t.me/Abdul1ayevIzzatilla"],
  ["github.com/Levi2433", "https://github.com/Levi2433"],
];

export default function Contact({ t }) {
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const found = {
      student: form.student.value.trim().length >= 2 ? "" : "errName",
      comment: form.comment.value.trim().length >= 5 ? "" : "errMsg",
    };
    setErrors(found);
    setStatus("");
    if (found.student || found.comment) return;
    setStatus("sending");
    try {
      const data = new FormData(form);
      data.set("type", "question");
      const res = await fetch("/api/send", { method: "POST", body: data });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      setStatus("asked");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <section id="contact" className="section contact">
      <div>
        <h2 className="title">{t.contactTitle}</h2>
        <ul className="contact-links">
          {LINKS.map(([label, href]) => (
            <li key={href}>
              <a href={href} target="_blank" rel="noreferrer" className="contact-link">{label}</a>
            </li>
          ))}
        </ul>
      </div>
      <form noValidate onSubmit={submit} className="contact-form">
        <div>
          <input name="student" maxLength={80} className="field" placeholder={t.name} aria-label={t.name} aria-invalid={!!errors.student} />
          {errors.student && <span role="alert" className="error">{t[errors.student]}</span>}
        </div>
        <div>
          <textarea name="comment" rows="4" maxLength={700} className="field" placeholder={t.msg} aria-label={t.msg} aria-invalid={!!errors.comment} />
          {errors.comment && <span role="alert" className="error">{t[errors.comment]}</span>}
        </div>
        <button disabled={status === "sending"} className="btn">{t.write}</button>
        <p role="status">{status && t[status]}</p>
      </form>
    </section>
  );
}
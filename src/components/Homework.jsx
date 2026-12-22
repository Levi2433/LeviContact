import { useState } from "react";
import { fullName, checkFiles, checkComment, ACCEPT } from "../validate";
import Select from "./Select";

export default function Homework({ t }) {
  const [files, setFiles] = useState([]);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");
  const [teacher, setTeacher] = useState("");
  const [comment, setComment] = useState("");

  const clear = (name) => setErrors((old) => ({ ...old, [name]: "" }));
  const error = (name) => errors[name] && <span role="alert" className="error">{t[errors[name]]}</span>;

  const addFiles = (e) => {
    const added = [...e.target.files].filter((f) => !files.some((o) => o.name === f.name && o.size === f.size));
    const next = [...files, ...added];
    setFiles(next);
    setErrors((old) => ({ ...old, files: checkFiles(next) }));
    setStatus("");
    e.target.value = "";
  };

  const submit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const found = {
      student: fullName(form.student.value) ? "" : "errName",
      teacher: teacher ? "" : "errTeacher",
      files: checkFiles(files),
      comment: checkComment(comment),
    };
    setErrors(found);
    setStatus("");
    if (Object.values(found).some(Boolean)) return;
    setStatus("sending");
    let left = [...files];
    try {
      for (const file of files) {
        const data = new FormData(form);
        data.set("file", file);
        const res = await fetch("/api/send", { method: "POST", body: data });
        if (!res.ok) throw new Error(res.status);
        left = left.slice(1);
        setFiles(left);
      }
      form.reset();
      setTeacher("");
      setComment("");
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <section id="homework" className="section homework">
      <h2 className="title">{t.nav[2]}</h2>
      <form noValidate onSubmit={submit} onChange={(e) => e.target.name && clear(e.target.name)} className="hw-form">
        <div>
          <input name="student" onBlur={(e) => e.target.value && setErrors((old) => ({ ...old, student: fullName(e.target.value) ? "" : "errName" }))} maxLength={80} className="field" placeholder={t.name} aria-label={t.name} aria-invalid={!!errors.student} />
          {error("student")}
        </div>
        <div>
          <input type="hidden" name="teacher" value={teacher} />
          <Select value={teacher} placeholder={t.teacher} label={t.teacher} invalid={!!errors.teacher}
            options={[{ value: "Izzatilla", label: "Izzatilla" }]}
            onChange={(v) => { setTeacher(v); clear("teacher"); }} />
          {error("teacher")}
        </div>
        <div className="hw-wide">
          <label className="hw-drop">
            <span className="hw-plus">+</span>
            {t.files}
            <small>{t.hint}</small>
            <input type="file" multiple accept={ACCEPT} onChange={addFiles} className="hw-input" />
          </label>
          {error("files")}
          <ul className="hw-list">
            {files.map((f, i) => (
              <li key={`${f.name}-${i}`} className="hw-file">
                <span>{f.name} <small>({Math.ceil(f.size / 1024)} KB)</small></span>
                <button type="button" onClick={() => { const next = files.filter((_, j) => j !== i); setFiles(next); clear("files"); }}>{t.remove}</button>
              </li>
            ))}
          </ul>
        </div>
        <div className="hw-wide">
          <textarea name="comment" rows="3" value={comment} onChange={(e) => setComment(e.target.value)} onBlur={() => setErrors((old) => ({ ...old, comment: checkComment(comment) }))} maxLength={700} className="field" placeholder={t.comment} aria-label={t.comment} aria-invalid={!!errors.comment} />
          <span className="hw-count">{comment.length}/700</span>
          {error("comment")}
        </div>
        <button disabled={status === "sending"} className="btn">{status === "sending" ? <span className="spinner" /> : t.submit}</button>
        <p role="status" className="hw-status">{status && t[status]}</p>
        {status === "sent" && <span className="plane" aria-hidden="true">➤</span>}
      </form>
    </section>
  );
}
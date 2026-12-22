import { useState } from "react";

export default function Select({ value, onChange, options, placeholder, label, invalid }) {
  const [open, setOpen] = useState(false);
  const current = options.find((o) => o.value === value);
  return (
    <div className={`select ${open ? "select-open" : ""}`}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <button type="button" className="field select-btn" aria-label={label} aria-expanded={open} aria-invalid={invalid} onClick={() => setOpen(!open)}>
        <span>{current ? current.label : placeholder}</span>
        <i className="select-arrow" />
      </button>
      {open && (
        <ul className="select-menu">
          {options.map((o) => (
            <li key={o.value}>
              <button type="button" className="select-option" aria-pressed={o.value === value}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => { onChange(o.value); setOpen(false); }}>
                {o.label}<b>{o.value === value ? "✓" : ""}</b>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
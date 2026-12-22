import Select from "./Select";

const IDS = ["about", "reviews", "homework", "contact"];

export default function Navbar({ t, lang, setLang, theme, setTheme }) {
  return (
    <header className="nav">
      <div className="nav-inner">
        <a href="#top" className="nav-logo">LeviContact</a>
        <nav className="nav-links">
          {IDS.map((id, i) => <a key={id} href={`#${id}`} className="nav-link">{t.nav[i]}</a>)}
        </nav>
        <div className="nav-tools">
          <Select value={lang} onChange={setLang} label="Language"
            options={[{ value: "uz", label: "UZ" }, { value: "ru", label: "RU" }, { value: "en", label: "EN" }]} />
          <button type="button" aria-label="Theme" className="nav-control nav-theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            <span key={theme} className="nav-icon">{theme === "dark" ? "☀" : "☾"}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
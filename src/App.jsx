import { useEffect, useState } from "react";
import { T } from "./translations";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Reviews from "./components/Reviews";
import Homework from "./components/Homework";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Background from "./components/Background";

const read = (key, fallback) => {
  try { return localStorage.getItem(key) || fallback; } catch { return fallback; }
};

export default function App() {
  const [lang, setLang] = useState(() => read("lang", "uz"));
  const [theme, setTheme] = useState(() => read("theme", "dark"));
  const t = T[lang] || T.uz;

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.lang = lang;
    try { localStorage.setItem("theme", theme); localStorage.setItem("lang", lang); } catch {}
  }, [theme, lang]);

  const changeTheme = (next) => {
    const apply = () => {
      document.documentElement.classList.toggle("dark", next === "dark");
      setTheme(next);
    };
    if (document.startViewTransition) document.startViewTransition(apply);
    else apply();
  };

  return (
    <div className="app">
      <Background />
      <Navbar t={t} lang={lang} setLang={setLang} theme={theme} setTheme={changeTheme} />
      <main>
        <Hero t={t} />
        <About t={t} />
        <Reviews t={t} />
        <Homework t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
    </div>
  );
}
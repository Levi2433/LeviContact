export default function Footer({ t }) {
  return (
    <footer className="footer">
      <p>© 2026 LeviContact. {t.rights}</p>
      <p className="footer-author">{t.author}</p>
    </footer>
  );
}
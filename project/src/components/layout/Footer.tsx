import { site } from "@/config/site";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <a href="#home" className="footer-brand">
          Claudia Pauzano<span>.</span>
        </a>
        <span>© {new Date().getFullYear()} Claudia Pauzano</span>
        <div>
          {site.legal.privacyUrl && <a href={site.legal.privacyUrl}>Privacy</a>}
          {site.legal.cookieUrl && <a href={site.legal.cookieUrl}>Cookie</a>}
          <a href="#home">Torna su ↑</a>
        </div>
      </div>
    </footer>
  );
}

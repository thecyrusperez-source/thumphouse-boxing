import { Link } from "react-router-dom";
import { useLang } from "../../hooks/useLang";

export default function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline bg-void">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-12 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <div>
          <Link
            to="/"
            className="font-display-light gold-text text-3xl italic"
            aria-label="Cyrus Web Design — home"
          >
            C.
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
            {t.footer.tagline}
          </p>
        </div>
        <div className="flex flex-col items-start gap-2 sm:items-end">
          <div className="flex gap-5 font-mono text-xs tracking-widest text-muted">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="link-gold hover:text-cream"
            >
              INSTAGRAM
            </a>
            <a
              href="mailto:thecyrusperez@gmail.com"
              className="link-gold hover:text-cream"
            >
              EMAIL
            </a>
          </div>
          <p className="font-mono text-xs text-muted/70">
            © {year} {t.footer.rights} — Humacao, PR
          </p>
        </div>
      </div>
    </footer>
  );
}

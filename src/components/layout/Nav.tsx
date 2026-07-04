import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../../hooks/useLang";
import type { Lang } from "../../content/dictionary";

const LANGS: Lang[] = ["en", "es"];

export default function Nav() {
  const { lang, setLang, t } = useLang();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { to: "/#work", label: t.nav.work },
    { to: "/#services", label: t.nav.services },
    { to: "/#about", label: t.nav.about },
    { to: "/#contact", label: t.nav.contact },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled
          ? "border-b border-hairline bg-surface-2/90 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8"
      >
        <Link
          to="/"
          className="font-display-light gold-text text-2xl italic"
          aria-label="Cyrus Web Design — home"
        >
          C.
        </Link>

        <div className="flex items-center gap-6 sm:gap-9">
          <ul className="hidden items-center gap-7 sm:flex">
            {links.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="link-gold text-sm tracking-wide text-cream/85 hover:text-cream"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          {/* Small screens keep the one link that converts */}
          <Link
            to="/#contact"
            className="link-gold text-sm tracking-wide text-cream/85 sm:hidden"
          >
            {t.nav.contact}
          </Link>

          <div
            className="flex items-center gap-1 font-mono text-xs tracking-widest"
            role="group"
            aria-label={t.nav.langLabel}
          >
            {LANGS.map((code, i) => (
              <span key={code} className="flex items-center">
                {i > 0 && <span className="mx-1 text-muted/50">/</span>}
                <button
                  type="button"
                  onClick={() => setLang(code)}
                  aria-pressed={lang === code}
                  className={
                    lang === code
                      ? "gold-text font-semibold"
                      : "text-muted transition-colors hover:text-cream"
                  }
                >
                  {code.toUpperCase()}
                </button>
              </span>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}

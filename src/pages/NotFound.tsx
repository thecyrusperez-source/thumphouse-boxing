import { Link } from "react-router-dom";
import Seo from "../lib/Seo";
import { useLang } from "../hooks/useLang";

export default function NotFound() {
  const { t } = useLang();

  return (
    <section className="flex min-h-svh flex-col items-center justify-center px-5 text-center">
      <Seo title="404 — Cyrus Web Design" />
      <p className="eyebrow mb-6">404</p>
      <h1 className="font-display-light text-display mb-6 text-cream">
        {t.notFound.title}
      </h1>
      <p className="mb-10 max-w-md text-muted">{t.notFound.body}</p>
      <Link
        to="/"
        className="gold-material gold-shimmer inline-block px-9 py-4 font-mono text-xs font-semibold tracking-[0.22em] text-void uppercase"
      >
        {t.notFound.cta}
      </Link>
    </section>
  );
}

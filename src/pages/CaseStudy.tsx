import { Link, Navigate, useParams } from "react-router-dom";
import { motion } from "motion/react";
import Seo from "../lib/Seo";
import { useLang } from "../hooks/useLang";
import { getCaseStudy, getNextCaseStudy, srcSetFor } from "../content/caseStudies";

function Narrative({ label, text }: { label: string; text: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <h2 className="eyebrow mb-4">{label}</h2>
      <p className="max-w-2xl text-lg leading-relaxed text-muted">{text}</p>
    </motion.div>
  );
}

export default function CaseStudyPage() {
  const { slug } = useParams();
  const { lang, t } = useLang();
  const cs = slug ? getCaseStudy(slug) : undefined;

  if (!cs) return <Navigate to="/404" replace />;

  const next = getNextCaseStudy(cs.slug);

  return (
    <article>
      <Seo
        title={`${cs.client} — Cyrus Web Design`}
        description={cs.summary[lang]}
      />

      {/* Full-bleed hero */}
      <header className="border-b border-hairline bg-void pt-32 pb-16 sm:pt-40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Link
            to="/#work"
            className="link-gold font-mono text-xs tracking-[0.2em] text-muted uppercase"
          >
            ← {t.caseStudy.backToWork}
          </Link>
          <h1 className="font-display-light text-hero mt-8 text-cream">
            {cs.client}
          </h1>
          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-3 font-mono text-xs tracking-[0.16em] uppercase">
            <div>
              <dt className="text-muted/60">{t.caseStudy.sectorLabel}</dt>
              <dd className="mt-1 text-cream">{cs.sector[lang]}</dd>
            </div>
            <div>
              <dt className="text-muted/60">{t.caseStudy.roleLabel}</dt>
              <dd className="mt-1 text-cream">{cs.role[lang]}</dd>
            </div>
            <div>
              <dt className="text-muted/60">{t.caseStudy.yearLabel}</dt>
              <dd className="mt-1 text-cream">{cs.year}</dd>
            </div>
            {cs.status === "concept" && (
              <div className="self-end">
                <dd className="border border-hairline px-2 py-1 text-muted">
                  {t.caseStudy.conceptTag}
                </dd>
              </div>
            )}
          </dl>
          <p className="mt-10 max-w-2xl text-lg leading-relaxed text-muted">
            {cs.summary[lang]}
          </p>
          {cs.url && (
            <a
              href={cs.url}
              target="_blank"
              rel="noreferrer"
              className="gold-material gold-shimmer mt-10 inline-block px-9 py-4 font-mono text-xs font-semibold tracking-[0.22em] text-void uppercase"
            >
              {t.caseStudy.visitSite} ↗
            </a>
          )}
        </div>
      </header>

      {/* Hero screenshot */}
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <motion.img
          src={cs.screenshot}
          srcSet={srcSetFor(cs.screenshot)}
          sizes="(max-width: 1280px) 100vw, 1216px"
          alt={`${cs.client} — homepage`}
          width={1600}
          height={1000}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="block w-full border border-hairline"
        />
      </div>

      {/* Narrative */}
      <div className="mx-auto flex max-w-7xl flex-col gap-16 px-5 pb-20 sm:px-8">
        <Narrative label={t.caseStudy.theAsk} text={cs.body.ask[lang]} />
        <Narrative label={t.caseStudy.theBuild} text={cs.body.build[lang]} />

        {cs.gallery.length > 0 && (
          <div className="flex flex-col gap-12">
            {cs.gallery.map((src, i) => (
              <motion.img
                key={src}
                src={src}
                srcSet={srcSetFor(src)}
                sizes="(max-width: 1280px) 100vw, 1216px"
                alt={`${cs.client} — site detail ${i + 1}`}
                width={1600}
                height={1000}
                loading="lazy"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="block w-full border border-hairline"
              />
            ))}
          </div>
        )}

        <Narrative label={t.caseStudy.theOutcome} text={cs.body.outcome[lang]} />
      </div>

      {/* Next project */}
      {next && (
        <div className="border-t border-hairline bg-void">
          <Link
            to={`/work/${next.slug}`}
            className="group mx-auto block max-w-7xl px-5 py-20 sm:px-8"
          >
            <p className="eyebrow mb-4">{t.caseStudy.nextProject}</p>
            <p className="link-gold font-display-light text-display inline text-cream">
              {next.client} →
            </p>
          </Link>
        </div>
      )}
    </article>
  );
}

import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { useLang } from "../../hooks/useLang";
import { srcSetFor, visibleCaseStudies } from "../../content/caseStudies";
import SectionHeader from "./SectionHeader";

export default function WorkGrid() {
  const { lang, t } = useLang();

  return (
    <section id="work" className="border-t border-hairline">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <SectionHeader eyebrow={t.work.eyebrow} title={t.work.title} />
        <ul
          className={
            visibleCaseStudies.length === 1
              ? "mx-auto grid max-w-3xl gap-12"
              : "grid gap-12 sm:grid-cols-2"
          }
        >
          {visibleCaseStudies.map((cs, i) => (
            <motion.li
              key={cs.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: "easeOut" }}
            >
              <Link to={`/work/${cs.slug}`} className="group block">
                <div className="overflow-hidden border border-hairline bg-surface transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
                  <img
                    src={cs.screenshot}
                    srcSet={srcSetFor(cs.screenshot)}
                    sizes="(max-width: 768px) 100vw, 720px"
                    alt={`${cs.client} — website screenshot`}
                    width={1600}
                    height={1000}
                    loading="lazy"
                    className="block w-full"
                  />
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <h3 className="link-gold font-display-light text-2xl text-cream sm:text-3xl">
                    {cs.client}
                  </h3>
                  {cs.status === "concept" && (
                    <span className="border border-hairline px-2 py-1 font-mono text-[0.6rem] tracking-[0.2em] text-muted uppercase">
                      {t.work.conceptTag}
                    </span>
                  )}
                </div>
                <p className="mt-1.5 font-mono text-xs tracking-[0.16em] text-muted uppercase">
                  {cs.sector[lang]} · {cs.year}
                </p>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

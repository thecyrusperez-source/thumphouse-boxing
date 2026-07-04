import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { useLang } from "../../hooks/useLang";
import { gallerySlabs, srcSetFor } from "../../content/caseStudies";

/**
 * Static gallery: same slabs, same content, no camera. Serves reduced-motion
 * visitors, small screens, and browsers without WebGL.
 */
export default function HeroFallback() {
  const { lang } = useLang();

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-20 px-5 pb-28 sm:px-8">
      {gallerySlabs.map((slab, i) => (
        <motion.figure
          key={i}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <Link to={`/work/${slab.slug}`} className="group block">
            <div className="overflow-hidden border border-hairline bg-surface">
              <img
                src={slab.image}
                srcSet={srcSetFor(slab.image)}
                sizes="(max-width: 896px) 100vw, 832px"
                alt={`${slab.title} — website screenshot`}
                width={1600}
                height={1000}
                loading={i === 0 ? "eager" : "lazy"}
                className="block w-full"
              />
            </div>
            <figcaption className="mt-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <span className="font-display-light text-2xl text-cream">
                {slab.title}
              </span>
              <span className="font-mono text-xs tracking-[0.18em] text-gold uppercase">
                {slab.meta[lang]}
              </span>
            </figcaption>
          </Link>
        </motion.figure>
      ))}
    </div>
  );
}

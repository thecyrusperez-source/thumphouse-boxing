import { motion } from "motion/react";
import { useLang } from "../../hooks/useLang";

export default function About() {
  const { t } = useLang();

  return (
    <section id="about" className="border-t border-hairline">
      <div className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 sm:py-32">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="eyebrow mb-4">{t.about.eyebrow}</p>
          <h2 className="font-display-light text-display mb-8 text-cream">
            {t.about.title}
          </h2>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-muted">
            {t.about.body}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

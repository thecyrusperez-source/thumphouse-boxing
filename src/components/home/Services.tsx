import { motion } from "motion/react";
import { useLang } from "../../hooks/useLang";
import SectionHeader from "./SectionHeader";

export default function Services() {
  const { t } = useLang();

  return (
    <section id="services" className="border-t border-hairline bg-surface/40">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <SectionHeader eyebrow={t.services.eyebrow} title={t.services.title} />
        <div className="grid gap-10 md:grid-cols-3">
          {t.services.items.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
              className="border-t border-hairline pt-6"
            >
              <p className="eyebrow mb-3">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="font-display-light mb-3 text-2xl text-cream">
                {item.title}
              </h3>
              <p className="leading-relaxed text-muted">{item.body}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

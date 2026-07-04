import { motion } from "motion/react";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
}

export default function SectionHeader({ eyebrow, title }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="mb-14"
    >
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h2 className="font-display-light text-display max-w-3xl text-cream">
        {title}
      </h2>
    </motion.div>
  );
}

import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { useLang } from "../../hooks/useLang";
import MagneticButton from "./MagneticButton";

type FormState = "idle" | "sending" | "success" | "error";

const inputClass =
  "w-full border border-hairline bg-surface px-4 py-3 text-cream placeholder:text-muted/60 focus:border-gold/50";

export default function Contact() {
  const { t } = useLang();
  const [state, setState] = useState<FormState>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const data = new FormData(e.currentTarget);
    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      });
      setState(res.ok ? "success" : "error");
    } catch {
      setState("error");
    }
  }

  return (
    <section id="contact" className="border-t border-hairline bg-void">
      <div className="mx-auto max-w-3xl px-5 py-24 sm:px-8 sm:py-32">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center"
        >
          <p className="eyebrow mb-4">{t.contact.eyebrow}</p>
          <h2 className="font-display-light text-display mb-4 text-cream">
            {t.contact.title}
          </h2>
          <p className="mb-12 text-muted">{t.contact.sub}</p>
        </motion.div>

        {state === "success" ? (
          <p
            role="status"
            className="border border-hairline bg-surface px-6 py-8 text-center text-lg text-cream"
          >
            {t.contact.success}
          </p>
        ) : (
          <form
            name="contact"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
            className="flex flex-col gap-5"
          >
            <input type="hidden" name="form-name" value="contact" />
            <p className="hidden">
              <label>
                Don’t fill this out: <input name="bot-field" />
              </label>
            </p>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-2">
                <span className="font-mono text-xs tracking-[0.18em] text-muted uppercase">
                  {t.contact.nameLabel}
                </span>
                <input type="text" name="name" required className={inputClass} />
              </label>
              <label className="flex flex-col gap-2">
                <span className="font-mono text-xs tracking-[0.18em] text-muted uppercase">
                  {t.contact.emailLabel}
                </span>
                <input type="email" name="email" required className={inputClass} />
              </label>
            </div>
            <label className="flex flex-col gap-2">
              <span className="font-mono text-xs tracking-[0.18em] text-muted uppercase">
                {t.contact.messageLabel}
              </span>
              <textarea name="message" required rows={5} className={inputClass} />
            </label>
            {state === "error" && (
              <p role="alert" className="text-sm text-red-400">
                {t.contact.error}{" "}
                <a href="mailto:thecyrusperez@gmail.com" className="link-gold text-cream">
                  thecyrusperez@gmail.com
                </a>
              </p>
            )}
            <div className="mt-4 text-center">
              <MagneticButton type="submit">
                {state === "sending" ? "…" : t.contact.submit}
              </MagneticButton>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

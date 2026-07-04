import {
  Suspense,
  lazy,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Link } from "react-router-dom";
import type { ScrollTrigger as ScrollTriggerType } from "gsap/ScrollTrigger";
import { useReducedMotion } from "motion/react";
import { useLang } from "../../hooks/useLang";
import { supportsWebGL } from "../../hooks/useWebGL";
import { gallerySlabs } from "../../content/caseStudies";
import HeroFallback from "./HeroFallback";

const GalleryScene = lazy(() => import("./GalleryScene"));

function useIsSmallScreen() {
  const [small, setSmall] = useState(
    () => window.matchMedia("(max-width: 767px)").matches,
  );
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const onChange = (e: MediaQueryListEvent) => setSmall(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return small;
}

function Headline({
  headlineRef,
}: {
  headlineRef?: React.RefObject<HTMLDivElement | null>;
}) {
  const { t } = useLang();
  return (
    <div
      ref={headlineRef}
      className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-5 text-center"
    >
      <p className="eyebrow mb-6">{t.hero.eyebrow}</p>
      <h1 className="font-display-light text-hero max-w-5xl text-cream">
        {t.hero.headlineBefore}
        <em className="gold-text gold-shimmer italic">{t.hero.headlineGold}</em>
        {t.hero.headlineAfter}
      </h1>
      <p className="mt-8 max-w-md text-base leading-relaxed text-muted sm:text-lg">
        {t.hero.sub}
      </p>
    </div>
  );
}

/**
 * Cinematic gallery hero. Scroll drives a camera through a dark gallery of
 * the studio's work. Falls back to a static stacked gallery when WebGL is
 * unavailable, motion is reduced, or the screen is small.
 */
export default function Hero() {
  const { lang, t } = useLang();
  const reduced = useReducedMotion();
  const small = useIsSmallScreen();
  const use3D = useMemo(
    () => !reduced && !small && supportsWebGL(),
    [reduced, small],
  );

  const wrapperRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLParagraphElement>(null);
  const progressRef = useRef(0);
  const [activeSlab, setActiveSlab] = useState(-1);

  useEffect(() => {
    if (!use3D || !wrapperRef.current) return;
    const n = gallerySlabs.length;
    let st: ScrollTriggerType | undefined;
    let cancelled = false;
    // GSAP only rides along on the 3D path — keep it out of the main bundle.
    void (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled || !wrapperRef.current) return;
      gsap.registerPlugin(ScrollTrigger);
      st = ScrollTrigger.create({
        trigger: wrapperRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          progressRef.current = self.progress;
          // Headline + scroll hint dissolve as the walk begins.
          const fade = Math.max(0, 1 - self.progress * 7);
          if (headlineRef.current) {
            headlineRef.current.style.opacity = String(fade);
          }
          if (hintRef.current) {
            hintRef.current.style.opacity = String(fade);
          }
          // Which slab is centered right now (-1 = still on the headline).
          const idx = Math.round(self.progress * (n + 1)) - 1;
          setActiveSlab(Math.min(idx, n - 1));
        },
      });
    })();
    return () => {
      cancelled = true;
      st?.kill();
    };
  }, [use3D]);

  if (!use3D) {
    return (
      <section aria-label="Featured work" className="bg-void">
        <div className="relative flex min-h-svh items-center justify-center">
          <Headline />
        </div>
        <HeroFallback />
      </section>
    );
  }

  const active = activeSlab >= 0 ? gallerySlabs[activeSlab] : null;

  return (
    <section aria-label="Featured work">
      <div
        ref={wrapperRef}
        className="relative bg-void"
        style={{ height: `${(gallerySlabs.length + 1) * 100 + 40}vh` }}
      >
        <div className="sticky top-0 h-svh overflow-hidden">
          <Suspense fallback={null}>
            <GalleryScene progressRef={progressRef} />
          </Suspense>

          <Headline headlineRef={headlineRef} />

          {/* Active slab caption */}
          <div
            aria-live="polite"
            className="pointer-events-none absolute inset-x-0 bottom-16 flex flex-col items-center text-center"
          >
            {active && (
              <Link
                to={`/work/${active.slug}`}
                key={activeSlab}
                className="pointer-events-auto animate-[caption-in_0.7s_ease_both]"
              >
                <h2 className="font-display-light text-3xl text-cream sm:text-4xl">
                  {active.title}
                </h2>
                <p className="mt-2 font-mono text-xs tracking-[0.18em] text-gold uppercase">
                  {active.meta[lang]}
                </p>
              </Link>
            )}
          </div>

          <p
            ref={hintRef}
            className="pointer-events-none absolute inset-x-0 bottom-6 text-center font-mono text-[0.65rem] tracking-[0.3em] text-muted uppercase"
          >
            {t.hero.scrollHint} ↓
          </p>
        </div>
      </div>
    </section>
  );
}

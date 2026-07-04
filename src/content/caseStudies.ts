export type CaseStudy = {
  slug: string;
  client: string;
  sector: { en: string; es: string };
  role: { en: string; es: string };
  year: string;
  status: "live" | "concept";
  url?: string;
  /** Card + hero slab image. */
  screenshot: string;
  /** Additional scroll-revealed images on the case-study page. */
  gallery: string[];
  summary: { en: string; es: string };
  body: {
    ask: { en: string; es: string };
    build: { en: string; es: string };
    outcome: { en: string; es: string };
  };
  /** Hidden studies stay out of the grid + hero until assets/URLs are confirmed. */
  hidden?: boolean;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "thump-house",
    client: "Thump House Boxing",
    sector: { en: "Boxing academy", es: "Academia de boxeo" },
    role: { en: "Design + build", es: "Diseño y desarrollo" },
    year: "2026",
    status: "live",
    screenshot: "/work/thump-house/hero.webp",
    gallery: [
      "/work/thump-house/roster.webp",
      "/work/thump-house/programs.webp",
      "/work/thump-house/contact.webp",
    ],
    summary: {
      en: "A cinematic one-page site for a Miami boxing academy — full-bleed fight footage, a roster built like a fight card, and programs that get people through the door.",
      es: "Un sitio de una página, cinematográfico, para una academia de boxeo en Miami — video de pelea a pantalla completa, un roster armado como cartelera y programas que meten gente por la puerta.",
    },
    body: {
      ask: {
        en: "Thump House opened its doors in Hialeah Gardens with real pedigree — owners, coaches and fighters with records — and nothing online to show for it. They needed a site that felt like the gym: dark, serious, no fitness-franchise gloss.",
        es: "Thump House abrió en Hialeah Gardens con pedigrí de verdad — dueños, coaches y peleadores con récord — y nada en línea que lo demostrara. Necesitaban un sitio que se sintiera como el gimnasio: oscuro, serio, sin el brillo de franquicia de fitness.",
      },
      build: {
        en: "A single-page build that leads with full-bleed training footage, then presents the whole house — owners, coaches, amateurs and pros — as a fight card, each with their own portrait and story. Programs and a straight-to-the-point contact section close it out. Fast, mobile-first, built to be found from Miami.",
        es: "Una página única que abre con video de entrenamiento a pantalla completa y luego presenta la casa entera — dueños, coaches, amateurs y profesionales — como una cartelera, cada uno con su retrato y su historia. Cierra con los programas y un contacto directo al grano. Rápido, mobile-first, hecho para encontrarse desde Miami.",
      },
      outcome: {
        en: "The academy went from invisible to owning its own corner of the internet: a site that looks like the gym feels, loads instantly on a phone in the parking lot, and gives every fighter on the roster a page worth sharing.",
        es: "La academia pasó de invisible a ser dueña de su propia esquina del internet: un sitio que se ve como se siente el gimnasio, carga al instante desde el celular en el estacionamiento y le da a cada peleador del roster una página que vale la pena compartir.",
      },
    },
  },
  {
    slug: "spar-wars",
    client: "Spar Wars Entertainment",
    sector: { en: "Combat sports / entertainment", es: "Deportes de combate / entretenimiento" },
    role: { en: "Design + build", es: "Diseño y desarrollo" },
    year: "2025",
    status: "live",
    screenshot: "/work/placeholder.webp",
    gallery: [],
    summary: { en: "", es: "" },
    body: {
      ask: { en: "", es: "" },
      build: { en: "", es: "" },
      outcome: { en: "", es: "" },
    },
    hidden: true,
  },
  {
    slug: "king-of-concrete",
    client: "King of Concrete LLC",
    sector: { en: "Concrete contractor", es: "Contratista de hormigón" },
    role: { en: "Design + build", es: "Diseño y desarrollo" },
    year: "2025",
    status: "live",
    screenshot: "/work/placeholder.webp",
    gallery: [],
    summary: { en: "", es: "" },
    body: {
      ask: { en: "", es: "" },
      build: { en: "", es: "" },
      outcome: { en: "", es: "" },
    },
    hidden: true,
  },
  {
    slug: "textura",
    client: "Textura Smoothout",
    sector: { en: "Haircare brand", es: "Marca de cuidado capilar" },
    role: { en: "Design + build", es: "Diseño y desarrollo" },
    year: "2025",
    status: "live",
    screenshot: "/work/placeholder.webp",
    gallery: [],
    summary: { en: "", es: "" },
    body: {
      ask: { en: "", es: "" },
      build: { en: "", es: "" },
      outcome: { en: "", es: "" },
    },
    hidden: true,
  },
  {
    slug: "frankie-boxing",
    client: "Frankie Boxing",
    sector: { en: "Boxing / luxury", es: "Boxeo / lujo" },
    role: { en: "Concept", es: "Concepto" },
    year: "2026",
    status: "concept",
    screenshot: "/work/placeholder.webp",
    gallery: [],
    summary: { en: "", es: "" },
    body: {
      ask: { en: "", es: "" },
      build: { en: "", es: "" },
      outcome: { en: "", es: "" },
    },
    hidden: true,
  },
  {
    slug: "sohk",
    client: "SOHK",
    sector: { en: "Combat sports brand", es: "Marca de deportes de combate" },
    role: { en: "Concept", es: "Concepto" },
    year: "2026",
    status: "concept",
    screenshot: "/work/placeholder.webp",
    gallery: [],
    summary: { en: "", es: "" },
    body: {
      ask: { en: "", es: "" },
      build: { en: "", es: "" },
      outcome: { en: "", es: "" },
    },
    hidden: true,
  },
];

export const visibleCaseStudies = caseStudies.filter((c) => !c.hidden);

/** Screenshots ship in 1600w + 800w pairs (foo.webp / foo-800.webp). */
export function srcSetFor(src: string): string {
  return `${src.replace(/\.webp$/, "-800.webp")} 800w, ${src} 1600w`;
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug && !c.hidden);
}

export function getNextCaseStudy(slug: string): CaseStudy | undefined {
  const list = visibleCaseStudies;
  if (list.length < 2) return undefined;
  const i = list.findIndex((c) => c.slug === slug);
  if (i === -1) return undefined;
  return list[(i + 1) % list.length];
}

/**
 * Slabs hung in the 3D gallery hero. With one live case study, we hang
 * multiple rooms of the same build so the walkthrough still reads as a
 * gallery; swap entries for one-per-project as more studies go live.
 */
export type GallerySlab = {
  image: string;
  title: string;
  meta: { en: string; es: string };
  slug: string;
};

export const gallerySlabs: GallerySlab[] = [
  {
    image: "/work/thump-house/hero.webp",
    title: "Thump House Boxing",
    meta: {
      en: "Boxing academy · Miami · 2026",
      es: "Academia de boxeo · Miami · 2026",
    },
    slug: "thump-house",
  },
  {
    image: "/work/thump-house/roster.webp",
    title: "The Fight Card",
    meta: {
      en: "Roster system · 14 fighters",
      es: "Sistema de roster · 14 peleadores",
    },
    slug: "thump-house",
  },
  {
    image: "/work/thump-house/programs.webp",
    title: "Programs",
    meta: {
      en: "Conversion sections · EN",
      es: "Secciones de conversión · EN",
    },
    slug: "thump-house",
  },
  {
    image: "/work/thump-house/contact.webp",
    title: "Come Train",
    meta: {
      en: "Contact + maps · Hialeah Gardens",
      es: "Contacto + mapas · Hialeah Gardens",
    },
    slug: "thump-house",
  },
];

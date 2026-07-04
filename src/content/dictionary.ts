export type Lang = "en" | "es";

export interface Dictionary {
  nav: {
    work: string;
    services: string;
    about: string;
    contact: string;
    langLabel: string;
  };
  hero: {
    eyebrow: string;
    /** Headline is split so the gold word can be styled independently. */
    headlineBefore: string;
    headlineGold: string;
    headlineAfter: string;
    sub: string;
    scrollHint: string;
    loading: string;
  };
  work: {
    eyebrow: string;
    title: string;
    viewCase: string;
    conceptTag: string;
  };
  services: {
    eyebrow: string;
    title: string;
    items: { title: string; body: string }[];
  };
  about: {
    eyebrow: string;
    title: string;
    body: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    sub: string;
    nameLabel: string;
    emailLabel: string;
    messageLabel: string;
    submit: string;
    success: string;
    error: string;
  };
  footer: {
    tagline: string;
    rights: string;
  };
  caseStudy: {
    roleLabel: string;
    sectorLabel: string;
    yearLabel: string;
    visitSite: string;
    conceptTag: string;
    theAsk: string;
    theBuild: string;
    theOutcome: string;
    nextProject: string;
    backToWork: string;
  };
  notFound: {
    title: string;
    body: string;
    cta: string;
  };
}

export const dictionary: Record<Lang, Dictionary> = {
  en: {
    nav: {
      work: "Work",
      services: "Services",
      about: "About",
      contact: "Contact",
      langLabel: "Language",
    },
    hero: {
      eyebrow: "Cyrus Web Design — Humacao, PR",
      headlineBefore: "Websites with ",
      headlineGold: "weight",
      headlineAfter: ".",
      sub: "Web design and digital marketing for businesses that work with their hands — from Humacao, Puerto Rico to Miami.",
      scrollHint: "Scroll to walk the gallery",
      loading: "Lighting the gallery",
    },
    work: {
      eyebrow: "Selected work",
      title: "The work carries the pitch.",
      viewCase: "View case study",
      conceptTag: "Concept",
    },
    services: {
      eyebrow: "What we do",
      title: "Two disciplines, one standard.",
      items: [
        {
          title: "Web design & build",
          body: "Designed and built end to end — fast, bilingual sites that look like nobody else's and load like nothing at all. You own everything when it ships.",
        },
        {
          title: "Ads management",
          body: "Campaigns that put your business in front of people already looking for it. Managed weekly, measured honestly, reported straight.",
        },
        {
          title: "Social & content",
          body: "A presence that sounds like you, not like a brand manual. Content built from your actual work, in both languages.",
        },
      ],
    },
    about: {
      eyebrow: "The studio",
      title: "One person. Full weight.",
      body: "Cyrus Web Design is a one-person studio in Humacao, Puerto Rico. I build for people who build — concrete, HVAC, home services — and for the fight game I grew up inside. Same standard for both: work that looks expensive and actually converts. When you call, I answer — in English or Spanish.",
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's build yours.",
      sub: "Tell me what you do and where you want to take it. I reply within a day.",
      nameLabel: "Name",
      emailLabel: "Email",
      messageLabel: "What are we building?",
      submit: "Send it",
      success: "Received. I'll get back to you within a day.",
      error: "Something broke. Email me directly instead.",
    },
    footer: {
      tagline: "Built in Humacao, Puerto Rico. Works in both languages.",
      rights: "Cyrus Web Design",
    },
    caseStudy: {
      roleLabel: "Role",
      sectorLabel: "Sector",
      yearLabel: "Year",
      visitSite: "Visit live site",
      conceptTag: "Concept / prototype",
      theAsk: "The ask",
      theBuild: "What was built",
      theOutcome: "The outcome",
      nextProject: "Next project",
      backToWork: "Back to work",
    },
    notFound: {
      title: "Nothing hangs here.",
      body: "This wall of the gallery is empty. The work is back on the main floor.",
      cta: "Back to the gallery",
    },
  },
  es: {
    nav: {
      work: "Trabajos",
      services: "Servicios",
      about: "Estudio",
      contact: "Contacto",
      langLabel: "Idioma",
    },
    hero: {
      eyebrow: "Cyrus Web Design — Humacao, PR",
      headlineBefore: "Páginas web con ",
      headlineGold: "peso",
      headlineAfter: ".",
      sub: "Diseño web y marketing digital para negocios que trabajan con las manos — de Humacao, Puerto Rico a Miami.",
      scrollHint: "Haz scroll para recorrer la galería",
      loading: "Encendiendo la galería",
    },
    work: {
      eyebrow: "Trabajos seleccionados",
      title: "El trabajo habla por sí mismo.",
      viewCase: "Ver caso de estudio",
      conceptTag: "Concepto",
    },
    services: {
      eyebrow: "Lo que hacemos",
      title: "Dos disciplinas, un mismo estándar.",
      items: [
        {
          title: "Diseño y desarrollo web",
          body: "Diseñado y construido de principio a fin — sitios rápidos y bilingües que no se parecen a ningún otro y cargan al instante. Cuando se entrega, todo es tuyo.",
        },
        {
          title: "Manejo de anuncios",
          body: "Campañas que ponen tu negocio frente a la gente que ya lo anda buscando. Manejadas semanalmente, medidas con honestidad, reportadas sin rodeos.",
        },
        {
          title: "Redes y contenido",
          body: "Una presencia que suena a ti, no a un manual de marca. Contenido hecho de tu trabajo real, en los dos idiomas.",
        },
      ],
    },
    about: {
      eyebrow: "El estudio",
      title: "Una sola persona. Todo el peso.",
      body: "Cyrus Web Design es un estudio de una sola persona en Humacao, Puerto Rico. Construyo para gente que construye — hormigón, aires, servicios del hogar — y para el mundo del boxeo en el que me crié. El mismo estándar para ambos: trabajo que se ve caro y que convierte de verdad. Cuando llamas, contesto yo — en español o en inglés.",
    },
    contact: {
      eyebrow: "Contacto",
      title: "Construyamos la tuya.",
      sub: "Cuéntame qué haces y hasta dónde lo quieres llevar. Respondo en menos de un día.",
      nameLabel: "Nombre",
      emailLabel: "Correo",
      messageLabel: "¿Qué vamos a construir?",
      submit: "Enviar",
      success: "Recibido. Te contesto en menos de un día.",
      error: "Algo falló. Escríbeme directo por correo.",
    },
    footer: {
      tagline: "Hecho en Humacao, Puerto Rico. Funciona en los dos idiomas.",
      rights: "Cyrus Web Design",
    },
    caseStudy: {
      roleLabel: "Rol",
      sectorLabel: "Sector",
      yearLabel: "Año",
      visitSite: "Ver sitio en vivo",
      conceptTag: "Concepto / prototipo",
      theAsk: "El encargo",
      theBuild: "Lo que se construyó",
      theOutcome: "El resultado",
      nextProject: "Próximo proyecto",
      backToWork: "Volver a los trabajos",
    },
    notFound: {
      title: "Aquí no cuelga nada.",
      body: "Esta pared de la galería está vacía. El trabajo está en la sala principal.",
      cta: "Volver a la galería",
    },
  },
};

import { useEffect } from "react";

interface SeoProps {
  title: string;
  description?: string;
}

/** Sets per-page title + meta description (SPA — no server head management). */
export default function Seo({ title, description }: SeoProps) {
  useEffect(() => {
    document.title = title;
    if (description) {
      const meta = document.querySelector<HTMLMetaElement>(
        'meta[name="description"]',
      );
      if (meta) meta.content = description;
    }
  }, [title, description]);

  return null;
}

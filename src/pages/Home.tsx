import Seo from "../lib/Seo";
import { useLang } from "../hooks/useLang";
import Hero from "../components/hero/Hero";
import WorkGrid from "../components/home/WorkGrid";
import Services from "../components/home/Services";
import About from "../components/home/About";
import Contact from "../components/home/Contact";

export default function Home() {
  const { t } = useLang();

  return (
    <>
      <Seo
        title="Cyrus Web Design — Web design & digital marketing, Humacao PR"
        description={t.hero.sub}
      />
      <Hero />
      <WorkGrid />
      <Services />
      <About />
      <Contact />
    </>
  );
}

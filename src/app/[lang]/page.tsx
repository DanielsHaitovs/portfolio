import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About, Contact, Footer, Intro, Numbers, Services, Work } from "@/components/Sections";
import { HireBar } from "@/components/HireBar";
import { site } from "@/content/site";
import { getCopy } from "@/content/copy";

export default async function Home() {
  const t = await getCopy();
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Intro />
        <Work />
        <Numbers />
        <About />
        <Services />
        <Contact />
      </main>
      <Footer />
      <HireBar name={site.name} role={t.role} cta={t.hero.cta} />
    </>
  );
}

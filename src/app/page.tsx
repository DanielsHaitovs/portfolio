import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Contact, Footer, Intro, Numbers, Services, Work } from "@/components/Sections";
import { HireBar } from "@/components/HireBar";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Intro />
        <Work />
        <Numbers />
        <Services />
        <Contact />
      </main>
      <Footer />
      <HireBar />
    </>
  );
}

import { Suspense } from "react";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Contact, Footer, Intro, Numbers, Services, Work } from "@/components/Sections";
import { HireBar } from "@/components/HireBar";

// Each <Suspense> is a separate hydration unit, so React can hydrate the page
// in smaller chunks and keep the main thread freer on slow phones.
export default function Home() {
  return (
    <>
      <Suspense><Nav /></Suspense>
      <main>
        <Suspense><Hero /></Suspense>
        <Suspense><Intro /></Suspense>
        <Suspense><Work /></Suspense>
        <Suspense><Numbers /></Suspense>
        <Suspense><Services /></Suspense>
        <Suspense><Contact /></Suspense>
      </main>
      <Suspense><Footer /></Suspense>
      <Suspense><HireBar /></Suspense>
    </>
  );
}

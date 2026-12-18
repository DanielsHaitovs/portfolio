import { notFound } from "next/navigation";

// This page only ever renders the 404, so it has nothing to prefetch or validate for instant navigation.
export const instant = false;

// Any URL under a language that has no page shows that language's 404 page (app/[lang]/not-found.tsx).
export default function CatchAll() {
  notFound();
}

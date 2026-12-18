import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { isLocale, type Locale } from "@/i18n";
import type { Copy } from "./types";
import { en } from "./en";
import { de } from "./de";
import { nl } from "./nl";
import { lv } from "./lv";
import { ru } from "./ru";

export const copies: Record<Locale, Copy> = { en, de, nl, lv, ru };

// Language of the page being rendered, from the [lang] route segment. Unknown languages are a 404.
export async function getLocale(): Promise<Locale> {
  const l = await lang();
  if (!isLocale(l)) notFound();
  return l;
}

// Copy for the page being rendered.
export async function getCopy(): Promise<Copy> {
  return copies[await getLocale()];
}

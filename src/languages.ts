import { APP_STORE, type FooterHeadings, type Link, type SocialLabels, type Twin } from "./components/Chrome.tsx";
import type { PageChrome } from "./components/Landing.tsx";
import type { Capture, Clip, ClipPairing } from "./components/Media.tsx";
import type { Door, Said, Scene, Step } from "./components/Verse.tsx";
import { bg } from "./content/bg.ts";
import { de } from "./content/de.ts";
import { en } from "./content/en.ts";

export type Language = "en" | "bg" | "de";
export type Topic = "home" | "presets" | "translations";

// A campaign link: App Store Connect counts views and installs per `ct` only when the provider token is present
const CAMPAIGN_STORE = "https://apps.apple.com/app/apple-store/id6806798591?pt=129374200";

const TOPICS: Topic[] = ["home", "presets", "translations"];
const LANGUAGES: Language[] = ["en", "bg", "de"];

// Which pages are published in which language. English sits at the root, the others under /<language>/
const LIVE: Record<Language, Topic[]> = {
  en: TOPICS,
  bg: TOPICS,
  de: TOPICS,
};

export const NAMES: Record<Language, { name: string; locale: string }> = {
  en: { name: "English", locale: "en_US" },
  bg: { name: "Български", locale: "bg_BG" },
  de: { name: "Deutsch", locale: "de_DE" },
};

export type Hero = { capture?: Capture; clip?: Clip; pair?: ClipPairing; /** Names what the picture shows, in words */ caption?: string };

type PageCopy = {
  title: string;
  description: string;
  /** The words people search for; when present it is the page's h1 and the headline is display text */
  kicker?: string;
  /** The App Store name and subtitle, shown above the headline so the two pages read as one product */
  tagline?: string;
  headline: string;
  line: string;
  free: string;
  hero: Hero;
  small: string;
  footer: Link[];
};

export type Copy = {
  chrome: { store: string; storeAction: string; storeNote?: string; presets: string; translations: string; disclaimer: string; social: SocialLabels; headings: FooterHeadings };
  home: PageCopy & { scenes: Scene[]; doorsTitle: string; doors: Door[] };
  presets: PageCopy & { yours: Scene[]; columns: Step[] };
  translations: PageCopy & {
    columns: Step[];
    pair: { title: string; body: string; note: string; caption?: string; pair?: ClipPairing; clip?: Clip };
    example?: { title: string; printed: Said; explained: Said; note: string };
  };
};

const COPY: Record<Language, Copy> = { en, bg, de };

/** The languages a topic is built in, English first */
export function built(topic: Topic): Language[] {
  return LANGUAGES.filter((language) => LIVE[language].includes(topic));
}

export function path(topic: Topic, language: Language) {
  const page = topic === "home" ? "/" : `/${topic}/`;
  return language === "en" ? page : `/${language}${page}`;
}

export function copyFor(language: Language): Copy {
  return COPY[language];
}

/** The language a prerendered page was built in, read back from its <html lang> */
export function pageLanguage(): Language {
  const lang = document.documentElement.lang;
  return LANGUAGES.find((language) => language === lang) ?? "en";
}

/** The nav, store link, footer note and language link of one twinned page */
export function chromeFor(topic: Topic, language: Language): PageChrome {
  const { chrome } = copyFor(language);
  return {
    home: path("home", language),
    pitch: (["presets", "translations"] as const).map((pitch) => ({ href: path(pitch, language), label: chrome[pitch], current: pitch === topic })),
    // Storefront-neutral; English keeps its plain link
    store: { href: language === "en" ? APP_STORE : `${CAMPAIGN_STORE}&ct=site-${language}-${topic}&mt=8`, label: chrome.store, note: chrome.storeNote, action: chrome.storeAction },
    disclaimer: chrome.disclaimer,
    social: chrome.social,
    headings: chrome.headings,
    twins: built(topic).filter((twin) => twin !== language).map((twin): Twin => ({ href: path(topic, twin), label: NAMES[twin].name, lang: twin })),
  };
}

/** Paths to empty text in a built page's copy, so no page goes out with a title, heading or button missing */
export function blanks(topic: Topic, language: Language): string[] {
  const copy = copyFor(language);
  const found: string[] = [];
  const walk = (value: unknown, at: string) => {
    if (typeof value === "string" && !value.trim()) found.push(at);
    else if (value && typeof value === "object") for (const [key, child] of Object.entries(value)) walk(child, `${at}.${key}`);
  };
  walk(copy.chrome, `${language}.chrome`);
  walk(copy[topic], `${language}.${topic}`);
  return found;
}

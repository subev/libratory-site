import { DISCLAIMER } from "../components/Chrome.tsx";
import { GERMAN_CLIP, LITERAL_CLIP, SIMPLE_CLIP, VERSE_CLIP, VERSE_PAIR } from "../components/clips.ts";
import type { Copy } from "../languages.ts";

const CAPITAL_ALT = "A page of Marx’s Capital open in Libratory, “resold for £100+£10 or £110” strongly underlined and the lines around it lightly, and under it the pane Explain it to a five-year-old, “A man buys cotton for 100 pounds. Later he sells it for 110 pounds.”, with “Later” lit.";
const ASK_ALT = "A page of Marx’s Capital open in Libratory, four lines about money in a crisis outlined on the page, and under it the answer to a question about them, “The text describes how, in a monetary crisis, money suddenly stops being a merely ideal measure and turns into hard cash”, with a play button and a box to ask a follow-up, typed or spoken.";
const GERMAN_ALT = "A German reader for beginners from 1908, in Fraktur, open in Libratory with “ein Mann” lit in the first sentence, and under it the English, “Once upon a time there was a man”, with “man” lit.";

export const en: Copy = {
  chrome: {
    store: "Download on the App Store",
    presets: "Retell",
    translations: "Translate",
    disclaimer: DISCLAIMER,
  },

  home: {
    title: "Text to speech for PDFs and books on iPhone | Libratory",
    description: "Read a PDF, EPUB or photographed page aloud on iPhone, each word lit as it is spoken. Hear a summary, or follow a translation. Listening is free, no account.",
    tagline: "Retell & Translate · Read PDFs & paper books aloud",
    headline: "Make a book as hard to put down as your phone.",
    line: "Your phone holds you with a voice and words that light up. Libratory gives the same two things to what you chose to read.",
    free: "Listening is free.",
    hero: {
      capture: { src: "/demos/verse-rhymed.webp", alt: "Nekrasov’s poem «Пьяница» in old Russian type open in Libratory, the key line «Идешь, какъ обезславленный» strongly underlined and the lines around it lightly, and under it the Rhymed English verse pane, “Grows paler still, and wan within. Down-trodden, crushed, with drooping head”, with “Down” lit.", focus: "0%", plain: { width: 1170, height: 1596 } },
      clip: VERSE_CLIP ?? LITERAL_CLIP,
      pair: VERSE_PAIR,
    },
    scenes: [
      {
        title: "Hear a hard page retold your way.",
        body: "Key takeaways, or a line of your own like “explain it to a five-year-old” or “rhymed English verse”. The voice reads the retelling in a pane under the page, and the page underlines the lines it comes from, with the word lamp on the key words.",
        note: "Retelling is online and uses credit. Listening to the page as printed is free.",
        src: "/demos/capital-explained.webp",
        alt: CAPITAL_ALT,
        plain: { width: 1170, height: 1440 },
        clip: SIMPLE_CLIP,
        href: "/presets/",
        more: "Retell",
      },
      {
        title: "The page and its translation, both lit.",
        body: "The sentence you hear lights in both languages, and the word being spoken lights in the other language too. You learn the word where you met it.",
        note: "Two-language books come with the app. Translating your own is online and uses credit.",
        src: "/demos/german-reader.webp",
        alt: GERMAN_ALT,
        plain: { width: 1170, height: 1620 },
        clip: GERMAN_CLIP,
        href: "/translations/",
        more: "Translate",
      },
      {
        title: "Ask, and see the sentence it rests on.",
        body: "Ask a question about the page, the chapter or the whole book, typed or spoken, and get an answer that points to the passages it comes from.",
        note: "Ask is online and uses credit.",
        src: "/demos/ask.webp",
        alt: ASK_ALT,
        plain: { width: 1036, height: 1690 },
      },
    ],
    doorsTitle: "And what people read with it",
    doors: [
      { verse: "You already bought the book. Why are you paying again to hear it?", label: "Books", href: "/books/" },
      { verse: "You've read that paragraph four times. Try hearing it once.", label: "Study", href: "/study/" },
      { verse: "You signed it. You didn't read it. Nobody does.", label: "Documents", href: "/documents/" },
      { verse: "You speak the language fine. Until the tax office writes.", label: "Languages", href: "/languages/" },
      { verse: "“Read later” is where articles go to die.", label: "Articles", href: "/articles/" },
    ],
    small: "Listening is free with the voices already on your iPhone. No account. It works without internet. PDF, EPUB, or a photo of the page.",
    // Old links ending in /#download mean the Mac tool, so the id sits on the link that leads to it
    footer: [
      { href: "/presets/", label: "Retell" },
      { href: "/translations/", label: "Translate" },
      { href: "/books/", label: "Books" },
      { href: "/study/", label: "Study" },
      { href: "/documents/", label: "Documents" },
      { href: "/languages/", label: "Languages" },
      { href: "/articles/", label: "Articles" },
      { href: "/reader/", label: "All features" },
      { href: "/mac/", label: "For your Mac", id: "download" },
      { href: "/reader/privacy/", label: "Privacy" },
      { href: "/reader/support/", label: "Support" },
    ],
  },

  presets: {
    title: "Summarize a PDF and listen to the key takeaways | Libratory",
    description: "Hear a summary of each page while the lines it comes from are underlined, so you can check every point. Or write in your own words how the next page should be retold.",
    headline: "Don't trust a summary. Watch where it comes from.",
    line: "Hear the page told another way, in a pane under it. While the voice reads, the page underlines the lines each part comes from and lights the key words.",
    free: "Reading the page as printed is free. No account.",
    hero: {
      capture: { src: "/demos/capital-explained.webp", alt: CAPITAL_ALT, focus: "0%", plain: { width: 1170, height: 1440 } },
      clip: SIMPLE_CLIP,
    },
    // The credit figure on each row is painted out until Petur says to show it; the screen as it is waits untracked as presets-list-credits.webp
    yours: [
      {
        title: "Key takeaways is only the start.",
        body: "Say or write how you want to listen, in your own words, and it becomes your own preset, there for every page after. Four of them here: “Rhymed English verse”, “Explain it to a five-year-old”, “For an engineer” and “Only the argument, no examples”.",
        note: "Key takeaways comes built in. The rest is up to you.",
        src: "/demos/presets-list.webp",
        alt: "How it reads in Libratory, open over a page of Capital: Read as printed, Key takeaways built in, and four presets marked yours, “Rhymed English verse”, “Explain it to a five-year-old”, “For an engineer” and “Only the argument, no examples”, then New preset…, Say or write how you want to listen.",
        plain: { width: 1170, height: 2300 },
      },
    ],
    columns: [
      { title: "Key takeaways.", body: "The page boiled down to what it says, read to you in the pane under it. Make it a section, a paragraph or the whole page, and change it while it plays." },
      { title: "Or your own line.", body: "Write how you want it read, like “explain it to a five-year-old” or “rhymed English verse”, and keep it as a preset. Every page after is read that way." },
      { title: "The page keeps score.", body: "A light underline on the lines being retold, a stronger one and the word lamp on the key words. Tap a word in the pane to listen from there." },
    ],
    small: "Key takeaways and presets are online, need an account and credit, and need iOS 26.2 or later. Your book stays on your phone; only the passage being retold is sent.",
    footer: [
      { href: "/", label: "Home" },
      { href: "/translations/", label: "Translate" },
      { href: "/study/", label: "Study" },
      { href: "/reader/privacy/", label: "Privacy" },
    ],
  },

  translations: {
    title: "Translate a book and listen in two languages | Libratory",
    description: "Hear a book sentence by sentence in the original language and in translation. Follow the highlighted words in both versions of the same page.",
    headline: "A translation you can't check is a rumour.",
    line: "Your page and its translation together. The sentence you hear lights in both languages, and so does the word being spoken.",
    free: "Listening to the original is free. No account.",
    hero: {
      capture: { src: "/demos/german-reader.webp", alt: GERMAN_ALT, focus: "0%", plain: { width: 1170, height: 1620 } },
      clip: GERMAN_CLIP,
    },
    columns: [
      { title: "Both, lit.", body: "The original on top, the translation under it. As the voice reads, the sentence and the word light in both, so “Mann” and “man” find each other." },
      { title: "Your order.", body: "Hear the original first and then yours, the other way round, or only one of them. Tap a word in the other language to hear that sentence its way." },
      { title: "Your own pages.", body: "A PDF, an EPUB, or a photo of the letter that came in the post. Or start with a two-language book that comes with the app." },
    ],
    pair: {
      title: "The same page, word for word, then as verse.",
      body: "Nekrasov, from an 1899 printing in the old spelling. On the left each sentence is read in Russian, then in English, every word lit beside its partner. On the right the same lines come back as rhymed English verse, and the page underlines the lines each couplet came from.",
      note: "Rhymed verse is a preset: one line you write once. Both are online and use credit.",
      pair: VERSE_PAIR,
      clip: LITERAL_CLIP ?? VERSE_CLIP,
    },
    small: "Translating your own pages is online, needs an account and uses credit. The app's own menus are in English, Bulgarian and German.",
    footer: [
      { href: "/", label: "Home" },
      { href: "/presets/", label: "Retell" },
      { href: "/languages/", label: "Letters" },
      { href: "/learn/", label: "Two-language books" },
      { href: "/reader/privacy/", label: "Privacy" },
    ],
  },
};

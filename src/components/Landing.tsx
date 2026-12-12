import { APP_STORE, Button, Footer, Nav, type FooterHeadings, type Link, type SocialLabels, type Twin } from "./Chrome.tsx";
import type { ReactNode } from "react";
import { HeroMedia, type Capture, type Clip, type ClipPairing } from "./Media.tsx";

export type Proof = { title: string; body: string };

/** What changes with the page's language around its own words */
export type PageChrome = {
  home: string;
  pitch: Link[];
  store: { href: string; label: string; note?: string; action: string };
  disclaimer?: string;
  social?: SocialLabels;
  headings?: FooterHeadings;
  twins: Twin[];
};

// Phone: the free line sits above the demo so it is on the first screen. Desktop: the text beside the demo.
// With no picture yet the text stands alone, centred
const TEXT_ONLY = "[grid-template-areas:'h'_'s'_'b'_'f'_'n'] max-w-3xl lg:text-center";
const AREAS = "[grid-template-areas:'h'_'s'_'f'_'d'_'b'_'n'] lg:[grid-template-areas:'._d'_'h_d'_'s_d'_'b_d'_'f_d'_'n_d'_'._d'] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:grid-rows-[1fr_auto_auto_auto_auto_auto_1fr]";

function Hero({ kicker, tagline, headline, line, free, note, demo, capture, clip, pair, caption, store, long }: {
  long?: boolean;
  kicker?: string;
  tagline?: string;
  caption?: string;
  store: PageChrome["store"];
  clip?: Clip;
  pair?: ClipPairing;
  headline: string;
  line: string;
  free: string;
  note?: Proof;
  demo: string;
  capture?: Capture;
}) {
  const media = Boolean(capture || clip || pair);
  const display = long ? "text-[clamp(1.7rem,3.5vw,2.5rem)]" : "text-[clamp(2rem,4.6vw,3.25rem)]";
  return (
    <section className="lamplight-hero border-b border-edge">
      <div className={`mx-auto grid gap-x-14 px-6 pt-6 pb-14 text-center sm:pt-14 sm:pb-20 ${media ? `max-w-5xl lg:text-left ${AREAS}` : TEXT_ONLY}`}>
        <div className="[grid-area:h]">
          {tagline ? (
            <p className="mb-3 text-sm font-medium tracking-wide text-balance text-brass">
              {tagline.split(" · ").map((part, index) => (
                <span key={part}>{index ? <span className="hidden sm:inline"> · </span> : null}<span className="block whitespace-nowrap sm:inline">{part}</span></span>
              ))}
            </p>
          ) : null}
          {kicker ? (
            <>
              <h1 className="mb-3 text-sm font-medium tracking-wide text-ink-muted">{kicker}</h1>
              <p className={`${display} [font-family:var(--font-display)] leading-[1.12] font-semibold tracking-tight text-balance`}>{headline}</p>
            </>
          ) : (
            <h1 className={`${display} font-semibold tracking-tight text-balance`}>{headline}</h1>
          )}
        </div>
        <p className="mt-3 text-lg text-balance text-ink-secondary [grid-area:s] sm:mt-5">{line}</p>
        {media ? (
          <div className={`mt-5 flex justify-center [grid-area:d] sm:mt-8 lg:mt-0${caption ? " flex-col items-center gap-3" : ""}`}>
            <HeroMedia name={demo} capture={capture} clip={clip} pair={pair} />
            {caption ? <p className="max-w-md text-sm text-balance text-ink-faint">{caption}</p> : null}
          </div>
        ) : null}
        <div className="mt-5 [grid-area:b] sm:mt-8">
          <Button href={store.href}>{store.label}</Button>
          {store.note ? <p className="mt-3 text-sm text-balance text-ink-faint">{store.note}</p> : null}
        </div>
        <p className="mt-3 text-balance text-ink-muted [grid-area:f] lg:mt-4">{free}</p>
        {note ? (
          <p className="mt-6 text-[0.95rem] text-ink-faint [grid-area:n] lg:mt-3">
            <span className="font-semibold text-ink-muted">{note.title}</span> {note.body}
          </p>
        ) : null}
      </div>
    </section>
  );
}

function Proofs({ proofs }: { proofs: Proof[] }) {
  return (
    <section className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
      <div className={`grid gap-8 ${proofs.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}>
        {proofs.map((proof) => (
          <div key={proof.title} className="border-l border-edge pl-5">
            <h2 className="text-xl">{proof.title}</h2>
            <p className="mt-2 text-ink-muted">{proof.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/** The home page and the use-case pages: one line that starts an argument, one picture, one button, then each page's own sections */
// The two things the product is pitched on, on every landing page
const PITCH = [
  { href: "/presets/", label: "Retell" },
  { href: "/translations/", label: "Translate" },
];

const ENGLISH = (demo: string): PageChrome => ({
  home: "/",
  pitch: PITCH.map((link) => ({ ...link, current: link.href === `/${demo}/` })),
  store: { href: APP_STORE, label: "Download on the App Store", action: "Get the app" },
  twins: [],
});

export function Landing({ kicker, tagline, headline, line, free, note, demo, capture, clip, pair, caption, proofs, footer, chrome = ENGLISH(demo), long, children }: {
  /** A headline of several sentences is set smaller */
  long?: boolean;
  children?: ReactNode;
  /** The words people search for, as the page's heading above the headline */
  kicker?: string;
  tagline?: string;
  headline: string;
  line: string;
  free: string;
  note?: Proof;
  demo: string;
  capture?: Capture;
  clip?: Clip;
  /** Two clips side by side, shown in place of `clip` */
  pair?: ClipPairing;
  caption?: string;
  proofs?: Proof[];
  footer: Link[];
  chrome?: PageChrome;
}) {
  return (
    <>
      <Nav links={chrome.pitch} home={chrome.home} store={{ ...chrome.store, label: chrome.store.action }} />
      <main>
        <Hero kicker={kicker} tagline={tagline} headline={headline} line={line} free={free} note={note} demo={demo} capture={capture} clip={clip} pair={pair} caption={caption} store={chrome.store} long={long} />
        {proofs ? <Proofs proofs={proofs} /> : null}
        {children}
      </main>
      <Footer links={footer} twins={chrome.twins} note={chrome.disclaimer} social={chrome.social} headings={chrome.headings} />
    </>
  );
}

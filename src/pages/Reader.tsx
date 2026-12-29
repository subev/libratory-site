import { APP_STORE, Button, Eyebrow, Footer, Nav, REPO, Section } from "../components/Chrome.tsx";
import { HeroMedia } from "../components/Media.tsx";
import { ReadAlongPhone } from "../components/phone.tsx";
import { M4bPhone, MarksPhone, PlainEpubPhone } from "../components/ReaderScreens.tsx";
import { TwoLanguages } from "../components/TwoLanguages.tsx";
import { en } from "../content/en.ts";

const NAV = [
  { href: "/mac/#features", label: "Desktop app", wide: true },
  { href: "/reader/", label: "iPhone", current: true },
];

const FOOT = [
  { href: "/presets/", label: "Retell" },
  { href: "/translations/", label: "Translate" },
  { href: "/mac/", label: "Desktop app" },
  { href: REPO, label: "GitHub" },
  { href: "/reader/privacy/", label: "Privacy" },
];

const LINK = "text-brass hover:text-ember-bright";

const LISTENING = [
  { title: "The real page", body: "The page stays on screen as printed. The sentence being read is lit, and so is the word being spoken." },
  { title: "Start anywhere", body: "Double-tap a sentence to listen from there." },
  { title: "Your speed, your place", body: "Change the speed. Your place is kept, and you can listen with the screen locked." },
];

const RETELL = [
  { title: "Key takeaways", body: "The page boiled down to what it says, read to you in a pane under it." },
  { title: "Your own preset", body: "Describe how you want to listen, like “explain it to a five-year-old”, and keep it for every page after." },
  { title: "The page keeps score", body: "While the voice reads, the page underlines the lines the retelling comes from." },
];

const LIBRARY = [
  { title: "Three views", body: "Page, Column, or Text at the size you choose." },
  { title: "Folders, tags and search", body: "Search your library, your books and the words you saved." },
  { title: "Saved words", body: "Save a word with a note and find it again in Marks." },
];

const CLOUD = [
  { title: "What it needs", body: "Sign in with Apple, age 16+ eligibility, your permission for each provider you choose, and iOS or iPadOS 26.2 or later (26.4 for some regional age checks)." },
  { title: "Free trial credit", body: "Eligible accounts receive free trial credit automatically, subject to capacity. If free trials are full, the credit is added when there's room; local reading remains available." },
  { title: "By invitation", body: "Subscriptions and credit top-ups are currently by invitation. Narration and translations that come with a book never need a subscription." },
];

const CHOICE = [
  { title: "On your device", body: "Your books and your reading positions stay on your iPhone or iPad." },
  { title: "Only what is needed", body: "Cloud reading sends only what it needs, to the provider you chose, with your permission." },
  { title: "Yours to manage", body: "Cloud permissions, your account and its deletion are in Account." },
];

function Trio({ items }: { items: { title: string; body: string }[] }) {
  return (
    <div className="grid gap-8 sm:grid-cols-3">
      {items.map((item) => (
        <div key={item.title} className="border-l border-edge pl-5">
          <h3 className="text-xl">{item.title}</h3>
          <p className="mt-2 text-ink-muted">{item.body}</p>
        </div>
      ))}
    </div>
  );
}

export function Reader() {
  return (
    <>
      <Nav links={NAV} store={{ href: APP_STORE, label: "Get the app" }} />
      <main>
        <section className="lamplight-hero border-b border-edge">
          <div className="mx-auto grid max-w-5xl items-center gap-14 px-6 pt-16 pb-20 [grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))]">
            <div className="min-w-0">
              <Eyebrow>Retell & Translate · iPhone and iPad</Eyebrow>
              <h1 className="mt-5 text-[clamp(2.125rem,4.6vw,3.25rem)] font-semibold tracking-tight">
                Hear a hard page retold your way.
              </h1>
              <p className="mt-6 max-w-[34rem] text-lg text-ink-secondary">
                Key takeaways, or your own preset, like “explain it to a five-year-old”. Or hear each
                sentence with its translation. Libratory reads PDFs, EPUBs and photographed pages aloud,
                on the real page.
              </p>
              <p className="mt-4 text-ink-muted">
                Listening as printed is free and works offline without an account. Retelling, translating
                your own pages and Ask need internet and use credit.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <Button href={APP_STORE}>Download on the App Store</Button>
                <Button href="#listening" variant="ghost">See it read a page</Button>
              </div>
            </div>
            <HeroMedia name="reader" capture={en.presets.hero.capture} clip={en.presets.hero.clip} />
          </div>
        </section>

        <Section id="listening" title="Listening is free." lead="Open a PDF, an EPUB or a photo of a page. The voices on your iPhone read it aloud, offline, with no account or subscription.">
          <Trio items={LISTENING} />
          <div className="mt-12 flex justify-center"><ReadAlongPhone /></div>
        </Section>

        <Section id="retell" title="Retell it your way." lead="Hear a page as Key takeaways, or the way you describe. The voice reads the retelling in a pane under the page.">
          <div className="flex flex-col items-center gap-10 sm:flex-row sm:items-start">
            <img
              src="/demos/presets-list.webp"
              alt="How it reads in Libratory, open over a page of Capital: Read as printed, Key takeaways built in, and four presets marked yours, “Rhymed English verse”, “Explain it to a five-year-old”, “For an engineer” and “Only the argument, no examples”, then New preset…, Say or write how you want to listen."
              width={1170}
              height={2300}
              loading="lazy"
              className="w-full max-w-[280px] flex-none rounded-xl border border-edge shadow-[0_30px_80px_rgba(0,0,0,0.55)] sm:w-[280px]"
            />
            <div className="flex flex-col gap-6">
              {RETELL.map((item) => (
                <div key={item.title} className="border-l border-edge pl-5">
                  <h3 className="text-xl">{item.title}</h3>
                  <p className="mt-2 text-ink-muted">{item.body}</p>
                </div>
              ))}
              <p className="text-[0.95rem] text-ink-faint">Retelling is online and uses credit. <a href="/presets/" className={LINK}>More about Retell →</a></p>
            </div>
          </div>
        </Section>

        <Section
          id="two-languages"
          title="Read in two languages."
          lead="Hear each sentence, then its translation. Each language gets its own voice, speed, repeats and pause, and with word links on, the word being spoken lights in both. Try it: tap a word on either side."
          sub={<>Two-language books come with the app. Translating your own pages is online and uses credit. <a href="/translations/" className={LINK}>More about Translate →</a></>}
        >
          <TwoLanguages />
        </Section>

        <Section id="ask" title="Ask the book." lead="Ask a question about the page, the chapter or the whole book, typed or spoken, and get an answer that points to the passages it comes from.">
          <div className="flex flex-col items-center gap-10 sm:flex-row sm:items-start">
            <img
              src="/demos/ask.webp"
              alt="A page of Marx’s Capital open in Libratory, four lines about money in a crisis outlined on the page, and under it the answer to a question about them, with a play button and a box to ask a follow-up, typed or spoken."
              width={1036}
              height={1690}
              loading="lazy"
              className="w-full max-w-[320px] flex-none rounded-xl border border-edge shadow-[0_30px_80px_rgba(0,0,0,0.55)] sm:w-[320px]"
            />
            <div className="flex flex-col gap-6">
              <div className="border-l border-edge pl-5">
                <h3 className="text-xl">See the sentence it rests on</h3>
                <p className="mt-2 text-ink-muted">The page outlines the lines the answer comes from, so you can check it against the book.</p>
              </div>
              <div className="border-l border-edge pl-5">
                <h3 className="text-xl">Hear the answer</h3>
                <p className="mt-2 text-ink-muted">Press play to hear it read, or ask a follow-up.</p>
              </div>
              <p className="text-[0.95rem] text-ink-faint">Ask is online and uses credit.</p>
            </div>
          </div>
        </Section>

        <Section id="library" title="Keep your library together." lead="Your PDFs, EPUB ebooks and M4B audiobooks in one place.">
          <Trio items={LIBRARY} />
          <div className="mt-12 grid items-start gap-12 [grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr))]">
            <PlainEpubPhone />
            <M4bPhone />
            <MarksPhone />
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div className="border-l border-edge pl-5">
              <h3 className="text-xl">It remembers what you heard, not where you stopped.</h3>
              <p className="mt-2 text-ink-muted">
                Skip to chapter nine and the bar does not pretend you read the first eight. Every page you have heard is marked; the ones you jumped over stay empty.
              </p>
            </div>
            <div className="border-l border-edge pl-5">
              <h3 className="text-xl">Free classics</h3>
              <p className="mt-2 text-ink-muted">
                The public shelf lists narrated public-domain classics, read along word by word, with nothing to set up: Frankenstein, Alice's Adventures in Wonderland, A Christmas Carol, Dr Jekyll and Mr Hyde, The Time Machine, The Call of the Wild, The War of the Worlds, and six tales by Poe.
              </p>
            </div>
            <div className="border-l border-edge pl-5">
              <h3 className="text-xl">Make a book on your computer and send it to your phone</h3>
              <p className="mt-2 text-ink-muted">
                The free desktop app saves a book, its narration and its word highlights in one file. Send it over your own network, AirDrop or the Files app. <a href="/mac/" className={LINK}>About the desktop app →</a>
              </p>
            </div>
          </div>
        </Section>

        <Section id="cloud" title="Optional cloud reading." lead="Retelling, translating your own pages, Ask and cloud voices are optional. They are online and use credit.">
          <Trio items={CLOUD} />
          <p className="mt-8 max-w-2xl text-ink-muted">
            See the <a href="/reader/terms/" className={LINK}>cloud service terms</a> and <a href="/reader/privacy/" className={LINK}>privacy notice</a>.
          </p>
        </Section>

        <Section id="choice" title="Your reading, your choice.">
          <Trio items={CHOICE} />
          <p className="mt-8 max-w-2xl text-ink-muted">
            For iPhone and iPad with iOS 15.6 or later. On iOS 15 and 16 a simpler reader plays pages, text, two-language books and saved progress; bookmarks, search, folders and tags need iOS 17.
          </p>
        </Section>

        <section id="get" className="lamplight-get border-y border-t-edge-strong border-b-edge bg-raised">
          <div className="mx-auto max-w-5xl px-6 py-20">
            <Eyebrow>Free on iPhone and iPad</Eyebrow>
            <h2 className="mt-5 text-3xl tracking-tight sm:text-4xl">Open a page and press play.</h2>
            <p className="mt-5 max-w-2xl text-lg text-ink-secondary">
              Listening is free, with the voices already on your iPhone. No account.
            </p>
            <div className="mt-9"><Button href={APP_STORE}>Download on the App Store</Button></div>
            <p className="mt-6 text-[0.95rem] text-ink-faint">
              iPhone and iPad, iOS 15.6 or later · Free · <a href="/reader/privacy/" className="text-brass hover:text-ember-bright">privacy policy</a>
            </p>
          </div>
        </section>
      </main>
      <Footer links={FOOT} />
    </>
  );
}

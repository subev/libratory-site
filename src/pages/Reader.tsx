import { Eyebrow, Footer, Nav, REPO, Section, StoreCta } from "../components/Chrome.tsx";
import { ReadAlongPhone } from "../components/phone.tsx";
import { M4bPhone, MarksPhone, PlainEpubPhone } from "../components/ReaderScreens.tsx";
import { ListeningPhone, TwoLanguages } from "../components/TwoLanguages.tsx";

const NAV = [
  { href: "/mac/#features", label: "Desktop app", wide: true },
  { href: "/reader/", label: "iPhone", current: true },
  { href: "#get", label: "Get the app" },
];

const FOOT = [
  { href: "/presets/", label: "Reading presets" },
  { href: "/translations/", label: "Read in two languages" },
  { href: "/mac/", label: "Desktop app" },
  { href: REPO, label: "GitHub" },
  { href: "/reader/privacy/", label: "Privacy" },
];

const STEPS = [
  { title: "Make your audiobook", body: "In the desktop app, save a synced EPUB. It holds the book, the audio, and the word highlights in one file." },
  { title: "Send it to your iPhone", body: "Scan the code on the app's Phone page and Reader lists your finished books over Tailscale or the same Wi-Fi. Or use AirDrop or the Files app." },
  { title: "Read and listen", body: "Press play. Your book works offline and remembers your place." },
];

const VIEWS = [
  { title: "Column", body: "Make the printed words fill your screen." },
  { title: "Page", body: "See the whole page, including pictures and tables." },
  { title: "Text", body: "Choose a text size that feels right for you." },
];

const KINDS = [
  { title: "Read and listen", body: "Open a synced EPUB from Libratory. Follow the highlights or double-tap a sentence to hear it." },
  { title: "Just read", body: "Bring an EPUB ebook you already own. Change the text size and save your favourite lines." },
  { title: "Just listen", body: "Open an M4B audiobook. Pick a chapter, change the speed, or listen with the screen locked." },
];

const DOCUMENTS = [
  { title: "Your own documents", body: "Import PDFs, EPUBs and photographed pages. Local voices read them aloud on your device." },
  { title: "Optional cloud extras", body: "Hosted page preparation, live translation and cloud voices are optional. They need Sign in with Apple, age 16+ eligibility and your permission for each provider." },
  { title: "Local reading stays free", body: "No account or subscription needed. Books with supplied narration and translations keep playing without one." },
];

export function Reader() {
  return (
    <>
      <Nav links={NAV} />
      <main>
        <section className="lamplight-hero border-b border-edge">
          <div className="mx-auto grid max-w-5xl items-center gap-14 px-6 pt-16 pb-20 [grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))]">
            <div className="min-w-0">
              <Eyebrow>Libratory Reader · iPhone and iPad</Eyebrow>
              <h1 className="mt-5 text-[clamp(2.125rem,4.6vw,3.25rem)] font-semibold tracking-tight">
                Read a book in two languages.
              </h1>
              <p className="mt-6 max-w-[34rem] text-lg text-ink-secondary">
                The original and its translation, on one screen. Each one has its own voice.
                Tap a word to see what it means in the other language.
              </p>
              <p className="mt-4 text-ink-muted">Works offline. No account. Free.</p>
              <StoreCta href="/mac/#download" label="Get the desktop app" />
              <p className="mt-7 max-w-[34rem] border-t border-edge pt-4 text-[0.95rem] text-ink-muted">
                Also new: folders, tags, and a search across your whole library.
              </p>
            </div>
            <ListeningPhone />
          </div>
        </section>

        <Section id="two-languages" title="One book. Two languages." lead="Read the original and the translation together. Try it: tap a word on either side.">
          <TwoLanguages />
        </Section>

        <Section id="documents" title="Read your own documents aloud." lead="New in Libratory 1.6 for iPhone and iPad: bring PDFs, EPUBs and photographed pages, and listen.">
          <div className="grid gap-8 sm:grid-cols-3">
            {DOCUMENTS.map((item) => (
              <div key={item.title} className="border-l border-edge pl-5">
                <h3 className="text-xl">{item.title}</h3>
                <p className="mt-2 text-ink-muted">{item.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-2xl text-ink-muted">
            Hosted features need iOS or iPadOS 26.2 or later (26.4 for some regional age checks). Eligible readers can claim a free trial, subject to capacity; subscriptions and top-ups are currently by invitation. See the <a href="/reader/terms/" className="text-brass hover:text-ember-bright">cloud service terms</a> and <a href="/reader/privacy/" className="text-brass hover:text-ember-bright">privacy notice</a>.
          </p>
        </Section>

        <Section title="Read and listen together" lead="Watch each word light up as it is read. Double-tap a sentence to hear it again.">
          <div className="flex justify-center"><ReadAlongPhone /></div>
        </Section>

        <Section title="Your book, on your phone" lead="Make a book on your computer. Bring it with you.">
          <ol className="grid gap-8 sm:grid-cols-3">
            {STEPS.map((step, i) => (
              <li key={step.title} className="border-l border-edge pl-5">
                <h3 className="text-xl"><span className="text-brass">{i + 1}.</span> {step.title}</h3>
                <p className="mt-2 text-ink-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section title="Read. Listen. Or both." lead="Bring your own ebooks and audiobooks, too.">
          <div className="grid gap-8 sm:grid-cols-3">
            {KINDS.map((kind) => (
              <div key={kind.title} className="border-l border-edge pl-5">
                <h3 className="text-xl">{kind.title}</h3>
                <p className="mt-2 text-ink-muted">{kind.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 grid items-start gap-12 [grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))]">
            <PlainEpubPhone />
            <M4bPhone />
          </div>
          <details className="mt-8">
            <summary className="cursor-pointer text-brass hover:text-ember-bright">Three ways to view your book</summary>
            <p className="mt-4 text-ink-muted">Books made with Libratory offer all three. Ordinary ebooks use Text.</p>
            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              {VIEWS.map((view) => (
                <div key={view.title}>
                  <h3 className="text-xl">{view.title}</h3>
                  <p className="mt-2 text-ink-muted">{view.body}</p>
                </div>
              ))}
            </div>
          </details>
        </Section>

        <Section title="Pick up where you left off" lead="Reader remembers your place and shows which parts you have heard.">
          <div className="grid gap-8 sm:grid-cols-3">
            <div><h3 className="text-xl">See what you skipped</h3><p className="mt-2 text-ink-muted">Skipped parts stay marked, so you can come back to them.</p></div>
            <div><h3 className="text-xl">Save a word or a quote</h3><p className="mt-2 text-ink-muted">Select it, save it, and put it in a group you name.</p></div>
            <div><h3 className="text-xl">Find it again</h3><p className="mt-2 text-ink-muted">Search the book and your saved words. Jump back to read or listen.</p></div>
          </div>
          <div className="mt-12"><MarksPhone /></div>
        </Section>

        <section id="get" className="lamplight-get border-y border-t-edge-strong border-b-edge bg-raised">
          <div className="mx-auto max-w-5xl px-6 py-20">
            <Eyebrow>Free on iPhone</Eyebrow>
            <h2 className="mt-5 text-3xl tracking-tight sm:text-4xl">Your first book is already there.</h2>
            <p className="mt-5 max-w-2xl text-lg text-ink-secondary">
              Reader comes with a short sample book. Open it and press play.
            </p>
            <p className="mt-4 max-w-2xl text-ink-muted">
              No computer with Libratory on it? The public shelf lists with nothing to set up. It holds public-domain classics narrated with Libratory, read along word by word: Frankenstein, Alice's Adventures in Wonderland, A Christmas Carol, Dr Jekyll and Mr Hyde, The Time Machine, The Call of the Wild, The War of the Worlds, and six tales by Poe.
            </p>
            <StoreCta href="/mac/#download" label="Get the desktop app" />
          </div>
        </section>
      </main>
      <Footer links={FOOT} />
    </>
  );
}

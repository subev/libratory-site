import { APP_STORE, Button, Footer, Nav } from "../components/Chrome.tsx";
import { MarkTable, Quoted, useOpened } from "../components/Marks.tsx";
import { Rich } from "../components/Rich.tsx";
import { HUB, NAMES, ONE, READERS, TABLES, UPDATED, type Reader } from "../content/compare.ts";
import { FOOT, PITCH, STORE } from "./Compare.tsx";

/** Libratory beside one reader: the maker's own sentences, then every row of the hub's tables for the two */
export function CompareReader({ reader }: { reader: Reader }) {
  const page = READERS[reader];
  const [opened, setOpened] = useOpened();
  if (!page) throw new Error(`No comparison page for ${reader}`);

  return (
    <>
      <Nav links={PITCH} store={STORE} />
      <main className="mx-auto max-w-5xl px-6 pt-10 pb-20 sm:pt-16">
        <h1 className="text-[clamp(1.9rem,4.6vw,3.1rem)] leading-[1.1] font-semibold tracking-tight">{page.heading}</h1>
        <p className="mt-6 max-w-2xl text-lg text-ink-secondary">{page.first}</p>

        <p className="mt-10 text-lg text-ink-secondary"><Rich text={ONE.ownWords(NAMES[reader])} /></p>
        <ul className="mt-4 grid max-w-2xl list-disc gap-2 pl-6 text-ink-secondary marker:text-brass">
          {page.own.map((line) => <li key={line}><Quoted text={line} /></li>)}
        </ul>

        <p className="mt-12 font-semibold text-ink-secondary">{UPDATED}</p>
        <div className="mt-3">
          <MarkTable id={reader} label={page.heading} groups={TABLES} products={["libratory", reader]} opened={opened} onOpen={setOpened} />
        </div>

        <p className="mt-10 max-w-2xl text-lg text-ink-secondary"><Quoted text={page.choose} /></p>

        <p className="mt-8 text-lg"><a href="/compare/" className="text-brass hover:text-ember-bright">{ONE.back}</a></p>
        <div className="mt-8"><Button href={APP_STORE}>{HUB.own.store}</Button></div>
      </main>
      <Footer links={FOOT} />
    </>
  );
}

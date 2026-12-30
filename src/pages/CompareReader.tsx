import { Footer, Nav } from "../components/Chrome.tsx";
import { Legend, MarkTable, Quoted, useOpened } from "../components/Marks.tsx";
import { BESIDE, READERS, TABLES, type Reader } from "../content/compare.ts";
import { FOOT, PITCH, STORE } from "./Compare.tsx";

/** Libratory beside one reader: one sentence, then every row of the hub's tables for the two */
export function CompareReader({ reader }: { reader: Reader }) {
  const page = READERS[reader];
  const [opened, setOpened] = useOpened();
  if (!page) throw new Error(`No comparison page for ${reader}`);

  return (
    <>
      <Nav links={PITCH} store={STORE} />
      <main className="mx-auto max-w-5xl px-6 pt-10 pb-20 sm:pt-16">
        <h1 className="text-[clamp(1.9rem,4.6vw,3.1rem)] leading-[1.1] font-semibold tracking-tight">{page.heading}</h1>
        <p className="mt-6 max-w-2xl text-lg text-ink-secondary"><Quoted text={page.first} /></p>

        <div className="mt-8"><Legend /></div>
        <div className="mt-3">
          <MarkTable id={reader} label={page.heading} groups={TABLES} products={["libratory", reader]} opened={opened} onOpen={setOpened} />
        </div>

        <p className="mt-10 text-lg"><a href="/compare/" className="text-brass hover:text-ember-bright">{BESIDE.all}</a></p>
        <p className="mt-6 text-ink-muted">{BESIDE.method}</p>
      </main>
      <Footer links={FOOT} />
    </>
  );
}

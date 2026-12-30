import { useState } from "react";
import { APP_STORE, Button, Footer, Nav, Section } from "../components/Chrome.tsx";
import { Legend, MarkTable, useOpened } from "../components/Marks.tsx";
import { Rich } from "../components/Rich.tsx";
import { Back, Phone, SayItBack, Sheet, useNovember } from "../components/November.tsx";
import { BESIDE, HUB, NAMED, NAMES, PRODUCTS, READERS, TABLES, type Reader } from "../content/compare.ts";

export const PITCH = [
  { href: "/presets/", label: "Retell" },
  { href: "/translations/", label: "Translate" },
];

export const STORE = { href: APP_STORE, label: "Get the app" };

export const FOOT = [
  { href: "/", label: "Home" },
  { href: "/learn/", label: "Two-language books" },
  { href: "/reader/privacy/", label: "Privacy" },
];

export function Paragraphs({ lines }: { lines: string[] }) {
  return (
    <div className="grid max-w-2xl gap-4 text-lg text-ink-secondary">
      {lines.map((line) => <p key={line}><Rich text={line} /></p>)}
    </div>
  );
}

/** Named, the hub is the tables; unnamed, it is the two-language demo */
export function Compare() {
  return NAMED ? <Tables /> : <Demo />;
}

function Demo() {
  const demo = useNovember();
  const { find, hear, turn, own, answers } = HUB;

  return (
    <>
      <Nav links={PITCH} store={STORE} />
      <main>
        <section ref={demo.top} className="lamplight-hero scroll-mt-16 border-b border-edge">
          <div className="mx-auto grid max-w-5xl items-center gap-x-14 gap-y-10 px-6 pt-5 pb-14 sm:pt-12 sm:pb-20 lg:grid-cols-[minmax(0,1fr)_auto]">
            <div className="min-w-0">
              <h1 className="text-[clamp(1.9rem,4.6vw,3.1rem)] leading-[1.1] font-semibold tracking-tight">{HUB.heading}</h1>
              <p className="mt-2 text-lg text-ink-secondary sm:mt-4"><Rich text={HUB.line} /></p>
              <div className="mt-4 sm:mt-7">
                <Sheet demo={demo} book={HUB.book} english={HUB.english} both={HUB.both} />
              </div>
            </div>
            <Phone demo={demo} />
          </div>
        </section>

        <Section title={find.title}>
          <Paragraphs lines={find.body} />
        </Section>

        <Section title={hear.title}>
          <Paragraphs lines={hear.body} />
          <div className="mt-7"><Back demo={demo}>{hear.back}</Back></div>
        </Section>

        <Section title={turn.title}>
          <div className="max-w-2xl">
            <SayItBack demo={demo} say={turn.say} yours={turn.yours} />
          </div>
          <div className="mt-8"><Paragraphs lines={turn.body} /></div>
        </Section>

        <Section title={own.title}>
          <div className="max-w-2xl text-lg text-ink-secondary">
            <p>{own.lead}</p>
            <ul className="mt-5 grid list-disc gap-3 pl-6 marker:text-brass">
              {own.costs.map((line) => <li key={line}><Rich text={line} /></li>)}
            </ul>
            <p className="mt-5">{own.after}</p>
          </div>
          <div className="mt-8"><Button href={APP_STORE}>{own.store}</Button></div>
          <p className="mt-8 max-w-2xl text-lg text-ink-secondary">{own.close}</p>
        </Section>

        <Section title={answers.title}>
          <div className="grid max-w-3xl gap-7">
            {answers.items.map((item) => (
              <div key={item.q} className="border-t border-edge pt-5">
                <h3 className="font-display text-xl font-semibold">{item.q}</h3>
                <p className="mt-2 text-ink-secondary">{item.a}</p>
              </div>
            ))}
          </div>
        </Section>
      </main>
      <Footer links={FOOT} />
    </>
  );
}

const RIVALS = PRODUCTS.filter((product): product is Reader => product !== "libratory");

function Tables() {
  const [opened, setOpened] = useOpened();
  const [rival, setRival] = useState<Reader>("speechify");

  return (
    <>
      <Nav links={PITCH} store={STORE} />
      <main className="mx-auto max-w-7xl px-6 pt-8 pb-16 sm:pt-12">
        <h1 className="text-[clamp(1.9rem,4.6vw,3.1rem)] leading-[1.1] font-semibold tracking-tight">{BESIDE.heading}</h1>
        <p className="mt-3 max-w-2xl text-lg text-ink-secondary">{BESIDE.line}</p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
          <Legend />
          <label className="flex items-center gap-3 text-ink-secondary lg:hidden">
            {BESIDE.pick}
            <select value={rival} onChange={(event) => setRival(event.target.value as Reader)} className="min-h-11 rounded-sm border border-edge-strong bg-raised px-3 text-ink">
              {RIVALS.map((reader) => <option key={reader} value={reader}>{NAMES[reader]}</option>)}
            </select>
          </label>
        </div>

        {TABLES.map((table) => (
          <section key={table.id} className="mt-10">
            <h2 className="text-2xl tracking-tight">{table.title}</h2>
            <div className="mt-4">
              <MarkTable id={table.id} label={table.title} groups={[table]} products={PRODUCTS} opened={opened} onOpen={setOpened} shown={rival} />
            </div>
          </section>
        ))}

        <ul className="mt-12 grid gap-2 text-lg">
          {Object.entries(READERS).map(([slug, reader]) => (
            <li key={slug}><a href={`/compare/${slug}/`} className="text-brass hover:text-ember-bright">{reader.heading}</a></li>
          ))}
        </ul>
        <p className="mt-8 text-ink-muted">{BESIDE.method}</p>
      </main>
      <Footer links={FOOT} />
    </>
  );
}

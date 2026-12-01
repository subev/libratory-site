import { Landing } from "../components/Landing.tsx";
import { Columns, Explained, PairScene, Small } from "../components/Verse.tsx";
import { chromeFor, copyFor, type Language } from "../languages.ts";

export function Translations({ language = "en" }: { language?: Language }) {
  const copy = copyFor(language).translations;
  return (
    <Landing
      long
      kicker={copy.kicker}
      headline={copy.headline}
      line={copy.line}
      free={copy.free}
      demo="translations"
      {...copy.hero}
      footer={copy.footer}
      chrome={chromeFor("translations", language)}
    >
      <Columns columns={copy.columns} />
      {copy.example ? <Explained {...copy.example} /> : null}
      <PairScene {...copy.pair} />
      <Small>{copy.small}</Small>
    </Landing>
  );
}

import { Landing } from "../components/Landing.tsx";
import { Columns, Scenes, Small } from "../components/Verse.tsx";
import { chromeFor, copyFor, type Language } from "../languages.ts";

export function Presets({ language = "en" }: { language?: Language }) {
  const copy = copyFor(language).presets;
  return (
    <Landing
      long
      kicker={copy.kicker}
      headline={copy.headline}
      line={copy.line}
      free={copy.free}
      demo="presets"
      {...copy.hero}
      footer={copy.footer}
      chrome={chromeFor("presets", language)}
    >
      <Scenes scenes={copy.yours} />
      <Columns columns={copy.columns} />
      <Small>{copy.small}</Small>
    </Landing>
  );
}

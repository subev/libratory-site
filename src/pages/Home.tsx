import { Landing } from "../components/Landing.tsx";
import { Doors, Scenes, Small } from "../components/Verse.tsx";
import { chromeFor, copyFor, type Language } from "../languages.ts";

export function Home({ language = "en" }: { language?: Language }) {
  const copy = copyFor(language).home;
  return (
    <Landing
      kicker={copy.kicker}
      tagline={copy.tagline}
      headline={copy.headline}
      line={copy.line}
      free={copy.free}
      demo="home"
      {...copy.hero}
      footer={copy.footer}
      chrome={chromeFor("home", language)}
    >
      <Scenes scenes={copy.scenes} />
      <Doors doors={copy.doors} title={copy.doorsTitle} />
      <Small>{copy.small}</Small>
    </Landing>
  );
}

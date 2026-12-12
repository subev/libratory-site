import { RABBIT_GERMAN_CLIP, LITERAL_CLIP, SIMPLE_CLIP, VERSE_CLIP, VERSE_PAIR } from "../components/clips.ts";
import type { Clip, ClipPairing } from "../components/Media.tsx";
import type { Copy } from "../languages.ts";

// Each clip says in words beside it which languages it is in
const labelled = (clip: Clip | undefined, label: string) => (clip ? { ...clip, label } : undefined);

const CAPITAL_CLIP = labelled(SIMPLE_CLIP, "Eine englische Seite aus Marx’ „Kapital“: Baumwolle, für 100 Pfund gekauft und für 110 verkauft, auf Englisch einem Fünfjährigen erklärt, im Bereich unter der Seite, die Schlüsselstellen unterstrichen, 30 Sekunden mit Ton");
const RABBIT_CLIP = labelled(RABBIT_GERMAN_CLIP, "Eine Seite aus „Alice im Wunderland“ in einer englischen Ausgabe von 1872, auf Englisch und dann auf Deutsch gelesen, jedes Wort mit seinem Gegenstück hervorgehoben, 41 Sekunden mit Ton");
const WORD_CLIP = labelled(LITERAL_CLIP, "Eine Seite Nekrassow, auf Russisch und dann Wort für Wort auf Englisch gelesen, jedes Wort mit seinem Gegenstück hervorgehoben, 34 Sekunden mit Ton");
const VERSE = labelled(VERSE_CLIP, "Dieselbe Seite Nekrassow als englische Reimverse im Bereich unter der Seite, die Schlüsselzeilen auf der Seite unterstrichen, 35 Sekunden mit Ton");
const PAIR: ClipPairing | undefined = VERSE_PAIR && WORD_CLIP && VERSE
  ? { first: WORD_CLIP, firstLabel: "Wort für Wort", second: VERSE, secondLabel: "Als Vers" }
  : undefined;

const CAPITAL_ALT = "Eine Seite aus Marx’ „Kapital“ in Libratory: „resold for £100+£10 or £110“ stark unterstrichen, die Zeilen darum leicht, darunter der Bereich „Erklär es einem Fünfjährigen“ mit „A man buys cotton for 100 pounds. Later he sells it for 110 pounds.“, „Later“ hervorgehoben.";
const ASK_ALT = "Eine Seite aus Marx’ „Kapital“ in Libratory: vier Zeilen über Geld in der Krise auf der Seite umrahmt, darunter die Antwort auf eine Frage dazu, „The text describes how, in a monetary crisis, money suddenly stops being a merely ideal measure and turns into hard cash“, mit einer Wiedergabetaste und einem Feld für eine Folgefrage, getippt oder gesprochen.";
const RABBIT_ALT = "Eine Seite aus „Alice im Wunderland“ von 1872, in Libratory geöffnet: Der Satz über das weiße Kaninchen ist auf Englisch hervorgehoben, „her“ leuchtet, darunter steht die deutsche Übersetzung, in der „ihr“ unterstrichen ist.";

export const de: Copy = {
  chrome: {
    store: "Laden im App Store",
    storeAction: "App laden",
    storeNote: "Die App gibt es auch auf Deutsch. Ihre Beschreibung im App Store ist auf Englisch.",
    presets: "Nacherzählen",
    translations: "Übersetzen",
    disclaimer: "Nacherzählungen und Übersetzungen schreiben Sprachmodelle, und sie können sich irren. Wenn es darauf ankommt, prüfen Sie das Original.",
    social: {
      facebook: "Libratory auf Facebook",
      instagram: "Libratory auf Instagram",
      linkedin: "Libratory auf LinkedIn",
    },
    headings: { listen: "Hören", apps: "Libratory", help: "Hilfe" },
  },

  home: {
    title: "PDF und Bücher vorlesen lassen auf dem iPhone | Libratory",
    description: "Lassen Sie sich ein PDF, EPUB oder eine fotografierte Seite auf dem iPhone vorlesen, jedes gesprochene Wort hervorgehoben. Mit Zusammenfassung oder Übersetzung. Zuhören ist kostenlos, ohne Konto.",
    tagline: "Nacherzählen & Übersetzen",
    kicker: "PDF und Bücher vorlesen lassen auf dem iPhone",
    headline: "Legen Sie ein Buch so ungern aus der Hand wie Ihr Handy.",
    line: "Ihr iPhone liest ein PDF, EPUB oder das Foto einer Seite vor, und jedes gesprochene Wort leuchtet auf. Stimme und Licht, mit denen Sie das Handy festhält, arbeiten jetzt für das, was Sie selbst lesen wollen.",
    free: "Zuhören ist kostenlos.",
    hero: {
      capture: { src: "/demos/lamp.webp", alt: "Eine Seite eines englischen Buchs in Libratory: der gelesene Satz ist hervorgehoben, das gesprochene Wort „open“ leuchtet stärker. Unten der Player mit Pause.", focus: "8%" },
      caption: "Im Bild: ein englisches Buch, auf Englisch vorgelesen.",
    },
    scenes: [
      {
        title: "Hören Sie eine schwierige Seite so nacherzählt, wie Sie es möchten.",
        body: "Kernpunkte oder eine eigene Anweisung wie „erklär es einem Fünfjährigen“ oder „in englischen Reimversen“. Die Stimme liest die Nacherzählung in einem Bereich unter der Seite, und die Seite unterstreicht die Zeilen, aus denen sie stammt, und hebt die Schlüsselwörter hervor.",
        note: "Nacherzählen läuft online und verbraucht Guthaben. Die Seite wie gedruckt anzuhören ist kostenlos.",
        caption: "Im Video: eine englische Seite, auf Englisch einem Fünfjährigen erklärt.",
        src: "/demos/capital-explained.webp",
        alt: CAPITAL_ALT,
        plain: { width: 1170, height: 1440 },
        clip: CAPITAL_CLIP,
        href: "/de/presets/",
        more: "Nacherzählen",
      },
      {
        title: "Die Seite und ihre Übersetzung, beide hervorgehoben.",
        body: "Der Satz, den Sie hören, leuchtet in beiden Sprachen auf, und das gesprochene Wort auch in der Übersetzung. Sie lernen das Wort dort, wo Sie ihm begegnet sind.",
        note: "Zweisprachige Bücher sind in der App enthalten. Eigene Texte zu übersetzen läuft online und verbraucht Guthaben.",
        caption: "Im Video: ein englisches Buch, auf Englisch gehört, mit der deutschen Übersetzung darunter.",
        src: "/clips/rabbit-german-poster.webp",
        alt: RABBIT_ALT,
        plain: { width: 1080, height: 1920 },
        clip: RABBIT_CLIP,
        href: "/de/translations/",
        more: "Übersetzen",
      },
      {
        title: "Fragen Sie, und sehen Sie den Satz, auf dem die Antwort beruht.",
        body: "Stellen Sie eine Frage zur Seite, zum Kapitel oder zum ganzen Buch, getippt oder gesprochen, und erhalten Sie eine Antwort, die auf die Stellen verweist, aus denen sie stammt.",
        note: "Für Antworten brauchen Sie eine Internetverbindung und Guthaben.",
        caption: "Im Bild: eine englische Seite und eine Antwort auf Englisch.",
        src: "/demos/ask.webp",
        alt: ASK_ALT,
        plain: { width: 1036, height: 1690 },
      },
    ],
    // The pages these lead to are in English only
    doorsTitle: "Und was man damit liest",
    doors: [],
    small: "Zuhören ist kostenlos, mit den Stimmen, die schon auf Ihrem iPhone sind. Ohne Konto. Funktioniert ohne Internet. PDF, EPUB oder ein Foto der Seite.",
    footer: [
      { href: "/de/presets/", label: "Nacherzählen" },
      { href: "/de/translations/", label: "Übersetzen" },
      { href: "/reader/privacy/", label: "Datenschutz (auf Englisch)" },
      { href: "/reader/support/", label: "Support (auf Englisch)" },
    ],
  },

  presets: {
    title: "Text und PDF zusammenfassen und vorlesen lassen | Libratory",
    description: "Hören Sie eine Zusammenfassung jeder Seite, während die Zeilen, aus denen sie stammt, unterstrichen sind, damit Sie jeden Punkt prüfen können. Oder schreiben Sie selbst, wie die nächste Seite erzählt werden soll.",
    kicker: "PDF zusammenfassen und vorlesen lassen",
    headline: "Trauen Sie keiner Zusammenfassung. Sehen Sie nach, woher sie kommt.",
    line: "Hören Sie die Seite anders erzählt, in einem Bereich darunter. Während die Stimme liest, unterstreicht die Seite die Zeilen, aus denen jeder Teil stammt, und hebt die Schlüsselwörter hervor.",
    free: "Die Seite wie gedruckt anzuhören ist kostenlos. Ohne Konto.",
    hero: {
      capture: { src: "/demos/capital-explained.webp", alt: CAPITAL_ALT, focus: "0%", plain: { width: 1170, height: 1440 } },
      clip: CAPITAL_CLIP,
      caption: "Im Video: eine Seite aus dem „Kapital“, auf Englisch, einem Fünfjährigen auf Englisch erklärt.",
    },
    yours: [
      {
        title: "Kernpunkte sind erst der Anfang.",
        body: "Sagen oder schreiben Sie in eigenen Worten, wie Sie zuhören möchten, und es wird Ihre eigene Vorlage für jede weitere Seite. Hier vier davon, auf Englisch geschrieben: englische Reimverse, eine Erklärung für Fünfjährige, eine Fassung für Ingenieure und nur das Argument, ohne Beispiele.",
        note: "„Kernpunkte“ ist eingebaut. Der Rest liegt bei Ihnen.",
        src: "/demos/presets-list.webp",
        alt: "Das Menü für die Leseart in Libratory über einer Seite aus dem „Kapital“: „Wie gedruckt“, die eingebauten „Kernpunkte“ und vier eigene Vorlagen, „Rhymed English verse“, „Explain it to a five-year-old“, „For an engineer“ und „Only the argument, no examples“, darunter „Neue Vorlage …“.",
        plain: { width: 1170, height: 2300 },
      },
    ],
    columns: [
      { title: "Kernpunkte.", body: "Die Seite auf das gebracht, was sie sagt, vorgelesen im Bereich darunter. Als Abschnitt, Absatz oder ganze Seite, und umstellbar, während sie läuft." },
      { title: "Oder Ihre eigene Anweisung.", body: "Schreiben Sie, wie es gelesen werden soll, etwa „erklär es einem Fünfjährigen“ oder „in englischen Reimversen“, und behalten Sie es als Vorlage. Jede weitere Seite wird so gelesen." },
      { title: "Die Seite zeigt die Quelle.", body: "Eine leichte Unterstreichung auf den nacherzählten Zeilen, eine kräftigere und das leuchtende Wort an den Schlüsselstellen. Tippen Sie auf ein Wort im Bereich, um von dort weiterzuhören." },
    ],
    small: "Kernpunkte und Vorlagen laufen online, brauchen ein Konto und Guthaben sowie iOS 26.2 oder neuer. Ihr Buch bleibt auf dem Telefon; gesendet wird nur die Passage, die nacherzählt wird.",
    footer: [
      { href: "/de/", label: "Start" },
      { href: "/de/translations/", label: "Übersetzen" },
      { href: "/reader/privacy/", label: "Datenschutz (auf Englisch)" },
    ],
  },

  translations: {
    title: "Buch übersetzen und in zwei Sprachen hören | Libratory",
    description: "Hören Sie ein Buch Satz für Satz im Original und in der deutschen Übersetzung. Die hervorgehobenen Wörter folgen der Stimme in beiden Fassungen derselben Seite.",
    kicker: "Bücher und PDF übersetzen, Satz für Satz auf Deutsch",
    headline: "Eine Übersetzung, die Sie nicht prüfen können, ist Hörensagen.",
    line: "Ein Satz in einer fremden Sprache und darunter seine deutsche Übersetzung, zusammen gehört und gelesen. Der Satz, den Sie hören, leuchtet in beiden Sprachen auf, ebenso das gesprochene Wort.",
    free: "Das Original anzuhören ist kostenlos. Ohne Konto.",
    hero: {
      capture: { src: "/clips/rabbit-german-poster.webp", alt: RABBIT_ALT, focus: "0%", plain: { width: 1080, height: 1920 } },
      clip: RABBIT_CLIP,
      caption: "Im Video: ein englisches Buch, auf Englisch gehört, mit der deutschen Übersetzung darunter.",
    },
    columns: [
      { title: "Beide hervorgehoben.", body: "Das Original oben, die Übersetzung darunter. Während die Stimme liest, leuchten Satz und Wort in beiden auf, so finden „Rabbit“ und „Kaninchen“ zueinander." },
      { title: "Ihre Reihenfolge.", body: "Erst das Original, dann die Übersetzung, umgekehrt oder nur eines von beiden. Tippen Sie auf ein Wort in der anderen Sprache, um den Satz in ihr zu hören." },
      { title: "Ihre eigenen Seiten.", body: "Ein PDF, ein EPUB oder ein Foto des Briefs, der mit der Post kam. Oder beginnen Sie mit einem zweisprachigen Buch, das in der App enthalten ist." },
    ],
    pair: {
      title: "Dieselbe Seite, Wort für Wort, dann als Vers.",
      body: "Nekrassow, aus einem Druck von 1899 in alter Rechtschreibung. Links wird jeder Satz auf Russisch gelesen, dann auf Englisch, jedes Wort neben seinem Gegenstück hervorgehoben. Rechts kehren dieselben Zeilen als englische Reimverse zurück, und die Seite unterstreicht die Zeilen, aus denen jedes Verspaar stammt.",
      note: "Reimverse sind eine Vorlage: eine Anweisung, die Sie einmal schreiben. Beides läuft online und verbraucht Guthaben.",
      caption: "Im Video: ein russischer Text, auf Russisch gehört, mit der englischen Übersetzung daneben.",
      pair: PAIR,
      clip: WORD_CLIP ?? VERSE,
    },
    small: "Eigene Seiten zu übersetzen läuft online, braucht ein Konto und verbraucht Guthaben. Die Menüs der App gibt es auf Englisch, Bulgarisch und Deutsch.",
    footer: [
      { href: "/de/", label: "Start" },
      { href: "/de/presets/", label: "Nacherzählen" },
      { href: "/reader/privacy/", label: "Datenschutz (auf Englisch)" },
    ],
  },
};

// The comparison pages' words. Marks, cells and quotations are plain data: a correction is one edit here.
// Inline markup in these strings: *emphasis*, **strong**, [words](/link), and [key] for a source below.

/** Whether the site names other readers. Off: the hub stops after "Short answers", the child pages are not built. */
export const NAMED = true;

/** The day every mark and quotation was checked; each line that dates them reads it from here */
export const CHECKED = "29 December 2026";

/** Shown with the tables, on the hub and on each reader's page */
export const UPDATED = `Last updated: ${CHECKED}`;

export type Head = { title: string; description: string };

/** The hub's head tags: the named pair only while NAMED is on. Kept apart from HUB so no page bundle carries a name. */
export const HUB_HEAD: Record<"named" | "plain", Head> = {
  named: {
    title: "Libratory compared with Speechify and six others | Libratory",
    description: "Tap one German word and find its three English words. Hear a sentence one way, then both. Then seven other readers in their makers' own words, with the date.",
  },
  plain: {
    title: "Read a book aloud in two languages | Libratory",
    description: "Tap a German word to find its English phrase. Hear the same sentence both ways, slow down one voice and leave a pause to say it back.",
  },
};

export const HUB = {
  heading: "Where did November go?",
  line: "Three words in Mary Shelley's English. One in German. Tap *Novembernacht*.",
  book: "FRANKENSTEIN",
  english: "Hear the English",
  both: "Hear both",
  find: {
    title: "Find a word in the translation",
    body: [
      "*Novembernacht* is *night of November*: three words folded into one. Now tap *beheld*. Its German is *erblickte*, at the far end of the sentence, where a German clause like this one keeps its verb.",
      "A translation does not sit word under word. In a book that carries word links, Libratory lights the matching words in both languages, wherever they went.",
    ],
  },
  hear: {
    title: "Hear one voice. Now hear two.",
    body: [
      "*Hear the English* is the book read aloud, with the sentence and the word lit as they are spoken.",
      "*Hear both* reads the sentence in English, then in German, and goes on to the next one. The printed page stays where it was. The German runs in the pane under it, and the bright band changes sides with the voice.",
    ],
    back: "Back to November",
  },
  turn: {
    title: "Leave me a turn",
    say: "Say it back",
    /** The silence after the German, and the switch that removes it */
    yours: "Your turn",
    body: [
      "It plays the English once, the German once and slower, and then waits about as long as the German took. That silence is your turn. This page has no microphone and records nothing.",
      "In the app each language has its own voice, its own speed, its own number of plays and its own pause.",
    ],
  },
  own: {
    title: "Can I do this with my own book?",
    lead: "Yes, on an iPhone or iPad. What it costs depends on the book.",
    costs: [
      "**Listening to the page as printed**, with a voice on your phone: free, offline, no account.",
      "**A two-language book that comes ready-made**, like the classics on the app's own shelf: both languages play, free. The sentence above is from one. [How to make one from a book you own](/learn/#start).",
      "**A translation for a book that came without one**: optional, online, and it uses credit. So do retelling a page and asking the book. They need Sign in with Apple.",
    ],
    after: "What you heard here are recordings. This page cannot translate your book, and it cannot show you a phone with no connection.",
    store: "Get Libratory on the App Store",
    close: "Try the same sentence in the reader you use now. Can you slow only the German, and leave yourself a turn?",
  },
  answers: {
    title: "Short answers",
    items: [
      {
        q: "How do I listen to a paper book?",
        a: "Photograph the page with your iPhone. Libratory reads it aloud on the phone, free and offline, with the sentence and the word lit as they are spoken. Hold the page flat, in good light: a curved page can fool it.",
      },
      {
        q: "Can I have a PDF read aloud free, without an account?",
        a: "Yes. Open the PDF in Libratory on an iPhone or iPad and a voice on the phone reads it: free, offline, no account, no subscription. Retelling, translation and questions are the optional online part; they need Sign in with Apple and use credit.",
      },
      {
        q: "Can an app read a page I photographed and show me the words?",
        a: "Libratory keeps the real page on screen and lights the sentence and the word as they are spoken. Double-tap a sentence to listen from there.",
      },
      {
        q: "Can I listen to a book in two languages?",
        a: "Yes: each sentence, then its translation, each language with its own voice, speed, repeats and pause. A two-language book that comes ready-made plays free; translating your own pages is online and uses credit.",
      },
    ],
  },
};

// Everything below names other readers and is read only when NAMED is on

export const PRODUCTS = ["libratory", "speechify", "naturalreader", "elevenreader", "voicedream", "audeus", "lingq", "saytxt"] as const;
export type Product = (typeof PRODUCTS)[number];
export type Reader = Exclude<Product, "libratory">;

export const NAMES: Record<Product, string> = {
  libratory: "Libratory",
  speechify: "Speechify",
  naturalreader: "NaturalReader",
  elevenreader: "ElevenReader",
  voicedream: "Voice Dream",
  audeus: "Audeus",
  lingq: "LingQ",
  saytxt: "SayTXT",
};

export type Glyph = "✓" | "$" | "◐" | "✗" | "–";

/** The legend, in its printed order; `says` is the mark's text alternative */
export const MARKS: { glyph: Glyph; says: string }[] = [
  { glyph: "✓", says: "yes" },
  { glyph: "$", says: "only on a paid plan, or with credit" },
  { glyph: "◐", says: "partly" },
  { glyph: "✗", says: "no, by its own page" },
  { glyph: "–", says: "its page does not say" },
];

/** A cell: its mark, the few words printed under it, and the line from "Behind each mark" it opens */
export type Cell = { mark: Glyph; words?: string; detail: string };
export type Row = { id: string; label: string; cells: Record<Product, Cell> };
/** `ours: "full"` prints Libratory's words at full size: the table where the others are ahead */
export type Table = { id: string; title: string; intro?: string; ours?: "full"; rows: Row[] };
export type Source = { label?: string; href: string };

export const BESIDE = {
  title: "Libratory beside seven other readers",
  body: [
    "Here is Libratory beside seven readers you may know. Every mark opens the sentence it rests on, from their own page, with the link. I read their pages; I did not test their apps. A dash means the page does not say. It does not mean no.",
    "The last table is what they do and Libratory does not.",
  ],
  checked: `Checked on ${CHECKED}, on each maker's own page. Libratory's column is the iPhone and iPad app on the App Store today. Plans and prices change; if a mark is out of date, the link behind it is the authority.`,
  wrong: "Wrong about one of these? Write to me and I will change the mark the same day.",
  one: "One reader at a time",
  behind: { title: "Behind each mark", lead: "What a cell opens when it is tapped. A key in square brackets is the page it was read on." },
  where: { title: "Where each line was read", lead: `All opened on ${CHECKED}.` },
};

export const TABLES: Table[] = [
  {
    id: "free",
    title: "What you get without paying",
    rows: [
      {
        id: "photograph",
        label: "Photograph a paper page and listen, free",
        cells: {
          libratory: { mark: "✓", detail: `"Listening as printed is free on your phone." [lib]` },
          speechify: { mark: "$", words: "Premium", detail: `"Premium also includes Scan & Listen for printed pages" [sp1]` },
          naturalreader: { mark: "✗", words: "no OCR on free", detail: `The free plan "Does not include OCR" [nr1]` },
          elevenreader: { mark: "◐", words: "plan not said", detail: `"Photograph a printed page with the mobile app and hear it read back." [el3] Which plan: not stated.` },
          voicedream: { mark: "$", words: "subscription", detail: `"Scan paper documents with the camera for text-to-speech." "A subscription is required to access the app." [vd1]` },
          audeus: { mark: "$", words: "Pro", detail: `On Pro: "Scan and listen to any printed text" [au1]` },
          lingq: { mark: "–", detail: "Not stated on the pages checked." },
          saytxt: { mark: "✓", detail: `"Scan books, notes, menus, and printed documents with your camera." [st1]` },
        },
      },
      {
        id: "unlimited",
        label: "Listen as long as you like, free",
        cells: {
          libratory: { mark: "✓", detail: `With the voices on your phone: "offline, with no account and no subscription" [lib]` },
          speechify: { mark: "✓", words: "to 1.5×", detail: `"The free plan has no time limit", with "10 standard voices at speeds up to 1.5x" [sp1]` },
          naturalreader: { mark: "✓", words: "free voices", detail: `"unlimited use of Free Voices"; "20,000 characters/day listening with Lite Voices" [nr1]` },
          elevenreader: { mark: "◐", words: "10 h a month", detail: `"Listen with 10 hours of text to speech every month" [el1]` },
          voicedream: { mark: "$", words: "subscription", detail: `"A subscription is required to access the app. A free trial is offered to new users." [vd1]` },
          audeus: { mark: "✓", words: "standard voices", detail: `"Standard free voices available"; "Limited access to Pro voices" [au1]` },
          lingq: { mark: "$", words: "Premium", detail: `Its table of plans gives "Auto-generated audio for imports" to Premium only. [lq1]` },
          saytxt: { mark: "✓", detail: `"No subscriptions, no character limits, no signup." [st1]` },
        },
      },
      {
        id: "books",
        label: "Any number of your own books",
        cells: {
          libratory: { mark: "✓", detail: `No count; your phone needs the room. "Books and reading positions stay on your device." [lib]` },
          speechify: { mark: "✗", words: "5 files", detail: `"In the iPhone app, the free plan keeps up to 5 files in your library." [sp1]` },
          naturalreader: { mark: "–", detail: "Not stated on the pages checked." },
          elevenreader: { mark: "–", detail: "Not stated on the pages checked." },
          voicedream: { mark: "–", detail: "Not stated on the pages checked." },
          audeus: { mark: "◐", words: "“limited”", detail: `On the free plan: "Limited document uploads" [au1]` },
          lingq: { mark: "✗", words: "5 lessons", detail: `"5 lessons from imported content, total." [lq2]` },
          saytxt: { mark: "–", detail: "Not stated on the pages checked." },
        },
      },
      {
        id: "no-card",
        label: "Start with no card and no trial",
        cells: {
          libratory: { mark: "✓", detail: "No card and no trial to read and listen." },
          speechify: { mark: "✓", words: "free plan", detail: `The free plan "needs no credit card" [sp1]. The Premium trial: "Add a payment method to begin" [sp3]` },
          naturalreader: { mark: "–", detail: "Not stated on the pages checked." },
          elevenreader: { mark: "–", detail: "Not stated on the pages checked." },
          voicedream: { mark: "✗", words: "$1 trial first", detail: `"$1 today for a 7-day trial, then $79.99/year" [vd2]` },
          audeus: { mark: "◐", words: "Pro: 3-day trial", detail: `Pro "starts with a 3-day free trial that renews automatically unless cancelled" [au1]` },
          lingq: { mark: "◐", words: "free plan; no trial", detail: `"There's no free trial of Premium." [lq1]` },
          saytxt: { mark: "✓", detail: `"No subscriptions, trials, hidden fees" [st1]` },
        },
      },
      {
        id: "offline",
        label: "Listen with no connection, free",
        cells: {
          libratory: { mark: "✓", detail: `"voices that run on your phone, offline" [lib]` },
          speechify: { mark: "$", words: "Premium", detail: `"Speechify Premium users can listen offline by downloading their converted audio" [sp5]` },
          naturalreader: { mark: "$", words: "subscription", detail: `"A subscription feature to turn content into downloadable MP3 files to listen to offline." [nr2]` },
          elevenreader: { mark: "$", words: "Ultra", detail: `On Ultra: "Download for offline listening" [el1]` },
          voicedream: { mark: "$", words: "subscription", detail: `"All voices work offline and play in the background even with the screen locked." "A subscription is required to access the app." [vd1]` },
          audeus: { mark: "◐", words: "plan not said", detail: `"Read and listen offline, with new offline text-to-speech voices" [au4] Which plan: not stated.` },
          lingq: { mark: "$", words: "not on free", detail: `On the free plan: "No offline lesson access" [lq2]` },
          saytxt: { mark: "✓", words: "supported voices", detail: `"save audio with supported voices for offline playback" [st1]` },
        },
      },
      {
        id: "no-account",
        label: "Listen without an account",
        cells: {
          libratory: { mark: "✓", words: "online features: Apple sign-in", detail: `To read and listen: "with no account and no subscription" [lib]. The online features: "Hosted features need Sign in with Apple" [lib]` },
          speechify: { mark: "✗", words: "sign in", detail: `"Download Speechify from the App Store and sign in." [sp4]` },
          naturalreader: { mark: "–", detail: `"Create a free account to sync your history across devices." [nr4] Whether listening needs one: not stated.` },
          elevenreader: { mark: "✗", words: "free account", detail: `"create a free account to get started" [el2]` },
          voicedream: { mark: "–", detail: "Not stated on the pages checked." },
          audeus: { mark: "✗", words: "account", detail: `"Create an account and get started in under 60 seconds" [au1]` },
          lingq: { mark: "◐", words: "free account", detail: `Its free plan is an account: "A Free account starts with a cap of 20 LingQs." [lq2]` },
          saytxt: { mark: "✓", detail: `"no signup" [st1]` },
        },
      },
    ],
  },
  {
    id: "page",
    title: "What it does with the page",
    rows: [
      {
        id: "printed-page",
        label: "The printed page itself stays on screen, sentence and word lit",
        cells: {
          libratory: { mark: "✓", detail: `"The real page stays on screen, with the sentence and the word lit as they are spoken." [lib]` },
          speechify: { mark: "◐", words: "words; page not said", detail: `"The text is highlighted and perfectly synced, word for word" [sp6] The printed page: not stated.` },
          naturalreader: { mark: "◐", words: "words; page not said", detail: `"synchronized word/sentence highlighting" [nr4] The printed page: not stated.` },
          elevenreader: { mark: "◐", words: "words; page not said", detail: `"Word-by-word highlighting keeps your place as it plays." [el3] The printed page: not stated.` },
          voicedream: { mark: "◐", words: "words; page not said", detail: `"Each word is highlighted as it is spoken" [vd1] The printed page: not stated.` },
          audeus: { mark: "✓", words: "scans too", detail: `"overlays align directly on top of the original document layout, highlighting sentences and words as they are read" [au3]` },
          lingq: { mark: "–", detail: "Not stated on the pages checked." },
          saytxt: { mark: "◐", words: "words; page not said", detail: `"synced word-by-word highlighting across all reading views" [st1] The printed page: not stated.` },
        },
      },
      {
        id: "heard",
        label: "Shows which pages you have heard, not only where you stopped",
        cells: {
          libratory: { mark: "✓", detail: `"The bar shows what you have heard and what you skipped." [lir] The site shows it on an audiobook. In the reader the strip of pages does the same for a book read by a voice on the phone, and skipping ahead does not fill it.` },
          speechify: { mark: "–", detail: "Not stated on the pages checked." },
          naturalreader: { mark: "–", detail: `Its page speaks of your place: "Pick up right where you left off in a document" [nr2] Which parts you have heard: not stated.` },
          elevenreader: { mark: "–", detail: `Its listing speaks of "recent read-aloud sessions" [el4] Which parts you have heard: not stated.` },
          voicedream: { mark: "–", detail: `Its listing speaks of "your listening time and how many documents you've finished" [vd1] Which parts you have heard: not stated.` },
          audeus: { mark: "–", detail: `Its page speaks of your place: "Pick up where you left off, on any device" [au1] Which parts you have heard: not stated.` },
          lingq: { mark: "–", detail: "Not stated on the pages checked." },
          saytxt: { mark: "–", detail: "Not stated on the pages checked." },
        },
      },
      {
        id: "pairs",
        label: "A sentence, then its translation, each language with its own voice, speed, repeats and pause",
        cells: {
          libratory: { mark: "✓", words: "your own pages: credit", detail: `"Hear each sentence followed by its translation, with separate voices, speeds, repetitions and pauses" [lib] A two-language book that comes ready-made plays free. Translating your own pages is online and uses credit.` },
          speechify: { mark: "–", detail: "Not stated on the pages checked." },
          naturalreader: { mark: "◐", words: "translate a selection", detail: `A "Translate" option on selected text [nr2]; "set each sentence to repeat" [nr3]` },
          elevenreader: { mark: "–", detail: "Not stated on the pages checked." },
          voicedream: { mark: "–", detail: "Not stated on the pages checked." },
          audeus: { mark: "–", detail: "Not stated on the pages checked." },
          lingq: { mark: "◐", words: "see it, Premium", detail: `"Tap the translate icon under the sentence to see its translation (Premium)." [lq3]` },
          saytxt: { mark: "–", detail: "Not stated on the pages checked." },
        },
      },
      {
        id: "word-links",
        label: "The matching words lit in both languages",
        cells: {
          libratory: { mark: "✓", words: "books with word links", detail: `"With word links, the matching words light up in both languages" [lib]` },
          speechify: { mark: "–", detail: "Not stated on the pages checked." },
          naturalreader: { mark: "–", detail: "Not stated on the pages checked." },
          elevenreader: { mark: "–", detail: "Not stated on the pages checked." },
          voicedream: { mark: "–", detail: "Not stated on the pages checked." },
          audeus: { mark: "–", detail: "Not stated on the pages checked." },
          lingq: { mark: "◐", words: "meaning of a word", detail: `"tap a word for an instant card with the meaning that fits the sentence" [lq4]` },
          saytxt: { mark: "–", detail: "Not stated on the pages checked." },
        },
      },
      {
        id: "retold",
        label: "A page retold in words you choose, read aloud under the page",
        cells: {
          libratory: { mark: "$", words: "credit", detail: `"describe your own way of listening and keep it as a preset"; "The retelling is read aloud under the page" [lib] Online; uses credit.` },
          speechify: { mark: "◐", words: "summaries, Premium", detail: `On Premium: "AI summaries and chat" [sp1]` },
          naturalreader: { mark: "◐", words: "recap, paid", detail: `Recap: "Generate a concise summary", among the features that "require a subscription" [nr2]` },
          elevenreader: { mark: "–", detail: "Not stated on the pages checked." },
          voicedream: { mark: "◐", words: "summaries", detail: `"AI summaries and document chat are optional." [vd3]` },
          audeus: { mark: "◐", words: "limited summaries", detail: `On the free plan: "Limited AI Chat and Summaries" [au2]` },
          lingq: { mark: "–", detail: "Not stated on the pages checked." },
          saytxt: { mark: "–", detail: "Not stated on the pages checked." },
        },
      },
      {
        id: "answer",
        label: "An answer that shows the lines it came from",
        cells: {
          libratory: { mark: "$", words: "credit", detail: `"get an answer that points to the passages it comes from"; of a retelling: "the page underlines the lines it comes from" [lib] Online; uses credit.` },
          speechify: { mark: "◐", words: "chat; lines not said", detail: `On Premium: "AI summaries and chat" [sp1] Whether an answer shows its lines: not stated.` },
          naturalreader: { mark: "◐", words: "chat; lines not said", detail: `Chat: "Ask questions, clarify details, or explore ideas about the text by interacting with the AI." [nr2] Whether an answer shows its lines: not stated.` },
          elevenreader: { mark: "–", detail: "Not stated on the pages checked." },
          voicedream: { mark: "◐", words: "chat; lines not said", detail: `"AI summaries and document chat are optional." [vd3] Whether an answer shows its lines: not stated.` },
          audeus: { mark: "◐", words: "chat; lines not said", detail: `On the free plan: "Limited AI Chat and Summaries" [au2] Whether an answer shows its lines: not stated.` },
          lingq: { mark: "–", detail: "Not stated on the pages checked." },
          saytxt: { mark: "–", detail: "Not stated on the pages checked." },
        },
      },
    ],
  },
  {
    id: "data",
    title: "What happens to your books and your data",
    intro: "The first three rows are each app's privacy label on the App Store, which its maker fills in and Apple does not verify. The last four are each maker's privacy policy.",
    rows: [
      {
        id: "tracking",
        label: "No data used to track you across other companies' apps and sites",
        cells: {
          libratory: { mark: "✓", detail: "Its App Store privacy label lists no data used to track you. [lib]" },
          speechify: { mark: "✗", words: "identifiers", detail: `Its label has "Data Used to Track You": identifiers. [sp6]` },
          naturalreader: { mark: "✗", words: "identifiers", detail: `Its label has "Data Used to Track You": identifiers. [nr4]` },
          elevenreader: { mark: "✗", words: "identifiers", detail: `Its label has "Data Used to Track You": identifiers. [el4]` },
          voicedream: { mark: "✗", words: "identifiers, usage", detail: `Its label has "Data Used to Track You": identifiers and usage data. [vd1]` },
          audeus: { mark: "✓", detail: "Its App Store privacy label lists no data used to track you. [au4]" },
          lingq: { mark: "✓", detail: "Its App Store privacy label lists no data used to track you. [lq4]" },
          saytxt: { mark: "✓", detail: "Its App Store privacy label lists no data used to track you. [st1]" },
        },
      },
      {
        id: "advertising",
        label: "No data collected for advertising or marketing",
        cells: {
          libratory: { mark: "✓", detail: `Its label names one purpose, "App Functionality". [lib] "We do not use advertising identifiers or sell your reading information." [lip]` },
          speechify: { mark: "✗", detail: `Its label names "Third-Party Advertising" and "Developer's Advertising or Marketing". [sp6]` },
          naturalreader: { mark: "✓", detail: "Its label names no advertising purpose. [nr4]" },
          elevenreader: { mark: "✗", detail: `Its label names "Developer's Advertising or Marketing". [el4]` },
          voicedream: { mark: "✗", detail: `Its label names "Third-Party Advertising" and "Developer's Advertising or Marketing". [vd1]` },
          audeus: { mark: "◐", words: "label: none; policy: ad partners", detail: `Its label names no advertising purpose. [au4] Its policy: "Our third-party partners, such as analytics and advertising partners, may use these technologies to collect information about your online activities over time and across different services." [au5]` },
          lingq: { mark: "✗", detail: `Its label names "Developer's Advertising or Marketing". [lq4]` },
          saytxt: { mark: "✓", detail: `Its label names no advertising purpose. [st1] "There are no ads either." [st2]` },
        },
      },
      {
        id: "analytics",
        label: "No data collected for analytics",
        cells: {
          libratory: { mark: "◐", words: "no analytics kit; service counts and failure records", detail: `Its label names one purpose, "App Functionality". [lib] The service counts in aggregate: "Our monitoring receives aggregate reliability, usage, credit and cost, and capacity metrics, with no account, request or book identifiers in these aggregate exports." It also records failures against an account: "These records are scheduled for deletion after 30 days without a new observation and removed on account closure." [lip]` },
          speechify: { mark: "✗", detail: `Its label names "Analytics". [sp6]` },
          naturalreader: { mark: "✗", detail: `Its label names "Analytics". [nr4]` },
          elevenreader: { mark: "✗", detail: `Its label names "Analytics". [el4]` },
          voicedream: { mark: "✗", detail: `Its label names "Analytics". [vd1]` },
          audeus: { mark: "◐", words: "label: none; policy: Google Analytics", detail: `Its label names no analytics purpose. [au4] Its policy: "we use Google Analytics to collect and process certain analytics data on our behalf" [au5]` },
          lingq: { mark: "✗", detail: `Its label names "Analytics". [lq4]` },
          saytxt: { mark: "✗", words: "not linked to you", detail: `Its label names "Analytics", under "Data Not Linked to You". [st1]` },
        },
      },
      {
        id: "books-stay",
        label: "Your books stay on your phone",
        cells: {
          libratory: { mark: "✓", words: "online features send the passage", detail: `"Imported books, reading positions, saved passages, notes and local narration are stored on your device." "Local reading does not upload a book to our cloud processing service." [lip] The other half: "Content is sent when you use an online feature with that provider", and "Our relay forwards reading content transiently and keeps none of it" [lip]` },
          speechify: { mark: "◐", words: "also synced to its servers", detail: `"User Content you save will be stored locally on that device and synced with our servers." [sp7]` },
          naturalreader: { mark: "◐", words: "documents kept up to 2 years", detail: `Its policy lists "Personal Version documents" as kept "Up to two years unless deleted earlier" [nr5]` },
          elevenreader: { mark: "–", detail: "Not stated on the pages checked." },
          voicedream: { mark: "◐", words: "on device; AI sends the text", detail: `"Local reading and recognition functions process material on your device." "When you request an AI summary, Voice Dream sends the document's extracted text to OpenAI" [vd3]` },
          audeus: { mark: "◐", words: "uploads collected", detail: `"We collect any User Content that you choose to share with us" [au5]` },
          lingq: { mark: "–", detail: "Not stated on the pages checked." },
          saytxt: { mark: "✓", detail: `"Imported files stay on your device, and the spoken audio is generated on your device." [st2]` },
        },
      },
      {
        id: "retention",
        label: "Says how long it keeps what it holds",
        cells: {
          libratory: { mark: "◐", words: "ours: stated; providers differ", detail: `"Account and sign-in information is kept until account closure." Purchase and trial records: "then for 24 months after closure". "We keep the newest 20 such reports for up to 30 days and delete them when the account is closed." What a provider keeps is its own: "Treat content submitted under such a disclosure as potentially retained or reviewed according to the provider's policies." [lip]` },
          speechify: { mark: "◐", words: "no period", detail: `"for as long as reasonably necessary for our legitimate business interests" [sp7]` },
          naturalreader: { mark: "✓", words: "up to 2 years", detail: `Personal documents: "Up to two years unless deleted earlier"; "Unregistered uploads Up to 36 hours" [nr5]` },
          elevenreader: { mark: "◐", words: "no period", detail: `"for as long as necessary to provide you with our Services" [el5]` },
          voicedream: { mark: "✓", words: "30 and 90 days", detail: `"remove them from active systems within 30 days and from backups within 90 days"; "analytics and technical records for up to 24 months" [vd3]` },
          audeus: { mark: "◐", words: "no period", detail: `"When determining the specific retention period, we consider various factors" [au5]` },
          lingq: { mark: "◐", words: "30 days after deletion", detail: `"We retain information as long as it is necessary to provide the Services to you and others"; after you delete the account, "it may take up to 30 days to fully delete your personal information and system logs from our systems" [lq5]` },
          saytxt: { mark: "–", detail: "Not stated on the pages checked." },
        },
      },
      {
        id: "training",
        label: "Your pages are not used to train AI",
        cells: {
          libratory: { mark: "◐", words: "you pick the company and see its terms first", detail: `Reading as printed sends nothing. For the online features you choose the company, one by one: "The app identifies the recipient, purpose, information sent, and provider training and retention disclosures before you allow it." They are not all alike: "We do not promise zero retention or account-specific exclusion from provider training where those settings have not been verified." Of one of them the page says: "Treat submitted content as potentially retained, reviewed or used under the DeepSeek Open Platform terms" [lip]` },
          speechify: { mark: "◐", words: "providers: no; its own use not said", detail: `Of its outside AI providers: "none may use it to train its AI models". Of itself, it may view User Content "to improve our algorithms" [sp7]` },
          naturalreader: { mark: "✓", detail: `"NaturalSoft does not use customer-provided content or output to train NaturalSoft or third-party AI models." [nr6]` },
          elevenreader: { mark: "◐", words: "unless you opt out", detail: `"We use your personal information to research, build, test, train and improve our AI models." "Both inputs and outputs can include personal information." "you can opt out of our use of your personal information for training at any time" [el5]` },
          voicedream: { mark: "–", detail: "Not stated on the pages checked." },
          audeus: { mark: "–", detail: "Not stated on the pages checked." },
          lingq: { mark: "–", detail: "Not stated on the pages checked." },
          saytxt: { mark: "–", detail: "Not stated on the pages checked." },
        },
      },
      {
        id: "delete",
        label: "Delete your account yourself",
        cells: {
          libratory: { mark: "✓", detail: `In the app, under the account: Delete account. "Closing the account revokes access and deletes its active profile, sessions and permission records" [lip] Your books are not touched: "Deleting your Libratory account does not delete these local books or their progress." [lip]` },
          speechify: { mark: "✓", detail: `"by logging into your account, accessing the Settings page, and then deleting your account" [sp7]` },
          naturalreader: { mark: "✓", detail: `In the app, under Account: "Select Delete My Account" [nr7]` },
          elevenreader: { mark: "✓", detail: `"You can exercise these rights in your account settings or via our online form" [el5]` },
          voicedream: { mark: "◐", words: "by request", detail: `"Privacy requests concerning information under our control can be sent to the contact in section 12." [vd3]` },
          audeus: { mark: "✓", detail: `"by submitting your request using your account settings" [au5]` },
          lingq: { mark: "✓", detail: `"You may request that your account is deleted by visiting https://www.lingq.com/settings/account" [lq5]` },
          saytxt: { mark: "–", words: "no signup", detail: `It has no account to delete: "no signup" [st1]` },
        },
      },
    ],
  },
  {
    id: "ahead",
    title: "Where the others are ahead",
    ours: "full",
    rows: [
      {
        id: "speed",
        label: "Listen faster than 2×",
        cells: {
          libratory: { mark: "✗", words: "Up to 2×. Past that I stop following the book.", detail: "Up to 2×. Past that I stop following the book." },
          speechify: { mark: "$", words: "4.5×, Premium", detail: `"Up to 4.5x" on Premium [sp2]` },
          naturalreader: { mark: "✓", words: "5×", detail: `"the maximum is 5x" [nr3]` },
          elevenreader: { mark: "✓", words: "4×", detail: `"4.0x speed" on its free plan [el1]` },
          voicedream: { mark: "–", detail: "Not stated on the pages checked." },
          audeus: { mark: "$", words: "3.5×, Pro", detail: `"Listen at 3.5x faster speeds" on Pro [au1]` },
          lingq: { mark: "–", detail: "Not stated on the pages checked." },
          saytxt: { mark: "✓", words: "3×", detail: `"up to 3x speed" [st1]` },
        },
      },
      {
        id: "web",
        label: "Read a web page",
        cells: {
          libratory: { mark: "✗", words: "No. It reads books and papers. An article has to be saved as a PDF first.", detail: "No. It reads books and papers. An article has to be saved as a PDF first." },
          speechify: { mark: "✓", detail: `"Listen to any text, doc or webpage" [sp2]` },
          naturalreader: { mark: "–", detail: "Not stated on the pages checked." },
          elevenreader: { mark: "✓", detail: `"Paste a URL or share an article from your phone" [el3]` },
          voicedream: { mark: "–", detail: "Not stated on the pages checked." },
          audeus: { mark: "–", detail: "Not stated on the pages checked." },
          lingq: { mark: "–", detail: "Not stated on the pages checked." },
          saytxt: { mark: "✓", detail: `"Share webpages from Safari" [st1]` },
        },
      },
      {
        id: "devices",
        label: "Your other devices",
        cells: {
          libratory: { mark: "✗", words: "iPhone and iPad. One device: your books stay on it, which is also why there is no account.", detail: "iPhone and iPad. One device: your books stay on it, which is also why there is no account." },
          speechify: { mark: "✓", detail: `"It works everywhere: iPhone, Android, Mac, Windows, Chrome and the web, with one account." [sp2]` },
          naturalreader: { mark: "–", detail: "Not stated on the pages checked." },
          elevenreader: { mark: "✓", detail: `"Syncs between web & mobile" [el1]` },
          voicedream: { mark: "–", detail: "Not stated on the pages checked." },
          audeus: { mark: "✓", detail: `"Works on iOS, Android, & Web" [au1]` },
          lingq: { mark: "–", detail: "Not stated on the pages checked." },
          saytxt: { mark: "–", detail: "Not stated on the pages checked." },
        },
      },
    ],
  },
];

export const SOURCES: Record<string, Source> = {
  lib: { label: "Libratory on the App Store, with its privacy label", href: "https://apps.apple.com/app/id6806798591" },
  lip: { label: "Libratory's privacy page", href: "https://libratory.dev/reader/privacy/" },
  lir: { label: "Libratory's reader page", href: "https://libratory.dev/reader/" },
  sp1: { href: "https://speechify.com/blog/is-speechify-no-longer-free/" },
  sp2: { href: "https://speechify.com/pricing/" },
  sp3: { href: "https://speechify.com/blog/how-much-does-speechify-cost/" },
  sp4: { href: "https://speechify.com/blog/pdf-to-voice-reader/" },
  sp5: { href: "https://speechify.com/web/" },
  sp6: { label: "App Store listing, with its privacy label", href: "https://apps.apple.com/us/app/speechify-text-to-speech-pdf/id1209815023" },
  sp7: { label: "privacy policy", href: "https://speechify.com/privacy/" },
  nr1: { href: "https://help.naturalreaders.com/en/articles/8823770-voices-languages-tts-and-stt-limits-personal-version" },
  nr2: { href: "https://help.naturalreaders.com/en/articles/8823808-what-features-are-available-in-naturalreader-ai-text-to-speech-personal-version" },
  nr3: { href: "https://help.naturalreaders.com/en/articles/11511510-voice-and-playback-settings-personal-version" },
  nr4: { label: "App Store listing, with its privacy label", href: "https://apps.apple.com/us/app/naturalreader-text-to-speech/id1487572960" },
  nr5: { label: "privacy policy (PDF)", href: "https://www.naturalreaders.com/agreement/2.%20PRIVACY%20POLICY.pdf" },
  nr6: { label: "AI use policy (PDF)", href: "https://www.naturalreaders.com/agreement/4.%20AI%20Use%20and%20Transparency%20Policy.pdf" },
  nr7: { href: "https://help.naturalreaders.com/en/articles/8892958-delete-my-account-personal-version" },
  el1: { href: "https://elevenreader.io/pricing" },
  el2: { href: "https://elevenreader.io/blog/how-to-convert-a-pdf-to-audio" },
  el3: { href: "https://elevenreader.io/text-reader-app" },
  el4: { label: "App Store listing, with its privacy label", href: "https://apps.apple.com/us/app/elevenreader-read-books-aloud/id6479373050" },
  el5: { label: "privacy policy", href: "https://elevenlabs.io/privacy-policy" },
  vd1: { label: "App Store listing, with its privacy label", href: "https://apps.apple.com/us/app/voice-dream-natural-reader/id496177674" },
  vd2: { href: "https://www.voicedream.com/pricing" },
  vd3: { label: "privacy policy", href: "https://www.voicedream.com/privacy" },
  au1: { href: "https://www.audeus.com/pricing" },
  au2: { href: "https://www.audeus.com/help/manage-subscription-upgrades" },
  au3: { href: "https://www.audeus.com/help/customize-word-by-word-highlighting" },
  au4: { label: "App Store listing, with its privacy label", href: "https://apps.apple.com/us/app/audeus-text-to-speech/id6743329735" },
  au5: { label: "privacy policy", href: "https://www.audeus.com/privacy" },
  lq1: { href: "https://www.lingq.com/blog/lingq-free-vs-premium/" },
  lq2: { href: "https://forum.lingq.com/t/free-premium-premium-plus/2622174" },
  lq3: { href: "https://forum.lingq.com/t/sentence-mode-in-the-reader/2622092" },
  lq4: { label: "App Store listing, with its privacy label", href: "https://apps.apple.com/us/app/lingq-learn-languages/id379385811" },
  lq5: { label: "privacy policy", href: "https://www.lingq.com/en/privacy/" },
  st1: { label: "App Store listing, with its privacy label", href: "https://apps.apple.com/us/app/text-to-speech-saytxt-reader/id6751571213" },
  st2: { href: "https://saytxt.app/faq.html" },
};

export type ReaderPage = Head & {
  heading: string;
  first: string;
  /** The maker's own sentences, each with its source */
  own: string[];
  choose: string;
};

export const ONE = {
  ownWords: (name: string) => `**${name}, in its own words** (read on ${CHECKED}):`,
  back: "Try one sentence both ways",
};

export const READERS: Partial<Record<Reader, ReaderPage>> = {
  speechify: {
    title: "A Speechify alternative for the books you own | Libratory",
    description: "Speechify's free iPhone plan keeps five files and lists paper scanning under Premium. What Libratory does instead, and when Speechify is the better choice.",
    heading: "Libratory or Speechify?",
    first: "Looking for a Speechify alternative for your own books? Libratory is a reader for iPhone and iPad. It reads your PDFs, your EPUBs and the paper pages you photograph, aloud, with voices on the phone: free, offline, no account, and no count of files. It does not read web pages or mail, and it stops at 2×.",
    own: [
      `"The free plan has no time limit and needs no credit card." [sp1]`,
      `"In the iPhone app, the free plan keeps up to 5 files in your library." [sp1]`,
      `"Premium also includes Scan & Listen for printed pages" [sp1]`,
      `The Premium trial: "Add a payment method to begin" [sp3]`,
      `"User Content you save will be stored locally on that device and synced with our servers." [sp7]`,
    ],
    choose: `**Choose Speechify if** you listen to web pages and mail, want one library on your phone, your computer and your browser, or listen faster than 2×. Its extension "reads web pages, email and Google Docs aloud" [sp2].`,
  },
  elevenreader: {
    title: "ElevenReader alternative with no monthly hours | Libratory",
    description: "ElevenReader's free plan is 10 hours of text to speech a month. Libratory reads your own books with voices on your iPhone, with no hours to count.",
    heading: "Libratory or ElevenReader?",
    first: "Looking for an ElevenReader alternative with no monthly hours? Libratory reads your own PDFs, EPUBs and photographed pages aloud with voices that run on the iPhone or iPad. So there are no hours to count and no account to make. The voices are the phone's own kind, and the top speed is 2×.",
    own: [
      `"Listen with 10 hours of text to speech every month" [el1]`,
      `"That's about a 400-page book every month, yours free" [el1]`,
      `"create a free account to get started" [el2]`,
      `On its Ultra plan: "Download for offline listening" [el1]`,
      `Its App Store privacy label has "Data Used to Track You": identifiers. [el4]`,
    ],
    choose: `**Choose ElevenReader if** you want its voices, paste links to articles, or want your place kept between the web and your phone: "Syncs between web & mobile" [el1].`,
  },
  lingq: {
    title: "A LingQ alternative for reading your own book | Libratory",
    description: "LingQ's free plan imports five lessons in all. Libratory reads your own book: each sentence, then its translation, each language at its own speed.",
    heading: "Libratory or LingQ?",
    first: "Looking for a LingQ alternative for a book you already own? Libratory is a reader, not a course. It plays each sentence of the book and then its translation, each language with its own voice, speed, repeats and pause, with the printed page on screen. A two-language book that comes ready-made plays free; translating your own pages is online and uses credit.",
    own: [
      `"5 lessons from imported content, total." [lq2]`,
      `"Tap the translate icon under the sentence to see its translation (Premium)." [lq3]`,
      `"No offline lesson access" on the free plan [lq2]`,
      `"There's no free trial of Premium." [lq1]`,
    ],
    choose: `**Choose LingQ if** you want a course around the reading: its lesson libraries in "50+ languages" [lq1], saved words, flashcards and statistics.`,
  },
};

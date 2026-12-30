// The comparison pages' words. Marks, cells and quotations are plain data: a correction is one edit here.
// Inline markup in these strings: *emphasis*, **strong**, [words](/link), and [key] for a source below.

/** Whether the site names other readers. Off: the hub is the two-language demo below, the child pages are not built. */
export const NAMED = true;

/** The day every mark and quotation was checked; each line that dates them reads it from here */
export const CHECKED = "29 December 2026";

export type Head = { title: string; description: string };

/** The hub's head tags: the named pair only while NAMED is on. Kept apart from HUB so no page bundle carries a name. */
export const HUB_HEAD: Record<"named" | "plain", Head> = {
  named: {
    title: "Compare eight iPhone readers | Libratory",
    description: "Compare free PDF reading, offline voices, scanned pages, translation and data handling on iPhone and iPad.",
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

/** A cell: its mark, the few words printed under it, and the evidence it opens under its row */
export type Cell = { mark: Glyph; words?: string; detail: string };
export type Row = { id: string; label: string; cells: Record<Product, Cell> };
/** `ours: "full"` prints Libratory's words at full size: the table where the others are ahead */
export type Table = { id: string; title: string; ours?: "full"; rows: Row[] };
export type Source = { label?: string; href: string };

export const BESIDE = {
  heading: "Libratory, Speechify and six more iPhone readers",
  line: "Libratory reads PDFs, EPUBs and photos of book pages aloud on your iPhone or iPad, free and offline without an account.",
  pick: "Compare with",
  all: "Compare all eight readers",
  read: `Read ${CHECKED}`,
  close: "Close",
  method: `Based on each maker's public pages, checked ${CHECKED}. No hands-on testing.`,
};

export const TABLES: Table[] = [
  {
    id: "free",
    title: "What's free?",
    rows: [
      {
        id: "listening",
        label: "Listening",
        cells: {
          libratory: { mark: "✓", detail: `With the voices on your phone: "offline, with no account and no subscription" [lib]. The online features: "Hosted features need Sign in with Apple" [lib]` },
          speechify: { mark: "✓", words: "to 1.5×", detail: `"The free plan has no time limit", with "10 standard voices at speeds up to 1.5x" [sp1] To start: "Download Speechify from the App Store and sign in." [sp4]` },
          naturalreader: { mark: "✓", words: "free voices", detail: `"unlimited use of Free Voices"; "20,000 characters/day listening with Lite Voices" [nr1] "Create a free account to sync your history across devices." [nr4]` },
          elevenreader: { mark: "◐", words: "10 h a month", detail: `"Listen with 10 hours of text to speech every month" [el1] To start: "create a free account to get started" [el2]` },
          voicedream: { mark: "$", words: "subscription", detail: `"A subscription is required to access the app. A free trial is offered to new users." [vd1]` },
          audeus: { mark: "✓", words: "standard voices", detail: `"Standard free voices available"; "Limited access to Pro voices" [au1] "Create an account and get started in under 60 seconds" [au1]` },
          lingq: { mark: "$", words: "Premium", detail: `Its table of plans gives "Auto-generated audio for imports" to Premium only. [lq1] Its free plan is an account: "A Free account starts with a cap of 20 LingQs." [lq2]` },
          saytxt: { mark: "✓", detail: `"No subscriptions, no character limits, no signup." [st1]` },
        },
      },
      {
        id: "books",
        label: "Any number of files",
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
        id: "photograph",
        label: "Scan a page",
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
        id: "offline",
        label: "Listen offline",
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
    ],
  },
  {
    id: "ahead",
    title: "Where others go further",
    ours: "full",
    rows: [
      {
        id: "speed",
        label: "Faster than 2×",
        cells: {
          libratory: { mark: "✗", words: "Up to 2×. Past that, the book is hard to follow.", detail: "Up to 2×. Past that, the book is hard to follow." },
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
        label: "Read web pages",
        cells: {
          libratory: { mark: "✗", words: "Save an article as a PDF first.", detail: "No. It reads books and papers. An article has to be saved as a PDF first." },
          speechify: { mark: "✓", detail: `"Listen to any text, doc or webpage" [sp2]` },
          naturalreader: { mark: "–", detail: "Not stated on the pages checked." },
          elevenreader: { mark: "✓", detail: `"Paste a URL or share an article from your phone" [el3]` },
          voicedream: { mark: "–", detail: "Not stated on the pages checked." },
          audeus: { mark: "–", detail: "Not stated on the pages checked." },
          lingq: { mark: "–", detail: "Not stated on the pages checked." },
          saytxt: { mark: "✓", detail: `"Share webpages from Safari" [st1]` },
        },
      },
    ],
  },
  {
    id: "page",
    title: "While you listen",
    rows: [
      {
        id: "printed-page",
        label: "Highlights on the printed page",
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
        label: "Marks what you heard and skipped",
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
        label: "A sentence, then its translation",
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
        label: "Matching words lit in both languages",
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
    ],
  },
  {
    id: "data",
    title: "Your books and data",
    rows: [
      {
        id: "books-stay",
        label: "Books stay on your phone",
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
        id: "tracking",
        label: "No tracking across apps",
        cells: {
          libratory: { mark: "✓", detail: `Its App Store privacy label lists no data used to track you and names one purpose, "App Functionality". [lib] "We do not use advertising identifiers or sell your reading information." The service counts in aggregate: "Our monitoring receives aggregate reliability, usage, credit and cost, and capacity metrics, with no account, request or book identifiers in these aggregate exports." It also records failures against an account: "These records are scheduled for deletion after 30 days without a new observation and removed on account closure." [lip]` },
          speechify: { mark: "✗", words: "identifiers", detail: `Its label has "Data Used to Track You": identifiers. It names "Third-Party Advertising", "Developer's Advertising or Marketing" and "Analytics". [sp6]` },
          naturalreader: { mark: "✗", words: "identifiers", detail: `Its label has "Data Used to Track You": identifiers. It names "Analytics" and no advertising purpose. [nr4]` },
          elevenreader: { mark: "✗", words: "identifiers", detail: `Its label has "Data Used to Track You": identifiers. It names "Developer's Advertising or Marketing" and "Analytics". [el4]` },
          voicedream: { mark: "✗", words: "identifiers, usage", detail: `Its label has "Data Used to Track You": identifiers and usage data. It names "Third-Party Advertising", "Developer's Advertising or Marketing" and "Analytics". [vd1]` },
          audeus: { mark: "✓", detail: `Its App Store privacy label lists no data used to track you and names no advertising or analytics purpose. [au4] Its policy: "Our third-party partners, such as analytics and advertising partners, may use these technologies to collect information about your online activities over time and across different services." "we use Google Analytics to collect and process certain analytics data on our behalf" [au5]` },
          lingq: { mark: "✓", detail: `Its App Store privacy label lists no data used to track you. It names "Developer's Advertising or Marketing" and "Analytics". [lq4]` },
          saytxt: { mark: "✓", detail: `Its App Store privacy label lists no data used to track you. It names "Analytics" and no advertising purpose. [st1] "There are no ads either." [st2]` },
        },
      },
      {
        id: "retention",
        label: "Says how long it keeps data",
        cells: {
          libratory: { mark: "◐", words: "ours: stated; providers differ", detail: `"Account and sign-in information is kept until account closure." Purchase and trial records: "then for 24 months after closure". "We keep the newest 20 such reports for up to 30 days and delete them when the account is closed." What a provider keeps is its own: "Treat content submitted under such a disclosure as potentially retained or reviewed according to the provider's policies." [lip] In the app, under the account: Delete account. "Closing the account revokes access and deletes its active profile, sessions and permission records"; "Deleting your Libratory account does not delete these local books or their progress." [lip]` },
          speechify: { mark: "◐", words: "no period", detail: `"for as long as reasonably necessary for our legitimate business interests" To delete the account: "by logging into your account, accessing the Settings page, and then deleting your account" [sp7]` },
          naturalreader: { mark: "✓", words: "up to 2 years", detail: `Personal documents: "Up to two years unless deleted earlier"; "Unregistered uploads Up to 36 hours" [nr5] To delete the account, in the app, under Account: "Select Delete My Account" [nr7]` },
          elevenreader: { mark: "◐", words: "no period", detail: `"for as long as necessary to provide you with our Services"; to delete: "You can exercise these rights in your account settings or via our online form" [el5]` },
          voicedream: { mark: "✓", words: "30 and 90 days", detail: `"remove them from active systems within 30 days and from backups within 90 days"; "analytics and technical records for up to 24 months". To delete, by request: "Privacy requests concerning information under our control can be sent to the contact in section 12." [vd3]` },
          audeus: { mark: "◐", words: "no period", detail: `"When determining the specific retention period, we consider various factors"; to delete: "by submitting your request using your account settings" [au5]` },
          lingq: { mark: "◐", words: "30 days after deletion", detail: `"We retain information as long as it is necessary to provide the Services to you and others"; after you delete the account, "it may take up to 30 days to fully delete your personal information and system logs from our systems". "You may request that your account is deleted by visiting https://www.lingq.com/settings/account" [lq5]` },
          saytxt: { mark: "–", detail: `Not stated on the pages checked. It has no account to delete: "no signup" [st1]` },
        },
      },
      {
        id: "training",
        label: "Pages not used to train AI",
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
    ],
  },
];

export const SOURCES: Record<string, Source> = {
  lib: { label: "Libratory on the App Store, with its privacy label", href: "https://apps.apple.com/app/id6806798591" },
  lip: { label: "Libratory's privacy page", href: "https://libratory.dev/reader/privacy/" },
  lir: { label: "Libratory's reader page", href: "https://libratory.dev/reader/" },
  sp1: { href: "https://speechify.com/blog/is-speechify-no-longer-free/" },
  sp2: { href: "https://speechify.com/pricing/" },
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
  vd3: { label: "privacy policy", href: "https://www.voicedream.com/privacy" },
  au1: { href: "https://www.audeus.com/pricing" },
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

/** `first` is the page's one sentence; a rival's side of it quotes the maker, with its source */
export type ReaderPage = Head & { heading: string; first: string };

export const READERS: Partial<Record<Reader, ReaderPage>> = {
  speechify: {
    title: "A Speechify alternative for the books you own | Libratory",
    description: "Speechify's free iPhone plan keeps five files and lists paper scanning under Premium. What Libratory does instead, and when Speechify is the better choice.",
    heading: "Libratory or Speechify?",
    first: `Pick Libratory for paper books, or Speechify's extension if you want something that "reads web pages, email and Google Docs aloud" [sp2].`,
  },
  elevenreader: {
    title: "An ElevenReader alternative for offline reading | Libratory",
    description: "Libratory and ElevenReader side by side: free listening, offline voices, scanned pages, speed, web pages and what happens to your data.",
    heading: "Libratory or ElevenReader?",
    first: `Choose Libratory to listen offline without signing in, or ElevenReader if you want it to sync "between web & mobile" [el1].`,
  },
  lingq: {
    title: "A LingQ alternative for reading your own book | Libratory",
    description: "LingQ's free plan imports five lessons in all. Libratory reads your own book: each sentence, then its translation, each language at its own speed.",
    heading: "Libratory or LingQ?",
    first: `Pick Libratory to hear each sentence of your book followed by its translation, or LingQ for its lessons in "50+ languages" [lq1].`,
  },
};

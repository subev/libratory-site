# libratory.dev

The site for [Libratory](https://github.com/subev/libratory) — `/` about the iPhone app, `/mac/` about
the free desktop app, `/reader/` the full account of the iPhone and iPad app, `/learn/` for language
learners.

Vite + React + Tailwind 4, matching the app's `packages/web`. A static build with no router: a page
is an `.html` entry listed in `vite.config.ts` beside a client entry in `src/` and a component in
`src/pages/`, and GitHub Pages needs no 404 fallback. `public/reader/privacy/`, `public/reader/terms/` and `public/reader/support/` are
hand-written HTML policy and support pages; they need no client bundle.

`pnpm build` prerenders both pages to static markup and ships the client bundle beside them — the
live demos hydrate over that markup, so the text is there before any script runs. `pnpm dev` renders
in the browser as usual.

```bash
pnpm install
pnpm dev      # localhost:3040
pnpm build
```

## The comparison page

`/compare/` and one page per other reader take every word, mark and quotation from
`src/content/compare.ts`. Its `NAMED` switch decides whether the site names other readers: on, the
hub is the comparison tables; off, it is the two-language demo with its short answers, and the
per-reader pages are neither built nor in the sitemap.

## Other languages

The home, presets and translations pages also exist in Bulgarian and German, under `/bg/` and `/de/`. Their words live in one file per language, `src/content/en.ts`, `bg.ts` and
`de.ts`, all of one type, and `src/languages.ts` lists which pages are live in which language. The
prerender builds each twin from the English shell and writes its `lang`, canonical, `og:locale`,
`hreflang` alternates, sitemap alternates and footer language link from that list. A built page
with an empty title, heading or button fails the build.

`pnpm dev` serves only the
English pages, since the twins have no shell of their own.

## The social card

`public/og.png` is the 1200×630 image every link unfurl shows — iMessage, Slack, Twitter,
LinkedIn. It is drawn in `scripts/og.html` with the site's own fonts and colours and screenshotted
by `pnpm og`, which needs Chrome installed (or `CHROMIUM_PATH` pointed at a Chromium binary).

The PNG is committed rather than built: Cloudflare has no browser, and the card only changes when
the words on it do. Edit `scripts/og.html`, run `pnpm og`, commit both.

Unfurl caches are stubborn and keyed on the URL, so a redrawn card can keep showing the old one for
days. To force it, bump the `?v=` number on the `og:image` and `twitter:image` URLs in `index.html`,
`learn/index.html` and `reader/index.html`. Facebook, LinkedIn and Twitter each have a debugger
that re-fetches on demand; iMessage does not, and clears only by sending the link to a fresh
conversation.

Cloudflare Pages builds and deploys every push to `main` — build command `pnpm build`, output
directory `dist`, `NODE_VERSION=22`. There is no workflow in this repo; Cloudflare does the build.

## The read-along audio

`public/audio/frankenstein-ch5-af_heart.m4a` is the narration the read-along demo plays, and
`src/components/cues.ts` is the word timings its cursor follows. Both come out of `pnpm narrate`,
which runs the app's own `scripts/synthesize.py` over the passage, groups the per-word timings
Kokoro writes out, and encodes the audio — so the highlight is following real narration rather than
an animation that approximates one.

Committed rather than built, for the same reason as the card: Cloudflare has no Python and no model
cache. Regenerating needs a libratory checkout with its `.venv` set up —
`LIBRATORY_DIR=~/repos/libratory pnpm narrate` — and it fails loudly if a sentence does not come
back word for word.

The two-language demo on `/reader/` has its own clips, `public/audio/two-languages-*.m4a`, and
timings in `src/components/twoLanguagesCues.ts`, from `pnpm narrate:two`. English is Kokoro and
German is Cartesia, called the way the app calls it; both report a time for every word. It reads the
demo's text straight from `twoLanguagesText.ts`, which needs a Node that runs TypeScript (22.18 or
later), and takes `CARTESIA_API_KEY` from the environment or the checkout's `.env`. A run costs a
few hundred Cartesia characters.

## Why this is not in the app repo

Nothing here is secret — the repo is public and so is everything in it. The split is about three
things:

1. The app is PolyForm Noncommercial. Site copy does not want that licence on it.
2. A repo gets one Pages custom domain. Spending the app repo's on this would block using it later
   for docs.
3. Copy changes weekly and cosmetically; the app releases on tags with a macOS build. Two
   histories, two CI configs, no interference.

## DNS

The domain is on Cloudflare, and Pages wires the apex record itself when the custom domain is added
from the project's **Custom domains** tab. `public/CNAME` is left in place only so a move back to

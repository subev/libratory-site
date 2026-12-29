import type { ReactNode } from "react";
import { Icon } from "./Icon.tsx";

export const REPO = "https://github.com/subev/libratory";
export const DOWNLOAD = "https://get.libratory.dev/mac";
export const BREW = "brew install --cask subev/libratory/libratory";
export const APP_STORE = "https://apps.apple.com/app/id6806798591";

const SOCIAL = [
  { href: "https://www.facebook.com/profile.php?id=61597100545237", icon: "facebook" },
  { href: "https://www.instagram.com/libratory.app/", icon: "instagram" },
  { href: "https://www.linkedin.com/company/libratory/", icon: "linkedin" },
] as const;

/** The footer's social links as a screen reader names them, in the page's language */
export type SocialLabels = Record<(typeof SOCIAL)[number]["icon"], string>;

export const SOCIAL_LABELS: SocialLabels = {
  facebook: "Libratory on Facebook",
  instagram: "Libratory on Instagram",
  linkedin: "Libratory on LinkedIn",
};

export function Mark({ className = "size-8" }: { className?: string }) {
  return <img src="/mark-glow.svg" alt="" width={512} height={512} className={className} />;
}

export function GitHubIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="currentColor" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.42 7.42 0 0 1 2-.27c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-wordmark font-medium uppercase tracking-[0.34em] ${className}`}>Libratory</span>
  );
}

export type Link = { href: string; label: string; current?: boolean; wide?: boolean; id?: string };

/** The same page in another language */
export type Twin = { href: string; label: string; lang: string };

export const DISCLAIMER = "Retellings and translations are written by language models and can be wrong. For anything that matters, check the original.";

export function Nav({ links, source, home = "/", store }: { links: Link[]; source?: boolean; home?: string; store?: Link }) {
  const style = "text-sm whitespace-nowrap transition-colors max-[359px]:text-xs sm:text-[0.95rem]";

  return (
    <header className="sticky top-0 z-20 border-b border-edge bg-page">
      <nav className="mx-auto flex h-16 max-w-5xl items-center gap-4 px-4 max-[359px]:gap-3 max-[359px]:px-3 sm:gap-6 sm:px-6">
        <a href={home} className="flex items-center gap-2.5 max-[359px]:gap-2 sm:gap-3">
          <Mark className="size-8 max-[359px]:size-7 sm:size-9" />
          <Wordmark className={`text-sm max-[359px]:text-[13px] max-[359px]:tracking-[0.2em] sm:text-lg ${store ? "max-[479px]:hidden" : ""}`} />
        </a>
        <div className="ml-auto flex items-center gap-4 max-[359px]:gap-2.5 sm:gap-7">
          {links.map((link) => link.current ? (
            <span key={link.label} className={`${style} text-brass max-[359px]:hidden ${link.wide ? "hidden min-[520px]:inline" : ""}`}>{link.label}</span>
          ) : (
            <a
              key={link.label}
              href={link.href}
              className={`${style} text-ink-muted hover:text-brass max-[359px]:hidden ${link.wide ? "hidden min-[520px]:inline" : ""}`}
            >
              {link.label}
            </a>
          ))}
          {store ? <a href={store.href} className={`${style} whitespace-nowrap rounded-sm bg-ember px-3 py-2 font-medium text-[#16140f] hover:bg-ember-bright max-[359px]:px-2`}>{store.label}</a> : null}
          {source ? (
            <a href={REPO} className={`${style} hidden text-ink-muted hover:text-brass sm:inline-flex`} aria-label="Source on GitHub" title="Source on GitHub">
              <GitHubIcon />
            </a>
          ) : null}
        </div>
      </nav>
    </header>
  );
}

const COLUMNS = ["listen", "apps", "help"] as const;
type Column = (typeof COLUMNS)[number];

/** The headings over the footer's columns, in the page's language */
export type FooterHeadings = Record<Column, string>;

export const FOOTER_HEADINGS: FooterHeadings = { listen: "Listen", apps: "Libratory", help: "Help" };

function columnOf(href: string): Column {
  if (href.startsWith(REPO) || /\/(privacy|support)\/$/.test(href)) return "help";
  if (/^\/(?:[a-z]{2}\/)?(?:reader\/|mac\/)?$/.test(href)) return "apps";
  return "listen";
}

// Every page's footer leads to the comparison page
const COMPARE: Link = { href: "/compare/", label: "Compare" };

export function Footer({ links, twins = [], note = DISCLAIMER, social = SOCIAL_LABELS, headings = FOOTER_HEADINGS }: {
  links: Link[];
  twins?: Twin[];
  note?: string;
  social?: SocialLabels;
  headings?: FooterHeadings;
}) {
  const all = links.some((link) => link.href === COMPARE.href) ? links : [...links, COMPARE];
  const columns = COLUMNS.map((column) => ({ column, links: all.filter((link) => columnOf(link.href) === column) })).filter((group) => group.links.length);

  return (
    <footer className="border-t border-edge">
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-6 pt-14 pb-10 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-center gap-3">
          <Mark className="size-7" />
          <Wordmark className="text-ink-muted" />
        </div>
        <div className="grid grid-cols-2 gap-x-10 gap-y-9 sm:flex sm:gap-16">
          {columns.map(({ column, links }) => (
            <nav key={column} aria-labelledby={`footer-${column}`} className={links.length > 5 ? "max-sm:col-span-2" : ""}>
              <h2 id={`footer-${column}`} className="text-xs uppercase tracking-[0.2em] text-ink-faint">{headings[column]}</h2>
              <ul className={`mt-4 text-[0.95rem] ${links.length > 5 ? "columns-2 gap-x-10" : ""}`}>
                {links.map((link) => (
                  <li key={link.label} className="break-inside-avoid pb-3">
                    <a id={link.id} href={link.href} className="inline-flex items-center gap-2 text-ink-muted transition-colors hover:text-brass">
                      {link.href === REPO ? <GitHubIcon className="size-4" /> : null}
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="mx-auto max-w-5xl px-6 pb-10">
        <div className="flex flex-col gap-5 border-t border-edge pt-6 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
          <p className="max-w-xl text-sm text-ink-faint">{note}</p>
          <div className="flex shrink-0 items-center gap-6 max-sm:order-first max-sm:justify-between">
            {twins.length ? (
              <div className="flex gap-5 text-[0.95rem]">
                {twins.map((twin) => (
                  <a key={twin.lang} href={twin.href} lang={twin.lang} hrefLang={twin.lang} className="text-ink-muted transition-colors hover:text-brass">
                    {twin.label}
                  </a>
                ))}
              </div>
            ) : null}
            <div className="-mr-3 flex">
              {SOCIAL.map((link) => (
                <a
                  key={link.icon}
                  href={link.href}
                  target="_blank"
                  rel="noopener"
                  aria-label={social[link.icon]}
                  title={social[link.icon]}
                  className="inline-flex size-11 items-center justify-center text-ink-faint transition-colors hover:text-brass"
                >
                  <Icon name={link.icon} className="size-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="font-display text-sm uppercase tracking-[0.28em] text-brass">{children}</p>
  );
}

export function Section({ id, title, lead, sub, children }: {
  id?: string;
  title: string;
  lead?: ReactNode;
  sub?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
      <div className="rule-double pt-10">
        <h2 className="text-3xl tracking-tight sm:text-4xl">{title}</h2>
        {lead ? <p className="mt-4 max-w-2xl text-lg text-ink-muted">{lead}</p> : null}
        {sub ? <p className="mt-4 max-w-2xl text-ink-muted">{sub}</p> : null}
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

/** The App Store pitch, three times over: the same pair of buttons each time */
export function StoreCta({ href, label }: { href: string; label: string }) {
  return (
    <>
      <div className="mt-9 flex flex-wrap gap-4">
        <Button href={APP_STORE}>Download on the App Store</Button>
        <Button href={href} variant="ghost">{label}</Button>
      </div>
      <p className="mt-6 text-[0.95rem] text-ink-faint">
        iPhone and iPad, iOS 15.6 or later · Free ·{" "}
        <a href="/reader/privacy/" className="text-brass hover:text-ember-bright">privacy policy</a>
      </p>
    </>
  );
}

export function Button({ href, children, variant = "primary", platform }: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  platform?: "mac" | "other";
}) {
  const base = "inline-flex h-12 items-center justify-center rounded-sm px-7 text-[0.95rem] tracking-wide transition-colors";
  const styles = variant === "primary"
    ? "bg-ember text-[#16140f] hover:bg-ember-bright"
    : "border border-edge-strong text-ink-secondary hover:border-brass hover:text-brass";

  return <a href={href} data-platform={platform} className={`${base} ${styles}`}>{children}</a>;
}

/** Both render; CSS keeps the one that matches the OS the inline script detected */
export function DownloadButton() {
  return (
    <>
      <Button href={DOWNLOAD} platform="mac">Download for Mac</Button>
      <Button href="/mac/#download" platform="other">Get Libratory free</Button>
    </>
  );
}

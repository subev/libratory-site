import type { ReactNode } from "react";
import type { Source } from "../content/compare.ts";

/** A content file's inline markup: *emphasis*, **strong**, [words](/link), and [key] for one of `sources` */
export function Rich({ text, sources = {} }: { text: string; sources?: Record<string, Source> }) {
  const out: ReactNode[] = [];
  const pattern = /\*\*(.+?)\*\*|\*(.+?)\*|\[([^\]]+)\]\(([^)]+)\)|\[([a-z]+\d*)\]/g;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    out.push(text.slice(last, match.index));
    const [, strong, em, words, href, key] = match;
    const at = match.index;
    if (strong) out.push(<strong key={at} className="font-semibold text-ink">{strong}</strong>);
    else if (em) out.push(<em key={at}>{em}</em>);
    else if (words && href) out.push(<a key={at} href={href} className="text-brass hover:text-ember-bright">{words}</a>);
    else if (key) {
      const source = sources[key];
      if (!source) throw new Error(`No source [${key}] for: ${text}`);
      out.push(
        <a key={at} href={source.href} rel="nofollow noopener" target="_blank" className="text-[0.8em] whitespace-nowrap text-brass underline decoration-brass/40 underline-offset-2 hover:text-ember-bright">
          source
        </a>,
      );
    }
    last = at + match[0].length;
  }
  out.push(text.slice(last));
  return <>{out}</>;
}

import { Fragment, useEffect, useRef, useState } from "react";
import { MARKS, NAMES, SOURCES, type Glyph, type Product, type Row, type Table } from "../content/compare.ts";
import { Icon } from "./Icon.tsx";
import { Rich } from "./Rich.tsx";

/** Inline markup whose [key]s are the sources the marks were read on */
export function Quoted({ text }: { text: string }) {
  return <Rich text={text} sources={SOURCES} />;
}

const TONE: Record<Glyph, string> = {
  "✓": "text-green-bright",
  $: "text-brass",
  "◐": "text-ink-secondary",
  "✗": "text-ember-bright",
  "–": "text-ink-faint",
};

const SAYS = Object.fromEntries(MARKS.map((mark) => [mark.glyph, mark.says])) as Record<Glyph, string>;

/** A mark as its glyph, with the legend's words for anyone who cannot see it */
export function Mark({ glyph }: { glyph: Glyph }) {
  return (
    <>
      <span aria-hidden="true" className={`font-semibold ${TONE[glyph]}`}>{glyph}</span>
      <span className="sr-only">{SAYS[glyph]}</span>
    </>
  );
}

export const LEGEND = `Legend: ${MARKS.map((mark) => `${mark.glyph} ${mark.says}`).join("; ")}.`;

export function Legend() {
  return <p className="text-[0.95rem] text-ink-muted">{LEGEND}</p>;
}

/** Which cell's line is open; one at a time on a page */
export type Opened = { row: string; product: Product } | null;

export function useOpened() {
  return useState<Opened>(null);
}

/** One or more of the content's tables as marks; each cell opens its line from "Behind each mark" */
export function MarkTable({ id, label, groups, products, opened, onOpen }: {
  id: string;
  /** What the table is called, for the scrolling box's name */
  label: string;
  /** With more than one, each gets a heading row */
  groups: Table[];
  products: readonly Product[];
  opened: Opened;
  onOpen: (opened: Opened) => void;
}) {
  const cells = useRef(new Map<string, HTMLButtonElement>());
  const rows = groups.flatMap((group) => group.rows.map((row) => ({ row, full: group.ours === "full" })));
  const open = opened ? rows.find(({ row }) => row.id === opened.row) : undefined;
  const panelId = `${id}-line`;

  const close = () => {
    if (!opened) return;
    const cell = cells.current.get(`${opened.row}/${opened.product}`);
    onOpen(null);
    cell?.focus();
  };

  return (
    <div>
      <div role="region" aria-label={label} tabIndex={0} className="relative overflow-x-auto overscroll-x-contain rounded-sm border border-edge focus-visible:outline-2 focus-visible:outline-brass">
        <table className={`w-full border-collapse text-left ${products.length > 3 ? "min-w-[60rem]" : ""}`}>
          <thead>
            <tr className="border-b border-edge-strong">
              <td className="sticky left-0 z-[1] bg-page" />
              {products.map((product) => (
                <th key={product} scope="col" className={`px-2 py-3 text-center align-bottom font-display text-[0.95rem] font-semibold ${product === "libratory" ? "text-brass" : "text-ink-secondary"}`}>
                  {NAMES[product]}
                </th>
              ))}
            </tr>
          </thead>
          {groups.map((group) => (
            <tbody key={group.id}>
              {groups.length > 1 ? (
                <tr className="border-b border-edge">
                  <th scope="colgroup" colSpan={products.length + 1} className="bg-raised px-3 pt-5 pb-2 font-display text-base font-semibold text-ink">
                    <span className="sticky left-3">{group.title}</span>
                  </th>
                </tr>
              ) : null}
              {group.rows.map((row) => (
                <tr key={row.id} className="border-b border-edge last:border-b-0">
                  <th scope="row" className="sticky left-0 z-[1] w-[9.5rem] min-w-[8rem] bg-page px-3 py-3 align-top text-[0.9rem]/snug font-normal text-ink-secondary sm:w-[14rem]">
                    {row.label}
                  </th>
                  {products.map((product) => {
                    const cell = row.cells[product];
                    const isOpen = opened?.row === row.id && opened.product === product;
                    const full = group.ours === "full" && product === "libratory";
                    return (
                      <td key={product} className={`p-1 align-top ${full ? "sm:min-w-[13rem]" : ""}`}>
                        <button
                          type="button"
                          ref={(node) => {
                            const key = `${row.id}/${product}`;
                            if (node) cells.current.set(key, node);
                            else cells.current.delete(key);
                          }}
                          aria-expanded={isOpen}
                          aria-controls={isOpen ? panelId : undefined}
                          onClick={() => onOpen(isOpen ? null : { row: row.id, product })}
                          className={`flex min-h-11 w-full cursor-pointer flex-col items-center rounded-sm px-1.5 py-2 text-center transition-colors focus-visible:outline-2 focus-visible:outline-brass ${
                            isOpen ? "bg-ember/15 ring-1 ring-ember" : "hover:bg-inset"
                          }`}
                        >
                          <span className="text-lg leading-none"><Mark glyph={cell.mark} /></span>
                          {cell.words ? (
                            <span className={full ? "mt-2 text-left text-[0.95rem] text-ink" : "mt-1 text-[0.75rem]/snug text-ink-muted"}>{cell.words}</span>
                          ) : null}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
      {open && opened ? <Line id={panelId} row={open.row} product={opened.product} onClose={close} /> : null}
    </div>
  );
}

/** The opened cell's line: a sheet along the bottom of the window, so it is in view wherever the cell was */
function Line({ id, row, product, onClose }: { id: string; row: Row; product: Product; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const cell = row.cells[product];

  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
  }, [row.id, product]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 px-3 pb-3 sm:px-6 sm:pb-6">
      <div
        ref={ref}
        id={id}
        role="region"
        aria-label={`${NAMES[product]}: ${row.label}`}
        tabIndex={-1}
        className="mx-auto max-w-3xl rounded-md border border-edge-strong bg-raised p-5 pr-14 shadow-[0_-10px_40px_rgba(0,0,0,0.55)] outline-none sm:p-6 sm:pr-16"
      >
        <p className="text-[0.8rem] tracking-wide text-ink-faint">{row.label}</p>
        <p className="mt-2 text-ink-secondary">
          <strong className="font-semibold text-ink">{NAMES[product]}</strong> <Mark glyph={cell.mark} />: <Quoted text={cell.detail} />
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 flex size-11 items-center justify-center rounded-sm text-ink-muted transition-colors hover:text-brass focus-visible:outline-2 focus-visible:outline-brass sm:top-4 sm:right-4"
        >
          <Icon name="x" className="size-5" />
        </button>
      </div>
    </div>
  );
}

/** "Behind each mark" in full: what the cells open, printed for readers without script and for search */
export function Behind({ tables, products }: { tables: Table[]; products: readonly Product[] }) {
  return (
    <div className="grid gap-8">
      {tables.flatMap((table) => table.rows).map((row) => (
        <div key={row.id}>
          <h4 className="font-display text-lg font-semibold">{row.label}</h4>
          <ul className="mt-3 grid gap-2 text-ink-muted">
            {products.map((product) => (
              <li key={product}>
                <span className="text-ink-secondary">{NAMES[product]}</span> <Mark glyph={row.cells[product].mark} />: <Quoted text={row.cells[product].detail} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function Sources() {
  return (
    <ul className="grid gap-2 text-[0.95rem] text-ink-muted">
      {Object.entries(SOURCES).map(([key, source]) => (
        <li key={key} className="break-words">
          {source.label ? <Fragment>{source.label}: </Fragment> : null}
          <a href={source.href} rel="nofollow noopener" target="_blank" className="break-all text-brass hover:text-ember-bright">{source.href}</a>
        </li>
      ))}
    </ul>
  );
}

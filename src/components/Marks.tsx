import { Fragment, useEffect, useRef, useState } from "react";
import { BESIDE, MARKS, NAMES, SOURCES, type Glyph, type Product, type Row, type Table } from "../content/compare.ts";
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

/** One or more of the content's tables as marks; each cell opens its evidence under its row */
export function MarkTable({ id, label, groups, products, opened, onOpen, shown }: {
  id: string;
  /** What the table is called, for the scrolling box's name */
  label: string;
  /** With more than one, each gets a heading row */
  groups: Table[];
  products: readonly Product[];
  opened: Opened;
  onOpen: (opened: Opened) => void;
  /** Below the lg breakpoint only Libratory and this column show; the rest stay in the markup */
  shown?: Product;
}) {
  const cells = useRef(new Map<string, HTMLButtonElement>());
  const hide = (product: Product) => (shown && product !== "libratory" && product !== shown ? "max-lg:hidden" : "");
  const wide = shown ? "lg:min-w-[60rem]" : products.length > 3 ? "min-w-[60rem]" : "";

  const close = () => {
    if (!opened) return;
    const cell = cells.current.get(`${opened.row}/${opened.product}`);
    onOpen(null);
    cell?.focus();
  };

  return (
    <div role="region" aria-label={label} tabIndex={0} className="relative overflow-x-auto overscroll-x-contain rounded-sm border border-edge focus-visible:outline-2 focus-visible:outline-brass">
      <table className={`w-full border-collapse text-left ${wide}`}>
        <thead>
          <tr className="border-b border-edge-strong">
            <td className="sticky left-0 z-[1] bg-page" />
            {products.map((product) => (
              <th key={product} scope="col" className={`px-2 py-3 text-center align-bottom font-display text-[0.95rem] font-semibold ${product === "libratory" ? "text-brass" : "text-ink-secondary"} ${hide(product)}`}>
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
              <Fragment key={row.id}>
                <tr className="border-b border-edge last:border-b-0">
                  <th scope="row" className="sticky left-0 z-[1] w-[9.5rem] min-w-[8rem] bg-page px-3 py-3 align-top text-[0.9rem]/snug font-normal text-ink-secondary sm:w-[14rem]">
                    {row.label}
                  </th>
                  {products.map((product) => {
                    const cell = row.cells[product];
                    const isOpen = opened?.row === row.id && opened.product === product;
                    const full = group.ours === "full" && product === "libratory";
                    return (
                      <td key={product} className={`p-1 align-top ${full ? "sm:min-w-[13rem]" : ""} ${hide(product)}`}>
                        <button
                          type="button"
                          ref={(node) => {
                            const key = `${row.id}/${product}`;
                            if (node) cells.current.set(key, node);
                            else cells.current.delete(key);
                          }}
                          aria-expanded={isOpen}
                          aria-controls={`${id}-${row.id}-${product}`}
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
                <tr hidden={opened?.row !== row.id} className="border-b border-edge bg-raised">
                  <td colSpan={products.length + 1} className="p-0">
                    {products.map((product) => (
                      <Evidence key={product} id={`${id}-${row.id}-${product}`} row={row} product={product} open={opened?.row === row.id && opened.product === product} onClose={close} />
                    ))}
                  </td>
                </tr>
              </Fragment>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}

/** A cell's evidence, in the markup from the start and shown under its row while the cell is open */
function Evidence({ id, row, product, open, onClose }: { id: string; row: Row; product: Product; open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const cell = row.cells[product];

  useEffect(() => {
    if (open) ref.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <div ref={ref} id={id} hidden={!open} role="region" aria-label={`${NAMES[product]}: ${row.label}`} tabIndex={-1} className="max-w-3xl px-4 py-4 outline-none sm:px-5">
      <p className="text-[0.8rem] tracking-wide text-ink-faint">{NAMES[product]} · {row.label}</p>
      <p className="mt-2 text-ink-secondary"><Mark glyph={cell.mark} /> <Quoted text={cell.detail} /></p>
      <div className="mt-3 flex items-center justify-between gap-4 text-[0.85rem]">
        <span className="text-ink-faint">{BESIDE.read}</span>
        <button type="button" onClick={onClose} className="min-h-11 cursor-pointer rounded-sm px-3 text-ink-muted transition-colors hover:text-brass focus-visible:outline-2 focus-visible:outline-brass">
          {BESIDE.close}
        </button>
      </div>
    </div>
  );
}

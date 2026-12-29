import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useClip, useOneVoice } from "./clip.ts";
import { useReducedMotion } from "./demo.tsx";
import { Icon, PlayIcon } from "./Icon.tsx";
import { PAPER } from "./phone.tsx";
import { parts, SPAN, type Part } from "./SentencePairs.tsx";
import { CLIPS } from "./twoLanguagesCues.ts";
import { momentAt, Pane, TwoLanguagePhone, wordStart, type Moment } from "./TwoLanguages.tsx";
import type { Lang } from "./twoLanguagesText.ts";

// The first sentence of Frankenstein's chapter V, heard two ways and said back, for the comparison page

type Narration = "en" | "alternate";

/** No sentence and no word: where the page starts */
const NOTHING: Moment = { side: "en", sentence: -1, word: -1 };

// English once at its usual pace, German once and slower, then as long again for the reader's turn
const TURN = (silence: boolean): Part[] => parts("en", {
  en: { speed: 1, plays: 1, gap: false },
  de: { speed: 0.75, plays: 1, gap: silence },
});

export type November = ReturnType<typeof useNovember>;

/** The page's one owner of sound: two narrations on one clock, and the say-it-back sequence */
export function useNovember() {
  const reduced = useReducedMotion();
  const phone = useRef<HTMLDivElement>(null);
  const top = useRef<HTMLElement>(null);
  // Nothing is fetched until the visitor asks to hear something
  const [armed, setArmed] = useState(false);
  const [narration, setNarration] = useState<Narration>("alternate");
  const [picked, setPicked] = useState<Moment | null>(NOTHING);
  const clip = CLIPS[narration];
  const audio = useClip({ url: clip.src, length: clip.period, inView: armed, autoStart: false, once: true });

  const [silence, setSilence] = useState(true);
  const [turnAt, setTurnAt] = useState<number | null>(null);
  const run = useRef(0);
  const voices = useRef<Partial<Record<Lang, HTMLAudioElement>>>({});
  const turn = TURN(silence);

  const stopTurn = useCallback(() => {
    run.current++;
    for (const el of Object.values(voices.current)) el?.pause();
    setTurnAt(null);
  }, []);
  const silenceOthers = useOneVoice(stopTurn);
  useEffect(() => stopTurn, [stopTurn]);

  // Into view only when it is not already whole on screen; a phone taller than the window shows its player
  const reveal = (node: HTMLElement | null, block: ScrollLogicalPosition) => {
    if (!node) return;
    const box = node.getBoundingClientRect();
    if (box.top >= 64 && box.bottom <= window.innerHeight) return;
    node.scrollIntoView({ block, behavior: reduced ? "auto" : "smooth" });
  };

  const listen = (to: Narration) => {
    setArmed(true);
    setNarration(to);
    setPicked(null);
    audio.seek(0);
    reveal(phone.current, "end");
  };

  /** Each start button doubles as its own stop while it plays */
  const press = (to: Narration) => {
    if (audio.playing && narration === to) audio.pause();
    else listen(to);
  };

  // A word touched while the voice reads stops it there; the note and the underline show either way
  const pick = (moment: Moment) => {
    audio.pause();
    stopTurn();
    setPicked(moment);
  };

  const playFromPhone = () => {
    if (audio.playing) return audio.pause();
    setArmed(true);
    const from = picked && picked.sentence >= 0 ? wordStart(clip, picked) : null;
    setPicked(null);
    if (from !== null) audio.seek(from);
    else if (audio.ms >= clip.period) audio.seek(0);
    else audio.play();
  };

  const back = () => {
    stopTurn();
    if (audio.playing) {
      setPicked(null);
      audio.seek(0);
    } else {
      setPicked(NOTHING);
      audio.seek(0, false);
    }
    reveal(top.current, "start");
  };

  const sayItBack = async () => {
    if (turnAt !== null) return stopTurn();
    silenceOthers();
    setPicked(null);
    const id = ++run.current;
    const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));
    for (const [i, part] of turn.entries()) {
      if (run.current !== id) return;
      setTurnAt(i);
      if (!part.gap) {
        const el = (voices.current[part.lang] ??= new Audio(CLIPS[part.lang].src));
        el.currentTime = SPAN[part.lang][0] / 1000;
        el.playbackRate = part.speed;
        try {
          await el.play();
        } catch {
          return stopTurn();
        }
      }
      await wait(part.ms);
      voices.current[part.lang]?.pause();
    }
    if (run.current === id) setTurnAt(null);
  };

  const speaking = turnAt === null ? null : turn[turnAt]!;
  // While a sentence is said for the reader's turn, its whole band lights on the speaking side
  const moment: Moment = speaking
    ? speaking.gap ? NOTHING : { side: speaking.lang, sentence: 0, word: -1 }
    : picked ?? momentAt(clip, audio.ms);

  return {
    top, phone, audio, narration, moment, press, pick, playFromPhone, back,
    turn, turnAt, sayItBack, silence, setSilence: (on: boolean) => { stopTurn(); setSilence(on); },
  };
}

/** The first screen's sheet: both sentences as words to touch, and the two ways to hear them */
export function Sheet({ demo, book, english, both }: { demo: November; book: string; english: string; both: string }) {
  return (
    // The sheet, not each sentence, is what a word's note is placed within: room above the German word too
    <div className="relative rounded-md px-5 pt-4 pb-5 text-[#2a1408] shadow-[0_18px_50px_rgba(0,0,0,0.45)] sm:px-8 sm:pt-6 sm:pb-7" style={{ background: PAPER }}>
      <p className="text-[0.7rem] tracking-[0.2em] text-[rgba(42,20,8,0.5)]">{book}</p>
      <p lang="en" className="mt-2 font-body text-[1.3rem]/[1.5] sm:text-[1.6rem]/[1.5]">
        <Pane lang="en" only={0} moment={demo.moment} onPick={demo.pick} />
      </p>
      <p lang="de" className="mt-3 font-body text-[1.3rem]/[1.5] sm:mt-4 sm:text-[1.6rem]/[1.5]">
        <Pane lang="de" only={0} moment={demo.moment} onPick={demo.pick} />
      </p>
      <div className="mt-4 flex flex-wrap gap-3 sm:mt-6">
        <Hear on={demo.audio.playing && demo.narration === "en"} onPress={() => demo.press("en")}>{english}</Hear>
        <Hear on={demo.audio.playing && demo.narration === "alternate"} onPress={() => demo.press("alternate")}>{both}</Hear>
      </div>
    </div>
  );
}

function Hear({ on, onPress, children }: { on: boolean; onPress: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onPress}
      className={`inline-flex h-11 items-center gap-2 rounded-sm px-4 text-[0.95rem] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2a1408] ${
        on ? "bg-[#2a1408] text-[#fdf1e4]" : "bg-ember text-[#16140f] hover:bg-ember-bright"
      }`}
    >
      {on ? <Icon name="square" className="size-4" /> : <PlayIcon className="size-4" />}
      {children}
    </button>
  );
}

/** The reader as the app draws it: the printed page above, the German in the pane under it */
export function Phone({ demo }: { demo: November }) {
  const clip = CLIPS[demo.narration];
  return (
    <div ref={demo.phone} className="flex min-w-0 scroll-mt-20 justify-center">
      <TwoLanguagePhone
        moment={demo.moment}
        ms={Math.min(demo.audio.ms, clip.period)}
        period={clip.period}
        playing={demo.audio.playing}
        print
        onPick={demo.pick}
        onPlay={demo.playFromPhone}
      />
      <audio ref={demo.audio.audioRef} src={demo.audio.src} className="hidden" />
    </div>
  );
}

export function Back({ demo, children }: { demo: November; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={demo.back}
      className="inline-flex h-11 items-center rounded-sm border border-edge-strong px-5 text-[0.95rem] text-ink-secondary transition-colors hover:border-brass hover:text-brass focus-visible:outline-2 focus-visible:outline-brass"
    >
      {children}
    </button>
  );
}

const SPOKEN: Record<Lang, string> = { en: "English", de: "German" };

/** Say it back: the sentence once in each language, then the reader's turn, marked while it lasts */
export function SayItBack({ demo, say, yours }: { demo: November; say: string; yours: string }) {
  const speaking = demo.turnAt === null ? null : demo.turn[demo.turnAt]!;
  return (
    <div className="rounded-lg border border-edge bg-raised p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <button
          type="button"
          aria-pressed={speaking !== null}
          onClick={demo.sayItBack}
          className="inline-flex h-11 items-center gap-2 rounded-sm bg-ember px-5 text-[0.95rem] text-[#16140f] transition-colors hover:bg-ember-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
        >
          {speaking ? <Icon name="square" className="size-4" /> : <PlayIcon className="size-4" />}
          {say}
        </button>
        <label className="inline-flex cursor-pointer items-center gap-3 text-ink-secondary">
          <button
            type="button"
            role="switch"
            aria-checked={demo.silence}
            onClick={() => demo.setSilence(!demo.silence)}
            className={`relative h-7 w-12 flex-none rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass ${demo.silence ? "bg-ember" : "border border-edge bg-inset"}`}
          >
            <span className={`absolute top-1 size-5 rounded-full bg-ink transition-[left] motion-reduce:transition-none ${demo.silence ? "left-6" : "left-1"}`} />
          </button>
          {yours}
        </label>
      </div>

      <div className="mt-5 flex h-11 w-full overflow-hidden rounded-md border border-edge">
        {demo.turn.map((part, i) => (
          <div
            key={i}
            style={{ flexGrow: part.ms }}
            className={`flex min-w-0 basis-0 items-center justify-center border-r border-page px-1 text-[12px] last:border-r-0 ${
              part.gap
                ? "bg-[repeating-linear-gradient(135deg,transparent_0_6px,rgba(253,241,228,0.06)_6px_12px)] text-ink-secondary"
                : part.lang === "de" ? "bg-ember/25 text-ink" : "bg-brass/15 text-ink-secondary"
            } ${demo.turnAt === i ? "outline-2 -outline-offset-2 outline-ember-bright" : ""}`}
          >
            <span className="truncate">{part.gap ? yours : `${SPOKEN[part.lang]} ${part.speed}×`}</span>
          </div>
        ))}
      </div>

      <div className="mt-5 grid gap-3" aria-live="polite">
        {(["en", "de"] as Lang[]).map((lang) => {
          const on = speaking?.lang === lang;
          return (
            <p key={lang} lang={lang} className={`border-l-2 pl-4 font-body transition-colors ${on ? (speaking.gap ? "border-brass text-ink" : "border-ember-bright text-ink") : "border-edge text-ink-muted"}`}>
              <Pane lang={lang} only={0} moment={NOTHING} />
              {on && speaking.gap ? <strong lang="en" className="mt-1 block font-semibold text-brass">{yours}</strong> : null}
            </p>
          );
        })}
      </div>
    </div>
  );
}

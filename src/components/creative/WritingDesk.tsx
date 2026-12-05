"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { festivalCaptions, samples, specDisclaimer, wordCount } from "@/data/writing";
import { SHOW_PLACEHOLDERS } from "@/data/profile";
import { EASE } from "@/lib/motion";
import { Arrow } from "@/components/ui/ArrowLink";
import SampleBody, { FactLog } from "./SampleBody";
import { Container, Head, Sheet, Todo } from "./primitives";

type Tab =
  | { kind: "sample"; id: string; n: string; label: string; title: string }
  | { kind: "captions"; id: string; n: string; label: string; title: string };

export function SpecStamp({ className = "" }: { className?: string }) {
  return (
    <span
      className={`label-sm inline-flex -rotate-[4deg] select-none items-center rounded-[4px] border-2 border-brick px-2.5 py-1.5 text-[0.62rem] tracking-[0.22em] text-brick ${className}`}
    >
      Spec work
    </span>
  );
}

export default function WritingDesk() {
  const tabs: Tab[] = [
    ...samples.map((s) => ({ kind: "sample" as const, id: s.slug, n: s.n, label: s.kind, title: s.title })),
    ...(festivalCaptions.length || SHOW_PLACEHOLDERS
      ? [{ kind: "captions" as const, id: "festival-captions", n: String(samples.length + 1).padStart(2, "0"), label: "Published", title: "From my festival pages" }]
      : []),
  ];
  const [active, setActive] = useState(tabs[0].id);
  const [log, setLog] = useState(false);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (id: string) => {
    setActive(id);
    setLog(false);
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const keys: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    let next: number | null = null;
    if (e.key in keys) next = (i + keys[e.key] + tabs.length) % tabs.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = tabs.length - 1;
    if (next === null) return;
    e.preventDefault();
    select(tabs[next].id);
    refs.current[next]?.focus();
  };

  const sample = samples.find((s) => s.slug === active);

  return (
    <Sheet id="writing" label="Writing and content samples">
      <Container className="py-20 md:py-28">
        <Head
          index="05"
          eyebrow="Writing and content samples"
          title="Words that"
          accent="check out."
          lead="I haven’t written for a brand yet, so most of what’s here is spec work: self-initiated samples written for this portfolio, using EMotorad’s public product pages as the source. Every figure is logged against where it came from."
        />

        <div className="mt-14 grid gap-8 md:mt-20 lg:grid-cols-[19rem_1fr] lg:gap-12">
          {/* ---------- tabs ---------- */}
          <div
            role="tablist"
            aria-label="Writing samples"
            aria-orientation="vertical"
            className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0"
          >
            {tabs.map((t, i) => {
              const on = t.id === active;
              return (
                <button
                  key={t.id}
                  ref={(el) => {
                    refs.current[i] = el;
                  }}
                  role="tab"
                  id={`tab-${t.id}`}
                  aria-selected={on}
                  aria-controls={`panel-${t.id}`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => select(t.id)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={`group relative flex min-w-[15rem] shrink-0 flex-col gap-2 rounded-xl border px-4 py-4 text-left transition-colors duration-400 lg:min-w-0 ${
                    on ? "border-press bg-press text-bone" : "bg-sheet/60 text-press hover:bg-sheet"
                  }`}
                >
                  <span className={`label-sm flex items-center gap-3 ${on ? "text-flame" : "text-brick"}`}>
                    {t.n}
                    <span className={`h-px w-5 ${on ? "bg-flame/50" : "bg-brick/40"}`} />
                    {t.label}
                  </span>
                  <span className="text-[0.95rem] font-semibold leading-snug tracking-[-0.015em]">{t.title}</span>
                </button>
              );
            })}
          </div>

          {/* ---------- manuscript ---------- */}
          <div className="min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                role="tabpanel"
                id={`panel-${active}`}
                aria-labelledby={`tab-${active}`}
                tabIndex={0}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="relative rounded-2xl border bg-sheet shadow-[0_30px_60px_-40px_rgba(20,16,13,0.45)]"
              >
                {sample ? (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3.5 md:px-8">
                      <span className="label-sm text-graphite">
                        {sample.format} · {wordCount(sample.blocks)} words
                      </span>
                      <span className="label-sm text-graphite">For: {sample.forUse}</span>
                    </div>

                    <div className="relative px-5 pb-8 pt-8 md:px-8 md:pt-10">
                      <SpecStamp className="absolute right-5 top-6 md:right-8 md:top-8" />
                      <h3 className="display max-w-[22ch] pr-24 text-[clamp(1.6rem,1.2rem+1.5vw,2.4rem)] leading-[1] text-press">
                        {sample.title}
                      </h3>
                      <p className="accent mt-4 max-w-[56ch] text-[1.18rem] leading-snug text-press-2">{sample.dek}</p>

                      <div className="relative mt-8 max-h-[30rem] overflow-hidden">
                        <SampleBody blocks={sample.blocks} />
                        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-sheet to-transparent" />
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
                        <Link
                          href={`/writing/${sample.slug}/`}
                          data-cursor="Read"
                          className="group inline-flex h-12 items-center gap-3 rounded-full bg-press pl-5 pr-1.5 text-[0.9rem] font-semibold tracking-tight text-bone"
                        >
                          Read the full sample
                          <span className="grid h-9 w-9 place-items-center rounded-full bg-ember text-void">
                            <Arrow className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-0.5" />
                          </span>
                        </Link>
                        <button
                          type="button"
                          onClick={() => setLog((v) => !v)}
                          aria-expanded={log}
                          aria-controls={`log-${sample.slug}`}
                          className="label-sm inline-flex items-center gap-2 text-brick"
                        >
                          <span className="link-underline">
                            {log ? "Hide" : "Show"} fact-check log ({sample.factCheck.length})
                          </span>
                          <svg viewBox="0 0 10 6" className={`h-[5px] w-2.5 transition-transform duration-500 ${log ? "rotate-180" : ""}`} aria-hidden>
                            <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" />
                          </svg>
                        </button>
                      </div>

                      <AnimatePresence initial={false}>
                        {log && (
                          <motion.div
                            id={`log-${sample.slug}`}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.5, ease: EASE }}
                            className="overflow-hidden"
                          >
                            <div className="pt-6">
                              <FactLog checks={sample.factCheck} checked={sample.checked} />
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col gap-6 px-5 py-8 md:px-8 md:py-10">
                    <h3 className="display text-[clamp(1.6rem,1.2rem+1.5vw,2.4rem)] text-press">From my festival pages</h3>
                    {festivalCaptions.length ? (
                      <ul className="flex flex-col gap-4">
                        {festivalCaptions.map((c) => (
                          <li key={c.text} className="rounded-xl border bg-paper/60 p-5">
                            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                              <span className="label-sm text-brick">{c.page}</span>
                              <span className="label-sm text-graphite">{c.date}</span>
                            </div>
                            <p className="whitespace-pre-line text-[0.98rem] leading-[1.7] text-press">{c.text}</p>
                            {c.href && (
                              <a href={c.href} target="_blank" rel="noopener noreferrer" className="label-sm mt-3 inline-block text-brick">
                                <span className="link-underline">View the post</span>
                              </a>
                            )}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <Todo>
                        Paste two or three captions you wrote for the Vibrance or TechnoVIT pages, with the date and
                        post link (festivalCaptions in src/data/writing.ts). These are the only pieces here that are published
                        work, so they matter most.
                      </Todo>
                    )}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <p className="mt-5 max-w-[70ch] text-[0.8rem] leading-relaxed text-graphite">{specDisclaimer}</p>
          </div>
        </div>
      </Container>
    </Sheet>
  );
}

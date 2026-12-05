"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { asset } from "@/lib/base";
import { useReducedMotion } from "@/lib/hooks";
import { Brackets } from "./primitives";

export type VFFrame = { src: string; w: number; h: number; lqip: string; title: string };

/**
 * A camera viewfinder reviewing real frames. Autoplays (pausable, and
 * paused from the start for reduced-motion users).
 */
export default function Viewfinder({
  frames,
  topRight,
  bottomRight,
  className = "",
  priority = false,
}: {
  frames: VFFrame[];
  topRight: string;
  bottomRight: string;
  className?: string;
  priority?: boolean;
}) {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const paused = userPaused ?? reduced;

  useEffect(() => {
    if (paused || frames.length < 2) return;
    const t = window.setInterval(() => setI((v) => (v + 1) % frames.length), 4200);
    return () => window.clearInterval(t);
  }, [paused, frames.length]);

  const f = frames[i];

  return (
    <div className={`relative overflow-hidden rounded-[calc(var(--page-radius)*0.7)] bg-void text-bone ${className}`}>
      <AnimatePresence initial={false}>
        <motion.div
          key={f.src}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <Image
            src={asset(f.src)}
            alt={f.title}
            fill
            priority={priority && i === 0}
            sizes="(max-width: 1024px) 92vw, 40vw"
            placeholder="blur"
            blurDataURL={f.lqip}
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* legibility: darken top and bottom bands only */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(5,3,2,0.62) 0%, transparent 22%, transparent 70%, rgba(5,3,2,0.78) 100%)",
        }}
      />

      <Brackets className="text-bone/75" size={20} />

      {/* centre crosshair */}
      <span aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2">
        <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-bone/35" />
        <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-bone/35" />
      </span>

      {/* top row */}
      <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 px-6 pt-6 md:px-7 md:pt-7">
        <span className="label-sm flex items-center gap-2 text-bone/90">
          {paused ? (
            <>
              <span aria-hidden className="h-2 w-2 rounded-[2px] bg-bone/80" />
              Hold
            </>
          ) : (
            <>
              <span aria-hidden className="rec-dot h-2 w-2 rounded-full bg-ember" />
              Rec
            </>
          )}
        </span>
        <span className="label-sm truncate text-bone/80">{topRight}</span>
      </div>

      {/* bottom row */}
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 px-6 pb-6 md:px-7 md:pb-7">
        <div className="flex items-center gap-3">
          {frames.length > 1 && (
            <button
              type="button"
              onClick={() => setUserPaused(!paused)}
              aria-label={paused ? "Play the frames" : "Pause the frames"}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-bone/30 bg-void/40 text-bone backdrop-blur-sm transition-colors hover:border-ember hover:text-ember"
            >
              {paused ? (
                <svg viewBox="0 0 12 12" className="ml-0.5 h-3 w-3" aria-hidden>
                  <path d="M3 1.8v8.4L10 6z" fill="currentColor" />
                </svg>
              ) : (
                <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden>
                  <path d="M3 2h2v8H3zM7 2h2v8H7z" fill="currentColor" />
                </svg>
              )}
            </button>
          )}
          <div className="flex flex-col gap-1" aria-live="polite">
            <span className="label-sm text-ember">
              {String(i + 1).padStart(2, "0")} / {String(frames.length).padStart(2, "0")}
            </span>
            <span className="text-[0.9rem] font-medium tracking-tight text-bone">{f.title}</span>
          </div>
        </div>
        <span className="label-sm hidden text-right text-bone/70 sm:block">{bottomRight}</span>
      </div>
    </div>
  );
}

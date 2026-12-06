"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { videos, type VideoItem } from "@/data/showcase";
import { SHOW_PLACEHOLDERS } from "@/data/profile";
import { asset } from "@/lib/base";
import { EASE, viewportSoft } from "@/lib/motion";
import Grain from "@/components/chrome/Grain";
import { Brackets, Container, Desk, Head } from "./primitives";

const ready = (v: VideoItem) => Boolean(v.href || v.youtubeId);

function Slate({ v, tall }: { v: VideoItem; tall: boolean }) {
  return (
    <div className="absolute inset-0 flex flex-col bg-ash">
      <div aria-hidden className="clapper h-3 shrink-0 opacity-80 md:h-4" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(70% 60% at 50% 110%, rgba(196,60,12,0.28), transparent 70%)" }}
      />
      <div className={`relative flex flex-1 flex-col justify-between gap-3 ${tall ? "p-4 md:p-5" : "p-5 md:p-7"}`}>
        <dl className={`grid gap-px overflow-hidden rounded-md border border-bone/10 bg-bone/10 ${tall ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            ["Prod", v.project],
            ["Format", `${v.format} · ${v.platform}`],
            ["Role", v.role ?? "to add"],
          ].map(([k, val]) => (
            <div key={k} className="flex flex-col gap-1 bg-ash px-3 py-2">
              <dt className="label-sm text-[0.58rem] text-mute">{k}</dt>
              <dd className="accent truncate text-[0.98rem] leading-tight text-linen">{val}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-col gap-2">
          <span className={`font-semibold leading-tight tracking-[-0.02em] text-bone ${tall ? "text-[0.95rem]" : "text-[1.1rem] md:text-[1.35rem]"}`}>
            {v.title}
          </span>
          <span className="text-[0.78rem] leading-snug text-dust">{v.hint}</span>
        </div>

        <span className="label-sm flex items-center gap-2 text-flame">
          <span aria-hidden className="h-1.5 w-1.5 rounded-full border border-flame" />
          Awaiting cut
        </span>
      </div>
      <Brackets className="text-bone/25" size={12} />
    </div>
  );
}

function Player({ v, tall }: { v: VideoItem; tall: boolean }) {
  const [playing, setPlaying] = useState(false);

  if (playing && v.youtubeId)
    return (
      <iframe
        className="absolute inset-0 h-full w-full"
        src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}?autoplay=1&rel=0`}
        title={v.title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
    );

  const inner = (
    <>
      {v.thumb ? (
        <Image
          src={asset(v.thumb)}
          alt=""
          fill
          sizes={tall ? "(max-width: 768px) 46vw, 22vw" : "(max-width: 1024px) 92vw, 60vw"}
          className="object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
        />
      ) : (
        <div className="absolute inset-0 bg-char" />
      )}
      <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-void/85 via-void/10 to-transparent" />
      <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ember text-void transition-transform duration-500 group-hover:scale-110 md:h-16 md:w-16">
        <svg viewBox="0 0 12 12" className="ml-0.5 h-4 w-4" aria-hidden>
          <path d="M3 1.8v8.4L10 6z" fill="currentColor" />
        </svg>
      </span>
      {v.duration && (
        <span className="label-sm absolute right-3 top-3 rounded bg-void/70 px-2 py-1 text-bone">{v.duration}</span>
      )}
    </>
  );

  if (v.youtubeId)
    return (
      <button
        type="button"
        onClick={() => setPlaying(true)}
        aria-label={`Play ${v.title}`}
        data-cursor="Play"
        className="group absolute inset-0"
      >
        {inner}
      </button>
    );

  return (
    <a
      href={v.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Watch ${v.title} (opens in a new tab)`}
      data-cursor="Watch"
      className="group absolute inset-0"
    >
      {inner}
    </a>
  );
}

function Tile({ v, className = "", i }: { v: VideoItem; className?: string; i: number }) {
  const tall = v.format === "9:16";
  const aspect = { "16:9": "aspect-video", "9:16": "aspect-[9/16]", "4:5": "aspect-[4/5]", "1:1": "aspect-square" }[v.format];
  return (
    <motion.figure
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportSoft}
      transition={{ duration: 0.9, ease: EASE, delay: (i % 4) * 0.06 }}
      className={`flex flex-col gap-3 ${className}`}
    >
      <div className={`relative w-full overflow-hidden rounded-xl border border-bone/[0.09] ${aspect}`}>
        {ready(v) ? <Player v={v} tall={tall} /> : <Slate v={v} tall={tall} />}
      </div>
      {ready(v) && (
        <figcaption className="flex flex-col gap-1">
          <span className="text-[0.95rem] font-medium tracking-tight text-bone">{v.title}</span>
          <span className="label-sm text-flame/85">
            {[v.project, v.role, v.tools?.join(", ")].filter(Boolean).join(" · ")}
          </span>
          {v.note && <span className="text-[0.82rem] leading-relaxed text-dust">{v.note}</span>}
        </figcaption>
      )}
    </motion.figure>
  );
}

export default function ScreeningRoom() {
  const list = videos.filter((v) => ready(v) || SHOW_PLACEHOLDERS);
  const wide = list.filter((v) => v.format !== "9:16");
  const tall = list.filter((v) => v.format === "9:16");
  if (!list.length) return null;

  return (
    <Desk id="video" label="Video and social" className="overflow-hidden py-24 md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[60%]"
        style={{ background: "radial-gradient(60% 70% at 15% 0%, rgba(196,60,12,0.16), transparent 70%)" }}
      />
      <Grain />
      <Container className="relative">
        <Head
          tone="dark"
          index="02"
          eyebrow="Video and social"
          title="Trailers, reels"
          accent="and the cut."
          lead="Festival trailers, a night-by-night aftermovie series for the Vibrance page, and an event aftermovie for VOICE-IT. Each one opens on Instagram."
        />

        {wide.length > 0 && (
          <div className="mt-14 md:mt-20">
            <div className="mb-5 flex items-center gap-3">
              <span className="label-sm text-flame">Long form</span>
              <span className="h-px flex-1 bg-bone/10" />
              <span className="label-sm text-mute">16:9</span>
            </div>
            <div className="grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3 lg:grid-rows-[auto_auto]">
              {wide.map((v, i) => (
                <Tile key={v.id} v={v} i={i} className={i === 0 && wide.length >= 3 ? "md:col-span-2 lg:row-span-2" : ""} />
              ))}
            </div>
          </div>
        )}

        {tall.length > 0 && (
          <div className="mt-14 md:mt-20">
            <div className="mb-5 flex items-center gap-3">
              <span className="label-sm text-flame">Short form</span>
              <span className="h-px flex-1 bg-bone/10" />
              <span className="label-sm text-mute">9:16</span>
            </div>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
              <div className="col-span-2 flex flex-col justify-end gap-4 pb-2 md:col-span-3 lg:col-span-1 lg:pr-6">
                <p className="accent text-[clamp(1.6rem,1.2rem+1.4vw,2.3rem)] leading-[1.1] text-bone">
                  The hook has two seconds.
                </p>
                <p className="text-[0.88rem] leading-relaxed text-dust">
                  Reels and stories are written for the thumb: sound off, captions on, and the point made before the first swipe.
                </p>
              </div>
              {tall.map((v, i) => (
                <Tile key={v.id} v={v} i={i} />
              ))}
            </div>
          </div>
        )}
      </Container>
    </Desk>
  );
}

"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { concertFrames, filmEdge, outreachSlots, prints, ramyaFrames, vibranceFrames, type Frame } from "@/data/photos";
import { SHOW_PLACEHOLDERS } from "@/data/profile";
import { asset } from "@/lib/base";
import { EASE, viewportSoft } from "@/lib/motion";
import Lightbox, { type LightboxItem } from "@/components/ui/Lightbox";
import Grain from "@/components/chrome/Grain";
import { Container, Desk, Head, Todo } from "./primitives";

/** A hand-drawn grease-pencil loop around a pick. */
function GreasePencil() {
  return (
    <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute -inset-[3%] z-10 h-[106%] w-[106%] overflow-visible">
      <motion.path
        d="M50 6 C78 5 95 22 94 48 C93 77 74 95 47 94 C20 93 5 76 6 49 C7 24 25 7 54 8 C62 8 70 11 76 15"
        fill="none"
        stroke="var(--color-ember)"
        strokeWidth="2.4"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 1.1, ease: EASE, delay: 0.25 }}
      />
    </svg>
  );
}

function Strip({
  frames,
  edge,
  startAt = 1,
  grid = false,
}: {
  frames: Frame[];
  edge: string;
  startAt?: number;
  /** Even grid of 3:4 cells instead of justified rows (for a few portrait frames). */
  grid?: boolean;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const items: LightboxItem[] = frames.map((f) => ({
    src: asset(f.src),
    w: f.w,
    h: f.h,
    lqip: f.lqip,
    title: f.title,
    caption: f.caption,
    meta: edge,
  }));

  return (
    <div className="overflow-hidden rounded-xl border border-bone/[0.07] bg-[#0f0a07]">
      <div aria-hidden className="sprockets h-5 bg-[#1b130e]" />
      <div className="flex items-center justify-between gap-4 px-3 py-2 md:px-4">
        <span className="label-sm truncate text-flame/90">{edge}</span>
        {frames.some((f) => f.pick) && (
          <span className="label-sm hidden shrink-0 items-center gap-2 text-dust sm:flex">
            <span aria-hidden className="h-2.5 w-4 rounded-full border-[1.5px] border-ember" />
            Picks circled
          </span>
        )}
      </div>
      <ul
        className={
          grid
            ? "grid grid-cols-2 gap-1.5 px-1.5 pb-1.5 sm:grid-cols-4"
            : "flex flex-wrap gap-1.5 px-1.5 pb-1.5 [--row-h:120px] sm:[--row-h:170px] lg:[--row-h:230px]"
        }
      >
        {frames.map((f, i) => {
          const r = f.w / f.h;
          const style: CSSProperties | undefined = grid
            ? undefined
            : { flexGrow: r, flexBasis: `calc(var(--row-h) * ${r})` };
          return (
            <li key={f.id} style={style} className="relative">
              <button
                type="button"
                onClick={() => setOpen(i)}
                data-cursor="View"
                aria-label={`Open frame ${i + startAt}: ${f.title}`}
                className="group relative block w-full overflow-hidden bg-ink"
                style={{ aspectRatio: grid ? "3 / 4" : `${f.w} / ${f.h}` }}
              >
                <Image
                  src={asset(f.src)}
                  alt={f.title}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 34vw, 24vw"
                  placeholder="blur"
                  blurDataURL={f.lqip}
                  className="object-cover saturate-[0.9] transition-[transform,filter] duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05] group-hover:saturate-100"
                />
                <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-1 items-end justify-between bg-gradient-to-t from-void/85 to-transparent px-2.5 pb-2 pt-6 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="text-[0.8rem] font-medium text-bone">{f.title}</span>
                </span>
              </button>
              {f.pick && <GreasePencil />}
              <span aria-hidden className="label-sm absolute left-1.5 top-1.5 rounded-sm bg-void/60 px-1.5 py-0.5 text-[0.58rem] text-flame">
                ▸ {String(i + startAt).padStart(2, "0")}A
              </span>
            </li>
          );
        })}
        {!grid && <li aria-hidden style={{ flexGrow: 999, flexBasis: 0 }} />}
      </ul>
      <div aria-hidden className="sprockets h-5 bg-[#1b130e]" />
      <Lightbox items={items} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </div>
  );
}

function Prints() {
  const [open, setOpen] = useState<number | null>(null);
  const items: LightboxItem[] = prints.map((p) => ({
    src: asset(p.src),
    w: p.w,
    h: p.h,
    lqip: p.lqip,
    title: p.caption,
    meta: [p.where, p.credit ? `Photo: ${p.credit}` : null].filter(Boolean).join(" · "),
  }));
  const tilt = ["-rotate-[1.4deg]", "rotate-[1deg]", "-rotate-[0.6deg]", "rotate-[1.6deg]", "-rotate-[1.1deg]", "rotate-[0.7deg]"];

  return (
    <div className="grid grid-cols-1 gap-8 xs:grid-cols-2 lg:grid-cols-3 lg:gap-10">
      {prints.map((p, i) => (
        <motion.figure
          key={p.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportSoft}
          transition={{ duration: 0.9, ease: EASE, delay: (i % 3) * 0.07 }}
          className={`group bg-bone p-2.5 pb-4 text-press shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:rotate-0 md:p-3 md:pb-5 ${tilt[i % tilt.length]}`}
        >
          <button
            type="button"
            onClick={() => setOpen(i)}
            data-cursor="View"
            aria-label={`View larger: ${p.caption}`}
            className="relative block aspect-[4/3] w-full overflow-hidden bg-press"
          >
            <Image
              src={asset(p.src)}
              alt={p.caption}
              fill
              sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
              placeholder="blur"
              blurDataURL={p.lqip}
              className="object-cover"
            />
          </button>
          <figcaption className="flex flex-col gap-1 px-1 pt-3">
            <span className="accent text-[1.15rem] leading-tight text-press">{p.caption}</span>
            <span className="label-sm text-brick">{p.where}</span>
          </figcaption>
        </motion.figure>
      ))}

      {SHOW_PLACEHOLDERS &&
        outreachSlots.map((s) => (
          <div
            key={s.id}
            className="flex aspect-[4/3.6] flex-col justify-between rounded-sm border border-dashed border-flame/35 bg-bone/[0.03] p-5"
          >
            <span className="label-sm text-flame">Print to add</span>
            <div className="flex flex-col gap-1.5">
              <span className="text-[1rem] font-semibold tracking-tight text-bone">{s.label}</span>
              <span className="text-[0.82rem] leading-snug text-dust">{s.hint}</span>
            </div>
          </div>
        ))}

      <Lightbox items={items} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </div>
  );
}

export default function ContactSheet() {
  return (
    <Desk id="photo" label="Photography and outreach" className="overflow-hidden py-24 md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[30%] h-[50%]"
        style={{ background: "radial-gradient(60% 60% at 85% 50%, rgba(196,60,12,0.14), transparent 70%)" }}
      />
      <Grain />
      <Container className="relative">
        <Head
          tone="dark"
          index="04"
          eyebrow="Photography and outreach"
          title="Stage, crowd"
          accent="and the team."
          lead="Vibrance from the front of the stage across its nights, more concerts from my photography page, and the people I ran events with. Stage work is available light: the lighting designer’s rig, nothing added."
        />

        <div className="mt-14 flex flex-col gap-8 md:mt-20 md:gap-10">
          <Strip frames={vibranceFrames} edge={filmEdge.vibrance} />
          <Strip frames={ramyaFrames} edge={filmEdge.ramya} startAt={vibranceFrames.length + 1} />
          <Strip frames={concertFrames} edge={filmEdge.concerts} startAt={vibranceFrames.length + ramyaFrames.length + 1} />
        </div>

        <div className="mt-24 md:mt-32">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-3">
              <span className="label text-flame">Team and outreach</span>
              <p className="max-w-[52ch] text-[0.95rem] leading-relaxed text-linen">
                The people behind the festival pages and the club. I’m in these, so I didn’t take them.
              </p>
            </div>
          </div>
          <Prints />
          <Todo tone="dark" className="mt-10">
            Add the photographer’s name to each team photo (the <code className="font-mono">credit</code> field in
            src/data/photos.ts), and send photos from delegate visits and outreach work.
          </Todo>
        </div>
      </Container>
    </Desk>
  );
}

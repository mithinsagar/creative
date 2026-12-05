"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { designs, type DesignItem, type Ratio } from "@/data/showcase";
import { SHOW_PLACEHOLDERS } from "@/data/profile";
import { asset } from "@/lib/base";
import { EASE } from "@/lib/motion";
import Lightbox, { type LightboxItem } from "@/components/ui/Lightbox";
import { Container, Head, Sheet } from "./primitives";

const aspect: Record<Ratio, string> = {
  "16:9": "aspect-video",
  "9:16": "aspect-[9/16]",
  "4:5": "aspect-[4/5]",
  "1:1": "aspect-square",
  "a-series": "aspect-[1/1.414]",
  "3:1": "aspect-[3/1]",
};

const ratioSize: Record<Ratio, [number, number]> = {
  "16:9": [1600, 900],
  "9:16": [900, 1600],
  "4:5": [1200, 1500],
  "1:1": [1400, 1400],
  "a-series": [1000, 1414],
  "3:1": [1500, 500],
};

function RegMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="1">
      <circle cx="10" cy="10" r="5.5" />
      <path d="M10 1v18M1 10h18" />
    </svg>
  );
}

function EmptyBoard({ d }: { d: DesignItem }) {
  const tones = {
    ink: "bg-press text-bone",
    ember: "bg-ember text-void",
    paper: "bg-sheet text-press border",
  } as const;
  const small = d.format === "3:1";
  return (
    <div className={`dotgrid absolute inset-0 flex flex-col justify-between ${small ? "p-4" : "p-5 md:p-6"} ${tones[d.tone]}`}>
      <div className="flex items-start justify-between gap-3">
        <span className="label-sm opacity-80">{d.spec}</span>
        <RegMark className="h-4 w-4 shrink-0 opacity-70" />
      </div>
      <div className={`flex flex-col ${small ? "gap-1" : "gap-2"}`}>
        <span className={`display ${small ? "text-[1.15rem]" : "text-[clamp(1.4rem,1.1rem+1vw,2rem)]"}`}>{d.title}</span>
        {!small && <span className="max-w-[28ch] text-[0.8rem] leading-snug opacity-80">{d.hint}</span>}
      </div>
      {!small && <span className="label-sm opacity-80">Artwork to add</span>}
    </div>
  );
}

export default function DesignWall() {
  const list = designs.filter((d) => d.image || SHOW_PLACEHOLDERS);
  const ready = list.filter((d) => d.image);
  const [open, setOpen] = useState<number | null>(null);
  if (!list.length) return null;

  const items: LightboxItem[] = ready.map((d) => {
    const [w, h] = ratioSize[d.format];
    return {
      src: asset(d.image!),
      w,
      h,
      title: d.title,
      caption: [d.context, d.contribution].filter(Boolean).join(" "),
      meta: [d.project, d.tools?.join(", ")].filter(Boolean).join(" · "),
    };
  });

  return (
    <Sheet id="design" label="Design and visual work">
      <Container className="py-20 md:py-28">
        <Head
          index="03"
          eyebrow="Design and visual work"
          title="Posters, posts"
          accent="and everything printed."
          lead="Posters, carousels, stories and banners for the festivals and the club. Each piece says what it was for, what I did on it and what I made it in."
        />

        <div className="mt-16 columns-1 gap-8 sm:columns-2 md:mt-20 lg:columns-3 lg:gap-10">
          {list.map((d, i) => {
            const idx = ready.indexOf(d);
            return (
              <motion.figure
                key={d.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.9, ease: EASE, delay: (i % 3) * 0.07 }}
                className="mb-12 flex break-inside-avoid flex-col gap-4 px-3 pt-3"
              >
                <div className={`crop w-full ${aspect[d.format]}`}>
                  <span className="crop-mark tl" />
                  <span className="crop-mark tr" />
                  <span className="crop-mark bl" />
                  <span className="crop-mark br" />
                  {d.image ? (
                    <button
                      type="button"
                      onClick={() => setOpen(idx)}
                      data-cursor="View"
                      aria-label={`View ${d.title}`}
                      className="group absolute inset-0 overflow-hidden bg-press shadow-[0_24px_50px_-28px_rgba(20,16,13,0.55)]"
                    >
                      <Image
                        src={asset(d.image)}
                        alt={d.title}
                        fill
                        sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                        className="object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                      />
                    </button>
                  ) : (
                    <EmptyBoard d={d} />
                  )}
                </div>
                <figcaption className="flex flex-col gap-1.5 pt-1">
                  <span className="text-[0.95rem] font-semibold tracking-tight text-press">{d.title}</span>
                  <span className="label-sm text-brick">{d.project}</span>
                  {d.contribution && <span className="text-[0.84rem] leading-relaxed text-press-2">{d.contribution}</span>}
                  {d.tools?.length ? <span className="text-[0.8rem] text-graphite">Made in {d.tools.join(", ")}</span> : null}
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </Container>
      <Lightbox items={items} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </Sheet>
  );
}

"use client";

import { motion } from "motion/react";
import { hero, profile } from "@/data/profile";
import { photoImage } from "@/data/photos";
import { EASE } from "@/lib/motion";
import { asset } from "@/lib/base";
import MagneticButton from "@/components/ui/MagneticButton";
import ArrowLink, { Arrow } from "@/components/ui/ArrowLink";
import Viewfinder from "./Viewfinder";

const heroFrames = [
  ["stage-04", "Ignition"],
  ["stage-07", "Amber"],
  ["stage-05", "Lift"],
  ["stage-06", "Monochrome wall"],
].map(([id, title]) => ({ ...photoImage(id), title }));

function Line({ text, delay, className = "" }: { text: string; delay: number; className?: string }) {
  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span
        className={`block ${className}`}
        initial={{ y: "110%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1.15, ease: EASE, delay }}
      >
        {text}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  return (
    <section
      className="on-paper relative"
      style={{ padding: "var(--page-inset)", paddingBottom: 0 }}
      aria-labelledby="hero-title"
    >
      <div className="sheet">
        <div
          className="mx-auto grid w-full max-w-[88rem] gap-x-14 gap-y-9 px-5 pb-10 md:px-10 md:pb-14 lg:grid-cols-[1.35fr_1fr] [grid-template-areas:'head'_'frame'_'body'] lg:[grid-template-areas:'head_frame'_'body_frame']"
          style={{ paddingTop: "calc(var(--nav-h) + 2.25rem)" }}
        >
          {/* ---------- eyebrow + headline ---------- */}
          <div className="flex flex-col gap-7 [grid-area:head] lg:pt-4">
            <motion.div
              className="flex flex-wrap items-center gap-x-4 gap-y-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
            >
              <span className="label text-brick">{profile.name}</span>
              <span className="h-px w-8 bg-brick/40" />
              <span className="label text-graphite">{hero.eyebrow}</span>
            </motion.div>

            <h1
              id="hero-title"
              className="display text-[clamp(3rem,1.2rem+8.2vw,6.4rem)] leading-[0.9] text-press lg:text-[clamp(4rem,5.4vw,6.6rem)]"
            >
              <Line text={hero.headline[0]} delay={0.45} />
              <Line text={hero.headline[1]} delay={0.56} />
              <Line
                text={hero.headlineAccent}
                delay={0.67}
                className="accent font-normal tracking-[-0.025em] text-brick"
              />
            </h1>
          </div>

          {/* ---------- viewfinder ---------- */}
          <motion.figure
            className="flex flex-col gap-3 [grid-area:frame] lg:self-stretch"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.3, ease: EASE, delay: 0.6 }}
          >
            <Viewfinder
              priority
              frames={heroFrames}
              topRight="Vibrance · Day 1"
              bottomRight="A7 III · 70–200 f/2.8"
              className="aspect-[4/5] w-full lg:aspect-auto lg:min-h-[34rem] lg:flex-1"
            />
            <figcaption className="label-sm text-graphite">
              Frames I shot on Day 1 of Vibrance · more in{" "}
              <a href="#photo" className="link-underline text-press">
                Photo
              </a>
            </figcaption>
          </motion.figure>

          {/* ---------- intro + actions ---------- */}
          <motion.div
            className="flex flex-col gap-8 [grid-area:body] lg:justify-end"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.85 }}
          >
            <div className="flex max-w-[58ch] flex-col gap-3">
              <p className="text-[1.15rem] font-semibold tracking-[-0.02em] text-press md:text-[1.3rem]">
                {hero.hello}
              </p>
              <p className="body-lg text-press-2">{hero.intro}</p>
            </div>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-5">
              <MagneticButton strength={0.25}>
                <a
                  href="#work"
                  data-cursor="Look"
                  className="group relative flex h-13 items-center gap-4 overflow-hidden rounded-full bg-press py-1.5 pl-6 pr-1.5 text-[0.95rem] font-semibold tracking-[-0.02em] text-bone md:h-14 md:pl-7"
                >
                  <span aria-hidden className="absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-blood via-rust to-ember transition-transform duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
                  <span className="relative">See the work</span>
                  <span className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-full bg-ember text-void md:h-11 md:w-11">
                    <Arrow className="absolute h-4 w-4 rotate-90 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-7" />
                    <Arrow className="absolute h-4 w-4 -translate-y-7 rotate-90 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
                  </span>
                </a>
              </MagneticButton>
              <ArrowLink href={asset(profile.resume)} external tone="press" cursor="Open">
                Download résumé
              </ArrowLink>
              <ArrowLink href={`mailto:${profile.email}`} external tone="brick">
                {profile.email}
              </ArrowLink>
            </div>
          </motion.div>
        </div>

        {/* bottom rule: where and when */}
        <div className="mx-auto flex w-full max-w-[88rem] flex-wrap items-center justify-between gap-3 border-t px-5 py-4 md:px-10">
          <span className="label-sm text-graphite">{profile.location}</span>
          <span className="label-sm text-graphite">Updated {profile.updated}</span>
        </div>
      </div>
    </section>
  );
}

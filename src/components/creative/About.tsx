"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { about } from "@/data/process";
import { profile } from "@/data/profile";
import { asset } from "@/lib/base";
import { EASE, viewportSoft } from "@/lib/motion";
import Grain from "@/components/chrome/Grain";
import { Container, Head, Sheet } from "./primitives";

export default function About() {
  return (
    <Sheet id="about" label="About">
      <Container className="py-20 md:py-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportSoft}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <div className="relative overflow-hidden rounded-2xl">
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(78% 62% at 50% 46%, #ff7326 0%, #c93409 32%, #63120433 58%, #12040300 86%), linear-gradient(180deg, #200a04 0%, #0d0503 100%)",
                }}
              />
              <Grain />
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src={asset("/portrait/mithin.webp")}
                  alt="Portrait of Mithin Sagar"
                  fill
                  sizes="(max-width: 1024px) 92vw, 40vw"
                  className="object-contain object-bottom"
                  style={{
                    maskImage: "linear-gradient(to bottom, #000 0%, #000 72%, rgba(0,0,0,0.7) 88%, transparent 100%)",
                    WebkitMaskImage: "linear-gradient(to bottom, #000 0%, #000 72%, rgba(0,0,0,0.7) 88%, transparent 100%)",
                  }}
                />
              </div>
              <div className="relative flex items-center justify-between gap-4 border-t border-bone/10 bg-void/80 px-5 py-4">
                <span className="label-sm text-bone/85">{profile.name}</span>
                <span className="label-sm text-flame">Content · Brand · Creative</span>
              </div>
            </div>
          </motion.div>

          <div className="flex flex-col gap-9 lg:col-span-6 lg:col-start-7 lg:pt-6">
            <Head index="07" eyebrow="About" title="Festival teams," accent="cameras and code." />
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportSoft}
              transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
              className="flex flex-col gap-5"
            >
              <p className="text-[clamp(1.15rem,1rem+0.6vw,1.45rem)] font-medium leading-[1.4] tracking-[-0.02em] text-press">
                {about.lead}
              </p>
              {about.body.map((p) => (
                <p key={p} className="text-[0.98rem] leading-[1.72] text-press-2">
                  {p}
                </p>
              ))}
            </motion.div>
            <dl className="grid gap-px overflow-hidden rounded-xl border bg-press/10 sm:grid-cols-2">
              {about.facts.map((f) => (
                <div key={f.k} className="flex flex-col gap-1.5 bg-sheet px-5 py-4">
                  <dt className="label-sm text-graphite">{f.k}</dt>
                  <dd className="text-[0.92rem] tracking-tight text-press">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </Sheet>
  );
}

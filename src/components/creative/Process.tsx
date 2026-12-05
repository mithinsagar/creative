"use client";

import { motion } from "motion/react";
import { credentials, engineering, fit, process, statusLabel, toolkit, type FitStatus } from "@/data/process";
import { EASE, viewportSoft } from "@/lib/motion";
import ArrowLink from "@/components/ui/ArrowLink";
import Grain from "@/components/chrome/Grain";
import { Container, Desk, Head } from "./primitives";

const badge: Record<FitStatus, string> = {
  done: "bg-flame/15 text-flame border-flame/30",
  sample: "bg-bone/[0.06] text-linen border-bone/15",
  learning: "border-dashed border-dust/50 text-dust",
};

export default function Process() {
  return (
    <Desk id="process" label="How I work" className="overflow-hidden py-24 md:py-32">
      <Grain />
      <Container className="relative">
        <Head
          tone="dark"
          index="06"
          eyebrow="How I work"
          title="Brief, check,"
          accent="make, fix."
          lead="The same loop whether it’s a festival reel, a poster or a spec explainer. Each step says where I’ve actually done it."
        />

        {/* ---------- process ---------- */}
        <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-bone/[0.08] bg-bone/[0.07] sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
          {process.map((s, i) => (
            <motion.li
              key={s.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportSoft}
              transition={{ duration: 0.85, ease: EASE, delay: (i % 3) * 0.07 }}
              className="flex flex-col gap-4 bg-ink p-6 transition-colors duration-500 hover:bg-ash md:p-8"
            >
              <span className="label text-flame">{s.n}</span>
              <h3 className="text-[1.3rem] font-semibold tracking-[-0.03em] text-bone">{s.title}</h3>
              <p className="text-[0.9rem] leading-[1.65] text-linen">{s.body}</p>
              <p className="mt-auto border-t border-bone/10 pt-4 text-[0.8rem] leading-relaxed text-dust">
                <span className="label-sm mr-2 text-flame/80">Where</span>
                {s.where}
              </p>
            </motion.li>
          ))}
        </ol>

        {/* ---------- honest fit ---------- */}
        <div className="mt-24 md:mt-32">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
            <div className="flex flex-col gap-5 lg:col-span-4">
              <span className="label text-flame">Against the brief</span>
              <h3 className="display text-[clamp(1.9rem,1.3rem+2vw,3rem)] text-bone">
                What a content and brand role asks for, <span className="accent font-normal text-glow">answered straight.</span>
              </h3>
              <p className="text-[0.92rem] leading-relaxed text-dust">
                Some of this I’ve done for real, some I’ve shown in a sample, and two things I haven’t done yet. I’d rather you know which is which.
              </p>
              <ul className="flex flex-wrap gap-2 pt-2">
                {(Object.keys(statusLabel) as FitStatus[]).map((k) => (
                  <li key={k} className={`label-sm rounded-full border px-2.5 py-1 text-[0.6rem] ${badge[k]}`}>
                    {statusLabel[k]}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-8">
              <ul className="overflow-hidden rounded-2xl border border-bone/[0.08]">
                {fit.map((f, i) => (
                  <motion.li
                    key={f.need}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={viewportSoft}
                    transition={{ duration: 0.7, ease: EASE, delay: (i % 4) * 0.04 }}
                    className="grid gap-3 border-t border-bone/[0.08] bg-ink/60 px-5 py-4 first:border-t-0 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_10.5rem] md:items-start md:gap-6 md:px-6"
                  >
                    <span className="text-[0.95rem] font-medium tracking-tight text-bone">{f.need}</span>
                    <span className="text-[0.86rem] leading-relaxed text-linen">{f.answer}</span>
                    <span className="flex flex-wrap gap-1.5 md:flex-col md:items-end">
                      {f.status.map((s) => (
                        <span key={s} className={`label-sm whitespace-nowrap rounded-full border px-2.5 py-1 text-[0.58rem] ${badge[s]}`}>
                          {statusLabel[s]}
                        </span>
                      ))}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* ---------- toolkit ---------- */}
        <div className="mt-24 grid gap-12 md:mt-32 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <span className="label text-flame">Toolkit</span>
            <div className="mt-6 flex flex-col">
              {toolkit.map((g, gi) => (
                <div key={g.title} className="grid gap-3 border-t border-bone/[0.09] py-5 last:border-b md:grid-cols-[10rem_1fr] md:gap-8">
                  <h4 className="flex items-baseline gap-3 text-[0.98rem] font-medium tracking-[-0.02em] text-bone">
                    <span className="label-sm text-flame/70">{String(gi + 1).padStart(2, "0")}</span>
                    {g.title}
                  </h4>
                  <ul className="flex flex-wrap gap-2">
                    {g.items.map((it) => (
                      <li key={it} className="rounded-full border border-bone/[0.12] px-3 py-1.5 text-[0.8rem] tracking-tight text-bone/75">
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <ul className="mt-6 flex flex-col gap-2">
              {credentials.map((c) => (
                <li key={c} className="flex gap-3 text-[0.84rem] leading-relaxed text-dust">
                  <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-flame/60" />
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportSoft}
            transition={{ duration: 0.9, ease: EASE }}
            className="relative flex flex-col gap-5 self-start overflow-hidden rounded-2xl border border-bone/[0.09] p-7 md:p-9 lg:col-span-5"
            style={{
              background:
                "radial-gradient(90% 80% at 100% 0%, rgba(196,60,12,0.22), transparent 65%), linear-gradient(160deg, #1c1410 0%, #0a0705 100%)",
            }}
          >
            <span className="label text-flame">{engineering.title}</span>
            <p className="text-[0.98rem] leading-[1.7] text-linen">{engineering.body}</p>
            <div className="flex flex-wrap gap-x-6 gap-y-3 pt-1">
              {engineering.links.map((l) => (
                <ArrowLink key={l.href} href={l.href} external tone="ember">
                  {l.label}
                </ArrowLink>
              ))}
            </div>
          </motion.aside>
        </div>
      </Container>
    </Desk>
  );
}

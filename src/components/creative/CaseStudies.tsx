"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { caseStudies, type CaseStudy, type MediaRef } from "@/data/work";
import { photoImage, teamImage } from "@/data/photos";
import { SHOW_PLACEHOLDERS } from "@/data/profile";
import { asset } from "@/lib/base";
import { EASE, viewportSoft } from "@/lib/motion";
import Lightbox, { type LightboxItem } from "@/components/ui/Lightbox";
import ArrowLink from "@/components/ui/ArrowLink";
import { Chip, Container, Head, Sheet, Todo } from "./primitives";

type Resolved =
  | { kind: "img"; src: string; w: number; h: number; lqip?: string; caption: string }
  | { kind: "slot"; label: string; hint: string };

function resolve(m: MediaRef): Resolved {
  if (m.kind === "slot") return m;
  if (m.kind === "image") return { kind: "img", src: m.src, w: m.w, h: m.h, caption: m.caption };
  const f = m.kind === "photo" ? photoImage(m.id) : teamImage(m.id);
  return { kind: "img", src: f.src, w: f.w, h: f.h, lqip: f.lqip, caption: m.caption };
}

function MetaRow({ k, v }: { k: string; v?: string }) {
  if (!v) return null;
  return (
    <div className="grid grid-cols-[6.5rem_1fr] gap-4 border-t py-3 first:border-t-0">
      <dt className="label-sm pt-[3px] text-graphite">{k}</dt>
      <dd className="text-[0.92rem] tracking-tight text-press">{v}</dd>
    </div>
  );
}

const shows = (list: unknown[], todo?: string) => list.length > 0 || (SHOW_PLACEHOLDERS && !!todo);

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h4 className="label-sm text-brick">{title}</h4>
      {children}
    </div>
  );
}

function Case({ c, flip }: { c: CaseStudy; flip: boolean }) {
  const media = useMemo(
    () => c.media.map(resolve).filter((m) => m.kind === "img" || SHOW_PLACEHOLDERS),
    [c.media]
  );
  const imgs = media.filter((m): m is Extract<Resolved, { kind: "img" }> => m.kind === "img");
  const [open, setOpen] = useState<number | null>(null);
  const items: LightboxItem[] = imgs.map((m) => ({
    src: asset(m.src),
    w: m.w,
    h: m.h,
    lqip: m.lqip,
    title: m.caption,
    meta: c.title,
  }));

  return (
    <article id={c.id} className="grid scroll-mt-24 gap-10 py-14 md:py-20 lg:grid-cols-12 lg:gap-14">
      {/* ---------- text ---------- */}
      <motion.div
        className={`flex flex-col gap-7 lg:col-span-5 ${flip ? "lg:order-2 lg:col-start-8" : ""}`}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportSoft}
        transition={{ duration: 0.9, ease: EASE }}
      >
        <div className="flex items-start gap-5">
          <span
            aria-hidden
            className="display text-[clamp(3.6rem,2.6rem+3vw,5.6rem)] leading-[0.8] text-transparent"
            style={{ WebkitTextStroke: "1.5px var(--color-brick)" }}
          >
            {c.n}
          </span>
          <div className="flex flex-col gap-2 pt-1">
            <span className="label-sm text-brick">{c.kicker}</span>
            <h3 className="display text-[clamp(2rem,1.5rem+2vw,3.2rem)] text-press">{c.title}</h3>
          </div>
        </div>

        <p className="text-[1.02rem] leading-[1.7] text-press-2">{c.summary}</p>

        <dl className="rounded-xl border bg-sheet/70 px-5 py-1">
          <MetaRow k="Role" v={c.role} />
          <MetaRow k="When" v={c.period} />
          <MetaRow k="What" v={c.context} />
          <MetaRow k="Team" v={c.team} />
        </dl>

        {c.todo.brief && <Todo>{c.todo.brief}</Todo>}

        <Block title="What I did">
          <ul className="flex flex-col gap-2.5">
            {c.did.map((d) => (
              <li key={d} className="flex gap-3 text-[0.94rem] leading-[1.6] text-press-2">
                <span aria-hidden className="mt-[0.6em] h-1 w-3 shrink-0 bg-brick" />
                {d}
              </li>
            ))}
          </ul>
        </Block>

        {shows(c.deliverables, c.todo.deliverables) && (
        <Block title="What went out">
          {c.deliverables.length ? (
            <div className="flex flex-wrap gap-2">
              {c.deliverables.map((d) => (
                <Chip key={d}>{d}</Chip>
              ))}
            </div>
          ) : (
            <Todo>{c.todo.deliverables}</Todo>
          )}
        </Block>
        )}

        {shows(c.tools, c.todo.tools) && (
          <Block title="Tools">
            {c.tools.length ? (
              <div className="flex flex-wrap gap-2">
                {c.tools.map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </div>
            ) : (
              <Todo>{c.todo.tools}</Todo>
            )}
          </Block>
        )}

        {shows(c.results, c.todo.results) && (
          <Block title="Results">
            {c.results.length ? (
              <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border bg-press/10">
                {c.results.map((r) => (
                  <div key={r.label} className="flex flex-col gap-1.5 bg-sheet px-4 py-4">
                    <dt className="order-2 text-[0.8rem] leading-snug text-graphite">{r.label}</dt>
                    <dd className="order-1 font-mono text-[1.5rem] leading-none text-press">{r.value}</dd>
                    <span className="order-3 label-sm text-graphite/80">{r.source}</span>
                  </div>
                ))}
              </dl>
            ) : (
              <Todo label="Only if verified">{c.todo.results}</Todo>
            )}
          </Block>
        )}

        {c.links.length ? (
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {c.links.map((l) => (
              <ArrowLink key={l.href} href={l.href} external tone="brick">
                {l.label}
              </ArrowLink>
            ))}
          </div>
        ) : (
          c.todo.links && <Todo>{c.todo.links}</Todo>
        )}
      </motion.div>

      {/* ---------- media ---------- */}
      <motion.div
        className={`lg:col-span-7 ${flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-6"} lg:sticky lg:top-24 lg:self-start`}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportSoft}
        transition={{ duration: 1, ease: EASE, delay: 0.08 }}
      >
        <div className="grid grid-cols-2 gap-3 md:gap-4">
          {media.map((m, idx) => {
            const span = idx === 0;
            if (m.kind === "slot")
              return (
                <div
                  key={m.label}
                  className={`flex flex-col justify-between gap-6 rounded-xl border border-dashed border-brick/45 bg-paper-2/60 p-5 ${
                    span ? "col-span-2 aspect-[16/10]" : "aspect-[4/3]"
                  }`}
                >
                  <span className="label-sm text-brick">Slot open</span>
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[0.95rem] font-semibold leading-tight tracking-tight text-press">{m.label}</span>
                    <span className="text-[0.8rem] leading-snug text-graphite">{m.hint}</span>
                  </div>
                </div>
              );
            const imgIndex = imgs.indexOf(m);
            return (
              <figure key={m.src} className={`group flex flex-col gap-2 ${span ? "col-span-2" : ""}`}>
                <button
                  type="button"
                  onClick={() => setOpen(imgIndex)}
                  data-cursor="View"
                  aria-label={`View larger: ${m.caption}`}
                  className={`relative block w-full overflow-hidden rounded-xl bg-press ${span ? "aspect-[16/10]" : "aspect-[4/3]"}`}
                >
                  <Image
                    src={asset(m.src)}
                    alt={m.caption}
                    fill
                    sizes={span ? "(max-width: 1024px) 92vw, 55vw" : "(max-width: 1024px) 46vw, 27vw"}
                    placeholder={m.lqip ? "blur" : undefined}
                    blurDataURL={m.lqip}
                    className="object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                </button>
                <figcaption className="text-[0.78rem] leading-snug text-graphite">{m.caption}</figcaption>
              </figure>
            );
          })}
        </div>
      </motion.div>

      <Lightbox items={items} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </article>
  );
}

export default function CaseStudies() {
  return (
    <Sheet id="work" label="Selected work">
      <Container className="pt-20 md:pt-28">
        <Head
          index="01"
          eyebrow="Selected work"
          title="Work that went out"
          accent="on festival time."
          lead="Two international festivals and a campus radio club. Each case says what I did, what went out and what I can show. Where I can’t show a number, there isn’t one."
        />
        <div className="mt-6 divide-y md:mt-10">
          {caseStudies.map((c, i) => (
            <Case key={c.id} c={c} flip={i % 2 === 1} />
          ))}
        </div>
      </Container>
    </Sheet>
  );
}

"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import RevealText from "@/components/ui/RevealText";
import { EASE, viewportSoft } from "@/lib/motion";
import { SHOW_PLACEHOLDERS } from "@/data/profile";

export type Tone = "paper" | "dark";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[88rem] px-5 md:px-10 ${className}`}>{children}</div>;
}

/** A paper sheet lying on the desk, inset like the engineering site's hero. */
export function Sheet({
  id,
  children,
  className = "",
  label,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  return (
    <section
      id={id}
      aria-label={label}
      className="on-paper relative scroll-mt-24"
      style={{ padding: "var(--page-inset)", paddingBottom: 0 }}
    >
      <div className={`sheet ${className}`}>{children}</div>
    </section>
  );
}

/** Content laid straight on the dark desk. */
export function Desk({
  id,
  children,
  className = "",
  label,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  return (
    <section id={id} aria-label={label} className={`relative scroll-mt-24 ${className}`}>
      {children}
    </section>
  );
}

export function Head({
  index,
  eyebrow,
  title,
  accent,
  lead,
  tone = "paper",
  action,
  className = "",
}: {
  index: string;
  eyebrow: string;
  title: string;
  accent?: string;
  lead?: ReactNode;
  tone?: Tone;
  action?: ReactNode;
  className?: string;
}) {
  const paper = tone === "paper";
  return (
    <div className={`flex flex-col gap-6 md:gap-7 ${className}`}>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={viewportSoft}
        transition={{ duration: 0.8, ease: EASE }}
        className="flex items-center gap-4"
      >
        <span className={`label ${paper ? "text-brick" : "text-flame"}`}>{index}</span>
        <span className={`h-px w-10 ${paper ? "bg-brick/40" : "bg-flame/40"}`} />
        <span className={`label ${paper ? "text-graphite" : "text-dust"}`}>{eyebrow}</span>
      </motion.div>

      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2 className={`display max-w-[18ch] text-[clamp(2.3rem,1.2rem+4.4vw,5rem)] ${paper ? "text-press" : "text-bone"}`}>
          <RevealText text={title} stagger={0.07} />
          {accent && (
            <RevealText
              text={accent}
              delay={0.1}
              lineClassName={`accent font-normal tracking-[-0.02em] ${paper ? "text-brick" : "text-glow"}`}
            />
          )}
        </h2>
        {action && <div className="shrink-0 md:pb-2">{action}</div>}
      </div>

      {lead && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportSoft}
          transition={{ duration: 0.95, ease: EASE, delay: 0.12 }}
          className={`body-lg max-w-[60ch] ${paper ? "text-press-2" : "text-linen"}`}
        >
          {lead}
        </motion.div>
      )}
    </div>
  );
}

/**
 * An editor's note marking something you still have to supply.
 * Disappears everywhere when SHOW_PLACEHOLDERS is false.
 */
export function Todo({
  children,
  tone = "paper",
  label = "To add",
  className = "",
}: {
  children: ReactNode;
  tone?: Tone;
  label?: string;
  className?: string;
}) {
  if (!SHOW_PLACEHOLDERS) return null;
  const paper = tone === "paper";
  return (
    <div
      className={`flex gap-3 rounded-lg border border-dashed px-4 py-3 text-[0.84rem] leading-[1.55] ${
        paper
          ? "border-brick/45 bg-paper-2/60 text-graphite"
          : "border-flame/35 bg-bone/[0.03] text-dust"
      } ${className}`}
    >
      <PencilIcon className={`mt-[3px] h-3.5 w-3.5 shrink-0 ${paper ? "text-brick" : "text-flame"}`} />
      <p>
        <span className={`label-sm mr-2 ${paper ? "text-brick" : "text-flame"}`}>{label}</span>
        {children}
      </p>
    </div>
  );
}

export function PencilIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
      <path
        d="M10.8 2.2l3 3L5.6 13.4 2 14l.6-3.6 8.2-8.2zM9.4 3.6l3 3"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Small pill. */
export function Chip({ children, tone = "paper" }: { children: ReactNode; tone?: Tone }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1.5 text-[0.78rem] tracking-tight ${
        tone === "paper" ? "border-press/15 text-press-2" : "border-bone/12 text-bone/75"
      }`}
    >
      {children}
    </span>
  );
}

/** Four corner brackets, as in a camera viewfinder. */
export function Brackets({ className = "", size = 18 }: { className?: string; size?: number }) {
  const s = { width: size, height: size };
  const c = "absolute border-current";
  return (
    <span aria-hidden className={`pointer-events-none absolute inset-3 md:inset-4 ${className}`}>
      <span className={`${c} left-0 top-0 border-l-[1.5px] border-t-[1.5px]`} style={s} />
      <span className={`${c} right-0 top-0 border-r-[1.5px] border-t-[1.5px]`} style={s} />
      <span className={`${c} bottom-0 left-0 border-b-[1.5px] border-l-[1.5px]`} style={s} />
      <span className={`${c} bottom-0 right-0 border-b-[1.5px] border-r-[1.5px]`} style={s} />
    </span>
  );
}

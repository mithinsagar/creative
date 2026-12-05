"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { profile } from "@/data/profile";
import { visibleNav as navItems } from "@/data/sections";
import { EASE, EASE_IN_OUT } from "@/lib/motion";
import { useScrollLock } from "@/lib/hooks";
import { asset } from "@/lib/base";
import MagneticButton from "@/components/ui/MagneticButton";
import { Arrow } from "@/components/ui/ArrowLink";
import Grain from "./Grain";

function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (!enabled) return;
    const els = navItems
      .map((n) => document.getElementById(n.id))
      .filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-42% 0px -52% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [enabled]);
  return active;
}

function SectionLink({
  id,
  home,
  className,
  children,
  onClick,
}: {
  id: string;
  home: boolean;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  if (home)
    return (
      <a href={`#${id}`} className={className} onClick={onClick}>
        {children}
      </a>
    );
  return (
    <Link href={`/#${id}`} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}

export default function Nav({ home = true }: { home?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 28));
  const active = useActiveSection(home);

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: EASE, delay: 0.25 }}
        className="pointer-events-none fixed inset-x-0 top-0 z-[100]"
        style={{ padding: "var(--page-inset)" }}
      >
        <div
          className={`pointer-events-auto relative mx-auto flex h-14 items-center justify-between rounded-full pl-5 pr-2 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:h-16 md:pl-7 md:pr-2.5 ${
            scrolled
              ? "glass shadow-[0_18px_60px_-30px_rgba(0,0,0,0.9)]"
              : "glass md:bg-transparent md:backdrop-blur-none md:border-transparent"
          } ${!scrolled ? "md:[&_.navtext]:text-press md:[&_.navtext-dim]:text-press/75" : ""}`}
        >
          <Link href="/" className="group relative z-10 flex items-center gap-2.5" aria-label="Mithin Sagar, creative portfolio home">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 rounded-full bg-ember opacity-70 blur-[3px] transition-opacity duration-500 group-hover:opacity-100" />
              <span className="relative h-2 w-2 rounded-full bg-ember" />
            </span>
            <span className="navtext text-[0.98rem] font-semibold tracking-[-0.03em] text-bone transition-colors duration-500">
              {profile.display}
            </span>
            <span className="navtext-dim label-sm hidden text-bone/50 transition-colors duration-500 xs:inline">
              Creative
            </span>
          </Link>

          <nav aria-label="Sections" className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 lg:flex">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <SectionLink
                  key={item.id}
                  id={item.id}
                  home={home}
                  className={`navtext relative rounded-full px-3 py-2 text-[0.82rem] font-medium tracking-[-0.01em] transition-colors duration-300 xl:px-3.5 ${
                    isActive ? "text-bone" : "navtext-dim text-bone/60 hover:text-bone"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-3 -bottom-0.5 h-px bg-ember"
                      transition={{ duration: 0.5, ease: EASE }}
                    />
                  )}
                </SectionLink>
              );
            })}
          </nav>

          <div className="relative z-10 flex items-center gap-1.5 md:gap-2">
            <a
              href={asset(profile.resume)}
              target="_blank"
              rel="noopener noreferrer"
              className="navtext-dim hidden items-center gap-1.5 px-3 text-[0.84rem] font-medium tracking-[-0.01em] text-bone/65 transition-colors duration-300 hover:text-bone sm:flex"
            >
              <span className="link-underline">Résumé</span>
              <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" aria-hidden>
                <path d="M3 9L9 3M9 3H4.2M9 3v4.8" stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>

            <MagneticButton strength={0.22} className="hidden sm:block">
              <a
                href={`mailto:${profile.email}`}
                data-cursor="Write"
                className="group relative flex h-11 items-center gap-3 overflow-hidden rounded-full bg-ember pl-5 pr-1.5 text-[0.86rem] font-semibold tracking-[-0.015em] text-void transition-colors duration-500"
              >
                <span aria-hidden className="absolute inset-0 origin-left scale-x-0 bg-bone transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
                <span className="relative">Email me</span>
                <span className="relative grid h-8 w-8 place-items-center overflow-hidden rounded-full bg-void text-bone">
                  <Arrow className="absolute h-3.5 w-3.5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-6" />
                  <Arrow className="absolute h-3.5 w-3.5 -translate-x-6 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0" />
                </span>
              </a>
            </MagneticButton>

            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="section-menu"
              className="navtext grid h-11 w-11 place-items-center rounded-full border border-bone/15 text-bone transition-colors duration-300 hover:border-ember/60 hover:text-ember lg:hidden"
            >
              <span className="flex flex-col gap-[5px]">
                <span className="block h-px w-4 bg-current" />
                <span className="block h-px w-4 bg-current" />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <MenuSheet open={open} onClose={() => setOpen(false)} home={home} />
    </>
  );
}

function MenuSheet({ open, onClose, home }: { open: boolean; onClose: () => void; home: boolean }) {
  useScrollLock(open);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const t = window.setTimeout(() => closeRef.current?.focus(), 80);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      prev?.focus?.();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="section-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Sections"
          className="fixed inset-0 z-[105] lg:hidden"
          initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.6, ease: EASE_IN_OUT }}
        >
          <div className="absolute inset-0 bg-ink" />
          <div
            className="absolute inset-0"
            style={{ background: "radial-gradient(90% 60% at 50% 105%, rgba(196,60,12,0.5), transparent 70%)" }}
          />
          <Grain />
          <div className="relative flex h-full flex-col justify-between px-6 pb-10 pt-6">
            <div className="flex items-center justify-between">
              <span className="label text-dust">Sections</span>
              <button
                ref={closeRef}
                onClick={onClose}
                aria-label="Close menu"
                className="grid h-11 w-11 place-items-center rounded-full border border-bone/15 text-bone transition-colors hover:border-ember/60 hover:text-ember"
              >
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden>
                  <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <nav className="flex min-h-0 flex-1 flex-col justify-center gap-1 overflow-y-auto py-6">
              {navItems.map((item, i) => (
                <div key={item.id} className="overflow-hidden">
                  <motion.div
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.7, ease: EASE, delay: 0.12 + i * 0.045 }}
                  >
                    <SectionLink id={item.id} home={home} onClick={onClose} className="group flex items-baseline gap-3 py-1">
                      <span className="label-sm w-6 shrink-0 text-flame/70">{String(i + 1).padStart(2, "0")}</span>
                      <span className="display text-[clamp(1.7rem,8vw,2.4rem)] text-bone transition-colors duration-300 group-hover:text-flame">
                        {item.label}
                      </span>
                    </SectionLink>
                  </motion.div>
                </div>
              ))}
            </nav>

            <div className="flex flex-col gap-4 border-t border-bone/10 pt-6">
              <a href={`mailto:${profile.email}`} className="text-[0.95rem] tracking-tight text-bone/85">
                {profile.email}
              </a>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <a href={asset(profile.resume)} target="_blank" rel="noopener noreferrer" className="label-sm text-dust hover:text-flame">
                  Résumé
                </a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="label-sm text-dust hover:text-flame">
                  LinkedIn
                </a>
                <a href={profile.instagram} target="_blank" rel="noopener noreferrer" className="label-sm text-dust hover:text-flame">
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

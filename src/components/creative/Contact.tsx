"use client";

import { motion } from "motion/react";
import { profile } from "@/data/profile";
import { asset } from "@/lib/base";
import { EASE, viewportSoft } from "@/lib/motion";
import RevealText from "@/components/ui/RevealText";
import MagneticButton from "@/components/ui/MagneticButton";
import { Arrow } from "@/components/ui/ArrowLink";
import Grain from "@/components/chrome/Grain";
import Embers from "@/components/chrome/Embers";
import { Container } from "./primitives";

export default function Contact() {
  const links = [
    { l: "Résumé (PDF)", h: asset(profile.resume) },
    { l: "LinkedIn", h: profile.linkedin },
    { l: `Instagram ${profile.instagramHandle}`, h: profile.instagram },
    { l: "Engineering portfolio", h: profile.engineering },
  ];

  return (
    <section id="contact" aria-label="Contact" className="relative scroll-mt-24" style={{ padding: "var(--page-inset)" }}>
      <div className="relative overflow-hidden py-24 md:py-32" style={{ borderRadius: "var(--page-radius)" }}>
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(95% 110% at 50% 118%, #ff6a22 0%, #d13c09 22%, #8a1a05 42%, #34090300 74%), linear-gradient(180deg, #090503 0%, #0d0604 100%)",
          }}
        />
        <Embers density={0.7} />
        <Grain />

        <Container className="relative flex flex-col items-center gap-10 text-center">
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-flame/40" />
            <span className="label text-bone/65">Contact</span>
            <span className="h-px w-10 bg-flame/40" />
          </div>

          <h2 className="display text-[clamp(2.5rem,1.2rem+5.6vw,6.6rem)] text-bone">
            <RevealText text="Send me a brief." stagger={0.06} />
            <RevealText text="I’ll send a draft." delay={0.12} lineClassName="accent font-normal tracking-[-0.02em] text-glow" />
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportSoft}
            transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
            className="max-w-[46ch] text-[1rem] leading-[1.65] text-bone/75 md:text-[1.06rem]"
          >
            Open to content and brand roles and internships. Graduating {profile.graduating}. Based in {profile.location}.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportSoft}
            transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
            className="flex flex-col items-center gap-8"
          >
            <MagneticButton strength={0.3}>
              <a
                href={`mailto:${profile.email}`}
                data-cursor="Write"
                className="group relative flex h-14 items-center gap-4 overflow-hidden rounded-full bg-bone pl-7 pr-2 text-[0.95rem] font-semibold tracking-[-0.02em] text-ink transition-colors duration-500 hover:text-bone md:h-16 md:pl-9 md:text-[1.02rem]"
              >
                <span aria-hidden className="absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-blood via-rust to-ember transition-transform duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
                <span className="relative">{profile.email}</span>
                <span className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-full bg-ember text-bone transition-colors duration-500 group-hover:bg-bone group-hover:text-ink md:h-12 md:w-12">
                  <Arrow className="absolute h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-8" />
                  <Arrow className="absolute h-4 w-4 -translate-x-8 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0" />
                </span>
              </a>
            </MagneticButton>

            <a href={profile.phoneHref} className="label text-bone/70 transition-colors hover:text-flame">
              {profile.phone}
            </a>

            <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
              {links.map((s) => (
                <li key={s.l}>
                  <a href={s.h} target="_blank" rel="noopener noreferrer" className="label text-bone/60 transition-colors duration-300 hover:text-flame">
                    {s.l}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </Container>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative">
      <Container className="flex flex-col gap-3 border-t border-bone/[0.07] py-7 text-mute sm:flex-row sm:items-center sm:justify-between">
        <span className="label-sm">© {new Date().getFullYear()} {profile.name}</span>
        <span className="label-sm">
          Content and creative portfolio ·{" "}
          <a href={profile.engineering} className="link-underline text-dust hover:text-bone">
            Engineering portfolio
          </a>
        </span>
      </Container>
    </footer>
  );
}

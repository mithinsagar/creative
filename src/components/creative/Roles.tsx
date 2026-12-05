"use client";

import { motion } from "motion/react";
import { roles } from "@/data/profile";
import { EASE, viewportSoft } from "@/lib/motion";
import { Container, Desk } from "./primitives";

/** The credits roll: three roles, titles exactly as on the résumé. */
export default function Roles() {
  return (
    <Desk label="Roles" className="py-16 md:py-20">
      <Container>
        <div className="mb-8 flex items-center gap-4 md:mb-10">
          <span className="h-1.5 w-1.5 rounded-full bg-ember" />
          <span className="label text-dust">On the team</span>
        </div>
        <ol className="grid gap-px overflow-hidden rounded-2xl border border-bone/[0.08] bg-bone/[0.07] md:grid-cols-3">
          {roles.map((r, i) => (
            <motion.li
              key={r.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportSoft}
              transition={{ duration: 0.85, ease: EASE, delay: i * 0.08 }}
              className="group flex flex-col gap-4 bg-ink p-6 transition-colors duration-500 hover:bg-ash md:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="label-sm text-flame">{r.n}</span>
                <span className="label-sm rounded-full border border-flame/30 px-2.5 py-1 text-flame">{r.period}</span>
              </div>
              <h3 className="text-[1.15rem] font-semibold leading-[1.2] tracking-[-0.025em] text-bone md:text-[1.25rem]">
                {r.title}
              </h3>
              <p className="text-[0.88rem] text-linen">{r.org}</p>
              <p className="mt-auto border-t border-bone/10 pt-4 text-[0.82rem] leading-relaxed text-dust">{r.detail}</p>
            </motion.li>
          ))}
        </ol>
      </Container>
    </Desk>
  );
}

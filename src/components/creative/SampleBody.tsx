import type { Block, Check } from "@/data/writing";

/** Renders a writing sample's blocks on paper. Server-safe. */
export default function SampleBody({ blocks, size = "md" }: { blocks: Block[]; size?: "md" | "lg" }) {
  const p = size === "lg" ? "text-[1.06rem] leading-[1.78]" : "text-[0.98rem] leading-[1.72]";
  return (
    <div className="flex flex-col gap-5">
      {blocks.map((b, i) => {
        switch (b.t) {
          case "p":
            return (
              <p key={i} className={`${p} text-press-2`}>
                {b.text}
              </p>
            );
          case "h":
            return (
              <h3 key={i} className="pt-3 text-[1.2rem] font-semibold tracking-[-0.025em] text-press md:text-[1.3rem]">
                {b.text}
              </h3>
            );
          case "spec":
            return (
              <p key={i} className={`${p} text-press-2`}>
                <strong className="font-semibold text-press">{b.label}</strong> {b.text}
              </p>
            );
          case "list":
            return (
              <ul key={i} className="flex flex-col gap-2.5">
                {b.items.map((it) => (
                  <li key={it} className={`flex gap-3 ${p} text-press-2`}>
                    <span aria-hidden className="mt-[0.75em] h-px w-3 shrink-0 bg-brick" />
                    {it}
                  </li>
                ))}
              </ul>
            );
          case "note":
            return (
              <p key={i} className="border-l-2 border-brick/60 pl-4 text-[0.88rem] italic leading-relaxed text-graphite">
                {b.text}
              </p>
            );
          case "kv":
            return (
              <dl key={i} className="overflow-hidden rounded-xl border bg-sheet">
                {b.rows.map(([k, v]) => (
                  <div key={k} className="grid gap-1 border-t px-4 py-3 first:border-t-0 sm:grid-cols-[10rem_1fr] sm:gap-5">
                    <dt className="label-sm pt-[3px] text-brick">{k}</dt>
                    <dd className="text-[0.92rem] leading-relaxed text-press">{v}</dd>
                  </div>
                ))}
              </dl>
            );
          case "outline":
            return (
              <ol key={i} className="flex flex-col gap-4">
                {b.items.map((it) => (
                  <li key={it.h} className="rounded-xl border bg-sheet/70 px-4 py-4 md:px-5">
                    <h4 className="text-[1rem] font-semibold tracking-tight text-press">{it.h}</h4>
                    <ul className="mt-2 flex flex-col gap-1.5">
                      {it.points.map((pt) => (
                        <li key={pt} className="flex gap-3 text-[0.9rem] leading-relaxed text-press-2">
                          <span aria-hidden className="mt-[0.7em] h-px w-2.5 shrink-0 bg-brick" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            );
          case "script":
            return (
              <div key={i} className="overflow-hidden rounded-xl border bg-sheet">
                <div className="hidden grid-cols-[5.5rem_1.3fr_1fr_1fr] gap-4 border-b bg-paper-2/70 px-4 py-2.5 md:grid">
                  {["Time", "Shot", "On screen", "Voice-over"].map((h) => (
                    <span key={h} className="label-sm text-brick">
                      {h}
                    </span>
                  ))}
                </div>
                <ol>
                  {b.rows.map((r) => (
                    <li key={r.time} className="grid gap-2 border-t px-4 py-4 first:border-t-0 md:grid-cols-[5.5rem_1.3fr_1fr_1fr] md:gap-4">
                      <span className="font-mono text-[0.78rem] text-brick">{r.time}</span>
                      <span className="text-[0.88rem] leading-relaxed text-press-2">
                        <span className="label-sm mr-2 text-graphite md:hidden">Shot</span>
                        {r.shot}
                      </span>
                      <span className="text-[0.88rem] font-semibold leading-relaxed text-press">
                        <span className="label-sm mr-2 font-normal text-graphite md:hidden">On screen</span>
                        {r.onScreen}
                      </span>
                      <span className="accent text-[1.02rem] leading-snug text-press-2">
                        <span className="label-sm mr-2 not-italic text-graphite md:hidden">VO</span>
                        {r.vo}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            );
          case "slides":
            return (
              <ol key={i} className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4">
                {b.slides.map((s, si) => {
                  const tone =
                    si === 0
                      ? "bg-press text-bone"
                      : si === b.slides.length - 1
                        ? "bg-ember text-void"
                        : "bg-sheet text-press border";
                  return (
                    <li key={s.n} className={`flex aspect-[4/5] flex-col justify-between rounded-lg p-4 ${tone}`}>
                      <span className="label-sm opacity-75">
                        {s.n} / {b.slides.length}
                      </span>
                      <div className="flex flex-col gap-2">
                        <span className={`display ${si === 0 ? "text-[1.7rem]" : "text-[1.2rem]"} leading-[1]`}>{s.head}</span>
                        {s.body && <span className="text-[0.82rem] leading-snug opacity-85">{s.body}</span>}
                      </div>
                    </li>
                  );
                })}
              </ol>
            );
        }
      })}
    </div>
  );
}

const statusStyle: Record<Check["status"], { label: string; cls: string }> = {
  verified: { label: "Verified", cls: "bg-press text-bone" },
  calculated: { label: "Calculated", cls: "bg-paper-2 text-press border" },
  query: { label: "Query", cls: "bg-ember text-void" },
  omitted: { label: "Left out", cls: "border border-dashed border-press/40 text-press-2" },
};

export function FactLog({ checks, checked }: { checks: Check[]; checked: string }) {
  return (
    <div className="overflow-hidden rounded-xl border bg-sheet">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-paper-2/70 px-4 py-3">
        <span className="label-sm text-brick">Fact-check log</span>
        <span className="label-sm text-graphite">Checked {checked}</span>
      </div>
      <ul>
        {checks.map((c) => {
          const s = statusStyle[c.status];
          return (
            <li key={c.claim} className="grid gap-2 border-t px-4 py-3.5 first:border-t-0 md:grid-cols-[6.5rem_1fr_1fr] md:gap-5">
              <span className={`label-sm h-fit w-fit rounded-full px-2.5 py-1 text-[0.6rem] ${s.cls}`}>{s.label}</span>
              <div className="flex flex-col gap-1">
                <span className="text-[0.9rem] font-medium leading-snug text-press">{c.claim}</span>
                {c.note && <span className="text-[0.82rem] leading-relaxed text-graphite">{c.note}</span>}
              </div>
              <span className="text-[0.84rem] leading-snug text-press-2">
                {c.href ? (
                  <a href={c.href} target="_blank" rel="noopener noreferrer" className="link-underline text-brick">
                    {c.source}
                  </a>
                ) : (
                  c.source
                )}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/chrome/Nav";
import SampleBody, { FactLog } from "@/components/creative/SampleBody";
import { SpecStamp } from "@/components/creative/WritingDesk";
import { Footer } from "@/components/creative/Contact";
import { Arrow } from "@/components/ui/ArrowLink";
import { samples, specDisclaimer, wordCount } from "@/data/writing";
import { SITE_URL } from "@/lib/base";

export const dynamicParams = false;

export function generateStaticParams() {
  return samples.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = samples.find((x) => x.slug === slug);
  if (!s) return {};
  return {
    title: `${s.title} (spec sample)`,
    description: s.dek,
    alternates: { canonical: `${SITE_URL}/writing/${s.slug}/` },
  };
}

export default async function SamplePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = samples.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const s = samples[i];
  const next = samples[(i + 1) % samples.length];
  const words = wordCount(s.blocks);

  return (
    <>
      <Nav home={false} />
      <main id="main" className="on-paper" style={{ padding: "var(--page-inset)", paddingBottom: 0 }}>
        <article className="sheet">
          <div className="mx-auto w-full max-w-[52rem] px-5 pb-20 md:px-10 md:pb-28" style={{ paddingTop: "calc(var(--nav-h) + 3rem)" }}>
            <Link href="/#writing" className="label-sm group inline-flex items-center gap-2 text-brick">
              <Arrow className="h-3 w-3 rotate-180 transition-transform duration-500 group-hover:-translate-x-0.5" />
              <span className="link-underline">All writing samples</span>
            </Link>

            <header className="mt-10 flex flex-col gap-6 border-b pb-10">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
                <span className="label text-brick">
                  {s.n} · {s.kind}
                </span>
                <SpecStamp />
              </div>
              <h1 className="display text-[clamp(2.3rem,1.4rem+3.6vw,4.4rem)] leading-[0.95] text-press">{s.title}</h1>
              <p className="accent max-w-[52ch] text-[clamp(1.2rem,1rem+0.6vw,1.5rem)] leading-snug text-press-2">{s.dek}</p>
              <dl className="flex flex-wrap gap-x-10 gap-y-4 pt-2">
                {[
                  ["Format", s.format],
                  ["For", s.forUse],
                  ["Length", `${words} words`],
                ].map(([k, v]) => (
                  <div key={k} className="flex flex-col gap-1.5">
                    <dt className="label-sm text-graphite">{k}</dt>
                    <dd className="text-[0.92rem] tracking-tight text-press">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="rounded-lg border border-dashed border-brick/45 bg-paper-2/60 px-4 py-3 text-[0.84rem] leading-relaxed text-graphite">
                {specDisclaimer}
              </p>
            </header>

            <div className="pt-10">
              <SampleBody blocks={s.blocks} size="lg" />
            </div>

            {s.process && (
              <section className="mt-12 flex flex-col gap-3">
                <h2 className="label text-brick">How I made this</h2>
                <p className="text-[0.95rem] leading-relaxed text-press-2">{s.process}</p>
              </section>
            )}

            <section className="mt-14 flex flex-col gap-4" aria-labelledby="factcheck">
              <h2 id="factcheck" className="text-[1.3rem] font-semibold tracking-[-0.025em] text-press">
                Where every figure came from
              </h2>
              <FactLog checks={s.factCheck} checked={s.checked} />
            </section>

            <nav aria-label="Next sample" className="mt-16 border-t pt-8">
              <Link href={`/writing/${next.slug}/`} className="group flex flex-col gap-2">
                <span className="label-sm text-graphite">Next sample · {next.kind}</span>
                <span className="flex items-center gap-3 text-[clamp(1.3rem,1rem+1vw,1.8rem)] font-semibold tracking-[-0.03em] text-press transition-colors group-hover:text-brick">
                  {next.title}
                  <Arrow className="h-5 w-5 shrink-0 transition-transform duration-500 group-hover:translate-x-1" />
                </span>
              </Link>
            </nav>
          </div>
        </article>
      </main>
      <div className="h-[var(--page-inset)]" />
      <Footer />
    </>
  );
}

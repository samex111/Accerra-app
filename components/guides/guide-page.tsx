import Link from "next/link";
import { ArrowLink, Block, Container, Label } from "@/components/brand/primitives";
import { InclineLab } from "@/components/guides/incline-lab";
import { LiftLab } from "@/components/guides/lift-lab";
import type { Guide } from "@/lib/guides/types";
import { site } from "@/lib/content";
import { cn } from "@/lib/utils";

const typeTone: Record<string, string> = {
  conceptual: "bg-sky",
  procedural: "bg-marigold",
  representation: "bg-lilac",
  application: "bg-rose",
};

const labs = {
  incline: {
    title: "The inclined plane",
    line: "Drag the angle. Watch the weight split in two.",
    Component: InclineLab,
  },
  lift: {
    title: "Apparent weight in a lift",
    line: "Slide the lift's acceleration. Watch what the scale reads.",
    Component: LiftLab,
  },
};

function SectionHead({ label, title, children }: { label: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="mb-10 border-t border-ink pt-6">
      <div className="max-w-3xl">
        <Label className="mb-4">{label}</Label>
        <h2 className="display text-[clamp(2.2rem,4.6vw,3.8rem)]">{title}</h2>
        {children && <div className="mt-4 leading-relaxed text-ink/75">{children}</div>}
      </div>
    </div>
  );
}

export function GuidePage({ guide }: { guide: Guide }) {
  const skillCount = guide.concepts.reduce((n, c) => n + c.skills.length, 0);
  const toc = [
    guide.laws && ["laws", "The three laws"],
    ...guide.labs.map((l) => [`lab-${l}`, labs[l].title]),
    ["map", "Concept map"],
    guide.fbdSteps && ["fbd", "Free-body diagrams"],
    ["mistakes", "Common mistakes"],
    ["pyqs", "Solved PYQs"],
    ["order", "Study order"],
    ["faq", "FAQ"],
  ].filter(Boolean) as [string, string][];

  return (
    <article>
      {/* ── Intro ───────────────────────────────────── */}
      <header id="top" className="grain relative overflow-hidden pt-24 pb-16 text-paper sm:pt-28 sm:pb-20">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-10 font-mono text-[11px] text-paper/60 uppercase">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="hover:text-paper">Aceraa</Link></li>
              <li aria-hidden>/</li>
              <li><Link href="/physics" className="hover:text-paper">JEE Physics</Link></li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-paper">{guide.title}</li>
            </ol>
          </nav>

          <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:items-end">
            <div>
              <Label className="mb-6 text-paper/70">
                JEE Physics · {guide.ncertChapter}
              </Label>
              <h1 className="display text-[clamp(2.8rem,6vw,5.4rem)] !leading-[1.02]">{guide.h1}</h1>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-paper/80">{guide.summary}</p>
            </div>

            <div className="relative">
              <Block className="-top-3 -left-3 h-1/2 w-1/2 bg-lilac" />
              <Block dither className="-right-3 -bottom-3 h-1/3 w-1/3 bg-clay" />
              <dl className="relative grid grid-cols-2 gap-px bg-paper/15 text-paper">
                {[
                  [String(guide.concepts.length), "concepts"],
                  [String(skillCount), "skills"],
                  [String(guide.mistakes.length), "common mistakes"],
                  [String(guide.questions.length), "solved PYQs"],
                ].map(([n, l]) => (
                  <div key={l} className="bg-ink-2 px-5 py-5">
                    <dd className="display text-5xl">{n}</dd>
                    <dt className="mt-1 font-mono text-[11px] text-paper/70 uppercase">{l}</dt>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <nav aria-label="On this page" className="mt-14 border-t border-paper/20 pt-6">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {toc.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} className="mono-link text-[12px] text-paper/80">{label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </header>

      <div className="grain-paper">
        <Container className="py-20 sm:py-28">
          {/* ── Laws ───────────────────────────────────── */}
          {guide.laws && (
            <section id="laws" className="scroll-mt-16">
              <SectionHead label="In NCERT's words" title="The three laws, and what they actually mean">
                Each law as {guide.ncertChapter} states it, word for word, then in plain language.
              </SectionHead>
              <div className="grid gap-px bg-line lg:grid-cols-3">
                {guide.laws.map((law) => (
                  <div key={law.name} className="flex flex-col bg-paper p-6 sm:p-8">
                    <h3 className="text-xl font-semibold tracking-tight">{law.name}</h3>
                    <blockquote className="mt-4 border-l-4 border-lilac pl-4 font-serif text-xl leading-snug italic">
                      &ldquo;{law.ncert}&rdquo;
                      <footer className="mt-2 font-mono text-[10px] text-ink/70 not-italic uppercase">{law.ncertRef}</footer>
                    </blockquote>
                    <p className="mt-5 leading-relaxed text-ink/80">{law.meaning}</p>
                    <p className="mt-auto pt-6 font-mono text-sm">{law.formula}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* ── Labs ───────────────────────────────────── */}
          {guide.labs.map((l) => {
            const lab = labs[l];
            return (
              <section key={l} id={`lab-${l}`} className="mt-24 scroll-mt-16">
                <SectionHead label="Interactive" title={lab.title}>{lab.line}</SectionHead>
                <div className="speckle bg-sand p-4 sm:p-8">
                  <lab.Component />
                </div>
              </section>
            );
          })}

          {/* ── Concept map ─────────────────────────────── */}
          <section id="map" className="mt-24 scroll-mt-16">
            <SectionHead label="Knowledge graph" title={`${guide.title}, broken into ${skillCount} skills`}>
              This is how Aceraa maps the chapter: {guide.concepts.length} concepts, each split into
              single skills, each linked to the skills it stands on. When a student is stuck, the
              gap is usually one of the skills on the right.
            </SectionHead>
            <ul className="mb-6 flex flex-wrap gap-4 font-mono text-[11px] uppercase">
              {Object.entries(typeTone).map(([t, bg]) => (
                <li key={t} className="flex items-center gap-2">
                  <span aria-hidden className={cn("size-3", bg)} />
                  {t}
                </li>
              ))}
            </ul>
            <div className="space-y-10">
              {guide.concepts.map((c, i) => (
                <div key={c.title}>
                  <h3 className="flex items-baseline gap-3 border-b border-ink pb-3 text-2xl font-semibold tracking-tight">
                    <span className="font-mono text-[11px] text-ink/70">{String(i + 1).padStart(2, "0")}</span>
                    {c.title}
                  </h3>
                  <ul>
                    {c.skills.map((s) => (
                      <li key={s.title} className="grid gap-2 border-b border-line py-3.5 sm:grid-cols-[1.2fr_1fr] sm:gap-6">
                        <span className="flex items-start gap-3">
                          <span aria-hidden className={cn("mt-1.5 size-3 shrink-0", typeTone[s.type])} />
                          <span>
                            {s.title}
                            <span className="sr-only"> ({s.type})</span>
                          </span>
                        </span>
                        <span className="text-sm text-ink/70">
                          {s.needs?.length ? (
                            <>
                              <span className="font-mono text-[10px] uppercase">Stands on: </span>
                              {s.needs.join(" · ")}
                            </>
                          ) : (
                            <span className="font-mono text-[10px] uppercase">A starting point</span>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* ── FBD ────────────────────────────────────── */}
          {guide.fbdSteps && (
            <section id="fbd" className="mt-24 scroll-mt-16">
              <SectionHead label="The core skill" title="How to draw a free-body diagram, every time">
                Six steps. Most wrong answers in this chapter break one of them.
              </SectionHead>
              <ol className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
                {guide.fbdSteps.map((st, i) => (
                  <li key={st.title} className="bg-paper p-6">
                    <span className="display text-4xl text-ink/60">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-2 text-lg font-semibold">{st.title}</h3>
                    <p className="mt-2 leading-relaxed text-ink/75">{st.body}</p>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* ── Mistakes ───────────────────────────────── */}
          <section id="mistakes" className="mt-24 scroll-mt-16">
            <SectionHead label="Misconceptions" title={`${guide.mistakes.length} mistakes students make in ${guide.title}`}>
              These are the misconceptions Aceraa checks for when a student gets a question wrong
              in this chapter. Each has a reason it feels right, a fix, and a quick check.
            </SectionHead>
            <ol className="space-y-px bg-line">
              {guide.mistakes.map((m, i) => (
                <li key={m.title} className="grid gap-4 bg-paper p-6 sm:p-8 lg:grid-cols-[1fr_1.6fr] lg:gap-10">
                  <h3 className="flex items-baseline gap-3 text-xl font-semibold tracking-tight">
                    <span className="font-mono text-[11px] text-ink/70">{String(i + 1).padStart(2, "0")}</span>
                    {m.title}
                  </h3>
                  <div className="space-y-3 leading-relaxed">
                    <p className="text-ink/75"><strong className="font-medium text-ink">Why it feels right. </strong>{m.why}</p>
                    <p className="text-ink/75"><strong className="font-medium text-ink">The fix. </strong>{m.fix}</p>
                    <p className="border-l-4 border-marigold pl-3 text-ink/75"><strong className="font-medium text-ink">Quick check. </strong>{m.check}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* ── PYQs ───────────────────────────────────── */}
          <section id="pyqs" className="mt-24 scroll-mt-16">
            <SectionHead label="Previous year questions" title={`${guide.title} JEE Main PYQs, solved`}>
              Try each one first. Open a hint only if you are stuck, then the solution.
            </SectionHead>
            <ol className="space-y-6">
              {guide.questions.map((q, i) => (
                <li key={i} className="border border-line bg-paper p-6 sm:p-8">
                  <p className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-ink/70 uppercase">
                    <span>Q{i + 1}</span>
                    <span>{q.source}</span>
                    <span className="normal-case">{q.skills.join(" · ")}</span>
                  </p>
                  <p className="mt-4 text-lg leading-relaxed">{q.body}</p>
                  {q.options && (
                    <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                      {q.options.map((o) => (
                        <li key={o.label} className="flex gap-3 border border-line px-4 py-2.5">
                          <span className="font-mono text-sm">({o.label})</span>
                          <span>{o.body}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-5 space-y-2">
                    {q.hints.map((h, j) => (
                      <details key={j} className="group border-t border-line pt-2">
                        <summary className="cursor-pointer font-mono text-[12px] uppercase">Hint {j + 1}</summary>
                        <p className="mt-2 text-ink/80">{h}</p>
                      </details>
                    ))}
                    <details className="border-t border-line pt-2">
                      <summary className="cursor-pointer font-mono text-[12px] uppercase">Answer and solution</summary>
                      <p className="mt-2 font-medium">
                        Answer:{" "}
                        {q.answer ?? q.options?.filter((o) => o.correct).map((o) => `(${o.label}) ${o.body}`).join(", ")}
                      </p>
                      <p className="mt-2 leading-relaxed text-ink/80">{q.solution}</p>
                    </details>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* ── Study order ────────────────────────────── */}
          <section id="order" className="mt-24 scroll-mt-16">
            <SectionHead label="Study path" title={`How to study ${guide.title}, in order`}>
              Each step uses only what came before it, following the prerequisites in the concept map.
            </SectionHead>
            <ol className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {guide.studyOrder.map((s, i) => (
                <li key={s} className="flex items-baseline gap-4 border-b border-line py-3">
                  <span className="w-6 font-mono text-[11px] text-ink/70">{String(i + 1).padStart(2, "0")}</span>
                  {s}
                </li>
              ))}
            </ol>
          </section>

          {/* ── FAQ ────────────────────────────────────── */}
          <section id="faq" className="mt-24 scroll-mt-16">
            <SectionHead label="Questions" title={`${guide.title}: straight answers`} />
            <div className="border-t border-ink">
              {guide.faq.map((f) => (
                <div key={f.q} className="border-b border-line py-5">
                  <h3 className="text-lg font-medium tracking-tight sm:text-xl">{f.q}</h3>
                  <p className="mt-2 max-w-3xl leading-relaxed text-ink/75">{f.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ── CTA ────────────────────────────────────── */}
          <section className="speckle mt-24 bg-paper-2 px-6 py-12 sm:px-12 sm:py-16">
            <Label className="mb-5">Practise it with Aceraa</Label>
            <h2 className="display max-w-3xl text-[clamp(2.2rem,4.4vw,3.6rem)]">
              Find out which of these {skillCount} skills is holding you back.
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-ink/75">
              Aceraa gives you {guide.title} PYQs, works out why you got one wrong, teaches that
              one skill and re-tests it days later. It is in a private beta for JEE students.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ArrowLink href={site.joinUrl} size="lg">Join the beta</ArrowLink>
              <ArrowLink href="/physics" variant="outline" size="lg">All Physics chapters</ArrowLink>
            </div>
          </section>

          <p className="mt-10 font-mono text-[11px] text-ink/70 uppercase">
            Written by the Aceraa team from Aceraa&apos;s knowledge graph · Updated{" "}
            <time dateTime={guide.modified}>
              {new Date(guide.modified).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
            </time>
          </p>
        </Container>
      </div>
    </article>
  );
}

import Link from "next/link";
import type { Metadata } from "next";

import { ArrowLink, Block, Container, Frame } from "@/components/brand/primitives";
import { SiteFooter } from "@/components/landing/closing";
import { SiteHeader } from "@/components/landing/site-header";
import { CopyCitation } from "@/components/research/copy-citation";
import { GraphFigure } from "@/components/research/graph-figure";
import { img } from "@/lib/images";
import {
  author,
  bibtex,
  contributions,
  facts,
  limits,
  paper,
  references,
  rules,
  searchResults,
  stateLabel,
  stateSwatch,
  states,
  subjects,
} from "@/lib/research";
import { researchJsonLd, shareImage } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: { absolute: paper.seoTitle },
  description: paper.description,
  authors: [{ name: author.name }],
  alternates: { canonical: paper.path },
  openGraph: {
    ...shareImage.openGraph,
    type: "article",
    url: paper.path,
    title: paper.title,
    description: paper.description,
    publishedTime: paper.published,
    authors: [author.name],
  },
  twitter: { ...shareImage.twitter, title: paper.title, description: paper.description },
};

const toc = [
  ["example", "One topic, traced"],
  ["method", "How it works"],
  ["results", "Results"],
  ["limits", "Limits"],
  ["vision", "Beyond JEE"],
  ["contribution", "Contribution"],
  ["references", "References"],
];

const published = new Date(paper.published).toLocaleDateString("en-IN", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const h2 = "display text-[clamp(2.4rem,4.8vw,4rem)] !leading-[1.08]";
const mail = `mailto:${author.email}`;

/* A part of the method: name on the left, the explanation on the right. */
function Part({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-5 border-t border-ink py-10 sm:py-14 lg:grid-cols-[1fr_1.9fr] lg:gap-14">
      <h3 className="text-2xl leading-snug font-semibold tracking-tight sm:text-[28px]">{title}</h3>
      <div className="max-w-[68ch] space-y-5 text-[17px] leading-relaxed text-ink/85">{children}</div>
    </div>
  );
}

function Formula({ children, note }: { children: React.ReactNode; note: string }) {
  return (
    <div className="border-l-4 border-lilac bg-paper-2/60 px-5 py-4">
      <p className="font-[Cambria_Math,Cambria,STIX_Two_Math,Georgia,serif] text-[19px] text-ink sm:text-[21px]">{children}</p>
      <p className="mt-2 text-[14px] leading-relaxed text-ink/70">{note}</p>
    </div>
  );
}

export default function ResearchPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: researchJsonLd() }} />
      <SiteHeader />
      <main>
        <article>
          {/* ── Title ─────────────────────────────────── */}
          <header id="top" className="grain overflow-hidden pt-24 pb-14 text-paper sm:pt-28 sm:pb-20">
            <Container>
              <nav aria-label="Breadcrumb" className="mb-10 font-mono text-[11px] text-paper/60 uppercase">
                <ol className="flex items-center gap-2">
                  <li><Link href="/" className="hover:text-paper">Aceraa</Link></li>
                  <li aria-hidden>/</li>
                  <li aria-current="page" className="text-paper">Research</li>
                </ol>
              </nav>

              <div className="grid gap-12 lg:grid-cols-[1.55fr_1fr] lg:items-end lg:gap-16">
                <div>
                  <h1 className="display text-[clamp(2.8rem,6.2vw,5.6rem)] !leading-[1.02]">{paper.title}</h1>
                  <address className="mt-9 not-italic">
                    <p className="text-xl font-medium">{author.name}</p>
                    <p className="mt-1 text-paper/70">{author.role}</p>
                    <a href={mail} className="mt-1 inline-block underline decoration-paper/40 underline-offset-4 hover:decoration-lilac">
                      {author.email}
                    </a>
                  </address>
                </div>
                <div className="relative mr-3 mb-3 h-56 sm:h-72 lg:h-80">
                  <Block className="-top-3 -right-3 h-2/3 w-1/2 bg-lilac" />
                  <Block dither className="-bottom-8 left-[12%] h-12 w-1/2 rotate-180 bg-clay" />
                  <Frame
                    src={img.research}
                    alt="Stars joined by lines, like a graph, above a hill at night"
                    sizes="(min-width: 1024px) 420px, 90vw"
                    preload
                    className="absolute inset-0"
                  />
                </div>
              </div>

              <dl className="mt-14 grid gap-x-10 gap-y-5 border-t border-paper/25 pt-6 text-[15px] sm:grid-cols-[auto_1fr]">
                <div>
                  <dt className="text-[13px] text-paper/60">Published</dt>
                  <dd className="mt-1"><time dateTime={paper.published}>{published}</time></dd>
                </div>
                <div>
                  <dt className="text-[13px] text-paper/60">Research areas</dt>
                  <dd className="mt-1">{paper.areas.join(", ")}</dd>
                </div>
              </dl>
            </Container>
          </header>

          {/* ── Abstract ──────────────────────────────── */}
          <section aria-labelledby="abstract" className="grain-paper py-16 sm:py-24">
            <Container>
              <div className="grid gap-12 lg:grid-cols-[2.2fr_1fr] lg:gap-20">
                <div>
                  <h2 id="abstract" className="text-2xl font-semibold tracking-tight">Abstract</h2>
                  <div className="mt-5 max-w-[66ch] space-y-5 text-[18px] leading-relaxed text-ink/85 sm:text-[19px]">
                    {paper.abstract.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>
                <nav aria-label="On this page" className="lg:pt-1">
                  <p className="font-medium">On this page</p>
                  <ul className="mt-4 border-t border-line">
                    {toc.map(([id, label]) => (
                      <li key={id} className="border-b border-line">
                        <a href={`#${id}`} className="block py-2.5 text-[15px] text-ink/80 underline-offset-4 hover:text-ink hover:underline">
                          {label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>

              <dl className="mt-16 grid gap-x-8 gap-y-8 border-t border-ink pt-8 sm:grid-cols-2 lg:grid-cols-4">
                {facts.map((f) => (
                  <div key={f.label} className="flex flex-col-reverse justify-end">
                    <dt className="mt-4 max-w-[24ch] text-[15px] leading-snug text-ink/75">{f.label}</dt>
                    <dd className="display text-[clamp(2.8rem,4.6vw,4rem)]">{f.n}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-8 text-[14px] text-ink/65">Counted from the graph and its sources on {published}.</p>
            </Container>
          </section>

          {/* ── Worked example ────────────────────────── */}
          <section id="example" className="grain scroll-mt-12 py-20 text-paper sm:py-28">
            <Container>
              <div className="mb-12 max-w-3xl">
                <h2 className={h2}>One topic, traced from question to answer</h2>
                <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-paper/75">
                  A student is stuck on torque. Follow the five steps to see how the topic, the
                  graph, the student and the sources come together.
                </p>
              </div>
              <GraphFigure />
            </Container>
          </section>

          {/* ── Method ────────────────────────────────── */}
          <section id="method" className="grain-paper scroll-mt-12 pt-20 pb-10 sm:pt-28 sm:pb-14">
            <Container>
              <h2 className={cn(h2, "mb-12 max-w-3xl")}>How it works</h2>

              <Part title="The knowledge graph: what there is to learn">
                <p>
                  A chapter is too large to teach from. The graph splits each one into single
                  skills, small enough to test with one question, such as &ldquo;resolve a vector
                  into perpendicular components&rdquo;. Every skill carries its NCERT source, the
                  names students use for it, and links to the skills it depends on.
                </p>
                <p>
                  Those links often leave the chapter. Of the 2,068 links to a required skill, 918
                  cross from one chapter into another. A student who is stuck in Rotational Motion
                  may have a gap in Vectors, and a chapter-wise score would not show it.
                </p>
              </Part>

              <Part title="The student map: what one student has shown">
                <p>
                  The student map uses the same skills as the graph. When a student answers a
                  question, only the skills that question tests can move. Each skill then has one
                  of five states:
                </p>
                <dl className="border-t border-line">
                  {states.map((s) => (
                    <div key={s.state} className="grid gap-1 border-b border-line py-3 sm:grid-cols-[11rem_1fr] sm:gap-5">
                      <dt className="flex items-center gap-2.5 font-medium text-ink">
                        <span aria-hidden className={cn("size-3 shrink-0", stateSwatch[s.state])} />
                        {stateLabel[s.state]}
                      </dt>
                      <dd className="text-[16px]">{s.meaning}</dd>
                    </div>
                  ))}
                </dl>
                <p>Two estimates sit under those states. Both are known methods, applied here to single skills.</p>
                <Formula note="The chance of a right answer. θ is the student's skill, d is how hard the question is, and g allows for a lucky guess. Answers that surprise the estimate move it more.">
                  P(correct) = g + (1 − g) · σ(θ − d)
                </Formula>
                <Formula note="The chance the student can still do it t days later. S is how stable the memory is. When R falls, the skill comes back for a re-test.">
                  R(t) = (1 + 19t / 81S)<sup className="text-[0.7em]">−1/2</sup>
                </Formula>
              </Part>

              <Part title="Retrieval: the right source for that skill">
                <p>
                  Retrieval-augmented generation, or RAG, lets a language model read sources before
                  it answers. Most systems search with the words of the question. Here the graph
                  adds a second route: every passage and past question is linked to skills, so the
                  agent can fetch for the skill that is weak, even if the student never named it.
                </p>
                <p>
                  Several searches run together, by keyword, by spelling, by meaning and by linked
                  skill, and their rankings are merged. The best passages arrive with what belongs
                  to them: a law comes with its equations, its figure and its worked example.
                </p>
              </Part>

              <Part title="The agent: teaching from all three">
                <p>
                  The agent gets a short file on the topic: what it requires, where this student
                  stands, the mistakes to look for and the sources to use. It chooses how to
                  explain. It does not get to decide what is true about the student. These rules
                  hold in every conversation:
                </p>
                <ul className="space-y-3">
                  {rules.map((r) => (
                    <li key={r} className="flex gap-4">
                      <span aria-hidden className="mt-[0.62em] size-[7px] shrink-0 bg-ink" />
                      {r}
                    </li>
                  ))}
                </ul>
              </Part>
            </Container>
          </section>

          {/* ── Results and limits ────────────────────── */}
          <section className="bg-paper-2 py-20 sm:py-28">
            <Container>
              <div id="results" className="grid scroll-mt-16 gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
                <div>
                  <h2 className={h2}>Finding the skill a student means</h2>
                  <p className="mt-6 max-w-[52ch] text-[17px] leading-relaxed text-ink/80">
                    Everything after the first step depends on finding the right skill. We tested
                    that with 133 queries written the way students write: Hinglish, Hindi, typos,
                    formulas and everyday situations such as a skater pulling in their arms.
                  </p>
                </div>
                <table className="w-full self-end text-left">
                  <caption className="pb-5 text-left font-medium">
                    How often the right skill came first
                  </caption>
                  <thead className="text-[13px] text-ink/70">
                    <tr>
                      <th scope="col" className="pb-2 font-normal">Search method</th>
                      <th scope="col" className="w-20 pb-2 text-right font-normal">First</th>
                      <th scope="col" className="w-20 pb-2 text-right font-normal">In top 3</th>
                    </tr>
                  </thead>
                  <tbody>
                    {searchResults.map((r) => (
                      <tr key={r.method} className="border-t border-line align-top">
                        <th scope="row" className="py-5 pr-4 font-normal">
                          {r.method}
                          <span aria-hidden className="mt-3 block h-3 bg-ink/10">
                            <span className="block h-full rounded-r-[4px] bg-ink" style={{ width: `${r.first}%` }} />
                          </span>
                        </th>
                        <td className="py-5 text-right text-2xl font-semibold tabular-nums">{r.first}%</td>
                        <td className="py-5 text-right text-2xl text-ink/70 tabular-nums">{r.top3}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div id="limits" className="mt-20 scroll-mt-16 border-t border-ink pt-10 sm:mt-28">
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">What this does not show yet</h2>
                <div className="mt-10 grid gap-x-14 gap-y-9 sm:grid-cols-2">
                  {limits.map((l) => (
                    <div key={l.title}>
                      <h3 className="text-lg font-semibold">{l.title}</h3>
                      <p className="mt-2 max-w-[56ch] leading-relaxed text-ink/80">{l.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Container>
          </section>

          {/* ── Vision ────────────────────────────────── */}
          <section id="vision" className="speckle scroll-mt-12 bg-lilac py-20 text-ink sm:py-28">
            <Container>
              <h2 className={cn(h2, "max-w-4xl")}>It starts with JEE and NEET. It is not only for them.</h2>
              <div className="mt-12 grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
                <div className="max-w-[60ch] space-y-5 text-lg leading-relaxed">
                  <p>
                    Nothing in the student map is about Physics. It needs skills, the links between
                    them and questions that test them. Any subject that can be written that way can
                    use it: school science, medicine, engineering, a language, a trade.
                  </p>
                  <p>
                    Each new field still needs its own graph, built with people who know the
                    subject. The work has begun. Chemistry, Mathematics and Biology are already
                    mapped beside Physics.
                  </p>
                  <p>
                    Aceraa&apos;s aim is an AI that knows the student it is teaching: what they
                    have understood, what they are missing and what they are about to forget. A good
                    private teacher does this for one student. We want every student to have it.
                  </p>
                </div>
                <table className="w-full self-start text-left">
                  <caption className="pb-4 text-left font-medium">The graph by subject</caption>
                  <thead className="text-[13px]">
                    <tr className="border-b border-ink">
                      <th scope="col" className="pb-2 font-normal">Subject</th>
                      <th scope="col" className="pb-2 text-right font-normal">Skills</th>
                      <th scope="col" className="pb-2 pl-4 text-right font-normal">Required links</th>
                    </tr>
                  </thead>
                  <tbody>
                    {subjects.map((s) => (
                      <tr key={s.name} className="border-b border-ink/30">
                        <th scope="row" className="py-3.5 font-medium">
                          {s.name}
                          <span className="block text-[14px] font-normal text-ink/75">{s.scope}</span>
                        </th>
                        <td className="py-3.5 text-right text-xl tabular-nums">{s.skills}</td>
                        <td className="py-3.5 pl-4 text-right text-xl tabular-nums">{s.links}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Container>
          </section>

          {/* ── Contribution ──────────────────────────── */}
          <section id="contribution" className="grain scroll-mt-12 py-20 text-paper sm:py-28">
            <Container>
              <div className="grid gap-14 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
                <div className="lg:sticky lg:top-24 lg:self-start">
                  <div aria-hidden className="relative h-52 w-44 overflow-hidden bg-marigold text-ink">
                    <Block dither className="bottom-0 left-0 h-1/2 w-full bg-clay" />
                    <span className="display absolute top-4 left-4 text-8xl">SP</span>
                  </div>
                  <p className="mt-6 text-2xl font-semibold tracking-tight">{author.name}</p>
                  <p className="mt-1 text-paper/70">{author.role}</p>
                  <a href={mail} className="mt-1 inline-block underline decoration-paper/40 underline-offset-4 hover:decoration-lilac">
                    {author.email}
                  </a>
                  <p className="mt-5 max-w-[42ch] leading-relaxed text-paper/75">
                    Sameer founded Aceraa and works on knowledge graphs, student modelling and AI
                    agents that teach.
                  </p>
                </div>

                <div>
                  <h2 className={h2}>We are proud to credit this work to Sameer Patel</h2>
                  <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-paper/80">
                    Joining the knowledge graph to the student is the largest single contribution to
                    Aceraa so far, and everything the product does for a student is built on it.
                    Sameer conceived it, designed it and built it.
                  </p>
                  <dl className="mt-10 border-t border-paper/25">
                    {contributions.map((c) => (
                      <div key={c.area} className="grid gap-1 border-b border-paper/25 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                        <dt className="font-medium">{c.area}</dt>
                        <dd className="leading-relaxed text-paper/75">{c.text}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-12">
                    <h3 className="text-xl font-semibold tracking-tight">Work on this with us</h3>
                    <p className="mt-2 max-w-[56ch] leading-relaxed text-paper/75">
                      If you research learning, teach a subject you would like to see mapped, or
                      want to run a study with students, write to Sameer.
                    </p>
                    <div className="mt-6">
                      <ArrowLink href={mail} variant="lilac" size="lg">Write to Sameer</ArrowLink>
                    </div>
                  </div>
                </div>
              </div>
            </Container>
          </section>

          {/* ── References and citation ────────────────── */}
          <section id="references" className="grain-paper scroll-mt-12 py-20 sm:py-24">
            <Container>
              <div className="grid gap-16 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
                <div>
                  <h2 className="text-3xl font-semibold tracking-tight">References</h2>
                  <p className="mt-3 max-w-[62ch] leading-relaxed text-ink/75">
                    Knowledge graphs, student models and retrieval all existed before this work,
                    which builds on them.
                  </p>
                  <ol className="mt-8 border-t border-ink">
                    {references.map((r) => (
                      <li key={r.href} className="border-b border-line py-5 leading-relaxed">
                        <p>
                          {r.text}{" "}
                          <a href={r.href} target="_blank" rel="noreferrer" className="font-medium underline decoration-ink/40 underline-offset-4 hover:decoration-ink">
                            {r.title}
                          </a>
                          . {r.venue}
                        </p>
                        <p className="mt-1 text-[15px] text-ink/70">{r.use}</p>
                      </li>
                    ))}
                  </ol>
                </div>
                <div className="min-w-0">
                  <h2 className="text-3xl font-semibold tracking-tight">Cite this work</h2>
                  <pre className="mt-8 overflow-x-auto border border-line bg-paper-2/60 p-5 font-mono text-[12px] leading-relaxed whitespace-pre-wrap">
                    {bibtex}
                  </pre>
                  <div className="mt-4">
                    <CopyCitation text={bibtex} />
                  </div>
                  <p className="mt-5 text-[14px] leading-relaxed text-ink/70">
                    Published by Aceraa, an education startup in India. This work has not been peer reviewed.
                  </p>
                </div>
              </div>
            </Container>
          </section>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}

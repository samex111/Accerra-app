import { ArrowLink, Block, Container, Frame, Label } from "@/components/brand/primitives";
import { dimensions } from "@/lib/content";
import { img } from "@/lib/images";

const ecd = [
  { k: "Student model", q: "What do we want to know?", e: "Can this student resolve forces into components on their own?" },
  { k: "Task model", q: "How can we find out?", e: "Give an inclined-plane problem that needs exactly that." },
  { k: "Evidence model", q: "What did the work show?", e: "The axes chosen, the equation written, the answer, and any help used." },
  { k: "Inference", q: "What should we believe now?", e: "Basic decomposition looks secure. Multi-force cases: not enough evidence yet." },
];

export function Research() {
  return (
    <section id="research" className="grain scroll-mt-12 py-24 text-paper sm:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.25fr]">
          <div data-reveal className="lg:sticky lg:top-24 lg:self-start">
            <Label className="mb-5 text-paper/70">The research</Label>
            <h2 className="display text-[clamp(2.8rem,5.6vw,4.8rem)]">
              A score is one number. You are at least five.
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-paper/70">
              Aceraa cannot read your mind. It can watch your work: your answers, your mistakes,
              your confidence, the help you asked for. From that evidence it keeps a careful,
              always-revisable picture of how you understand Physics, along five dimensions.
            </p>
            <div className="mt-8">
              <ArrowLink href="/research" variant="paper">
                Read the research
              </ArrowLink>
            </div>
            <div className="relative mt-10 hidden h-56 max-w-md lg:block">
              <Block className="top-0 left-0 h-[70%] w-[40%] bg-lilac" />
              <Block dither className="top-[70%] left-0 h-[20%] w-[40%] rotate-180 bg-lilac" />
              <Frame
                src={img.research}
                alt="Stars joined like a knowledge graph above a hill at night"
                sizes="400px"
                className="absolute top-5 left-6 h-48 w-[85%]"
              />
            </div>
          </div>

          <ol className="border-t border-paper/20">
            {dimensions.map((d, i) => (
              <li
                key={d.n}
                data-reveal
                style={{ ["--d" as string]: i % 3 }}
                className="grid grid-cols-[3.5rem_1fr] gap-4 border-b border-paper/20 py-6 sm:grid-cols-[5rem_1fr]"
              >
                <span className="display text-4xl text-lilac sm:text-5xl">{d.n}</span>
                <div>
                  <h3 className="text-xl font-medium">{d.title}</h3>
                  <p className="mt-1.5 text-paper/65">{d.q}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Evidence-centred design, as four connected steps. */}
        <div data-reveal className="mt-24">
          <Label className="mb-3 text-paper/70">Built on evidence-centred design</Label>
          <p className="max-w-2xl text-paper/70">
            An established framework from assessment research: never claim a student knows
            something because they finished a lesson. Design tasks that reveal it, then infer.
          </p>
          <ol className="mt-10 grid gap-px bg-paper/15 sm:grid-cols-2 lg:grid-cols-4">
            {ecd.map((s, i) => (
              <li key={s.k} className="relative bg-ink p-6">
                <span className="font-mono text-[11px] text-lilac">0{i + 1}</span>
                <h3 className="display mt-3 text-3xl">{s.k}</h3>
                <p className="mt-2 text-[14px] text-paper/90">{s.q}</p>
                <p className="mt-4 border-t border-paper/15 pt-4 font-mono text-[12px] leading-relaxed text-paper/60">
                  {s.e}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

import { Check } from "lucide-react";

import sunflower from "@/assets/sunflower-field.png";
import { ArrowLink, Block, Container, Frame, Label } from "@/components/brand/primitives";
import { students } from "@/lib/content";
import { cn } from "@/lib/utils";

const tone = {
  sage: { bg: "bg-sage", dot: "bg-paper" },
  clay: { bg: "bg-clay", dot: "bg-marigold" },
};

export function Problem() {
  return (
    <section id="problem" className="grain-paper scroll-mt-12 py-24 sm:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div data-reveal>
            <Label className="mb-5">The problem</Label>
            <h2 className="display text-[clamp(2.9rem,6vw,5.2rem)]">
              Same score.
              <br />
              Different student.
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
              Two students finish Laws of Motion. Both score seven out of ten. A test calls them
              equal. They are not, and the next chapter will prove it. Students today have books,
              lectures, coaching, mock tests and AI. What they are missing is someone who
              understands <em>why</em> they struggle.
            </p>
            <div className="mt-8">
              <ArrowLink href="#how">See how Aceraa reads the difference</ArrowLink>
            </div>
          </div>

          {/* Two student cards, offset like pinned notes, with a photo behind. */}
          <div className="relative sm:min-h-[460px]">
            <Block className="top-0 right-0 hidden h-[62%] w-[58%] bg-sky sm:block" />
            <Frame
              src={sunflower}
              alt=""
              sizes="(min-width: 1024px) 30vw, 55vw"
              className="absolute top-[6%] right-[6%] hidden h-[46%] w-[44%] sm:block"
              imgClassName="object-[50%_80%]"
            />
            <div className="relative grid gap-4 sm:grid-cols-2 sm:pt-28">
              {students.map((s, i) => (
                <article
                  key={s.name}
                  data-reveal
                  style={{ ["--d" as string]: i + 1 }}
                  className={cn(
                    "speckle p-5 text-paper shadow-[0_24px_50px_-24px_rgb(0_0_0/0.45)]",
                    tone[s.tone].bg,
                    i === 1 && "sm:translate-y-10"
                  )}
                >
                  <div className="flex items-baseline justify-between border-b border-paper/30 pb-3">
                    <span className="font-mono text-[11px] uppercase">{s.name}</span>
                    <span className="display text-5xl">{s.score}</span>
                  </div>
                  <ul className="mt-4 space-y-2.5 text-[14px] leading-snug">
                    {s.traits.map((t) => (
                      <li key={t} className="flex gap-2.5">
                        {s.tone === "sage" ? (
                          <Check aria-hidden className="mt-0.5 size-3.5 shrink-0" strokeWidth={2.5} />
                        ) : (
                          <span aria-hidden className={cn("mt-1.5 size-2 shrink-0 rounded-full", tone[s.tone].dot)} />
                        )}
                        {t}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

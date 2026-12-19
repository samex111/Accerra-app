import Link from "next/link";
import { Block, Container, Frame, Label } from "@/components/brand/primitives";
import { chapters, principles } from "@/lib/content";
import { guideHref, physicsChapters } from "@/lib/guides";
import { img } from "@/lib/images";

/* A chapter's guide slug, if its public guide is live. */
const guideFor = (title: string) => physicsChapters.find((p) => p.live && p.title === title)?.slug;

export function Syllabus() {
  return (
    <section id="syllabus" className="grain-paper scroll-mt-12 py-24 sm:py-32">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr]">
          <div data-reveal>
            <Label className="mb-5">Syllabus</Label>
            <h2 className="display text-[clamp(2.8rem,5.6vw,4.8rem)]">
              All of Physics mapped. Mechanics in depth.
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
              The knowledge graph holds every JEE Physics chapter from day one, broken into
              single skills with the prerequisites between them. These chapters ship with full
              questions, lessons and diagnosis.
            </p>
            <div className="relative mt-12 hidden h-64 lg:block">
              <Block className="top-0 left-0 h-full w-[70%] bg-sage" />
              <Block dither className="top-0 left-[70%] h-[45%] w-[6%] rotate-180 bg-sage" />
              <Frame
                src={img.syllabus}
                alt="A field of marigolds at dusk"
                sizes="320px"
                className="absolute top-8 left-10 h-48 w-[60%]"
              />
            </div>
          </div>

          <ol className="border-t border-ink">
            {chapters.map((c, i) => (
              <li
                key={c}
                data-reveal
                style={{ ["--d" as string]: i % 4 }}
                className="group flex items-baseline gap-5 border-b border-line py-3.5"
              >
                <span className="w-7 font-mono text-[11px] text-muted-foreground">
                  {String(i).padStart(2, "0")}
                </span>
                {guideFor(c) ? (
                  <Link
                    href={guideHref(guideFor(c)!)}
                    className="flex flex-1 items-baseline justify-between gap-4"
                  >
                    <span className="display text-[clamp(1.6rem,2.6vw,2.2rem)] underline decoration-lilac decoration-2 underline-offset-4 transition-transform duration-300 group-hover:translate-x-1">
                      {c}
                    </span>
                    <span className="shrink-0 font-mono text-[10px] uppercase">Free guide</span>
                  </Link>
                ) : (
                  <span className="display text-[clamp(1.6rem,2.6vw,2.2rem)] transition-transform duration-300 group-hover:translate-x-1">
                    {c}
                  </span>
                )}
              </li>
            ))}
            <li className="flex items-baseline gap-5 py-3.5 text-muted-foreground">
              <span className="w-7 font-mono text-[11px]">+</span>
              <span className="text-[15px]">
                The rest of JEE Physics, from Gravitation to Modern Physics, is mapped and follows
                chapter by chapter
              </span>
            </li>
          </ol>
        </div>
      </Container>
    </section>
  );
}

export function Principles() {
  return (
    <section id="principles" className="grain-paper scroll-mt-12 pb-24 sm:pb-32">
      <Container>
        <div data-reveal className="speckle bg-sky px-5 py-10 sm:px-10 sm:py-14">
          <div className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
            <div>
              <Label className="mb-5">Our rules</Label>
              <h2 className="display max-w-3xl text-[clamp(2.6rem,5vw,4.4rem)]">
                The rules we build by. They hold in every feature.
              </h2>
            </div>
            <Frame
              src={img.principles}
              alt="A banyan tree at sunrise"
              sizes="(min-width: 768px) 360px, 90vw"
              className="hidden aspect-[4/3] w-full max-w-[360px] justify-self-end md:block"
            />
          </div>
          <ul className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((p) => (
              <li key={p.title} className="border-t border-ink/40 py-5">
                <h3 className="text-lg font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-2 text-[14px] leading-snug">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

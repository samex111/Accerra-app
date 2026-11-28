import Image from "next/image";

import student from "@/assets/student-field.png";
import lavender from "@/assets/lavender-field.png";
import sunflower from "@/assets/sunflower-field.png";
import { Container, Label } from "@/components/brand/primitives";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { loop } from "@/lib/content";
import { cn } from "@/lib/utils";

const tones = {
  sky: "bg-sky",
  lilac: "bg-lilac",
  rose: "bg-rose",
  marigold: "bg-marigold",
};

const thumbs = [
  { img: student, pos: "45% 70%" },
  { img: lavender, pos: "40% 85%" },
  { img: student, pos: "50% 40%" },
  { img: sunflower, pos: "55% 85%" },
];

export function HowItWorks() {
  return (
    <section id="how" className="grain-paper scroll-mt-12 pb-24 sm:pb-32">
      <Container className="max-w-[1000px]">
        <h2 data-reveal className="display mx-auto max-w-4xl text-center text-[clamp(2.6rem,6.4vw,5.6rem)]">
          A wrong answer is evidence. Aceraa reads it.
        </h2>

        <div className="mt-14 border-t border-line pt-5">
          <Label className="mb-6">How it works</Label>
          <ol className="space-y-5">
            {loop.map((s, i) => (
              <li
                key={s.step}
                data-reveal
                style={{ ["--d" as string]: i % 2 }}
                className={cn("speckle relative grid grid-cols-[2.25rem_1fr] sm:grid-cols-[3rem_1fr]", tones[s.tone])}
              >
                {/* Left strip: rose top, clay bottom, pixel seam between. */}
                <div aria-hidden className="relative bg-clay">
                  <div className="absolute inset-x-0 top-0 h-1/2 bg-rose" />
                  <div className="dither absolute inset-x-0 top-[30%] h-[30%] rotate-180 bg-rose" />
                </div>

                <div className="grid gap-5 p-5 sm:grid-cols-[auto_1fr_1.1fr] sm:gap-6 sm:p-6">
                  <div className="relative size-16 -ml-9 overflow-hidden border-4 border-paper sm:-ml-12 sm:size-20">
                    <Image
                      src={thumbs[i].img}
                      alt=""
                      fill
                      sizes="80px"
                      className="object-cover"
                      style={{ objectPosition: thumbs[i].pos }}
                    />
                  </div>
                  <div>
                    <p className="font-mono text-[11px]">Step {s.step}</p>
                    <h3 className="mt-1 text-2xl font-semibold tracking-tight">{s.title}</h3>
                    <p className="mt-2 max-w-xs text-[14px] leading-snug">{s.line}</p>
                  </div>
                  <Accordion>
                    <AccordionItem value="more" className="border-ink/40 first:border-ink/40">
                      <AccordionTrigger className="font-mono text-[11px]">What this means</AccordionTrigger>
                      <AccordionContent className="text-[14px] leading-relaxed">{s.detail}</AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

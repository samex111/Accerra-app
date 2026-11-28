import {
  Brain,
  CalendarCheck,
  FileUp,
  Library,
  MessageSquareText,
  Network,
  Sparkles,
  Stethoscope,
  Target,
  type LucideIcon,
} from "lucide-react";

import { ArrowLink, Block, Container, Label } from "@/components/brand/primitives";
import { mvp, site, wrapper } from "@/lib/content";

const icons: Record<(typeof mvp)[number]["icon"], LucideIcon> = {
  network: Network,
  library: Library,
  target: Target,
  brain: Brain,
  stethoscope: Stethoscope,
  message: MessageSquareText,
  sparkles: Sparkles,
  upload: FileUp,
  calendar: CalendarCheck,
};

export function Mvp() {
  return (
    <section id="mvp" className="grain-paper scroll-mt-12 py-24 sm:py-32">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div data-reveal>
            <Label className="mb-5">What ships first</Label>
            <h2 className="display text-[clamp(2.8rem,5.6vw,4.8rem)]">
              Built as one system, not nine features.
            </h2>
          </div>
          <p data-reveal style={{ ["--d" as string]: 1 }} className="border-l border-line pl-5 leading-relaxed text-muted-foreground">
            Every answer flows from the question to the skills it tests, into your student graph,
            and from there into Aceraa Intelligence, the diagnosis and tomorrow&apos;s plan.
          </p>
        </div>

        {/* The orange band, with a pink tab hanging off its bottom edge. */}
        <div data-reveal className="speckle relative mt-12 bg-[#e08a4f] px-5 pt-8 pb-12 sm:px-10 sm:pt-10">
          <Label className="mb-2 text-ink">In the MVP</Label>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {mvp.map((f) => {
              const Icon = icons[f.icon];
              return (
                <li key={f.title} className="border-b border-ink/35 py-6">
                  <div className="flex items-center gap-3">
                    <span className="grid size-9 place-items-center bg-ink text-paper">
                      <Icon aria-hidden className="size-4" strokeWidth={1.75} />
                    </span>
                    <h3 className="display text-[1.9rem] leading-none">{f.title}</h3>
                  </div>
                  <p className="mt-3 text-[14px] leading-snug">{f.body}</p>
                </li>
              );
            })}
          </ul>
          <Block className="-bottom-6 left-[18%] h-6 w-[18%] bg-rose" />
          <Block dither className="-bottom-6 left-[18%] h-6 w-[18%] bg-coral" />
        </div>

        {/* Not a wrapper: the comparison, as a two-column ledger. */}
        <div className="mt-24 grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div data-reveal>
            <Label className="mb-5">Why this is not a chatbot</Label>
            <h3 className="display text-[clamp(2.2rem,4vw,3.4rem)]">The AI proposes. Your answers decide.</h3>
            <div className="mt-7">
              <ArrowLink href={site.joinUrl}>Try it in the beta</ArrowLink>
            </div>
          </div>
          <div data-reveal style={{ ["--d" as string]: 1 }}>
            <div className="grid grid-cols-2 border-b border-ink pb-2 font-mono text-[11px] uppercase">
              <span className="text-muted-foreground">A wrapper</span>
              <span>Aceraa</span>
            </div>
            {wrapper.map(([them, us]) => (
              <div key={us} className="grid grid-cols-2 gap-6 border-b border-line py-4 text-[14px] leading-snug">
                <span className="text-muted-foreground line-through decoration-ink/25">{them}</span>
                <span className="font-medium">{us}</span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

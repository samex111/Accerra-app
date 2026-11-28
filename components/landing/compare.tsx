import {
  BookOpen,
  Brain,
  Check,
  ClipboardList,
  FileUp,
  History,
  Library,
  Link2,
  MessageCircle,
  Network,
  NotebookPen,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

import { Wordmark } from "@/components/brand/logo";
import { ArrowLink, Container, Label } from "@/components/brand/primitives";
import { CompareVisual } from "@/components/landing/compare-visuals";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { compareColumns, compareRows, compareShort, site, type Mark } from "@/lib/content";
import { cn } from "@/lib/utils";

const icons: Record<string, LucideIcon> = {
  brain: Brain,
  network: Network,
  history: History,
  search: Search,
  revise: RotateCcw,
  evidence: NotebookPen,
  library: Library,
  upload: FileUp,
  test: ClipboardList,
  chat: MessageCircle,
  sparkles: Sparkles,
  shield: ShieldCheck,
  book: BookOpen,
  link: Link2,
};

/* One grid for header and rows, so the columns always line up.
   The last track leaves room for the accordion chevron. */
const cols = "grid grid-cols-[minmax(0,1fr)_repeat(4,2.6rem)] sm:grid-cols-[minmax(0,1fr)_repeat(4,6.5rem)] lg:grid-cols-[minmax(0,1fr)_repeat(4,8.5rem)]";

/* Calm marks, no red crosses: a check, a half circle, a dash. */
function MarkCell({ mark, aceraa }: { mark: Mark; aceraa?: boolean }) {
  let symbol: React.ReactNode;
  let label: string;
  if (mark.m === "yes") {
    label = "Yes";
    symbol = (
      <span className={cn("grid size-6 place-items-center rounded-full", aceraa ? "bg-ink text-lilac" : "bg-sage text-paper")}>
        <Check aria-hidden className="size-3.5" strokeWidth={3} />
      </span>
    );
  } else if (mark.m === "partly") {
    label = "Partly";
    symbol = (
      <span
        className="size-6 rounded-full border-2 border-ink/45"
        style={{ background: "linear-gradient(90deg, rgb(28 28 26 / 0.45) 50%, transparent 50%)" }}
      />
    );
  } else if (mark.m === "soon") {
    label = "Coming soon";
    symbol = <span className="bg-marigold px-1.5 py-0.5 font-mono text-[10px] text-ink uppercase">Soon</span>;
  } else {
    label = "No";
    symbol = <span className="h-0.5 w-4 bg-ink/30" />;
  }
  return (
    <span
      className={cn(
        "flex h-full flex-col items-center justify-center gap-1.5 px-1 py-4 text-center",
        aceraa && "bg-lilac/45"
      )}
    >
      {symbol}
      <span className="sr-only">{label}{mark.note ? `: ${mark.note}` : ""}</span>
      {mark.note && (
        <span aria-hidden className="hidden text-[11px] leading-tight text-muted-foreground sm:block">
          {mark.note}
        </span>
      )}
    </span>
  );
}

export function Compare() {
  return (
    <section id="compare" className="grain-paper scroll-mt-12 py-24 sm:py-32">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div data-reveal>
            <Label className="mb-5">Compare</Label>
            <h2 className="display text-[clamp(2.8rem,6vw,5.2rem)]">
              Coaching teaches. AI answers. Aceraa remembers.
            </h2>
          </div>
          <p data-reveal style={{ ["--d" as string]: 1 }} className="border-l border-line pl-5 leading-relaxed text-muted-foreground">
            Keep your coaching. Keep asking questions. Aceraa is the layer underneath that knows
            you: every concept, every mistake, every revision, in one place, so everything else
            you do works harder.
          </p>
        </div>

        <div data-reveal className="mt-14">
          {/* Header row */}
          <div className="flex items-end gap-2 sm:gap-4">
            <div className={cn(cols, "flex-1 items-end")}>
              <p className="pb-3 font-mono text-[11px] text-muted-foreground">Tap a row to see how it works</p>
              {compareColumns.map((c, i) =>
                i === 3 ? (
                  <div key={c} className="grid h-full place-items-center bg-lilac px-1 pt-4 pb-3">
                    <Wordmark className="text-[13px] sm:text-[19px]" />
                  </div>
                ) : (
                  <div key={c} className="px-1 pb-3 text-center text-[11px] leading-tight font-medium sm:text-[13px]">
                    <span className="sm:hidden">{compareShort[i]}</span>
                    <span className="hidden sm:inline">{c}</span>
                  </div>
                )
              )}
            </div>
            <span aria-hidden className="w-4 shrink-0" />
          </div>

          <Accordion defaultValue={["row-1"]} className="border-ink">
            {compareRows.map((r, i) => {
              const Icon = icons[r.icon];
              return (
                <AccordionItem key={r.feature} value={`row-${i}`} className="border-line first:border-ink">
                  <AccordionTrigger className="gap-2 py-0 hover:bg-paper-2/60 sm:gap-4">
                    <span className={cn(cols, "flex-1 items-stretch")}>
                      <span className="flex items-center gap-3 py-4 pr-2">
                        <Icon aria-hidden className="hidden size-5 shrink-0 text-ink/70 sm:block" strokeWidth={1.6} />
                        <span className="text-[14px] leading-snug font-medium sm:text-[16px]">{r.feature}</span>
                      </span>
                      {r.values.map((v, j) => (
                        <MarkCell key={j} mark={v} aceraa={j === 3} />
                      ))}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pt-1 pb-6">
                    <div className={cn("grid gap-5 sm:pl-8", r.visual && "md:grid-cols-[1fr_minmax(0,22rem)] md:items-start")}>
                      <p className="max-w-xl text-[15px] leading-relaxed text-muted-foreground">{r.detail}</p>
                      {r.visual && (
                        <div className="speckle bg-sky p-3 shadow-[0_20px_40px_-24px_rgb(0_0_0/0.45)]">
                          <CompareVisual kind={r.visual} />
                        </div>
                      )}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>

          <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-lg text-[13px] text-muted-foreground">
              Marks describe what each option is built to do for one student. Plenty of great
              teachers do more; Aceraa is how the rest of your preparation remembers it.
            </p>
            <ArrowLink href={site.joinUrl}>Get Aceraa in the beta</ArrowLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

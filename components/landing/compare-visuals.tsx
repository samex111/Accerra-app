import type { Visual } from "@/lib/content";
import { cn } from "@/lib/utils";

/* Small, static product sketches shown when a comparison row opens.
   Sample data, drawn in HTML so they weigh nothing. */

function Meta({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-[10px] tracking-wide text-muted-foreground uppercase">{children}</p>;
}

const statusTone = {
  strong: "bg-sage text-paper",
  developing: "bg-sky",
  "needs attention": "bg-marigold",
  unassessed: "border border-dashed border-ink/50",
} as const;

function StateCard() {
  const skills = [
    ["Resolve a force on an incline", "needs attention"],
    ["Free-body diagram, two blocks", "developing"],
    ["Trig ratios", "strong"],
    ["Friction on an incline", "unassessed"],
  ] as const;
  return (
    <div className="bg-paper p-4">
      <Meta>Read before the reply</Meta>
      <p className="mt-1 text-[13px]">You asked about a block on a rough incline.</p>
      <ul className="mt-3 space-y-1.5">
        {skills.map(([s, t]) => (
          <li key={s} className="flex items-center justify-between gap-3 text-[13px]">
            <span>{s}</span>
            <span className={cn("shrink-0 px-1.5 py-0.5 font-mono text-[10px]", statusTone[t])}>{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function GraphCard() {
  const chain = [
    ["Torque about an axis", "bg-marigold"],
    ["Cross product", "bg-sky"],
    ["Vector components", "bg-marigold"],
    ["Trig ratios", "bg-sage"],
  ];
  return (
    <div className="bg-paper p-4">
      <Meta>Tracing back from a wrong answer</Meta>
      <ol className="mt-3 flex flex-wrap items-center gap-y-2 text-[12px]">
        {chain.map(([s, c], i) => (
          <li key={s} className="flex items-center">
            <span className="flex items-center gap-1.5 border border-ink/30 px-2 py-1">
              <span className={cn("size-2 rounded-full border border-ink", c)} />
              {s}
            </span>
            {i < chain.length - 1 && <span aria-hidden className="mx-1.5 text-muted-foreground">←</span>}
          </li>
        ))}
      </ol>
      <p className="mt-3 text-[13px]">
        Gap found at <strong>Vector components</strong>. Fix that first; torque comes after.
      </p>
    </div>
  );
}

function MemoryCard() {
  const months = ["Apr", "Jul", "Oct", "Jan", "Apr", "Jul", "Oct", "Jan"];
  /* dot density per month: sample practice rhythm across two years */
  const density = [3, 5, 4, 6, 4, 7, 8, 9];
  return (
    <div className="bg-paper p-4">
      <Meta>Class 11 to JEE · one memory</Meta>
      <div className="mt-4 grid grid-cols-8 gap-1">
        {density.map((d, i) => (
          <div key={i} className="flex h-16 flex-col-reverse gap-0.5">
            {Array.from({ length: d }).map((_, j) => (
              <span key={j} className={cn("h-1.5", j % 3 === 0 ? "bg-lilac" : j % 3 === 1 ? "bg-sky" : "bg-sage")} />
            ))}
          </div>
        ))}
        {months.map((m, i) => (
          <span key={i} className="text-center font-mono text-[9px] text-muted-foreground">
            {m}
          </span>
        ))}
      </div>
      <div className="mt-3 flex gap-4 font-mono text-[10px]">
        <span className="flex items-center gap-1"><span className="size-2 bg-lilac" />attempts</span>
        <span className="flex items-center gap-1"><span className="size-2 bg-sky" />conversations</span>
        <span className="flex items-center gap-1"><span className="size-2 bg-sage" />re-tests</span>
      </div>
    </div>
  );
}

function RevisionCard() {
  return (
    <div className="bg-paper p-4">
      <Meta>Revision before your test · 25 min</Meta>
      <ul className="mt-3 space-y-1.5 text-[13px]">
        <li className="flex justify-between gap-3"><span>Projectile from a height</span><span className="bg-lilac px-1.5 font-mono text-[10px]">due</span></li>
        <li className="flex justify-between gap-3"><span>Components on an incline</span><span className="bg-marigold px-1.5 font-mono text-[10px]">fading</span></li>
        <li className="flex justify-between gap-3"><span>Relative velocity in 2D</span><span className="bg-marigold px-1.5 font-mono text-[10px]">fading</span></li>
      </ul>
      <p className="mt-3 border-t border-line pt-2 font-mono text-[10px] text-muted-foreground uppercase">Skip, already strong</p>
      <p className="mt-1 text-[13px] text-muted-foreground line-through decoration-ink/30">
        Unit conversion · Dimensional analysis · Vector addition
      </p>
    </div>
  );
}

function EvidenceCard() {
  return (
    <div className="bg-paper p-4">
      <div className="flex items-baseline justify-between">
        <Meta>Saved attempt · 12 March</Meta>
        <span className="font-mono text-[10px]">Not sure · 1 hint</span>
      </div>
      <p className="mt-2 text-[13px] leading-snug">Block on a 30° frictionless incline. Acceleration?</p>
      <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-[13px]">
        <dt className="font-mono text-[10px] leading-5 text-muted-foreground">YOUR STEP</dt>
        <dd>a = g cos θ</dd>
        <dt className="font-mono text-[10px] leading-5 text-muted-foreground">SHOULD BE</dt>
        <dd>a = g sin θ, the component along the slope</dd>
        <dt className="font-mono text-[10px] leading-5 text-muted-foreground">PATTERN</dt>
        <dd>Seen twice. Re-test booked for Sunday.</dd>
      </dl>
    </div>
  );
}

export function CompareVisual({ kind }: { kind: Visual }) {
  switch (kind) {
    case "state":
      return <StateCard />;
    case "graph":
      return <GraphCard />;
    case "memory":
      return <MemoryCard />;
    case "revision":
      return <RevisionCard />;
    case "evidence":
      return <EvidenceCard />;
  }
}

"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { Lightbulb, Play, Sparkles } from "lucide-react";

import lavender from "@/assets/lavender-field.png";
import { Label } from "@/components/brand/primitives";
import { cn } from "@/lib/utils";

/* Product UI, drawn in HTML so it stays crisp and weighs nothing.
   The physics in these mock screens is correct on purpose. */

function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("bg-paper p-4 text-ink shadow-[0_30px_60px_-25px_rgb(0_0_0/0.55)] sm:p-5", className)}>
      {children}
    </div>
  );
}

function Meta({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-[10px] tracking-wide text-muted-foreground uppercase">{children}</p>;
}

function Chip({ children, on, className }: { children: React.ReactNode; on?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center border px-2 font-mono text-[10px]",
        on ? "border-ink bg-ink text-paper" : "border-line text-ink/70",
        className
      )}
    >
      {children}
    </span>
  );
}

function PractisePanel() {
  const options = [
    ["A", "10 m/s²"],
    ["B", "5 m/s²"],
    ["C", "8.7 m/s²"],
    ["D", "2.5 m/s²"],
  ];
  return (
    <Card className="w-full max-w-[440px]">
      <Meta>Laws of Motion · PYQ · JEE Main</Meta>
      <p className="mt-3 text-[14px] leading-snug font-medium">
        A block of mass 2 kg is released on a frictionless incline at 30°. What is its acceleration
        along the incline? (g = 10 m/s²)
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {options.map(([l, v]) => (
          <div
            key={l}
            className={cn(
              "flex items-center gap-2 border px-2.5 py-2 text-[13px]",
              l === "C" ? "border-ink bg-lilac/40" : "border-line"
            )}
          >
            <span className="font-mono text-[10px] text-muted-foreground">{l}</span>
            {v}
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        <span className="mr-1 font-mono text-[10px] text-muted-foreground">How sure?</span>
        <Chip>Guessing</Chip>
        <Chip on>Not sure</Chip>
        <Chip>Sure</Chip>
      </div>
      <div className="mt-4 flex items-start gap-2.5 border-t border-line pt-3 text-[13px]">
        <Lightbulb aria-hidden className="mt-0.5 size-4 shrink-0 text-clay" />
        <p>
          <span className="font-mono text-[10px] text-muted-foreground">Hint 1 of 3 · </span>
          Which part of the weight acts along the slope?
        </p>
      </div>
    </Card>
  );
}

function DiagnosePanel() {
  const causes = [
    ["Took mg cos θ as the component along the incline", 58],
    ["Let the normal force act along the slope", 24],
    ["Arithmetic slip", 18],
  ] as const;
  return (
    <div className="flex w-full max-w-[440px] flex-col gap-3">
      <Card>
        <div className="flex items-center gap-2">
          <span aria-hidden className="size-2.5 rounded-full bg-marigold" />
          <p className="text-[15px] font-semibold">Not quite. Before I explain, one quick check.</p>
        </div>
        <Meta>Likely causes, ranked</Meta>
        <ul className="mt-3 space-y-2.5">
          {causes.map(([c, p], i) => (
            <li key={c} className="text-[13px]">
              <div className="flex justify-between gap-3">
                <span className={cn(i === 0 && "font-medium")}>{c}</span>
                <span className="font-mono text-[11px] text-muted-foreground">{p}%</span>
              </div>
              <div className="mt-1 h-1.5 bg-paper-2">
                <div className={cn("h-full", i === 0 ? "bg-ink" : "bg-sand")} style={{ width: `${p}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </Card>
      <Card className="ml-6 border-l-4 border-lilac sm:ml-10">
        <Meta>Verifying the top cause · one skill only</Meta>
        <p className="mt-2 text-[13px] leading-snug">
          A 20 N weight rests on a 30° incline. What is its component along the incline?
        </p>
        <div className="mt-3 flex gap-1.5">
          <Chip>17.3 N</Chip>
          <Chip>10 N</Chip>
          <Chip>20 N</Chip>
        </div>
      </Card>
    </div>
  );
}

function FixPanel() {
  return (
    <Card className="w-full max-w-[460px]">
      <div className="flex items-center justify-between">
        <Meta>3-minute fix</Meta>
        <Chip>Components on an incline</Chip>
      </div>
      <div className="mt-3 grid grid-cols-[minmax(0,180px)_1fr] items-center gap-4">
        <svg viewBox="0 0 150 110" className="w-full" aria-label="Weight resolved on an incline">
          <path d="M5 100 H145 L145 20 Z" fill="var(--paper-2)" stroke="var(--ink)" strokeWidth="1.2" />
          {/* Block's bottom edge rests on the slope; arrows start at its centre (96, 35). */}
          <g transform="translate(101.5 44.9) rotate(-29.7)">
            <rect x="-13" y="-22" width="26" height="22" fill="var(--lilac)" stroke="var(--ink)" strokeWidth="1.2" />
          </g>
          <line x1="96" y1="35" x2="96" y2="83" stroke="var(--ink)" strokeWidth="1.6" markerEnd="url(#ah)" />
          <line x1="96" y1="35" x2="75" y2="47" stroke="var(--clay)" strokeWidth="1.8" markerEnd="url(#ahc)" />
          <line x1="96" y1="35" x2="117" y2="71" stroke="var(--sage)" strokeWidth="1.6" strokeDasharray="3 2" />
          <defs>
            <marker id="ah" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0 0 L6 3 L0 6 Z" fill="var(--ink)" />
            </marker>
            <marker id="ahc" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0 0 L6 3 L0 6 Z" fill="var(--clay)" />
            </marker>
          </defs>
          <text x="93" y="84" textAnchor="end" fontSize="8" fontFamily="var(--font-label)">mg</text>
          <text x="40" y="44" fontSize="8" fontFamily="var(--font-label)" fill="var(--clay)">mg sin θ</text>
          <text x="104" y="95" fontSize="8" fontFamily="var(--font-label)" fill="var(--sage)">mg cos θ</text>
        </svg>
        <p className="text-[13px] leading-snug">
          You used <strong>mg cos θ</strong>. That part presses the block into the surface. The part
          that pulls it down the slope is <strong>mg sin θ</strong>, so a = g sin 30° = 5 m/s².
        </p>
      </div>
      <div className="mt-4 flex items-center gap-2 border-t border-line pt-3 text-[13px]">
        <span className="grid size-7 place-items-center bg-ink text-paper">
          <Play aria-hidden className="size-3.5" />
        </span>
        Drag the angle and watch both parts change
        <Sparkles aria-hidden className="ml-auto size-4 text-clay" />
      </div>
    </Card>
  );
}

function RetestPanel() {
  const days = ["Today", "Fri", "Sat", "Sun", "Mon"];
  const plan = [
    { tag: "Re-test due", t: "Projectile range from a height", c: "bg-lilac" },
    { tag: "Fix", t: "Components on an incline", c: "bg-marigold" },
    { tag: "New", t: "Friction on an incline · your coaching is here", c: "bg-sky" },
  ];
  return (
    <Card className="w-full max-w-[440px]">
      <div className="flex items-baseline justify-between">
        <p className="text-[15px] font-semibold">Today · 45 minutes</p>
        <Meta>Coaching: Friction</Meta>
      </div>
      <ul className="mt-3 space-y-2">
        {plan.map((p) => (
          <li key={p.t} className="flex items-center gap-3 border border-line px-3 py-2 text-[13px]">
            <span className={cn("shrink-0 px-1.5 py-0.5 font-mono text-[10px]", p.c)}>{p.tag}</span>
            {p.t}
          </li>
        ))}
      </ul>
      <Meta>
        <span className="mt-5 block">Scheduled</span>
      </Meta>
      <div className="mt-2 grid grid-cols-5 gap-1.5">
        {days.map((d, i) => (
          <div key={d} className={cn("border border-line p-2 text-center", i === 3 && "border-ink bg-lilac/40")}>
            <p className="font-mono text-[10px]">{d}</p>
            {i === 3 && <p className="mt-1 text-[10px] leading-tight">Incline re-test, no hints</p>}
          </div>
        ))}
      </div>
    </Card>
  );
}

const nodes = [
  { x: 40, y: 30, s: "strong", l: "Trig ratios" },
  { x: 150, y: 22, s: "strong", l: "Vector addition" },
  { x: 92, y: 88, s: "attention", l: "Components" },
  { x: 210, y: 84, s: "developing", l: "Free-body diagram" },
  { x: 60, y: 150, s: "review", l: "Projectiles" },
  { x: 165, y: 150, s: "developing", l: "Incline motion" },
  { x: 260, y: 150, s: "unassessed", l: "Friction" },
] as const;
const edges = [[0, 2], [1, 2], [1, 3], [2, 4], [2, 5], [3, 5], [5, 6], [3, 6]];
const statusStyle: Record<string, string> = {
  strong: "var(--sage)",
  developing: "var(--sky)",
  attention: "var(--marigold)",
  review: "var(--lilac)",
  unassessed: "var(--paper)",
};

function MapPanel() {
  return (
    <Card className="w-full max-w-[460px]">
      <div className="flex items-baseline justify-between">
        <p className="text-[15px] font-semibold">Knowledge map</p>
        <Meta>Mechanics · 7 skills shown</Meta>
      </div>
      <svg viewBox="0 0 300 180" className="mt-2 w-full" aria-label="Skills and their prerequisite links">
        {edges.map(([a, b]) => (
          <line key={`${a}-${b}`} x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y} stroke="var(--sand)" strokeWidth="1.2" />
        ))}
        {nodes.map((n) => (
          <g key={n.l}>
            <circle
              cx={n.x}
              cy={n.y}
              r="8"
              fill={statusStyle[n.s]}
              stroke="var(--ink)"
              strokeWidth={n.s === "attention" ? 2 : 1}
              strokeDasharray={n.s === "unassessed" ? "2 2" : undefined}
            />
            <text x={n.x} y={n.y + 20} textAnchor="middle" fontSize="8.5" fontFamily="var(--font-label)">
              {n.l}
            </text>
          </g>
        ))}
      </svg>
      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[10px]">
        {(["strong", "developing", "attention", "review", "unassessed"] as const).map((s) => (
          <span key={s} className="flex items-center gap-1.5">
            <span className="size-2 rounded-full border border-ink" style={{ background: statusStyle[s] }} />
            {s === "attention" ? "needs attention" : s === "review" ? "review due" : s}
          </span>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between gap-3 border-t border-line pt-3 text-[12px]">
        <span>
          <strong>Components</strong> · 6 attempts, 2 unassisted
        </span>
        <span className="border border-ink px-2 py-0.5 font-mono text-[10px]">Disagree</span>
      </div>
    </Card>
  );
}

const tabs = [
  { id: "practise", label: "Practise", caption: "Real PYQs. Your confidence on every answer. Hints one step at a time.", Panel: PractisePanel },
  { id: "diagnose", label: "Diagnose", caption: "Wrong answer? Aceraa ranks the likely causes and checks the top one with a single question.", Panel: DiagnosePanel },
  { id: "fix", label: "Fix", caption: "A short lesson on just the missing piece, often with an animation you can play with.", Panel: FixPanel },
  { id: "retest", label: "Re-test", caption: "A Today plan sized to your time, with re-tests booked for after you would have forgotten.", Panel: RetestPanel },
  { id: "map", label: "Map", caption: "Every skill, its status and the evidence behind it. Disagree with any label.", Panel: MapPanel },
];

export function Showcase() {
  const [active, setActive] = useState(0);
  const base = useId();
  const { Panel, caption } = tabs[active];

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (active + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length;
    setActive(next);
    document.getElementById(`${base}-tab-${next}`)?.focus();
  };

  return (
    <section id="product" className="grain scroll-mt-12 py-24 text-paper sm:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div data-reveal>
            <Label className="mb-5 text-paper/70">Inside Aceraa</Label>
            <h2 className="display text-[clamp(2.8rem,6vw,5.2rem)]">One loop. Five screens.</h2>
          </div>
          <p data-reveal style={{ ["--d" as string]: 1 }} className="max-w-md leading-relaxed text-paper/75 lg:justify-self-end">
            You will not find a feed, a streak counter or a video library here. Just the shortest
            path from a mistake to understanding that lasts.
          </p>
        </div>

        <div data-reveal className="relative mt-12 overflow-hidden border-[10px] border-paper">
          <Image
            src={lavender}
            alt=""
            fill
            sizes="(min-width: 1240px) 1200px, 100vw"
            placeholder="blur"
            className="object-cover object-[50%_75%]"
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-ink/30 via-transparent to-ink/50" />

          <div className="relative grid min-h-[600px] gap-6 p-4 pb-24 sm:min-h-[560px] sm:p-8 sm:pb-24 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:p-12 lg:pb-24">
            <div
              id={`${base}-panel`}
              role="tabpanel"
              aria-labelledby={`${base}-tab-${active}`}
              className="contents"
            >
              <p key={`c-${active}`} className="rise display max-w-sm text-[clamp(1.8rem,3.2vw,2.6rem)] leading-[1.02] drop-shadow-[0_2px_12px_rgb(0_0_0/0.35)]">
                {caption}
              </p>
              <div key={`p-${active}`} className="rise flex justify-center lg:justify-end" style={{ ["--d" as string]: 1 }}>
                <Panel />
              </div>
            </div>
          </div>

          {/* Tab bar, docked to the bottom of the stage. */}
          <div
            role="tablist"
            aria-label="Aceraa screens"
            onKeyDown={onKey}
            className="no-scrollbar absolute inset-x-3 bottom-3 flex gap-1 overflow-x-auto bg-ink/85 p-1 backdrop-blur-sm sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2"
          >
            {tabs.map((t, i) => (
              <button
                key={t.id}
                id={`${base}-tab-${i}`}
                role="tab"
                type="button"
                aria-selected={i === active}
                aria-controls={`${base}-panel`}
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
                className={cn(
                  "h-9 shrink-0 cursor-pointer px-4 text-[13px] transition-colors sm:px-5",
                  i === active ? "bg-paper text-ink" : "text-paper/75 hover:text-paper"
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

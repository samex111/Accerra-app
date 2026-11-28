"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { Bell, BookOpen, Check, FileText } from "lucide-react";

import { Label } from "@/components/brand/primitives";
import { features } from "@/lib/content";
import { cn } from "@/lib/utils";

/* Each feature plays a short, looping mock of what it does.
   The physics in these screens is correct on purpose. */

/* ── Motion helpers ────────────────────────────────────────── */

function subscribeMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
function useReducedMotion() {
  return useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );
}

/* Counts 0 → count one tick at a time, holds the finished state,
   then starts again. With reduced motion it shows the end state. */
function useSteps(count: number, ms = 900, hold = 3200) {
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const t = setTimeout(() => setStep((s) => (s >= count ? 0 : s + 1)), step >= count ? hold : ms);
    return () => clearTimeout(t);
  }, [step, count, ms, hold, reduced]);
  return reduced ? count : step;
}

function show(on: boolean) {
  return cn("transition-all duration-500 ease-out", on ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0");
}

/* ── Small parts ───────────────────────────────────────────── */

function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("bg-paper p-4 text-ink shadow-[0_30px_60px_-25px_rgb(0_0_0/0.45)] sm:p-5", className)}>
      {children}
    </div>
  );
}

function Meta({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("font-mono text-[10px] tracking-wide text-muted-foreground uppercase", className)}>{children}</p>;
}

function Chip({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex h-6 items-center border border-line px-2 font-mono text-[10px] text-ink/80", className)}>
      {children}
    </span>
  );
}

function Spinner() {
  return <span aria-hidden className="size-3 animate-spin rounded-full border-[1.5px] border-ink border-t-transparent" />;
}

function Ask({ children, on = true }: { children: React.ReactNode; on?: boolean }) {
  return (
    <div className={cn("flex justify-end", show(on))}>
      <p className="max-w-[85%] bg-ink px-3.5 py-2.5 text-[13px] leading-snug text-paper">{children}</p>
    </div>
  );
}

/* ── 1. Aceraa Intelligence: the reasoning trace ──────────── */

const trace = [
  { k: "Analysing", t: "Reading the question you typed" },
  { k: "Concept", t: "Newton's second law, in its momentum form: F = dp/dt" },
  { k: "History", t: "Second law: uncertain · 3 of 7 right · last slip 9 days ago" },
  { k: "Decision", t: "Start from the definition. Skip the chapter recap." },
  { k: "NCERT", t: "Rate of change of momentum is proportional to the applied force", src: "Class 11 · §4.5" },
  { k: "Module", t: "Your Laws of Motion module, Q 14: a rocket ejecting gas" },
  { k: "Test", t: "5 questions on variable mass · 12 min · no hints" },
  { k: "Evidence", t: "Your September and October tests: same step missed twice" },
];

function IntelligencePanel() {
  const step = useSteps(trace.length, 850);
  const done = step >= trace.length;
  return (
    <div className="flex w-full max-w-[480px] flex-col gap-3">
      <Ask>Why does a rocket keep speeding up if its thrust stays the same?</Ask>
      <Card>
        <div className="flex items-center justify-between gap-3">
          <p className="flex items-center gap-2 text-[14px] font-semibold">
            <span className={cn("size-2.5 rounded-full", done ? "bg-sage" : "animate-pulse bg-lilac")} />
            Aceraa Intelligence
          </p>
          <Meta>{done ? "Ready" : "Thinking"}</Meta>
        </div>
        <ol className="mt-3 space-y-1.5">
          {trace.map((r, i) => (
            <li key={r.k} className={cn("grid grid-cols-[1rem_4.6rem_1fr] items-start gap-2 text-[12.5px] leading-snug", show(step >= i))}>
              <span className="mt-0.5 grid size-4 place-items-center">
                {step > i ? <Check aria-hidden className="size-3.5 text-sage" strokeWidth={3} /> : step === i ? <Spinner /> : null}
              </span>
              <span className="mt-px font-mono text-[10px] text-muted-foreground uppercase">{r.k}</span>
              <span className={cn(r.k === "NCERT" && "font-serif text-[15px] leading-tight italic")}>
                {r.t}
                {r.src && <span className="ml-1.5 font-sans text-[10px] not-italic text-muted-foreground">{r.src}</span>}
              </span>
            </li>
          ))}
        </ol>
        <p className={cn("mt-4 border-t border-line pt-3 text-[13px] leading-snug", show(done))}>
          Thrust is constant, but the rocket keeps losing mass. Same force, less mass: the
          acceleration grows. <strong>Your gap is the momentum form, not the formula.</strong>
        </p>
      </Card>
    </div>
  );
}

/* ── 2. Knowledge graph: tracing back to the missing piece ── */

const gNodes = [
  { x: 150, y: 34, l: "Torque" },
  { x: 85, y: 96, l: "Cross product" },
  { x: 222, y: 96, l: "Moment arm" },
  { x: 48, y: 164, l: "Components" },
  { x: 140, y: 164, l: "Vector addition" },
  { x: 250, y: 164, l: "Trig ratios" },
];
const gEdges: [number, number][] = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [3, 5]];

function GraphPanel() {
  const step = useSteps(4, 1100);
  /* step 1: torque lit, 2: cross product checked, 3: components found */
  const fill = (i: number) => {
    if (i === 0 && step >= 1) return "var(--lilac)";
    if (i === 1 && step >= 2) return "var(--sage)";
    if (i === 3 && step >= 3) return "var(--marigold)";
    return "var(--paper)";
  };
  const onPath = (a: number, b: number) => (a === 0 && b === 1 && step >= 2) || (a === 1 && b === 3 && step >= 3);
  const lines = [
    "You asked about torque.",
    "Cross product: strong, 5 of 5 unassisted.",
    "Components: 2 of 6. This is the missing piece.",
    "Fix components first, then come back to torque.",
  ];
  return (
    <Card className="w-full max-w-[480px]">
      <div className="flex items-baseline justify-between">
        <p className="text-[15px] font-semibold">Tracing prerequisites</p>
        <Meta>Built on NCERT</Meta>
      </div>
      <svg viewBox="0 0 300 190" className="mt-2 w-full" role="img" aria-label="Torque traced back through cross product to components">
        {gEdges.map(([a, b]) => (
          <line
            key={`${a}-${b}`}
            x1={gNodes[a].x}
            y1={gNodes[a].y}
            x2={gNodes[b].x}
            y2={gNodes[b].y}
            stroke={onPath(a, b) ? "var(--ink)" : "var(--sand)"}
            strokeWidth={onPath(a, b) ? 2 : 1.2}
            style={{ transition: "stroke 400ms, stroke-width 400ms" }}
          />
        ))}
        {gNodes.map((n, i) => (
          <g key={n.l}>
            {i === 3 && step >= 3 && (
              <circle cx={n.x} cy={n.y} r="14" fill="none" stroke="var(--marigold)" strokeWidth="1.5" className="animate-ping" style={{ transformOrigin: `${n.x}px ${n.y}px` }} />
            )}
            <circle cx={n.x} cy={n.y} r="9" fill={fill(i)} stroke="var(--ink)" strokeWidth={i === 3 && step >= 3 ? 2 : 1} style={{ transition: "fill 400ms" }} />
            <text x={n.x} y={i === 0 ? n.y - 14 : n.y + 22} textAnchor="middle" fontSize="9" fontFamily="var(--font-label)">
              {n.l}
            </text>
          </g>
        ))}
      </svg>
      <ul className="mt-2 space-y-1 border-t border-line pt-3 text-[13px]">
        {lines.map((l, i) => (
          <li key={l} className={cn("flex gap-2", show(step >= i + 1), i === 2 && "font-medium")}>
            <span className="font-mono text-[10px] leading-5 text-muted-foreground">0{i + 1}</span>
            {l}
          </li>
        ))}
      </ul>
    </Card>
  );
}

/* ── 3. NCERT, word for word ──────────────────────────────── */

function NcertPanel() {
  const step = useSteps(4, 1000);
  return (
    <div className="flex w-full max-w-[470px] flex-col gap-3">
      <Ask>What exactly is Newton&apos;s second law?</Ask>
      <Card className={cn("border-l-4 border-marigold", show(step >= 1))}>
        <div className="flex items-center gap-2">
          <BookOpen aria-hidden className="size-4 text-clay" />
          <Meta>NCERT · Class 11 Physics · Ch 4 · §4.5</Meta>
        </div>
        <blockquote className="mt-3 font-serif text-[19px] leading-snug italic">
          “The rate of change of momentum of a body is directly proportional to the applied force
          and takes place in the direction in which the force acts.”
        </blockquote>
      </Card>
      <Card className={show(step >= 2)}>
        <Meta>In symbols</Meta>
        <p className="mt-1.5 font-mono text-[14px]">
          F = dp/dt <span className="text-muted-foreground">→</span> F = ma, only when m is constant
        </p>
      </Card>
      <Card className={show(step >= 3)}>
        <Meta>How JEE tests it</Meta>
        <div className="mt-2 flex flex-wrap gap-1.5">
          <Chip>Variable mass · rockets</Chip>
          <Chip>Impulse = Δp</Chip>
          <Chip>Connected bodies</Chip>
          <Chip>Conveyor belts</Chip>
        </div>
      </Card>
    </div>
  );
}

/* ── 4. Modules become practice ───────────────────────────── */

const moduleQs = [
  { q: "Q 7 · Two blocks joined by a string over a pulley", s: ["Free-body diagram", "Constraint relations"] },
  { q: "Q 14 · A rocket ejects gas at 500 m/s", s: ["Variable mass", "Second law"] },
  { q: "Q 22 · A block on a rough incline", s: ["Friction", "Components"] },
];

function ModulesPanel() {
  const step = useSteps(5, 900);
  const pct = step === 0 ? 8 : step === 1 ? 55 : 100;
  return (
    <Card className="w-full max-w-[470px]">
      <div className="flex items-center gap-3 border border-line p-3">
        <span className="grid size-9 shrink-0 place-items-center bg-coral text-ink">
          <FileText aria-hidden className="size-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-medium">Laws-of-Motion-Module-2.pdf</p>
          <div className="mt-1.5 h-1.5 bg-paper-2">
            <div className="h-full bg-ink transition-[width] duration-700 ease-out" style={{ width: `${pct}%` }} />
          </div>
        </div>
        <Meta className="shrink-0">{step >= 2 ? "38 found" : "24 pages"}</Meta>
      </div>
      <Meta className="mt-4">{step >= 2 ? "Questions, tagged to skills" : "Reading the module"}</Meta>
      <ul className="mt-2 space-y-2">
        {moduleQs.map((m, i) => (
          <li key={m.q} className={cn("border-b border-line pb-2", show(step >= i + 2))}>
            <p className="text-[13px]">{m.q}</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {m.s.map((s) => (
                <Chip key={s} className="border-ink/40 bg-lilac/35">
                  {s}
                </Chip>
              ))}
            </div>
          </li>
        ))}
      </ul>
      <p className={cn("mt-3 flex items-center gap-2 text-[13px] font-medium", show(step >= 5))}>
        <Check aria-hidden className="size-4 text-sage" strokeWidth={3} />
        Added to your practice. Only you can see these.
      </p>
    </Card>
  );
}

/* ── 5. Tests compared across months ──────────────────────── */

const tests = ["Sep 14", "Oct 12", "Nov 16"];
const testScores = ["11/25", "15/25", "19/25"];
const testRows: { skill: string; r: (0 | 1)[] }[] = [
  { skill: "Pulley constraints", r: [1, 1, 1] },
  { skill: "Friction", r: [0, 1, 1] },
  { skill: "Second law", r: [0, 0, 1] },
  { skill: "Components on an incline", r: [0, 0, 0] },
];

function TestsPanel() {
  const step = useSteps(4, 1000);
  return (
    <Card className="w-full max-w-[480px]">
      <div className="flex items-baseline justify-between">
        <p className="text-[15px] font-semibold">Three tests, read together</p>
        <Meta>Laws of Motion</Meta>
      </div>
      <div className="mt-3 grid grid-cols-[minmax(0,1fr)_repeat(3,3.6rem)] gap-x-1.5 gap-y-1.5 text-[12px] sm:grid-cols-[minmax(0,1fr)_repeat(3,4.4rem)]">
        <span />
        {tests.map((t, j) => (
          <span key={t} className={cn("text-center", show(step >= j + 1))}>
            <span className="block font-mono text-[10px] text-muted-foreground">{t}</span>
            <span className="block font-semibold">{testScores[j]}</span>
          </span>
        ))}
        {testRows.map((row) => (
          <div key={row.skill} className="contents">
            <span className="self-center leading-tight">{row.skill}</span>
            {row.r.map((ok, j) => (
              <span
                key={j}
                className={cn(
                  "h-7 transition-all duration-500",
                  step >= j + 1 ? (ok ? "bg-sage" : "bg-marigold") : "bg-paper-2",
                  step >= 4 && row.r.every((v) => v === 0) && "ring-2 ring-ink ring-inset"
                )}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-3 flex gap-3 font-mono text-[10px]">
        <span className="flex items-center gap-1.5"><span className="size-2 bg-sage" />right</span>
        <span className="flex items-center gap-1.5"><span className="size-2 bg-marigold" />missed</span>
      </div>
      <div className={cn("mt-3 border-t border-line pt-3 text-[13px] leading-snug", show(step >= 4))}>
        <Meta>Evidence · Sep Q4 · Oct Q9 · Nov Q7</Meta>
        <p className="mt-1">
          Same step all three times: you took <strong>mg cos θ</strong> along the slope. Your score
          rose; this one habit did not move.
        </p>
      </div>
    </Card>
  );
}

/* ── 6. Your own map ──────────────────────────────────────── */

const chaptersMap = [
  { c: "Vectors", s: [9, 3, 1, 1] },
  { c: "Kinematics", s: [14, 8, 3, 4] },
  { c: "Laws of Motion", s: [6, 5, 4, 2] },
  { c: "Friction", s: [2, 3, 2, 3] },
  { c: "Work and Energy", s: [3, 2, 1, 8] },
  { c: "Rotation", s: [0, 2, 3, 19] },
];
const mapTones = ["bg-sage", "bg-sky", "bg-marigold", "bg-paper-2"];
const mapLabels = ["strong", "developing", "needs attention", "not tested yet"];

function MapPanel() {
  const step = useSteps(chaptersMap.length + 1, 450, 3600);
  return (
    <Card className="w-full max-w-[480px]">
      <div className="flex items-baseline justify-between">
        <p className="text-[15px] font-semibold">What you know</p>
        <Meta>132 skills · Mechanics</Meta>
      </div>
      <ul className="mt-4 space-y-2.5">
        {chaptersMap.map((ch, i) => {
          const total = ch.s.reduce((a, b) => a + b, 0);
          return (
            <li key={ch.c} className="grid grid-cols-[6.5rem_1fr] items-center gap-3 text-[12px]">
              <span className="leading-tight">{ch.c}</span>
              <span className="flex h-3 overflow-hidden bg-paper-2">
                {ch.s.map((n, j) => (
                  <span
                    key={j}
                    className={cn(mapTones[j], "h-full transition-[width] duration-700 ease-out", j === 3 && "border-l border-dashed border-ink/30")}
                    style={{ width: step > i ? `${(n / total) * 100}%` : "0%" }}
                  />
                ))}
              </span>
            </li>
          );
        })}
      </ul>
      <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[10px]">
        {mapLabels.map((l, j) => (
          <span key={l} className="flex items-center gap-1.5">
            <span className={cn("size-2 border border-ink/40", mapTones[j])} />
            {l}
          </span>
        ))}
      </div>
      <div className={cn("mt-4 border-t border-line pt-3 text-[13px] leading-snug", show(step > chaptersMap.length))}>
        <Meta>Learn next</Meta>
        <p className="mt-1">
          <strong>Friction on an incline.</strong> It needs Components, which is still shaky, so
          that comes first.
        </p>
      </div>
    </Card>
  );
}

/* ── 7. Revision, on time ─────────────────────────────────── */

const revision = [
  { tag: "Revise", t: "Projectile from a height", why: "fading · last right 21 days ago", c: "bg-lilac" },
  { tag: "Revise", t: "Friction on an incline", why: "re-test due today", c: "bg-marigold" },
  { tag: "Skip", t: "Vectors", why: "strong · held on two re-tests", c: "bg-sage" },
  { tag: "Skip", t: "Units and dimensions", why: "strong · held on three re-tests", c: "bg-sage" },
];

function RevisionPanel() {
  const step = useSteps(revision.length + 2, 750, 3600);
  return (
    <div className="flex w-full max-w-[460px] flex-col gap-3">
      <div className={cn("flex items-start gap-3 bg-ink p-3.5 text-paper shadow-[0_20px_40px_-20px_rgb(0_0_0/0.6)]", show(step >= 1))}>
        <span className="grid size-8 shrink-0 place-items-center bg-lilac text-ink">
          <Bell aria-hidden className="size-4" />
        </span>
        <div className="text-[13px] leading-snug">
          <p className="flex justify-between gap-3 font-mono text-[10px] text-paper/60 uppercase">
            <span>Aceraa</span>
            <span>now</span>
          </p>
          <p className="mt-1">Projectile from a height is fading. Eight minutes today keeps it.</p>
        </div>
      </div>
      <Card>
        <div className="flex items-baseline justify-between">
          <p className="text-[15px] font-semibold">Tonight&apos;s revision · 20 min</p>
          <Meta>Test on Sunday</Meta>
        </div>
        <ul className="mt-3 space-y-2">
          {revision.map((r, i) => (
            <li key={r.t} className={cn("flex items-center gap-3 border border-line px-3 py-2 text-[13px]", show(step >= i + 2), r.tag === "Skip" && "text-muted-foreground")}>
              <span className={cn("w-12 shrink-0 py-0.5 text-center font-mono text-[10px] text-ink", r.c)}>{r.tag}</span>
              <span className="min-w-0">
                <span className={cn("block", r.tag === "Skip" && "line-through decoration-ink/30")}>{r.t}</span>
                <span className="block font-mono text-[10px] text-muted-foreground">{r.why}</span>
              </span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

/* ── 8. Every day, on record: a contribution grid ──────── */

const WEEKS = 29;
const DAYS = WEEKS * 7; /* about 200 days, a full grid */
const END_UTC = Date.UTC(2026, 10, 28);
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const FEATURED = DAYS - 5;

/* Integer hash, so the server and every browser draw the same grid. */
function hash(n: number) {
  let x = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b);
  x ^= x >>> 13;
  x = Math.imul(x, 0xc2b2ae35);
  x ^= x >>> 16;
  return (x >>> 0) / 4294967296;
}

type Day = { planned: number; done: number; carried: number; missed: number };
const dayData: Day[] = Array.from({ length: DAYS }, (_, i) => {
  if (i === FEATURED) return { planned: 5, done: 2, carried: 1, missed: 2 };
  const planned = 3 + Math.floor(hash(i + 7) * 4);
  const form = 0.4 + 0.55 * (i / DAYS) + (hash(i + 911) - 0.5) * 0.5;
  const done = hash(i + 3) < 0.07 ? 0 : Math.max(0, Math.min(planned, Math.round(planned * form)));
  const left = planned - done;
  const carried = left > 0 ? 1 : 0;
  return { planned, done, carried, missed: left - carried };
});

const dayTotals = (() => {
  let tasks = 0;
  let done = 0;
  let run = 0;
  let best = 0;
  for (const d of dayData) {
    tasks += d.planned;
    done += d.done;
    run = d.done > 0 ? run + 1 : 0;
    best = Math.max(best, run);
  }
  return { tasks, pct: Math.round((done / tasks) * 100), best };
})();

function dayDate(i: number, offset = 0) {
  const d = new Date(END_UTC - (DAYS - 1 - i - offset) * 86400000);
  return {
    long: `${WEEKDAYS[d.getUTCDay()]}, ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`,
    short: `${WEEKDAYS[d.getUTCDay()]} ${d.getUTCDate()}`,
    month: MONTHS[d.getUTCMonth()],
  };
}

function level(d: Day) {
  const r = d.done / d.planned;
  return r === 0 ? 0 : r < 0.4 ? 1 : r < 0.7 ? 2 : r < 1 ? 3 : 4;
}
const levelTone = ["bg-paper-2", "bg-sage/30", "bg-sage/55", "bg-sage/80", "bg-sage"];

const taskPool = [
  "Re-test: projectile from a height",
  "Fix: components on an incline",
  "10 PYQs on friction",
  "Module 2, questions 1 to 8",
  "NCERT on friction, then 3 questions",
  "Revise: units and dimensions",
  "Laws of Motion test, 25 minutes",
];

function DaysPanel() {
  const step = useSteps(4, 1100, 4200);
  /* A tapped day stops the loop and stays open. */
  const [pick, setPick] = useState<number | null>(null);
  const day = pick ?? FEATURED;
  const open = pick !== null || step >= 2;
  const d = dayData[day];
  const tasks = Array.from({ length: d.planned }, (_, k) => ({
    t: taskPool[(day + k) % taskPool.length],
    s: k < d.done ? "done" : k < d.done + d.missed ? "missed" : "carried",
  }));
  const reveal = (k: number) => pick !== null || step >= 3 || (step >= 2 && k < d.done);

  return (
    <Card className="w-full max-w-[480px]">
      <div className="flex items-baseline justify-between">
        <p className="text-[15px] font-semibold">Your days</p>
        <Meta>{WEEKS} weeks · tap any day</Meta>
      </div>
      <div className="mt-3 flex justify-between font-mono text-[10px] text-muted-foreground">
        <span>{dayDate(0).month}</span>
        <span>{dayDate(DAYS - 1).month}</span>
      </div>
      <div
        role="img"
        aria-label={`${DAYS} days of daily plans. ${dayTotals.pct}% of ${dayTotals.tasks} tasks done.`}
        className="mt-1 grid grid-flow-col grid-rows-7 gap-[3px]"
        style={{ gridTemplateColumns: `repeat(${WEEKS}, minmax(0, 1fr))` }}
      >
        {dayData.map((dd, i) => (
          <span
            key={i}
            title={`${dayDate(i).long}: ${dd.done} of ${dd.planned} done`}
            onClick={() => setPick(i)}
            className={cn(
              "aspect-square cursor-pointer transition-opacity duration-300 hover:outline hover:outline-1 hover:outline-ink",
              levelTone[level(dd)],
              pick !== null || step >= 1 ? "opacity-100" : "opacity-0",
              i === day && open && "outline outline-2 outline-offset-1 outline-ink"
            )}
            style={{ transitionDelay: pick !== null ? "0ms" : `${Math.floor(i / 7) * 22}ms` }}
          />
        ))}
      </div>
      <div className="mt-2 flex items-center justify-between gap-3 font-mono text-[10px] text-muted-foreground">
        <span>
          {dayTotals.tasks} tasks · {dayTotals.pct}% done · best run {dayTotals.best} days
        </span>
        <span className="flex shrink-0 items-center gap-[3px]">
          less
          {levelTone.map((t) => (
            <span key={t} className={cn("size-2", t)} />
          ))}
          more
        </span>
      </div>

      {/* The day opens out of the grid. */}
      <div className={cn("grid transition-[grid-template-rows] duration-500 ease-out", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
        <div className="overflow-hidden">
          <div className="mt-3 border-t border-line pt-3">
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-[14px] font-semibold">{dayDate(day).long}</p>
              <Meta>{d.planned} tasks</Meta>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <Chip className="border-sage bg-sage/25">{d.done} done</Chip>
              <Chip className="border-coral/60 bg-coral/15">{d.missed} not done</Chip>
              <Chip className="border-marigold bg-marigold/25">
                {d.carried} moved to {dayDate(day, 1).short}
              </Chip>
            </div>
            <ul className="mt-2.5 space-y-1">
              {tasks.map((t, k) => (
                <li key={t.t} className={cn("flex items-center gap-2 text-[12.5px]", show(reveal(k)))}>
                  {t.s === "done" ? (
                    <Check aria-hidden className="size-3.5 shrink-0 text-sage" strokeWidth={3} />
                  ) : t.s === "missed" ? (
                    <span aria-hidden className="mx-[3px] h-0.5 w-2 shrink-0 bg-coral" />
                  ) : (
                    <span aria-hidden className="w-3.5 shrink-0 text-center font-mono text-[11px] text-clay">→</span>
                  )}
                  <span className={cn(t.s === "missed" && "text-muted-foreground")}>{t.t}</span>
                  {t.s === "carried" && <span className="ml-auto font-mono text-[10px] text-clay">{dayDate(day, 1).short}</span>}
                </li>
              ))}
            </ul>
            <p className={cn("mt-2.5 font-mono text-[10px] text-muted-foreground", show(reveal(d.planned)))}>
              Recorded. What was missed feeds tomorrow&apos;s plan.
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}

/* ── Section ──────────────────────────────────────────────── */

const panels: Record<(typeof features)[number]["id"], { Panel: () => React.ReactNode; tone: string }> = {
  intelligence: { Panel: IntelligencePanel, tone: "bg-sky" },
  graph: { Panel: GraphPanel, tone: "bg-lilac" },
  ncert: { Panel: NcertPanel, tone: "bg-marigold" },
  modules: { Panel: ModulesPanel, tone: "bg-rose" },
  tests: { Panel: TestsPanel, tone: "bg-sky" },
  map: { Panel: MapPanel, tone: "bg-sage" },
  revision: { Panel: RevisionPanel, tone: "bg-lilac" },
  days: { Panel: DaysPanel, tone: "bg-marigold" },
};

/* Pinning needs a wide screen; on short ones the stage shrinks to fit. */
const PIN_QUERY = "(min-width: 1024px) and (min-height: 600px)";
function subscribePin(cb: () => void) {
  const mq = window.matchMedia(PIN_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
function subscribeResize(cb: () => void) {
  window.addEventListener("resize", cb);
  return () => window.removeEventListener("resize", cb);
}

/* Pinned stage height: 44rem, or the screen minus room for the header. */
const STAGE_H = "min(44rem, calc(100svh - 6rem))";
/* The tallest mock is about this tall; shorter stages zoom mocks down. */
const PANEL_H = 580;
/* Scroll distance per feature while the stage is pinned, in viewport heights. */
const STEP_VH = 0.45;
/* Upward scroll needed to release the pin, so trackpad jitter does not. */
const RELEASE_PX = 40;

export function Features() {
  const [active, setActive] = useState(0);
  const base = useId();
  const f = features[active];
  const { Panel, tone } = panels[f.id];

  const canPin = useSyncExternalStore(subscribePin, () => window.matchMedia(PIN_QUERY).matches, () => false);
  /* Armed: the stage pins and scrolling down steps through the features,
     forward only. Scrolling up releases it at once, so the page goes
     straight up instead of replaying the features backwards. It re-arms
     once the section is below the screen again. */
  const [armed, setArmed] = useState(true);
  const armedRef = useRef(true);
  const runwayRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const pinned = canPin && armed;
  /* Zoom for the mock so it fits a pinned stage on short screens:
     stage height, less its border and padding (10+10+32+88 px). */
  const viewH = useSyncExternalStore(subscribeResize, () => window.innerHeight, () => 900);
  const fit = Math.min(1, (Math.min(704, viewH - 96) - 140) / PANEL_H);

  useEffect(() => {
    if (!canPin) return;
    let lastY = window.scrollY;
    let upBy = 0;
    const onScroll = () => {
      const y = window.scrollY;
      upBy = y < lastY ? upBy + (lastY - y) : 0;
      const up = upBy > RELEASE_PX;
      lastY = y;
      const runway = runwayRef.current;
      const stage = stageRef.current;
      if (!runway || !stage) return;
      const r = runway.getBoundingClientRect();

      if (!armedRef.current) {
        if (r.top > window.innerHeight) {
          armedRef.current = true;
          setArmed(true);
          setActive(0);
        }
        return;
      }

      const pinTop = parseFloat(getComputedStyle(stage).top) || 0;
      const into = pinTop - r.top;
      if (into <= 2) return;

      if (up) {
        /* Release: drop the scroll runway and shift the scroll by the same
           amount, so nothing on screen jumps. */
        const before = stage.getBoundingClientRect().top;
        armedRef.current = false;
        flushSync(() => setArmed(false));
        const after = stage.getBoundingClientRect().top;
        window.scrollBy({ top: after - before, behavior: "instant" });
        lastY = window.scrollY;
        upBy = 0;
        return;
      }

      const idx = Math.min(features.length - 1, Math.floor(into / (window.innerHeight * STEP_VH)));
      setActive((a) => Math.max(a, idx));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [canPin]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (active + (e.key === "ArrowRight" ? 1 : features.length - 1)) % features.length;
    setActive(next);
    document.getElementById(`${base}-tab-${next}`)?.focus();
  };

  return (
    <section id="features" className="grain scroll-mt-12 py-24 text-paper sm:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div data-reveal>
            <Label className="mb-5 text-paper/70">Features</Label>
            <h2 className="display text-[clamp(2.8rem,6vw,5.2rem)]">
              An intelligence that knows the student, not just the question.
            </h2>
          </div>
          <p data-reveal style={{ ["--d" as string]: 1 }} className="max-w-md leading-relaxed text-paper/75 lg:justify-self-end">
            A general AI chat answers what is in front of it and forgets you by next week. Aceraa
            Intelligence starts from NCERT, the PYQs and your own modules, and from every answer you
            have ever given.
          </p>
        </div>

        {/* The runway gives the pinned stage room to scroll through every feature. */}
        <div
          ref={runwayRef}
          className="mt-12"
          style={pinned ? { height: `calc(${STAGE_H} + ${features.length * STEP_VH * 100}vh)` } : undefined}
        >
          {/* The stage: a paper-framed colour field, caption left, live mock right. */}
          <div
            ref={stageRef}
            className={cn(
              "relative overflow-hidden border-[10px] border-paper",
              pinned && "sticky"
            )}
            style={pinned ? { height: STAGE_H, top: `max(5rem, calc(50svh - ${STAGE_H} / 2 + 1rem))` } : undefined}
          >
            <div aria-hidden className={cn("speckle absolute inset-0 transition-colors duration-700", tone)} />
            <div aria-hidden className="dither absolute top-0 right-0 h-full w-[38%] bg-ink/25" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-ink/25 via-transparent to-ink/45" />

            <div
              id={`${base}-panel`}
              role="tabpanel"
              aria-labelledby={`${base}-tab-${active}`}
              className={cn(
                "relative grid h-full gap-8 p-4 pb-24 sm:p-8 sm:pb-24 lg:grid-cols-[0.8fr_1.2fr] lg:items-center",
                pinned ? "lg:p-8 lg:pb-[5.5rem]" : "min-h-[680px] lg:min-h-[640px] lg:p-12 lg:pb-24"
              )}
            >
              <div key={`c-${f.id}`} className="rise text-ink">
                <p className="font-mono text-[11px] uppercase">
                  0{active + 1} · {f.title}
                </p>
                <p className="display mt-4 max-w-sm text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.0]">{f.line}</p>
                <p className="mt-5 max-w-sm text-[14px] leading-relaxed">{f.body}</p>
                {pinned && active < features.length - 1 && (
                  <p className="mt-8 flex items-center gap-2 font-mono text-[11px] uppercase">
                    <span aria-hidden className="animate-bounce">↓</span>
                    Scroll for {features[active + 1].tab}
                  </p>
                )}
              </div>
              <div key={`p-${f.id}`} className="rise flex justify-center lg:justify-end" style={{ ["--d" as string]: 1 }}>
                <div className="flex w-full justify-center lg:justify-end" style={pinned && fit < 1 ? { zoom: fit } : undefined}>
                  <Panel />
                </div>
              </div>
            </div>

            {/* Tab bar, docked to the bottom of the stage. */}
            <div
              role="tablist"
              aria-label="Aceraa features"
              onKeyDown={onKey}
              className="no-scrollbar absolute inset-x-3 bottom-3 flex gap-1 overflow-x-auto bg-ink/85 p-1 backdrop-blur-sm sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2"
            >
              {features.map((t, i) => (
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
                  {t.tab}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

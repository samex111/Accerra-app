"use client";

import { useEffect, useRef, useState } from "react";
import { Play, RotateCcw } from "lucide-react";

/* A block on a smooth incline. Drag the angle: the weight splits into
   mg sin θ along the slope and mg cos θ into it, the normal reaction
   balances the second, and the first gives a = g sin θ. "Release"
   slides the block with that acceleration. */

const G = 10;
const M = 2;
const L = 280; // slope length in SVG units
const BASE = { x: 380, y: 250 }; // bottom-right corner of the incline
const PX_PER_M = 42;
const BOX = 34;
/* Where the released block stops: mid-slope, so its arrows stay in view. */
const STOP = L * 0.55;

const fmt = (n: number) => (Math.abs(n) < 0.05 ? "0" : n.toFixed(1));

function Arrow({ x, y, dx, dy, color, dashed }: {
  x: number; y: number; dx: number; dy: number; color: string; dashed?: boolean;
}) {
  const len = Math.hypot(dx, dy);
  if (len < 3) return null;
  const ux = dx / len, uy = dy / len;
  const tip = { x: x + dx, y: y + dy };
  const head = 8;
  const left = { x: tip.x - ux * head - uy * head * 0.55, y: tip.y - uy * head + ux * head * 0.55 };
  const right = { x: tip.x - ux * head + uy * head * 0.55, y: tip.y - uy * head - ux * head * 0.55 };
  return (
    <g stroke={color} fill={color}>
      <line x1={x} y1={y} x2={tip.x - ux * head * 0.6} y2={tip.y - uy * head * 0.6} strokeWidth={2.4} strokeDasharray={dashed ? "5 4" : undefined} />
      <polygon points={`${tip.x},${tip.y} ${left.x},${left.y} ${right.x},${right.y}`} stroke="none" />
    </g>
  );
}

export function InclineLab() {
  const [deg, setDeg] = useState(30);
  const [parts, setParts] = useState(true);
  const [s, setS] = useState(40); // distance of the block from the top, SVG units
  const [running, setRunning] = useState(false);
  const raf = useRef(0);

  const th = (deg * Math.PI) / 180;
  const a = G * Math.sin(th);
  const along = M * G * Math.sin(th);
  const into = M * G * Math.cos(th);

  useEffect(() => {
    if (!running) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    const s0 = 40;
    const tick = (now: number) => {
      const t = (now - start) / 1000;
      const next = s0 + 0.5 * a * t * t * PX_PER_M * 0.35;
      if (reduce || next >= STOP) {
        setS(STOP);
        setRunning(false);
        return;
      }
      setS(next);
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [running, a]);

  const reset = () => {
    cancelAnimationFrame(raf.current);
    setRunning(false);
    setS(40);
  };

  // Geometry
  const top = { x: BASE.x - L * Math.cos(th), y: BASE.y - L * Math.sin(th) };
  const corner = { x: top.x, y: BASE.y };
  const dir = { x: Math.cos(th), y: Math.sin(th) }; // down the slope
  const n = { x: Math.sin(th), y: -Math.cos(th) }; // outward normal
  const foot = { x: top.x + dir.x * (s + BOX / 2), y: top.y + dir.y * (s + BOX / 2) };
  const c = { x: foot.x + n.x * (BOX / 2), y: foot.y + n.y * (BOX / 2) };
  const k = 2.6; // SVG units per newton
  const W = M * G * k;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-center">
      <div className="bg-paper p-2 sm:p-4">
        <svg viewBox="0 0 420 300" className="h-auto w-full" role="img" aria-label={`A block on a smooth incline at ${deg} degrees, with its weight resolved along and into the slope.`}>
          <polygon points={`${top.x},${top.y} ${BASE.x},${BASE.y} ${corner.x},${corner.y}`} fill="var(--paper-2)" stroke="var(--ink)" strokeWidth={1.5} />
          <line x1={10} y1={BASE.y} x2={410} y2={BASE.y} stroke="var(--ink)" strokeWidth={1.5} />
          {/* angle arc at the bottom-right corner */}
          <path d={`M ${BASE.x - 46} ${BASE.y} A 46 46 0 0 1 ${BASE.x - 46 * Math.cos(th)} ${BASE.y - 46 * Math.sin(th)}`} fill="none" stroke="var(--ink)" strokeWidth={1.2} />
          <text x={BASE.x - 30 * Math.cos(th / 2) - 6} y={BASE.y - 30 * Math.sin(th / 2) + 5} fontSize={11} fontFamily="var(--font-label), monospace">θ</text>

          <g transform={`translate(${c.x} ${c.y}) rotate(${deg})`}>
            <rect x={-BOX / 2} y={-BOX / 2} width={BOX} height={BOX} fill="var(--lilac)" stroke="var(--ink)" strokeWidth={1.5} />
          </g>

          <Arrow x={c.x} y={c.y} dx={0} dy={W} color="var(--ink)" />
          <Arrow x={c.x} y={c.y} dx={n.x * into * k} dy={n.y * into * k} color="var(--sage)" />
          {parts && (
            <>
              <Arrow x={c.x} y={c.y} dx={dir.x * along * k} dy={dir.y * along * k} color="var(--coral)" dashed />
              <Arrow x={c.x} y={c.y} dx={-n.x * into * k} dy={-n.y * into * k} color="var(--clay)" dashed />
            </>
          )}
        </svg>
        <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 px-2 pb-1 font-mono text-[12px]">
          {[
            ["mg", "var(--ink)", false],
            ["N", "var(--sage)", false],
            ...(parts
              ? [
                  ["mg sin θ (along)", "var(--coral)", true],
                  ["mg cos θ (into)", "var(--clay)", true],
                ]
              : []),
          ].map(([name, color, dashed]) => (
            <li key={name as string} className="flex items-center gap-2">
              <svg aria-hidden width="22" height="6">
                <line x1="0" y1="3" x2="22" y2="3" stroke={color as string} strokeWidth="2.4" strokeDasharray={dashed ? "5 4" : undefined} />
              </svg>
              {name}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <label className="block">
          <span className="flex items-baseline justify-between font-mono text-[12px]">
            <span>Angle θ</span>
            <span className="text-lg">{deg}°</span>
          </span>
          <input
            type="range"
            min={0}
            max={60}
            value={deg}
            onChange={(e) => {
              reset();
              setDeg(Number(e.target.value));
            }}
            className="mt-2 w-full accent-[var(--ink)]"
          />
        </label>

        <dl className="mt-5 grid grid-cols-2 gap-px bg-line text-sm" aria-live="polite">
          {[
            ["Weight mg", `${fmt(M * G)} N`],
            ["Along slope, mg sin θ", `${fmt(along)} N`],
            ["Into slope, mg cos θ", `${fmt(into)} N`],
            ["Normal reaction N", `${fmt(into)} N`],
            ["Acceleration g sin θ", `${fmt(a)} m/s²`],
            ["Mass", `${M} kg, g = ${G} m/s²`],
          ].map(([k2, v]) => (
            <div key={k2} className="bg-paper px-3 py-2.5">
              <dt className="font-mono text-[11px] text-ink/70">{k2}</dt>
              <dd className="mt-0.5 text-lg font-medium tabular-nums">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => (s > 40 ? reset() : setRunning(true))}
            disabled={running || deg === 0}
            className="inline-flex cursor-pointer items-center gap-2 bg-ink px-4 py-2 text-sm text-paper disabled:cursor-default disabled:opacity-50"
          >
            {s > 40 && !running ? <RotateCcw className="size-4" /> : <Play className="size-4" />}
            {s > 40 && !running ? "Reset" : "Release the block"}
          </button>
          <label className="inline-flex cursor-pointer items-center gap-2 border border-line px-4 py-2 text-sm">
            <input type="checkbox" checked={parts} onChange={(e) => setParts(e.target.checked)} className="accent-[var(--ink)]" />
            Show components
          </label>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-ink/75">
          Set θ to 0: the slope becomes a floor and mg sin θ vanishes. That is the quick check that
          sin goes along the slope and cos goes into it.
        </p>
      </div>
    </div>
  );
}

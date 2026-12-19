"use client";

import { useState } from "react";

/* A person standing on a scale in a lift. Slide the lift's acceleration:
   the scale reads the normal reaction N = m(g + a), not the weight. */

const G = 10;
const M = 50;

function describe(a: number) {
  if (a === 0) return "At rest, or moving up or down at constant speed.";
  if (a === -G) return "Free fall: the cable has snapped. The scale reads zero.";
  return a > 0
    ? "Speeding up on the way up, or slowing down on the way down."
    : "Speeding up on the way down, or slowing down on the way up.";
}

export function LiftLab() {
  const [a, setA] = useState(0);
  const N = M * (G + a);
  const k = 0.13; // SVG units per newton
  const cx = 150;
  const feet = 196;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr] lg:items-center">
      <div className="bg-paper p-2 sm:p-4">
        <svg viewBox="0 0 300 280" className="mx-auto h-auto w-full max-w-[340px]" role="img" aria-label={`A person on a scale in a lift accelerating at ${a} metres per second squared. The scale reads ${(N / G).toFixed(0)} kilograms.`}>
          {/* shaft and cable */}
          <line x1={cx} y1={0} x2={cx} y2={30} stroke="var(--ink)" strokeWidth={2} strokeDasharray={a === -G ? "4 6" : undefined} />
          {/* cabin */}
          <rect x={60} y={30} width={180} height={190} fill="var(--paper-2)" stroke="var(--ink)" strokeWidth={2} />
          {/* acceleration arrow beside the cabin */}
          {a !== 0 && (
            <g stroke="var(--marigold)" fill="var(--marigold)">
              <line x1={262} y1={125} x2={262} y2={125 - a * 6} strokeWidth={3} />
              <polygon points={a > 0 ? `256,${125 - a * 6} 268,${125 - a * 6} 262,${113 - a * 6}` : `256,${125 - a * 6} 268,${125 - a * 6} 262,${137 - a * 6}`} stroke="none" />
              <text x={276} y={128} fontSize={12} fontFamily="var(--font-label), monospace" stroke="none">a</text>
            </g>
          )}
          {/* scale */}
          <rect x={cx - 34} y={feet} width={68} height={16} fill="var(--ink)" />
          <text x={cx} y={feet + 12} textAnchor="middle" fontSize={10} fill="var(--paper)" fontFamily="var(--font-label), monospace">
            {(N / G).toFixed(0)} kg
          </text>
          {/* person */}
          <circle cx={cx} cy={82} r={13} fill="var(--lilac)" stroke="var(--ink)" strokeWidth={1.5} />
          <line x1={cx} y1={95} x2={cx} y2={150} stroke="var(--ink)" strokeWidth={3} />
          <line x1={cx} y1={108} x2={cx - 18} y2={135} stroke="var(--ink)" strokeWidth={3} />
          <line x1={cx} y1={108} x2={cx + 18} y2={135} stroke="var(--ink)" strokeWidth={3} />
          <line x1={cx} y1={150} x2={cx - 12} y2={feet} stroke="var(--ink)" strokeWidth={3} />
          <line x1={cx} y1={150} x2={cx + 12} y2={feet} stroke="var(--ink)" strokeWidth={3} />
          {/* forces on the person */}
          <g stroke="var(--ink)" fill="var(--ink)">
            <line x1={cx - 50} y1={120} x2={cx - 50} y2={120 + M * G * k - 8} strokeWidth={2.4} />
            <polygon points={`${cx - 56},${120 + M * G * k - 8} ${cx - 44},${120 + M * G * k - 8} ${cx - 50},${120 + M * G * k}`} />
            <text x={cx - 72} y={120 + M * G * k - 4} fontSize={12} fontFamily="var(--font-label), monospace" stroke="none">mg</text>
          </g>
          {N > 1 && (
            <g stroke="var(--sage)" fill="var(--sage)">
              <line x1={cx + 50} y1={feet} x2={cx + 50} y2={feet - N * k + 8} strokeWidth={2.4} />
              <polygon points={`${cx + 44},${feet - N * k + 8} ${cx + 56},${feet - N * k + 8} ${cx + 50},${feet - N * k}`} />
              <text x={cx + 58} y={feet - N * k + 6} fontSize={12} fontFamily="var(--font-label), monospace" stroke="none">N</text>
            </g>
          )}
          <line x1={20} y1={240} x2={280} y2={240} stroke="var(--line)" />
          <text x={cx} y={262} textAnchor="middle" fontSize={11} fontFamily="var(--font-label), monospace" fill="var(--ink)">
            N − mg = ma
          </text>
        </svg>
      </div>

      <div>
        <label className="block">
          <span className="flex items-baseline justify-between font-mono text-[12px]">
            <span>Lift acceleration a (up is +)</span>
            <span className="text-lg">{a > 0 ? `+${a}` : a} m/s²</span>
          </span>
          <input
            type="range"
            min={-10}
            max={10}
            value={a}
            onChange={(e) => setA(Number(e.target.value))}
            className="mt-2 w-full accent-[var(--ink)]"
          />
        </label>
        <p className="mt-3 min-h-12 text-sm leading-relaxed text-ink/75">{describe(a)}</p>

        <dl className="mt-3 grid grid-cols-3 gap-px bg-line text-sm" aria-live="polite">
          {[
            ["Weight mg", `${M * G} N`],
            ["Normal N = m(g + a)", `${N} N`],
            ["Scale reads", `${(N / G).toFixed(0)} kg`],
          ].map(([k2, v]) => (
            <div key={k2} className="bg-paper px-3 py-2.5">
              <dt className="font-mono text-[11px] text-ink/70">{k2}</dt>
              <dd className="mt-0.5 text-lg font-medium tabular-nums">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm leading-relaxed text-ink/75">
          The weight never changes. Only the push of the floor does, and that push is what a scale
          measures and what you feel as &ldquo;heavier&rdquo; or &ldquo;lighter&rdquo;.
        </p>
      </div>
    </div>
  );
}

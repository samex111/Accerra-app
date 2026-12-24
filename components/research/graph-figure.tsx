"use client";

import { useState } from "react";
import { Tabs } from "@base-ui/react/tabs";
import { ArrowRight, RotateCcw } from "lucide-react";

import { edges, example, focusPath, nodes, stageIndex, stages, stateLabel, stateSwatch } from "@/lib/research";
import { cn } from "@/lib/utils";

/* One topic, traced through the system in five steps. The graph is a
   real part of Aceraa's knowledge graph; the student is an example. */

const byId = new Map(nodes.map((n) => [n.id, n]));

function onPath(a: string, b: string) {
  const i = focusPath.indexOf(a);
  return i >= 0 && focusPath[i + 1] === b;
}

export function GraphFigure() {
  const [stage, setStage] = useState<string>(stages[0].id);
  const at = stageIndex(stage);
  const showGraph = at >= stageIndex("graph");
  const showStudent = at >= stageIndex("student");
  const showFocus = at >= stageIndex("sources");
  const last = at === stages.length - 1;

  return (
    <Tabs.Root value={stage} onValueChange={(v) => setStage(String(v))}>
      <Tabs.List aria-label="Steps from a topic to an answer" className="grid grid-cols-5 border-y border-paper/25">
        {stages.map((s) => (
          <Tabs.Tab
            key={s.id}
            value={s.id}
            className="h-12 cursor-pointer border-r border-paper/15 px-1 text-[13px] font-medium text-paper/65 transition-colors outline-none last:border-r-0 hover:text-paper focus-visible:ring-2 focus-visible:ring-lilac focus-visible:ring-inset data-[active]:bg-lilac data-[active]:text-ink sm:text-[15px]"
          >
            {s.tab}
          </Tabs.Tab>
        ))}
      </Tabs.List>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_1.45fr] lg:gap-14">
        <figure className="lg:order-2">
          <div className="relative h-[500px] sm:h-[540px]">
            <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
              {edges.map(([from, needs]) => {
                const a = byId.get(from)!;
                const b = byId.get(needs)!;
                const lit = showFocus && onPath(from, needs);
                return (
                  <line
                    key={`${from}-${needs}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    vectorEffect="non-scaling-stroke"
                    strokeWidth={lit ? 3 : 1.25}
                    className={cn(
                      "transition-[stroke,opacity] duration-500",
                      lit ? "stroke-marigold" : "stroke-paper",
                      lit ? "opacity-100" : showGraph ? "opacity-45" : "opacity-10"
                    )}
                  />
                );
              })}
            </svg>

            <ul>
              {nodes.map((n) => {
                const root = n.id === "torque";
                const on = root || showGraph;
                const dim = showFocus && !focusPath.includes(n.id);
                return (
                  <li
                    key={n.id}
                    style={{ left: `${n.x}%`, top: `${n.y}%` }}
                    className={cn(
                      "absolute flex min-h-[58px] w-[31%] max-w-[190px] -translate-x-1/2 -translate-y-1/2 flex-col justify-center border px-2 py-1.5 text-[12px] leading-tight transition-colors duration-500 sm:px-3 sm:text-[14px]",
                      root
                        ? "border-lilac bg-lilac text-ink"
                        : !on
                          ? "border-paper/15 bg-ink text-paper/35"
                          : showFocus && n.id === "components"
                            ? "border-marigold bg-marigold text-ink"
                            : cn("border-paper/40 bg-ink-2", dim ? "text-paper/60" : "text-paper")
                    )}
                  >
                    <span className="font-medium">{n.title}</span>
                    {n.state && showStudent && (
                      <span className="mt-1 flex items-center gap-1.5 text-[11px] sm:text-[12px]">
                        <span
                          aria-hidden
                          className={cn(
                            "size-2 shrink-0",
                            showFocus && n.id === "components" ? "bg-ink" : stateSwatch[n.state]
                          )}
                        />
                        {stateLabel[n.state]}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
          <figcaption className="mt-5 text-[13px] leading-relaxed text-paper/60">
            Each skill needs the ones joined below it. The skills and links are from Aceraa&apos;s
            graph; the student is an example.
          </figcaption>
        </figure>

        <div className="lg:order-1 lg:pt-4">
          {stages.map((s) => (
            <Tabs.Panel key={s.id} value={s.id} className="outline-none focus-visible:ring-2 focus-visible:ring-lilac">
              <h3 className="text-2xl leading-snug font-medium tracking-tight sm:text-[28px]">{s.title}</h3>
              <p className="mt-4 leading-relaxed text-paper/75">{s.body}</p>

              {s.id === "topic" && (
                <blockquote className="mt-6 bg-paper px-4 py-3.5 text-ink">
                  <p lang="hi-Latn">{example.question}</p>
                  <footer className="mt-1.5 text-[13px] text-ink/65">{example.translation}</footer>
                </blockquote>
              )}

              {s.id === "sources" && (
                <dl className="mt-6 border-t border-paper/25">
                  {example.sources.map((x) => (
                    <div key={x.kind} className="border-b border-paper/25 py-3">
                      <dt className="text-[13px] text-marigold">{x.kind}</dt>
                      <dd className="mt-0.5">{x.text}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {s.id === "agent" && (
                <blockquote className="mt-6 bg-paper px-4 py-3.5 leading-relaxed text-ink">{example.reply}</blockquote>
              )}
            </Tabs.Panel>
          ))}

          <button
            type="button"
            onClick={() => setStage(stages[last ? 0 : at + 1].id)}
            className="mt-7 inline-flex h-10 cursor-pointer items-center gap-2 border border-paper/50 px-4 text-[14px] font-medium transition-colors outline-none hover:bg-paper hover:text-ink focus-visible:ring-2 focus-visible:ring-lilac"
          >
            {last ? "Start again" : `Next: ${stages[at + 1].tab.toLowerCase()}`}
            {last ? <RotateCcw className="size-3.5" /> : <ArrowRight className="size-3.5" />}
          </button>
        </div>
      </div>
    </Tabs.Root>
  );
}

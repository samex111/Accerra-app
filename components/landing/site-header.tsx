"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, Menu, X } from "lucide-react";

import student from "@/assets/student-field.png";
import lavender from "@/assets/lavender-field.png";
import sunflower from "@/assets/sunflower-field.png";
import { AMark, Wordmark } from "@/components/brand/logo";
import { ArrowLink, Label } from "@/components/brand/primitives";
import { nav, site } from "@/lib/content";
import { cn } from "@/lib/utils";

/* Thumbnail per menu tile: one of three photos, cropped differently,
   on a different colour, so nine tiles never look repeated. */
const thumbs = [
  { img: student, pos: "50% 70%", bg: "bg-sky" },
  { img: lavender, pos: "30% 80%", bg: "bg-lilac" },
  { img: sunflower, pos: "60% 85%", bg: "bg-marigold" },
  { img: student, pos: "40% 45%", bg: "bg-rose" },
  { img: sunflower, pos: "20% 60%", bg: "bg-sage" },
  { img: lavender, pos: "70% 60%", bg: "bg-clay" },
  { img: student, pos: "80% 20%", bg: "bg-lilac" },
  { img: lavender, pos: "50% 95%", bg: "bg-sky" },
  { img: sunflower, pos: "85% 75%", bg: "bg-rose" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open, close]);

  return (
    <>
      <a
        href="#top"
        aria-label="Aceraa, back to top"
        className="fixed top-0 left-0 z-40 grid size-11 place-items-center bg-ink text-paper sm:size-12"
      >
        <AMark className="size-5" />
      </a>

      <header className="fixed top-0 right-0 z-40 flex h-11 items-stretch bg-ink text-paper sm:h-12">
        <a href="#top" className="hidden items-center px-4 text-[19px] sm:flex">
          <Wordmark />
        </a>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label="Open menu"
          className="grid w-11 cursor-pointer place-items-center transition-colors hover:bg-ink-2 sm:w-12"
        >
          <Menu className="size-5" />
        </button>
        <a
          href={site.joinUrl}
          className="group flex items-center gap-2 bg-lilac px-3.5 text-[13px] font-medium text-ink transition-colors hover:bg-[#d3bdf6] sm:px-4"
        >
          Join the beta
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
        </a>
      </header>

      <div
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        inert={!open}
        className={cn(
          "grain fixed inset-0 z-50 overflow-y-auto text-paper transition-[opacity,visibility] duration-300",
          open ? "visible opacity-100" : "invisible opacity-0"
        )}
      >
        <div className="mx-auto flex min-h-full max-w-[1240px] flex-col px-5 pt-16 pb-8 sm:px-8 lg:px-12">
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label="Close menu"
            className="absolute top-3 right-3 grid size-10 cursor-pointer place-items-center bg-paper text-ink transition-transform hover:rotate-90 sm:top-4 sm:right-4"
          >
            <X className="size-5" />
          </button>

          <Label className="mb-6 text-paper/70">Explore Aceraa</Label>
          <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
            {nav.map((item, i) => {
              const t = thumbs[i % thumbs.length];
              return (
                <li
                  key={item.href}
                  className={cn("transition-[opacity,transform] duration-500", open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0")}
                  style={{ transitionDelay: open ? `${80 + i * 35}ms` : "0ms" }}
                >
                  <a
                    href={item.href}
                    onClick={close}
                    className="group flex items-center gap-4 border-b border-paper/15 py-3"
                  >
                    <span className={cn("relative size-16 shrink-0 overflow-hidden p-1.5", t.bg)}>
                      <span className="relative block size-full overflow-hidden">
                        <Image
                          src={t.img}
                          alt=""
                          fill
                          sizes="64px"
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                          style={{ objectPosition: t.pos }}
                        />
                      </span>
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg font-medium">{item.label}</span>
                      <span className="block font-mono text-[11px] text-paper/55">{item.note}</span>
                    </span>
                    <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1" />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mt-auto flex flex-col gap-6 pt-14 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-sm text-sm text-paper/70">
              The intelligence layer for every student. Starting with JEE Physics.
            </p>
            <div onClick={close}>
              <ArrowLink href={site.joinUrl} variant="lilac" size="lg">
                Join the beta
              </ArrowLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

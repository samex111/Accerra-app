"use client";

import React, { useRef } from "react";
import ParticleBackground from "@/components/ui/PartialBg";
import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";

const NAV_1 = [
  "Vision",
  "Research",
  "Features",
  "About",
];

const NAV_2 = [
  "Privacy",
  "Terms",
  "Contact",
];

const ease = [0.22, 1, 0.36, 1];

const NOISE_SVG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

export function Footer() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });

  const glowY = useTransform(
    scrollYProgress,
    [0, 1],
    [120, -60]
  );

  return (
    <footer
      ref={sectionRef}
      className="
    relative
    w-full
    overflow-hidden
    
 
  " style={{
        background: `
    linear-gradient(
      180deg,
      #f8fafc 0%,
      #eef2ff 45%,
      #e2e8f0 100%
    )
  `
      }}
    >



      <section
        className="
          relative
          overflow-hidden
          pt-24
          pb-14
        "
        style={{
          background: `
            radial-gradient(circle at 20% 30%, rgba(255,255,255,0.22), transparent 30%),
            radial-gradient(circle at 80% 20%, rgba(255,255,255,0.12), transparent 30%),
            linear-gradient(
              180deg,
              #60a5fa 0%,
              #3b82f6 30%,
              #2563eb 100%
            )
          `,
        }}
      >
        {/* Floating particles */}

        <ParticleBackground />

        {/* glow overlay */}

        <div
          className="
            absolute
            inset-0
            opacity-60
          "
          style={{
            background: `
              radial-gradient(circle at 50% 0%, rgba(255,255,255,0.25), transparent 50%)
            `,
          }}
        />

        {/* content */}

        <div
          className="
            relative
            z-10
            max-w-[1400px]
            mx-auto
            px-6
            md:px-12
          "
        >
          <div
            className="
              grid
              grid-cols-1
              md:grid-cols-4
              gap-16
            "
          >
            {/* left */}

            <div className="md:col-span-2">
              <p
                className="
                  text-white/90
                  text-xl
                  md:text-2xl
                  leading-relaxed
                  max-w-[480px]
                  font-light
                "
              >
                Building the Student Intelligence Layer
                for the next generation of learners.
              </p>
            </div>

            {/* nav 1 */}

            <div className="space-y-5">
              <h3
                className="
                  text-white/60
                  text-xs
                  uppercase
                  tracking-[0.22em]
                "
              >
                Navigation
              </h3>

              <div className="flex flex-col gap-3">
                {NAV_1.map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="
                      text-white/85
                      hover:text-white
                      transition-colors
                      duration-300
                      text-sm
                    "
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>

            {/* nav 2 */}

            <div className="space-y-5">
              <h3
                className="
                  text-white/60
                  text-xs
                  uppercase
                  tracking-[0.22em]
                "
              >
                Company
              </h3>

              <div className="flex flex-col gap-3">
                {NAV_2.map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="
                      text-white/85
                      hover:text-white
                      transition-colors
                      duration-300
                      text-sm
                    "
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* divider */}

          <div
            className="
              mt-20
              mb-8
              w-full
              h-px
              bg-white/20
            "
          />

          {/* bottom */}

          <div
            className="
              flex
              flex-col
              md:flex-row
              items-center
              justify-between
              gap-6
            "
          >
            <p
              className="
                text-white/70
                text-xs
                tracking-wide
              "
            >
              © 2026 Aceraa Intelligence
              Systems
            </p>

            <div
              className="
                flex
                items-center
                gap-5
              "
            >
              <div
                className="
                  w-2
                  h-2
                  rounded-full
                  bg-white/80
                "
              />

              <div
                className="
                  w-2
                  h-2
                  rounded-full
                  bg-white/60
                "
              />

              <div
                className="
                  w-2
                  h-2
                  rounded-full
                  bg-white/40
                "
              />
            </div>
          </div>
        </div>
      </section>
    </footer>
  );
}
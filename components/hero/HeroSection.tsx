"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { BackgroundLayer } from "./BackgroundLayer";
import { NetworkSVG } from "./NetworkSVG";
import { FloatingCard } from "./FloatingCard";
import { CenterLogo } from "./CenterLogo";
import { MobileNetworkLayout } from "./MobileNetworkLayout";
import { floatingCards, centerCard, networkPaths } from "./data";
import { REFERENCE_WIDTH, REFERENCE_HEIGHT } from "./types";

interface HeroSectionProps {
  /** Path to the background photo (place it in /public). */
  backgroundSrc: string;
  /** Your logo mark, rendered inside the center card. Defaults to a placeholder. */
  logo?: ReactNode;
}

const DefaultLogo = () => (
  <svg viewBox="0 0 32 32" className="h-8 w-8 sm:h-10 sm:w-10" aria-hidden="true">
    <path d="M4 4 L28 28 M28 4 L4 28" stroke="black" strokeWidth={4} strokeLinecap="round" />
  </svg>
);

/**
 * Animated hero network section: background photo, SVG connection
 * network, floating glass cards, and a center logo card that the whole
 * network funnels into.
 *
 * Desktop/tablet (sm+) uses the five-branch funnel from the reference.
 * Mobile uses the reference site's own mobile pattern — a single trunk
 * with two cross-connectors — rather than a scaled-down version of the
 * desktop layout (see MobileNetworkLayout.tsx for why).
 */
export function HeroSection({ backgroundSrc, logo }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Background moves slowest, SVG a bit more, cards the most — all subtle.
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 18]);
  const networkY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const cardsY = useTransform(scrollYProgress, [0, 1], [0, 54]);

  const logoMark = logo ?? <DefaultLogo />;

  return (
    <section
      ref={sectionRef}
      className="relative isolate w-full overflow-hidden bg-[#f4f7f9] [mask-image:linear-gradient(to_bottom,black_85%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_85%,transparent_100%)]"
    >
      <motion.div style={{ y: bgY }} className="absolute inset-0">
        <BackgroundLayer src={backgroundSrc} alt="" />
      </motion.div>

      <div className="relative mx-auto w-full max-w-5xl px-4 pb-40 pt-20 sm:pb-56 sm:pt-24 z-10">
        
        {/* HERO CONTENT */}
        <div className="flex flex-col items-center text-center mb-16 sm:mb-24">
          
          {/* Top Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/50 px-4 py-1.5 text-xs font-semibold tracking-widest text-gray-600 backdrop-blur-md uppercase">
            The Student Intelligence System
          </div>

          {/* Heading */}
          <h1 className="mb-8 max-w-4xl font-sans text-5xl font-light tracking-tight text-white sm:text-7xl leading-[1.1]">
            Understand how you learn.<br />
            <span className="font-cormorant-garamond italic text-[#5B8CFF]">Not just what you study.</span>
          </h1>

          {/* Subheading */}
          <p className="mb-10 max-w-2xl text-lg text-white/70 sm:text-xl font-light leading-relaxed">
            Education has never had a system that truly understands how every learner thinks, forgets, struggles, and improves.<br className="hidden sm:block" />
            <span className="font-medium mt-2 block">We're building it.</span>
          </p>

          {/* CTAs */}
          <div className="flex items-center gap-4">
            <button className="rounded-full bg-[#060810] px-8 py-4 text-sm font-medium text-white transition-transform hover:scale-[1.03] active:scale-95 shadow-xl">
              Join the Vision
            </button>
            <button className="flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-medium text-[#5B8CFF] transition-colors hover:bg-gray-50 border border-gray-200">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="text-[#5B8CFF]"><path d="M8 5v14l11-7z"/></svg>
              Watch Product Vision
            </button>
          </div>
        </div>

        {/* Desktop / tablet: 734x405 reference frame, five-branch funnel. */}
        <div className="relative mx-auto hidden aspect-[734/405] w-full sm:block">
          <motion.div style={{ y: networkY }} className="absolute inset-0">
            <NetworkSVG paths={networkPaths} width={REFERENCE_WIDTH} height={REFERENCE_HEIGHT} />
          </motion.div>

          <motion.div style={{ y: cardsY }} className="absolute inset-0">
            {floatingCards.map((card) => (
              <FloatingCard key={card.id} card={card} />
            ))}
            <CenterLogo position={centerCard}>{logoMark}</CenterLogo>
          </motion.div>
        </div>

        {/* Mobile: trunk + branches, its own layout entirely. */}
        <MobileNetworkLayout logo={logoMark} />
      </div>
    </section>
  );
}

"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.1 },
  },
};

const lineRevealVariants = {
  hidden: { y: "120%", opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1, 
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
  },
};

function RevealLine({ children, className }) {
  return (
    <div className={`overflow-hidden ${className || ""}`}>
      <motion.div variants={lineRevealVariants}>
        {children}
      </motion.div>
    </div>
  );
}

export function Problem() {
  return (
    <SectionWrapper id="problem">
      <div className="max-w-4xl mx-auto text-center space-y-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <RevealLine className="text-4xl md:text-6xl font-light tracking-tight text-white mb-12 pb-2">
            Education has solved access.
          </RevealLine>

          <div className="text-xl md:text-2xl text-white/60 font-light leading-relaxed space-y-4">
            <RevealLine>Students have books. Videos. Coaching. Mock tests. AI.</RevealLine>
            <RevealLine>Unlimited information.</RevealLine>
            <RevealLine className="pt-8 text-white/80">
              Yet millions still spend years studying without understanding why they struggle.
            </RevealLine>
            <RevealLine className="text-3xl md:text-4xl text-white font-medium pt-8 pb-2">
              The missing layer isn't content.
            </RevealLine>
            <RevealLine className="text-3xl md:text-4xl text-white font-medium pb-2">
              <span className="font-cormorant-garamond italic text-[#5B8CFF]">It's understanding.</span>
            </RevealLine>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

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

export function WhatIsAceraa() {
  return (
    <SectionWrapper id="introducing-aceraa">
      <div className="max-w-4xl mx-auto text-center space-y-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <RevealLine className="text-4xl md:text-5xl font-light tracking-tight text-white mb-12 pb-2">
            Aceraa is the <br className="md:hidden" />
            <span className="font-cormorant-garamond italic text-[#5B8CFF]">Student Intelligence System.</span>
          </RevealLine>

          <div className="text-xl md:text-2xl text-white/60 font-light leading-relaxed space-y-4">
            <RevealLine>Instead of teaching students,</RevealLine>
            <RevealLine>Aceraa builds a continuously evolving understanding of every learner.</RevealLine>
            
            <div className="pt-12 space-y-3 text-white/80">
              <RevealLine>Every interaction makes the system smarter.</RevealLine>
              <RevealLine>Every mistake reveals something new.</RevealLine>
              <RevealLine>Every learning session updates your intelligence model.</RevealLine>
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

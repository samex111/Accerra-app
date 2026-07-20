"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { fadeUp } from "@/lib/motion";

const FLOW_STEPS = [
  "You solve",
  "You make mistakes",
  "Aceraa identifies why",
  "Updates your learning model",
  "Recommends your next best step",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  },
};

const arrowVariants = {
  hidden: { width: 0, opacity: 0 },
  visible: { 
    width: "100%", 
    opacity: 1,
    transition: { duration: 0.4, ease: "easeInOut" }
  },
};

export function HowItWorks() {
  return (
    <SectionWrapper id="how-it-works" theme="light" className="border-t border-black/5">
      <div className="max-w-6xl mx-auto py-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col md:flex-row items-center justify-between relative"
        >
          {FLOW_STEPS.map((step, idx) => (
            <React.Fragment key={idx}>
              {/* Step Card */}
              <motion.div
                variants={itemVariants}
                className="z-10 flex-1 bg-white border border-[#111827]/10 rounded-2xl p-6 text-center shadow-sm w-full md:w-auto min-h-[120px] flex items-center justify-center transition-all hover:shadow-md"
              >
                <span className="text-[#111827] font-medium text-sm md:text-base leading-snug">
                  {step}
                </span>
              </motion.div>

              {/* Connecting Arrow (Desktop) */}
              {idx < FLOW_STEPS.length - 1 && (
                <div className="hidden md:flex items-center justify-center w-12 flex-shrink-0 relative">
                  <motion.div variants={arrowVariants} className="overflow-hidden flex items-center justify-start text-[#5B8CFF]">
                    <svg width="32" height="24" viewBox="0 0 32 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h22M20 5l7 7-7 7"/>
                    </svg>
                  </motion.div>
                </div>
              )}

              {/* Connecting Arrow (Mobile) */}
              {idx < FLOW_STEPS.length - 1 && (
                <div className="block md:hidden py-4 flex-shrink-0">
                  <motion.div variants={itemVariants} className="text-[#5B8CFF]">
                    <svg width="24" height="32" viewBox="0 0 24 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 5v22M5 20l7 7 7-7"/>
                    </svg>
                  </motion.div>
                </div>
              )}
            </React.Fragment>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

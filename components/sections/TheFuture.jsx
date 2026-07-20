"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { fadeUp } from "@/lib/motion";

export function TheFuture() {
  return (
    <SectionWrapper id="the-future" className="border-t border-white/5 py-32 md:py-48">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="space-y-12 text-2xl md:text-4xl lg:text-5xl font-light tracking-tight text-white/60 leading-[1.3]"
        >
          <p>Books transformed <span className="text-white">access</span>.</p>
          <p>Teachers transformed <span className="text-white">understanding</span>.</p>
          <p>Intelligence will transform <span className="text-white">personalization</span>.</p>
          
          <div className="pt-16 space-y-8">
            <p className="text-xl md:text-2xl lg:text-3xl">
              The next era of education won't be defined by more content.
            </p>
            <p className="text-3xl md:text-5xl lg:text-6xl text-white">
              It will be defined by systems that understand every learner.
            </p>
          </div>
          
          <p className="pt-16 font-cormorant-garamond italic text-[#5B8CFF]">
            Aceraa is building that future.
          </p>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

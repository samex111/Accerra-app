"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { fadeUp, stagger } from "@/lib/motion";

export function Research() {
  return (
    <SectionWrapper id="research" className="border-t border-white/5">
      <div className="text-center mb-16">
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-3xl md:text-5xl font-light tracking-tight mb-6 text-white"
        >
          Built after studying how students actually learn.
        </motion.h2>
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-xl text-white/60 font-light"
        >
          Not just their marks.
        </motion.p>
      </div>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto"
      >
        {[
          "Their behaviour.",
          "Their decisions.",
          "Their mistakes.",
          "Their revision patterns.",
          "Their confidence.",
          "Their cognitive habits.",
        ].map((item, idx) => (
          <motion.div
            variants={fadeUp}
            key={idx}
            className="bg-white/5 border border-white/10 rounded-full px-6 py-3 text-sm md:text-base font-light text-white/80 backdrop-blur-sm"
          >
            {item}
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}

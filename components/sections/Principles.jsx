"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { fadeUp, stagger } from "@/lib/motion";

const PRINCIPLES = [
  {
    text: "Content is abundant.\nUnderstanding is scarce.",
  },
  {
    text: "Every student learns differently.\nEducation shouldn't ignore that.",
  },
  {
    text: "Learning should adapt to students.\nNot the other way around.",
  },
];

function TiltCard({ text }) {
  const cardRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-150, 150], [15, -15]);
  const rotateY = useTransform(x, [-150, 150], [-15, 15]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{ perspective: 1000 }}
      variants={fadeUp}
      className="flex items-stretch justify-center"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="w-full flex items-center justify-center min-h-[280px] p-10 text-center rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors duration-500 cursor-default"
      >
        <p 
          style={{ transform: "translateZ(40px)" }}
          className="text-xl md:text-2xl font-light text-white leading-relaxed whitespace-pre-line pointer-events-none"
        >
          {text}
        </p>
      </motion.div>
    </motion.div>
  );
}

export function Principles() {
  return (
    <SectionWrapper id="principles" className="border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-sm font-medium tracking-[0.2em] uppercase text-white/50"
          >
            What We Believe
          </motion.h2>
        </div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {PRINCIPLES.map((principle, idx) => (
            <TiltCard key={idx} text={principle.text} />
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

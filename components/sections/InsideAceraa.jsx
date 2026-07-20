"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { fadeUp, stagger } from "@/lib/motion";

const CARDS = [
  {
    title: "Knowledge",
    subtitle: "Understanding how knowledge connects.",
    content: "Every concept is linked to the ideas before it and the ideas that depend on it. Learning becomes explainable.",
  },
  {
    title: "Learner",
    subtitle: "Understanding how every student learns.",
    content: "Every learner develops a continuously evolving intelligence model. No two students look the same.",
  },
  {
    title: "Intelligence",
    subtitle: "Connecting both.",
    content: "Understanding knowledge. Understanding learners. Making better educational decisions.",
  },
];

function InteractiveCard({ card, delay }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      variants={fadeUp}
      animate={{ y: [0, -8, 0] }}
      transition={{
        y: {
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: delay,
        }
      }}
      className="relative flex flex-col min-h-[320px] p-8 rounded-2xl bg-white/5 border border-white/10 overflow-hidden group cursor-default"
    >
      {/* Mouse tracking glow */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: `radial-gradient(400px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(91, 140, 255, 0.15), transparent 40%)`
        }}
      />
      
      <div className="relative z-10 flex flex-col h-full">
        <h3 className="text-2xl font-light text-white mb-2">{card.title}</h3>
        <p className="text-sm font-medium text-[#5B8CFF] uppercase tracking-wider mb-8">{card.subtitle}</p>
        <p className="text-white/60 font-light leading-relaxed mt-auto">
          {card.content}
        </p>
      </div>
    </motion.div>
  );
}

export function InsideAceraa() {
  return (
    <SectionWrapper id="inside-aceraa">
      <div className="max-w-6xl mx-auto py-8">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {CARDS.map((card, idx) => (
            <InteractiveCard key={idx} card={card} delay={idx * 0.5} />
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

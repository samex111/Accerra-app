"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

const studentBubbleVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { type: "spring", stiffness: 100, damping: 15, duration: 0.6 }
  }
};

const aceraaBubbleVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { type: "spring", stiffness: 100, damping: 15, duration: 0.6, delay: 1.2 }
  }
};

export function RealExample() {
  return (
    <SectionWrapper id="real-example" theme="light" className="border-t border-black/5">
      <div className="max-w-4xl mx-auto py-12">
        <div className="flex flex-col gap-16">
          {/* Student Bubble */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={studentBubbleVariants}
            className="flex justify-start"
          >
            <div className="max-w-2xl bg-white border border-gray-200 rounded-2xl rounded-tl-sm p-8 shadow-md relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-gray-300" />
              <p className="text-sm text-gray-400 uppercase tracking-widest font-medium mb-4">Student</p>
              <p className="text-2xl md:text-3xl font-light text-gray-900 leading-relaxed">
                "I'm weak in Circular Motion."
              </p>
            </div>
          </motion.div>

          {/* Aceraa Bubble */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={aceraaBubbleVariants}
            className="flex justify-end"
          >
            <div className="max-w-2xl bg-[#F4F8FF] border border-[#5B8CFF]/20 rounded-2xl rounded-tr-sm p-8 shadow-md relative overflow-hidden">
              <div className="absolute top-0 right-0 w-1 h-full bg-[#5B8CFF]" />
              <p className="text-sm text-[#5B8CFF] uppercase tracking-widest font-medium mb-4">Aceraa</p>
              <div className="space-y-6 text-xl md:text-2xl font-light text-gray-900 leading-relaxed">
                <p className="font-medium text-gray-900">No.</p>
                <p>You're actually struggling with <span className="text-[#5B8CFF] font-medium">Free Body Diagrams</span>.</p>
                <p className="text-lg text-gray-600 pt-4">
                  Fixing that improves:<br />
                  Newton's Laws. Friction. Circular Motion. Rotation.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}

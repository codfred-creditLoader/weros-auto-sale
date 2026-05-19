"use client";

import { motion } from "motion/react";
import { GoldButton } from "@/components/ui/GoldButton";

export function ApplyBanner() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
      className="relative bg-bg overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 50%, rgba(232,232,0,0.18), transparent 40%), radial-gradient(circle at 80% 50%, rgba(232,232,0,0.10), transparent 50%)",
        }}
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          <div>
            <p className="text-gold font-display uppercase tracking-[0.25em] text-xs mb-3">
              Easy Online Approval
            </p>
            <h2 className="font-display font-bold uppercase text-3xl sm:text-4xl lg:text-5xl leading-tight">
              Apply for Credit <br className="hidden sm:block" />
              <span className="text-gold">in Under Two Minutes.</span>
            </h2>
            <p className="text-text-muted mt-4 max-w-xl">
              Skip the paperwork. Get pre-approved online and pick up your car the same day.
            </p>
          </div>
          <GoldButton href="/apply" size="lg" className="shrink-0">
            Apply Now →
          </GoldButton>
        </div>
      </div>
    </motion.section>
  );
}

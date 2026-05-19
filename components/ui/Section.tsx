"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";

type SectionProps = {
  children: ReactNode;
  className?: string;
  carbon?: boolean;
  id?: string;
  containerClassName?: string;
};

const variants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};

export function Section({
  children,
  className = "",
  carbon = false,
  id,
  containerClassName = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
}: SectionProps) {
  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={variants}
      className={`${carbon ? "bg-carbon" : "bg-bg"} py-16 sm:py-20 ${className}`}
    >
      <div className={containerClassName}>{children}</div>
    </motion.section>
  );
}

export const fadeUp: Variants = variants;

export const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

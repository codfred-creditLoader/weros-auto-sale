"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { makes } from "@/data/makes";
import { Section, stagger, fadeUp } from "@/components/ui/Section";

export function ShopByMake() {
  return (
    <Section>
      <div className="text-center mb-10 sm:mb-12">
        <h2 className="font-display font-bold uppercase text-3xl sm:text-4xl tracking-tight gold-rule center inline-block">
          Shop by Make
        </h2>
        <p className="text-text-muted mt-4 max-w-xl mx-auto">
          We carry every major brand. Pick yours below to browse matching inventory.
        </p>
      </div>

      <motion.ul
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4"
      >
        {makes.map((make) => (
          <motion.li key={make.slug} variants={fadeUp}>
            <Link
              href={`/inventory?make=${make.slug}`}
              className="group flex flex-col items-center justify-center aspect-square bg-bg-elevated border border-border-dark hover:border-gold transition-colors rounded p-4"
            >
              <div className="relative w-full h-12 sm:h-14 mb-2 opacity-80 group-hover:opacity-100 transition-opacity">
                <Image
                  src={make.logo}
                  alt={`${make.name} logo`}
                  fill
                  sizes="80px"
                  className="object-contain brightness-0 invert group-hover:[filter:invert(74%)_sepia(48%)_saturate(450%)_hue-rotate(8deg)_brightness(91%)_contrast(85%)] transition-[filter] duration-300"
                />
              </div>
              <span className="font-display text-xs sm:text-sm text-text-muted group-hover:text-gold uppercase tracking-wider transition-colors">
                {make.name}
              </span>
            </Link>
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  );
}

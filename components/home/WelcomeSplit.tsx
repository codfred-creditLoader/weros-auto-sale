"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { GoldButton } from "@/components/ui/GoldButton";
import { dealership } from "@/data/dealership";

export function WelcomeSplit() {
  return (
    <section className="bg-carbon">
      <div className="bg-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h2 className="font-display font-bold uppercase text-bg text-xl sm:text-2xl tracking-wider">
            Welcome to Weros Auto Sales LLC
          </h2>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-gold font-display uppercase tracking-[0.25em] text-xs mb-3">
              Your Hometown Dealer
            </p>
            <h3 className="font-display font-bold uppercase text-3xl sm:text-4xl leading-tight">
              Quality Cars. Honest Deals. <span className="text-gold">No Hassle.</span>
            </h3>
            <div className="mt-6 space-y-4 text-text-muted leading-relaxed">
              <p>
                For years, <span className="text-text font-medium">{dealership.name}</span> has helped
                drivers across the Rio Grande Valley get behind the wheel of a quality used car — even when other
                dealerships turned them away. We&apos;re a family-run Buy Here, Pay Here lot, which
                means we finance every customer ourselves.
              </p>
              <p>
                No banks. No credit checks. No surprises. Just dependable trucks, SUVs, and sedans
                priced to move, with payment plans built around your paycheck.
              </p>
            </div>

            <ul className="mt-7 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
              {[
                "In-House Financing",
                "Same-Day Approval",
                "Vehicle History Reports",
                "30-Day Warranty",
              ].map((perk) => (
                <li key={perk} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-gold rounded-full" />
                  <span className="text-text">{perk}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] overflow-hidden rounded"
          >
            <Image
              src="https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1400&q=80"
              alt="Handing over keys at the dealership"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-bg/10 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <GoldButton href="/about" size="md">
                Read Our Story
              </GoldButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

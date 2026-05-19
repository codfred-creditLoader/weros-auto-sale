"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, ChevronRight as ArrowRight } from "lucide-react";
import { inventory, priceBuckets } from "@/data/inventory";
import { CarCard } from "@/components/inventory/CarCard";

export function PriceSidebarAndCarousel() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const featured = inventory.slice(0, 5);

  const scroll = (dir: "left" | "right") => {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.85;
    el.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  };

  return (
    <section className="bg-carbon py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8 lg:gap-10"
        >
          {/* Price sidebar */}
          <aside>
            <div className="bg-gold text-bg px-4 py-3">
              <h2 className="font-display font-bold uppercase tracking-wider text-base">
                Search by Price
              </h2>
            </div>
            <ul className="bg-bg-elevated border border-border-dark divide-y divide-border-dark">
              {priceBuckets.map((bucket) => (
                <li key={bucket.id}>
                  <Link
                    href={`/inventory?price=${bucket.id}`}
                    className="flex items-center justify-between px-4 py-3 text-text hover:text-gold hover:bg-bg transition-colors group"
                  >
                    <span className="font-display uppercase tracking-wide text-sm">
                      {bucket.short}
                    </span>
                    <ArrowRight className="w-4 h-4 text-text-dim group-hover:text-gold transition-colors" />
                  </Link>
                </li>
              ))}
            </ul>
          </aside>

          {/* Carousel */}
          <div className="min-w-0">
            <div className="flex items-end justify-between mb-5">
              <div>
                <h2 className="font-display font-bold uppercase text-2xl sm:text-3xl tracking-tight gold-rule">
                  Featured Inventory
                </h2>
              </div>
              <div className="hidden sm:flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scroll("left")}
                  className="w-10 h-10 flex items-center justify-center border border-border-dark text-text hover:text-gold hover:border-gold transition-colors rounded"
                  aria-label="Scroll left"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scroll("right")}
                  className="w-10 h-10 flex items-center justify-center border border-border-dark text-text hover:text-gold hover:border-gold transition-colors rounded"
                  aria-label="Scroll right"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              ref={scrollerRef}
              className="no-scrollbar flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 sm:mx-0 sm:px-0"
            >
              {featured.map((car) => (
                <div
                  key={car.id}
                  className="snap-start shrink-0 w-[78vw] sm:w-[320px]"
                >
                  <CarCard car={car} />
                </div>
              ))}
            </div>

            <div className="mt-6">
              <Link
                href="/inventory"
                className="inline-flex items-center gap-2 text-gold font-display font-bold uppercase tracking-wider text-sm hover:underline"
              >
                View All Inventory
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

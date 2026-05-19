"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Phone } from "lucide-react";
import type { Car } from "@/data/inventory";
import { dealership } from "@/data/dealership";

export function CarCard({ car, priority = false }: { car: Car; priority?: boolean }) {
  const mileageFormatted = new Intl.NumberFormat("en-US").format(car.mileage);

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="bg-bg-card text-bg flex flex-col overflow-hidden rounded shadow-xl shadow-black/40 ring-1 ring-black/20"
    >
      <div className="relative aspect-[16/10] bg-bg-elevated overflow-hidden">
        <Image
          src={car.image}
          alt={`${car.year} ${car.make} ${car.model}`}
          fill
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 50vw, 320px"
          className="object-cover transition-transform duration-500 hover:scale-105"
          priority={priority}
        />
        <div className="absolute top-3 left-3 bg-gold text-bg text-xs font-display font-bold uppercase tracking-wider px-2 py-1 rounded-sm">
          {car.bodyStyle}
        </div>
      </div>

      <div className="flex flex-col flex-1 p-4">
        <h3 className="font-display font-bold text-lg leading-tight uppercase tracking-tight">
          {car.year} {car.make} {car.model}
        </h3>
        {car.trim && (
          <p className="text-sm text-bg/60 mt-0.5">{car.trim}</p>
        )}
        <p className="text-sm text-bg/70 mt-2">
          <span className="font-medium">{mileageFormatted}</span> miles
        </p>

        <a
          href={`tel:${dealership.phoneTel}`}
          className="mt-4 inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-hover text-bg font-display font-bold uppercase tracking-wider text-xs px-4 py-3 rounded-sm transition-colors"
        >
          <Phone className="w-3.5 h-3.5" />
          Call for Price
        </a>
      </div>
    </motion.article>
  );
}

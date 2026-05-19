"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { SlidersHorizontal } from "lucide-react";
import { CarCard } from "@/components/inventory/CarCard";
import { inventory, priceBuckets, type Car } from "@/data/inventory";
import { makes } from "@/data/makes";

type PriceFilter = (typeof priceBuckets)[number]["id"];
type BodyFilter = Car["bodyStyle"] | "all";

export function InventoryBrowser({
  initialPrice = "all" as PriceFilter,
  initialMake = "all",
}: {
  initialPrice?: PriceFilter;
  initialMake?: string;
}) {
  const [price, setPrice] = useState<PriceFilter>(initialPrice);
  const [body, setBody] = useState<BodyFilter>("all");
  const [make, setMake] = useState<string>(initialMake);
  const [sort, setSort] = useState<"newest" | "lowMiles" | "oldest">("newest");

  const filtered = useMemo(() => {
    const list = inventory.filter((car) => {
      if (price !== "all" && car.priceBucket !== price) return false;
      if (body !== "all" && car.bodyStyle !== body) return false;
      if (make !== "all" && car.make.toLowerCase() !== make.toLowerCase()) return false;
      return true;
    });

    list.sort((a, b) => {
      if (sort === "newest") return b.year - a.year;
      if (sort === "oldest") return a.year - b.year;
      return a.mileage - b.mileage;
    });
    return list;
  }, [price, body, make, sort]);

  const bodyStyles: BodyFilter[] = ["all", "Sedan", "SUV", "Truck", "Coupe", "Hatchback", "Van"];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <header className="mb-8">
        <h1 className="font-display font-bold uppercase text-4xl sm:text-5xl tracking-tight gold-rule">
          Our Inventory
        </h1>
        <p className="text-text-muted mt-4 max-w-2xl">
          Every vehicle hand-picked, road-ready, and financed in-house. Call about any car to lock
          your price and payment.
        </p>
      </header>

      {/* Filter bar */}
      <div className="bg-bg-elevated border border-border-dark rounded p-4 sm:p-5 mb-8">
        <div className="flex items-center gap-2 mb-4 text-gold">
          <SlidersHorizontal className="w-4 h-4" />
          <span className="font-display uppercase tracking-wider text-sm font-bold">Filters</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Filter
            label="Price"
            value={price}
            onChange={(v) => setPrice(v as PriceFilter)}
            options={priceBuckets.map((b) => ({ value: b.id, label: b.short }))}
          />
          <Filter
            label="Make"
            value={make}
            onChange={setMake}
            options={[
              { value: "all", label: "All Makes" },
              ...makes.map((m) => ({ value: m.slug, label: m.name })),
            ]}
          />
          <Filter
            label="Body Style"
            value={body}
            onChange={(v) => setBody(v as BodyFilter)}
            options={bodyStyles.map((b) => ({
              value: b,
              label: b === "all" ? "All Bodies" : b,
            }))}
          />
          <Filter
            label="Sort"
            value={sort}
            onChange={(v) => setSort(v as typeof sort)}
            options={[
              { value: "newest", label: "Newest Year" },
              { value: "oldest", label: "Oldest Year" },
              { value: "lowMiles", label: "Lowest Miles" },
            ]}
          />
        </div>
      </div>

      <div className="flex items-center justify-between mb-5 text-sm text-text-muted">
        <span>
          <span className="text-text font-medium">{filtered.length}</span>{" "}
          {filtered.length === 1 ? "vehicle" : "vehicles"} matching
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-bg-elevated border border-border-dark rounded p-12 text-center">
          <p className="text-text-muted">
            No vehicles match those filters. Try adjusting or{" "}
            <button
              type="button"
              onClick={() => {
                setPrice("all");
                setBody("all");
                setMake("all");
              }}
              className="text-gold hover:underline"
            >
              clear filters
            </button>
            .
          </p>
        </div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          {filtered.map((car, i) => (
            <motion.div
              key={car.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: Math.min(i * 0.04, 0.4) }}
            >
              <CarCard car={car} priority={i < 4} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}

function Filter({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <label className="block">
      <span className="block text-xs font-display uppercase tracking-wider text-text-muted mb-1.5">
        {label}
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-bg border border-border-dark text-text px-3 py-2.5 rounded text-sm focus:outline-none focus:border-gold transition-colors"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} className="bg-bg">
            {opt.label}
          </option>
        ))}
      </select>
    </label>
  );
}

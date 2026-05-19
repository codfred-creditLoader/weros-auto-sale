import type { Metadata } from "next";
import { InventoryBrowser } from "@/components/inventory/InventoryBrowser";
import { priceBuckets } from "@/data/inventory";

export const metadata: Metadata = {
  title: "Inventory — Weros Auto Sales LLC",
  description:
    "Browse our full inventory of quality used cars, trucks, and SUVs. In-house financing available on every vehicle.",
};

type PriceId = (typeof priceBuckets)[number]["id"];

const PRICE_IDS = new Set<PriceId>(priceBuckets.map((b) => b.id));

export default async function InventoryPage({
  searchParams,
}: {
  searchParams: Promise<{ price?: string; make?: string }>;
}) {
  const { price, make } = await searchParams;
  const initialPrice =
    price && PRICE_IDS.has(price as PriceId) ? (price as PriceId) : ("all" as PriceId);
  const initialMake = make ?? "all";

  return <InventoryBrowser initialPrice={initialPrice} initialMake={initialMake} />;
}

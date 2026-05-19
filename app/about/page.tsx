import type { Metadata } from "next";
import Image from "next/image";
import { Award, HandshakeIcon, ShieldCheck, Users } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { GoldButton } from "@/components/ui/GoldButton";
import { dealership } from "@/data/dealership";

export const metadata: Metadata = {
  title: "About — Weros Auto Sales LLC",
  description:
    "Learn about Weros Auto Sales LLC — a family-owned Buy Here, Pay Here dealership serving Mission, TX with quality used cars and in-house financing.",
};

const values = [
  {
    Icon: HandshakeIcon,
    title: "Honest Deals",
    body: "No hidden fees, no surprise add-ons. The price we agree on is the price you pay.",
  },
  {
    Icon: ShieldCheck,
    title: "Quality Vehicles",
    body: "Every car is inspected, road-tested, and backed by a 30-day mechanical warranty.",
  },
  {
    Icon: Users,
    title: "We Finance You",
    body: "Buy Here, Pay Here means we finance you directly — no banks, no credit hurdles.",
  },
  {
    Icon: Award,
    title: "Locally Owned",
    body: "Family-run, deeply rooted in Mission, TX. When you buy here, you support neighbors.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-bg">
        <div className="absolute inset-0 opacity-30">
          <Image
            src="https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=2000&q=80"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/80 to-bg/30" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <p className="text-gold font-display uppercase tracking-[0.25em] text-xs mb-3">
            Our Story
          </p>
          <h1 className="font-display font-bold uppercase text-4xl sm:text-5xl lg:text-6xl tracking-tight max-w-2xl">
            Helping Mission Drivers <span className="text-gold">Get Behind the Wheel.</span>
          </h1>
        </div>
      </section>

      <Section carbon>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div className="space-y-5 text-text-muted leading-relaxed">
            <p>
              <span className="text-text font-medium">{dealership.name}</span> was founded on a
              simple idea: everyone deserves a reliable car, no matter what their credit history
              looks like. We grew up here in the Rio Grande Valley, and we&apos;ve spent years watching neighbors
              get turned away by big-bank lenders for small mistakes that don&apos;t define them.
            </p>
            <p>
              So we built something different. A small, family-run lot where{" "}
              <span className="text-text">your job is your credit</span>. Where you can walk in, pick
              a car you love, and drive off the same day with a payment plan that actually fits
              your paycheck.
            </p>
            <p>
              Every truck, SUV, and sedan on our lot is hand-picked by our team and serviced before
              it goes up for sale. We back every vehicle with a 30-day mechanical warranty because
              we stand by what we sell.
            </p>
            <p>
              Stop by, take a test drive, and meet the team. We think you&apos;ll feel the
              difference.
            </p>
          </div>

          <div className="relative aspect-[4/5] lg:aspect-square overflow-hidden rounded">
            <Image
              src="https://images.unsplash.com/photo-1486006920555-c77dcf18193c?auto=format&fit=crop&w=1400&q=80"
              alt="Dealership lot at sunset"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      <Section>
        <h2 className="font-display font-bold uppercase text-3xl sm:text-4xl tracking-tight gold-rule center text-center inline-block mx-auto">
          What We Stand For
        </h2>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {values.map(({ Icon, title, body }) => (
            <div
              key={title}
              className="bg-bg-elevated border border-border-dark p-6 rounded hover:border-gold/40 transition-colors"
            >
              <Icon className="w-7 h-7 text-gold mb-4" />
              <h3 className="font-display font-bold uppercase tracking-wide text-lg mb-2">
                {title}
              </h3>
              <p className="text-text-muted text-sm leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section carbon>
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display font-bold uppercase text-3xl sm:text-4xl tracking-tight">
            Ready to <span className="text-gold">drive off the lot?</span>
          </h2>
          <p className="text-text-muted mt-4">
            Browse our current inventory or get pre-approved in two minutes online.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <GoldButton href="/inventory" size="lg">
              View Inventory
            </GoldButton>
            <GoldButton href="/apply" variant="outline" size="lg">
              Apply Online
            </GoldButton>
          </div>
        </div>
      </Section>
    </>
  );
}

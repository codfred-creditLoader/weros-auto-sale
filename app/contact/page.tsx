import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { GoldButton } from "@/components/ui/GoldButton";
import { Section } from "@/components/ui/Section";
import { dealership } from "@/data/dealership";

export const metadata: Metadata = {
  title: "Contact — Weros Auto Sales LLC",
  description:
    "Visit Weros Auto Sales LLC in Mission, TX. Address, phone, store hours, and directions for our Buy Here, Pay Here dealership.",
};

const mapQuery = encodeURIComponent(
  `${dealership.address.street}, ${dealership.address.city}, ${dealership.address.state} ${dealership.address.zip}`,
);

export default function ContactPage() {
  return (
    <>
      <Section>
        <header className="mb-10">
          <p className="text-gold font-display uppercase tracking-[0.25em] text-xs mb-3">
            Stop By Or Reach Out
          </p>
          <h1 className="font-display font-bold uppercase text-4xl sm:text-5xl tracking-tight gold-rule">
            Contact Us
          </h1>
          <p className="text-text-muted mt-4 max-w-2xl">
            We&apos;re open six days a week. Walk-ins welcome, or call ahead so we can have your
            test-drive ready when you arrive.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-8 lg:gap-12 items-start">
          {/* Info column */}
          <div className="space-y-5">
            <InfoCard Icon={MapPin} title="Address">
              <p className="text-text">
                {dealership.address.street}
                <br />
                {dealership.address.city}, {dealership.address.state} {dealership.address.zip}
              </p>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-gold text-sm font-display font-bold uppercase tracking-wider mt-3 hover:underline"
              >
                Get Directions →
              </a>
            </InfoCard>

            <InfoCard Icon={Phone} title="Phone">
              <a
                href={`tel:${dealership.phoneTel}`}
                className="text-text hover:text-gold transition-colors text-lg font-display font-bold"
              >
                {dealership.phoneDisplay}
              </a>
              <p className="text-text-muted text-sm mt-1">Sales and Finance</p>
            </InfoCard>

            <InfoCard Icon={Mail} title="Email">
              <a
                href={`mailto:${dealership.email}`}
                className="text-text hover:text-gold transition-colors break-all"
              >
                {dealership.email}
              </a>
            </InfoCard>

            <InfoCard Icon={Clock} title="Store Hours">
              <ul className="space-y-1.5">
                {dealership.hours.map((h) => (
                  <li key={h.day} className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <span className="text-text font-medium">{h.day}</span>
                    <span className="text-text-muted">{h.time}</span>
                  </li>
                ))}
              </ul>
            </InfoCard>

            <div className="pt-2">
              <GoldButton href="/apply" size="lg">
                Apply Online
              </GoldButton>
            </div>
          </div>

          {/* Map */}
          <div className="aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] overflow-hidden rounded border border-border-dark bg-bg-elevated">
            <iframe
              title={`${dealership.name} location map`}
              src={`https://maps.google.com/maps?q=${mapQuery}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full grayscale contrast-110"
              allowFullScreen
            />
          </div>
        </div>
      </Section>
    </>
  );
}

function InfoCard({
  Icon,
  title,
  children,
}: {
  Icon: typeof MapPin;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-bg-elevated border border-border-dark rounded p-5 flex gap-4">
      <div className="w-10 h-10 shrink-0 rounded bg-gold/10 text-gold flex items-center justify-center border border-gold/20">
        <Icon className="w-4 h-4" />
      </div>
      <div className="flex-1">
        <h2 className="font-display font-bold uppercase tracking-wider text-gold text-xs mb-2">
          {title}
        </h2>
        {children}
      </div>
    </div>
  );
}

import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/ui/SocialIcons";
import { dealership } from "@/data/dealership";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-bg border-t border-border-dark mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <h3 className="font-display font-bold uppercase tracking-wider text-gold mb-4">
              Visit Us
            </h3>
            <address className="not-italic text-text-muted text-sm leading-relaxed">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-gold shrink-0" />
                <div>
                  {dealership.address.street}
                  <br />
                  {dealership.address.city}, {dealership.address.state} {dealership.address.zip}
                </div>
              </div>
            </address>
          </div>

          <div>
            <h3 className="font-display font-bold uppercase tracking-wider text-gold mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-text-muted text-sm">
              <li>
                <a
                  href={`tel:${dealership.phoneTel}`}
                  className="inline-flex items-center gap-2 hover:text-gold transition-colors"
                >
                  <Phone className="w-4 h-4 text-gold" />
                  <span>
                    <span className="block text-text-dim text-xs uppercase tracking-wider">
                      Office
                    </span>
                    {dealership.phoneDisplay}
                  </span>
                </a>
              </li>
              {dealership.contacts.map((c) => (
                <li key={c.name}>
                  <a
                    href={`tel:${c.phoneTel}`}
                    className="inline-flex items-center gap-2 hover:text-gold transition-colors"
                  >
                    <Phone className="w-4 h-4 text-gold" />
                    <span>
                      <span className="block text-text-dim text-xs uppercase tracking-wider">
                        {c.name}
                      </span>
                      {c.phoneDisplay}
                    </span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${dealership.email}`}
                  className="inline-flex items-center gap-2 hover:text-gold transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-gold shrink-0" />
                  {dealership.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold uppercase tracking-wider text-gold mb-4">
              Store Hours
            </h3>
            <ul className="space-y-2 text-text-muted text-sm">
              {dealership.hours.map((h) => (
                <li key={h.day} className="flex items-start gap-2">
                  <Clock className="w-4 h-4 mt-0.5 text-gold shrink-0" />
                  <div>
                    <div className="text-text">{h.day}</div>
                    <div className="text-text-dim">{h.time}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold uppercase tracking-wider text-gold mb-4">
              Follow Us
            </h3>
            <div className="flex items-center gap-3">
              {[
                { href: dealership.socials.facebook, Icon: FacebookIcon, label: "Facebook" },
                { href: dealership.socials.instagram, Icon: InstagramIcon, label: "Instagram" },
                { href: dealership.socials.youtube, Icon: YoutubeIcon, label: "YouTube" },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 flex items-center justify-center border border-border-dark text-text-muted hover:text-bg hover:bg-gold hover:border-gold transition-colors rounded"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
            <div className="mt-6">
              <Link
                href="/apply"
                className="inline-block text-gold text-sm font-display font-bold uppercase tracking-wider hover:underline"
              >
                Apply for Financing →
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-border-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-text-dim">
          <p>
            © {year} {dealership.name}. All rights reserved.
          </p>
          <p>
            Website by{" "}
            <span className="text-gold font-medium">Solidus Studio</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

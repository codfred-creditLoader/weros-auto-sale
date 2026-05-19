import { dealership } from "@/data/dealership";

export function AnnouncementBar() {
  return (
    <div className="bg-bg border-b border-border-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 text-center">
        <p className="text-gold text-xs sm:text-sm font-display font-medium tracking-wide uppercase">
          {dealership.tagline}
        </p>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import { CreditApplicationForm } from "@/components/apply/CreditApplicationForm";

export const metadata: Metadata = {
  title: "Apply for Credit — Weros Auto Sales LLC",
  description:
    "Apply for in-house financing online. Two-minute application, same-day approval. No banks, no credit checks.",
};

export default function ApplyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <header className="mb-10 text-center sm:text-left">
        <p className="text-gold font-display uppercase tracking-[0.25em] text-xs mb-3">
          Easy Online Credit
        </p>
        <h1 className="font-display font-bold uppercase text-4xl sm:text-5xl tracking-tight">
          Get Pre-Approved <span className="text-gold">in 2 Minutes</span>
        </h1>
        <p className="text-text-muted mt-4 max-w-2xl">
          Fill out the short application below. A finance manager will call you within one business
          hour with your approval and next steps. Your information is encrypted and stays with us.
        </p>
      </header>
      <CreditApplicationForm />
    </div>
  );
}

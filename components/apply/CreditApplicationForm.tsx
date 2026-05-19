"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "motion/react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { GoldButton } from "@/components/ui/GoldButton";

const schema = z.object({
  firstName: z.string().min(1, "Required"),
  lastName: z.string().min(1, "Required"),
  email: z.string().email("Enter a valid email"),
  phone: z
    .string()
    .min(10, "Enter a valid phone number")
    .regex(/^[\d\-+()\s]+$/, "Digits and dashes only"),
  dob: z.string().min(1, "Required"),
  address: z.string().min(1, "Required"),
  city: z.string().min(1, "Required"),
  state: z.string().min(2, "Required").max(2, "Use 2-letter code"),
  zip: z.string().regex(/^\d{5}(-\d{4})?$/, "Enter a valid ZIP"),
  employer: z.string().min(1, "Required"),
  jobTitle: z.string().min(1, "Required"),
  monthlyIncome: z.coerce.number().min(1, "Required"),
  vehicleInterest: z.string().optional(),
  consent: z.literal(true, { message: "Required" }),
});

type FormInput = z.input<typeof schema>;
type FormOutput = z.output<typeof schema>;

export function CreditApplicationForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormInput, unknown, FormOutput>({
    resolver: zodResolver(schema),
    mode: "onBlur",
  });

  const onSubmit = async (data: FormOutput) => {
    await new Promise((r) => setTimeout(r, 900));
    console.log("Credit application:", data);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-bg-elevated border border-gold/40 rounded p-10 text-center"
      >
        <CheckCircle2 className="w-12 h-12 text-gold mx-auto mb-4" />
        <h2 className="font-display font-bold uppercase text-2xl tracking-tight">
          Application Received
        </h2>
        <p className="text-text-muted mt-3 max-w-md mx-auto">
          Thank you! A finance manager will call you within one business hour to walk through
          options. Most customers are approved the same day.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <GoldButton href="/inventory" size="md">
            Browse Inventory
          </GoldButton>
          <GoldButton href="/" variant="outline" size="md">
            Return Home
          </GoldButton>
        </div>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="bg-bg-elevated border border-border-dark rounded p-6 sm:p-8 space-y-8"
    >
      <Section title="Personal Information">
        <Grid>
          <Field label="First Name" error={errors.firstName?.message}>
            <input type="text" autoComplete="given-name" {...register("firstName")} className={inputClass} />
          </Field>
          <Field label="Last Name" error={errors.lastName?.message}>
            <input type="text" autoComplete="family-name" {...register("lastName")} className={inputClass} />
          </Field>
          <Field label="Email" error={errors.email?.message}>
            <input type="email" autoComplete="email" {...register("email")} className={inputClass} />
          </Field>
          <Field label="Phone" error={errors.phone?.message}>
            <input type="tel" autoComplete="tel" {...register("phone")} className={inputClass} />
          </Field>
          <Field label="Date of Birth" error={errors.dob?.message}>
            <input type="date" {...register("dob")} className={inputClass} />
          </Field>
        </Grid>
      </Section>

      <Section title="Address">
        <Grid>
          <Field label="Street Address" error={errors.address?.message} colSpan={2}>
            <input type="text" autoComplete="street-address" {...register("address")} className={inputClass} />
          </Field>
          <Field label="City" error={errors.city?.message}>
            <input type="text" autoComplete="address-level2" {...register("city")} className={inputClass} />
          </Field>
          <Field label="State" error={errors.state?.message}>
            <input
              type="text"
              maxLength={2}
              autoComplete="address-level1"
              {...register("state")}
              className={`${inputClass} uppercase`}
            />
          </Field>
          <Field label="ZIP" error={errors.zip?.message}>
            <input type="text" autoComplete="postal-code" {...register("zip")} className={inputClass} />
          </Field>
        </Grid>
      </Section>

      <Section title="Employment">
        <Grid>
          <Field label="Employer" error={errors.employer?.message}>
            <input type="text" autoComplete="organization" {...register("employer")} className={inputClass} />
          </Field>
          <Field label="Job Title" error={errors.jobTitle?.message}>
            <input type="text" autoComplete="organization-title" {...register("jobTitle")} className={inputClass} />
          </Field>
          <Field label="Monthly Income (USD)" error={errors.monthlyIncome?.message}>
            <input
              type="number"
              min={0}
              step={100}
              {...register("monthlyIncome", { valueAsNumber: true })}
              className={inputClass}
            />
          </Field>
        </Grid>
      </Section>

      <Section title="Vehicle of Interest">
        <Field label="Which vehicle are you interested in? (optional)" error={errors.vehicleInterest?.message}>
          <input
            type="text"
            placeholder="e.g. 2017 Ford F-150 — or leave blank"
            {...register("vehicleInterest")}
            className={inputClass}
          />
        </Field>
      </Section>

      <label className="flex items-start gap-3 text-sm text-text-muted">
        <input
          type="checkbox"
          {...register("consent")}
          className="mt-0.5 w-4 h-4 accent-gold"
        />
        <span>
          I authorize Weros Auto Sales LLC to contact me by phone, text, or email about this application
          and consent to a soft inquiry for in-house financing review.
        </span>
      </label>
      {errors.consent && <p className="text-red-400 text-sm -mt-4">{errors.consent.message}</p>}

      <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <GoldButton size="lg" disabled={isSubmitting}>
          {isSubmitting ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" /> Submitting…
            </span>
          ) : (
            "Submit Application"
          )}
        </GoldButton>
        <p className="text-xs text-text-dim sm:ml-2">
          Approved in minutes. No impact on your credit score.
        </p>
      </div>
    </form>
  );
}

const inputClass =
  "w-full bg-bg border border-border-dark text-text px-3 py-2.5 rounded text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors placeholder:text-text-dim";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="font-display font-bold uppercase tracking-wider text-gold text-sm mb-4">
        {title}
      </h3>
      {children}
    </div>
  );
}

function Grid({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">{children}</div>;
}

function Field({
  label,
  error,
  colSpan,
  children,
}: {
  label: string;
  error?: string;
  colSpan?: 2 | 3;
  children: React.ReactNode;
}) {
  const span = colSpan === 2 ? "sm:col-span-2 lg:col-span-2" : colSpan === 3 ? "lg:col-span-3" : "";
  return (
    <label className={`block ${span}`}>
      <span className="block text-xs font-display uppercase tracking-wider text-text-muted mb-1.5">
        {label}
      </span>
      {children}
      {error && <span className="block text-red-400 text-xs mt-1">{error}</span>}
    </label>
  );
}

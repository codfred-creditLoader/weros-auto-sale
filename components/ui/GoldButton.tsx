import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "solid" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

const sizeClasses: Record<Size, string> = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

const variantClasses: Record<Variant, string> = {
  solid:
    "bg-gold text-bg hover:bg-gold-hover focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
  outline:
    "border-2 border-gold text-gold hover:bg-gold hover:text-bg focus-visible:ring-2 focus-visible:ring-gold",
  ghost: "text-gold hover:text-gold-hover hover:underline",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

type ButtonProps = CommonProps &
  Omit<ComponentProps<"button">, "className" | "children"> & { href?: undefined };

type LinkProps = CommonProps &
  Omit<ComponentProps<typeof Link>, "className" | "children" | "href"> & {
    href: string;
  };

const baseClasses =
  "inline-flex items-center justify-center font-display font-bold uppercase tracking-wider transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

export function GoldButton(props: ButtonProps | LinkProps) {
  const { variant = "solid", size = "md", className = "", children, ...rest } = props;
  const classes = `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;

  if ("href" in rest && rest.href) {
    const { href, ...linkRest } = rest;
    return (
      <Link href={href} className={classes} {...linkRest}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as ComponentProps<"button">)}>
      {children}
    </button>
  );
}

"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { dealership } from "@/data/dealership";

const links = [
  { href: "/", label: "Home" },
  { href: "/inventory", label: "Inventory" },
  { href: "/apply", label: "Apply Online" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-bg/90 backdrop-blur-md border-b border-border-dark shadow-lg"
          : "bg-bg border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link
            href="/"
            className="flex items-center gap-2 sm:gap-3 group"
            aria-label="Weros Auto Sales home"
          >
            <Image src="/logo.png" alt="Weros Auto Sales logo" width={80} height={44} className="h-8 sm:h-10 w-auto object-contain shrink-0 transition-transform group-hover:-translate-x-0.5" />
            <span className="font-display font-bold text-lg sm:text-xl lg:text-2xl tracking-tight leading-none">
              <span className="text-text">WEROS</span>{" "}
              <span className="text-gold">AUTO SALES</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-text text-sm font-display font-medium uppercase tracking-wider hover:text-gold transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${dealership.phoneTel}`}
              className="hidden sm:inline-flex items-center gap-2 text-gold hover:text-gold-hover font-display font-bold text-sm lg:text-base"
            >
              <Phone className="w-4 h-4" />
              <span>{dealership.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden p-2 -mr-2 text-text hover:text-gold transition-colors"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-bg border-t border-border-dark"
          >
            <nav className="px-4 py-4 flex flex-col gap-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block px-4 py-3 text-text font-display font-medium uppercase tracking-wider hover:bg-bg-elevated hover:text-gold transition-colors rounded"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={`tel:${dealership.phoneTel}`}
                className="sm:hidden mt-2 px-4 py-3 inline-flex items-center gap-2 text-gold font-display font-bold border border-gold/40 rounded hover:bg-gold hover:text-bg transition-colors"
              >
                <Phone className="w-4 h-4" />
                {dealership.phoneDisplay}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

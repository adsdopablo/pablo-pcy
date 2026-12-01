"use client";
import { ArrowRight } from "lucide-react";
import type { CtaLocation } from "@/lib/analytics";
import { useContact } from "./ContactProvider";

const variants = {
  primary: "bg-terracotta-deep text-white hover:bg-[#8f4e30] shadow-sm",
  forest: "bg-forest text-white hover:bg-forest-deep",
  light: "bg-paper text-forest hover:bg-sand",
  outline: "border border-forest/25 text-forest hover:bg-forest hover:text-white",
} as const;

/**
 * Every contact CTA renders this button. Stable hooks for GTM:
 * id="cta-<location>", data-cta="contact", data-cta-location="<location>".
 */
export function ContactButton({
  location,
  children,
  variant = "primary",
  size = "lg",
  className = "",
  arrow = true,
  id,
}: {
  location: CtaLocation;
  children: React.ReactNode;
  variant?: keyof typeof variants;
  size?: "md" | "lg";
  className?: string;
  arrow?: boolean;
  id?: string;
}) {
  const { open } = useContact();
  return (
    <button
      type="button"
      id={id ?? `cta-${location.replace("_", "-")}`}
      data-cta="contact"
      data-cta-location={location}
      aria-haspopup="dialog"
      onClick={() => open(location)}
      className={`group inline-flex items-center justify-center gap-2 rounded-full font-display font-bold transition-colors ${
        size === "lg" ? "min-h-14 px-7 text-base" : "min-h-11 px-5 text-sm"
      } ${variants[variant]} ${className}`}
    >
      {children}
      {arrow && <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />}
    </button>
  );
}

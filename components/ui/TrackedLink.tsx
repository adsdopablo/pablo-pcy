"use client";
import { track } from "@/lib/analytics";

/** External link that reports `destination_card_click`. */
export function TrackedLink({
  href,
  event,
  className,
  children,
}: {
  href: string;
  event: Record<string, string>;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} onClick={() => track("destination_card_click", event)}>
      {children}
    </a>
  );
}

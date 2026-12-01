"use client";
import { OPEN_CONSENT_EVENT } from "@/lib/consent";

export function CookieSettingsButton({ label }: { label: string }) {
  return (
    <button type="button" className="min-h-10 underline-offset-4 hover:text-white hover:underline" onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}>
      {label}
    </button>
  );
}

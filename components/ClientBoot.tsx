"use client";
import { useEffect } from "react";
import { captureAttribution, flushPendingEvents, track } from "@/lib/analytics";
import { CONSENT_CHANGED_EVENT, loadMarketingTags, readConsent } from "@/lib/consent";

/** Attribution capture, consent-gated tag loading and scroll-depth tracking. Renders nothing. */
export function ClientBoot() {
  useEffect(() => {
    captureAttribution();
    flushPendingEvents();
    if (readConsent() === "granted") loadMarketingTags();
    const onConsent = (e: Event) => {
      if ((e as CustomEvent).detail === "granted") loadMarketingTags();
    };
    window.addEventListener(CONSENT_CHANGED_EVENT, onConsent);

    const marks = [25, 50, 75, 90];
    const sent = new Set<number>();
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        if (max <= 0) return;
        const pct = (window.scrollY / max) * 100;
        for (const m of marks) {
          if (pct >= m && !sent.has(m)) {
            sent.add(m);
            track("scroll_depth", { percent_scrolled: m });
          }
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener(CONSENT_CHANGED_EVENT, onConsent);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return null;
}

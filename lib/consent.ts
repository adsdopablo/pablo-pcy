"use client";
import { siteConfig } from "@/config/site";

export type ConsentState = "granted" | "denied";
const KEY = "rwf_consent";
export const OPEN_CONSENT_EVENT = "rwf:open-consent";
export const CONSENT_CHANGED_EVENT = "rwf:consent-changed";

export function readConsent(): ConsentState | null {
  try {
    const v = localStorage.getItem(KEY);
    if (v === "granted" || v === "denied") return v;
  } catch {}
  const m = document.cookie.match(/(?:^|; )rwf_consent=(granted|denied)/);
  return m ? (m[1] as ConsentState) : null;
}

export function saveConsent(state: ConsentState) {
  try {
    localStorage.setItem(KEY, state);
  } catch {}
  document.cookie = `${KEY}=${state}; path=/; max-age=${60 * 60 * 24 * 180}; samesite=lax`;
  window.dispatchEvent(new CustomEvent(CONSENT_CHANGED_EVENT, { detail: state }));
}

function gtag(...args: unknown[]) {
  window.dataLayer = window.dataLayer || [];
  // gtag() must push the `arguments` object, not an array.
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
  void args;
}

let loaded = false;

/** Loads GTM (preferred) or, when no GTM id exists, the Meta Pixel directly. Only after consent. */
export function loadMarketingTags() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  gtag("consent", "update", {
    ad_storage: "granted",
    analytics_storage: "granted",
    ad_user_data: "granted",
    ad_personalization: "granted",
  });

  const { gtmId, metaPixelId } = siteConfig.tracking;
  if (gtmId) {
    window.dataLayer!.push({ "gtm.start": Date.now(), event: "gtm.js" });
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
    document.head.appendChild(s);
    return;
  }
  if (metaPixelId) {
    /* Standard Meta Pixel bootstrap */
    const w = window as unknown as Record<string, unknown> & Window;
    if (w.fbq) return;
    const n = function (...a: unknown[]) {
      const self = n as unknown as { callMethod?: (...x: unknown[]) => void; queue: unknown[] };
      if (self.callMethod) self.callMethod(...a);
      else self.queue.push(a);
    } as unknown as Window["fbq"] & { queue: unknown[]; loaded: boolean; version: string; push: unknown };
    n!.queue = [];
    n!.loaded = true;
    n!.version = "2.0";
    n!.push = n;
    w.fbq = n;
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(s);
    w.fbq!("init", metaPixelId);
    w.fbq!("track", "PageView");
  }
}

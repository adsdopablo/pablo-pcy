"use client";
/**
 * Single tracking entry point. Every event is pushed to window.dataLayer
 * (consumed by GTM once the visitor consents). If — and only if — no GTM
 * container is configured and NEXT_PUBLIC_META_PIXEL_ID is set, the Meta Pixel
 * is loaded directly and the mapped events are mirrored to fbq. Never both.
 *
 * No personal data is ever sent: only language, CTA location, channel and campaign parameters.
 */
import { siteConfig } from "@/config/site";

export type CtaLocation = "hero" | "header" | "accommodation" | "pricing" | "final_cta" | "mobile_sticky" | "footer";

export type TrackEvent =
  | "language_selection"
  | "contact_modal_open"
  | "whatsapp_click"
  | "messenger_click"
  | "faq_open"
  | "host_gallery_interaction"
  | "destination_card_click"
  | "scroll_depth";

export const ATTRIBUTION_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "utm_id",
  "platform",
  "placement",
  "fbclid",
] as const;

const ATTR_STORAGE = "rwf_attribution";

declare global {
  interface Window {
    dataLayer?: unknown[];
    fbq?: (...args: unknown[]) => void;
  }
}

/** Store campaign parameters for this session (last non-empty touch wins). */
export function captureAttribution() {
  try {
    const params = new URLSearchParams(window.location.search);
    const found: Record<string, string> = {};
    for (const k of ATTRIBUTION_KEYS) {
      const v = params.get(k);
      if (v) found[k] = v.slice(0, 200);
    }
    if (Object.keys(found).length) sessionStorage.setItem(ATTR_STORAGE, JSON.stringify(found));
  } catch {}
}

export function getAttribution(): Record<string, string> {
  try {
    return JSON.parse(sessionStorage.getItem(ATTR_STORAGE) || "{}");
  } catch {
    return {};
  }
}

function currentLanguage() {
  const seg = window.location.pathname.split("/")[1];
  return seg || "none";
}

const directPixel = () => !siteConfig.tracking.gtmId && !!siteConfig.tracking.metaPixelId;

export function track(event: TrackEvent, params: Record<string, string | number | undefined> = {}) {
  if (typeof window === "undefined") return;
  const payload = {
    event,
    language: currentLanguage(),
    page_path: window.location.pathname,
    ...getAttribution(),
    ...params,
  };
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);

  if (directPixel() && typeof window.fbq === "function") {
    if (event === "whatsapp_click" || event === "messenger_click") {
      window.fbq("track", "Contact", { content_name: params.contact_channel, content_category: params.cta_location });
    } else if (event === "contact_modal_open" || event === "language_selection") {
      window.fbq("trackCustom", event === "contact_modal_open" ? "ContactModalOpen" : "LanguageSelection", {
        cta_location: params.cta_location,
        language: payload.language,
      });
    }
  }
}

const PENDING = "rwf_pending_events";

/**
 * For events fired right before a full page load (e.g. choosing a language on "/"
 * loads a different root layout): queue them and replay after the next page boots.
 */
export function trackAcrossNavigation(event: TrackEvent, params: Record<string, string | number | undefined> = {}) {
  track(event, params);
  try {
    const list = JSON.parse(sessionStorage.getItem(PENDING) || "[]");
    list.push({ event, params, at: Date.now() });
    sessionStorage.setItem(PENDING, JSON.stringify(list.slice(-5)));
  } catch {}
}

/** Called on every page boot: replays queued events once (only if they are fresh). */
export function flushPendingEvents() {
  try {
    const list = JSON.parse(sessionStorage.getItem(PENDING) || "[]") as { event: TrackEvent; params: Record<string, string>; at: number }[];
    sessionStorage.removeItem(PENDING);
    for (const e of list) if (Date.now() - e.at < 15000) track(e.event, { ...e.params, replayed: "true" });
  } catch {}
}

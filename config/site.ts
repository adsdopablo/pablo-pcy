/**
 * Central, editable configuration for Rio Without Filters.
 * Change facts here — components and dictionaries read from this file.
 */
export const siteConfig = {
  name: "Rio Without Filters",
  slogan: "Different cultures. Real connections. A different side of Rio.",
  /** Public URL used for canonical/hreflang/sitemap. Override with NEXT_PUBLIC_SITE_URL. */
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "https://pablo-pcy.vercel.app").replace(/\/$/, ""),

  host: {
    name: "Pablo",
    age: 33,
    city: "Nilópolis",
    state: "Rio de Janeiro",
    country: "Brazil",
  },

  pricing: {
    currency: "US$",
    pricePerNight: 10,
    /** Approximate laundromat price (independent business, not affiliated). */
    laundryApprox: 4,
    /**
     * PENDING OWNER CONFIRMATION: is the price per person or per room?
     * Leave null until confirmed — the page then does not state either.
     */
    priceUnit: null as null | "person" | "room",
  },

  contact: {
    whatsappNumber: "5521990729679",
    whatsappDisplay: "+55 21 99072-9679",
    facebookProfileUrl: "https://www.facebook.com/profile.php?id=61574513840055",
    /**
     * Messenger destination. `m.me/<id>` redirects to messenger.com/t/<id>, but it could not be
     * verified that a direct thread opens for this personal profile, so the default is the
     * Facebook profile (visitor taps "Message" there). After testing on desktop + mobile,
     * set NEXT_PUBLIC_MESSENGER_URL=https://m.me/61574513840055 and NEXT_PUBLIC_MESSENGER_MODE=direct.
     */
    messengerUrl: process.env.NEXT_PUBLIC_MESSENGER_URL || "https://www.facebook.com/profile.php?id=61574513840055",
    messengerMode: (process.env.NEXT_PUBLIC_MESSENGER_MODE === "direct" ? "direct" : "profile") as "direct" | "profile",
  },

  tracking: {
    /** Google Tag Manager container. Loaded only after cookie consent. */
    gtmId: process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-P6NHTDKM",
    /**
     * Meta Pixel loaded DIRECTLY by the site only when no GTM container is configured.
     * With GTM active, configure the Pixel inside GTM instead (prevents double firing).
     */
    metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || "",
  },

  /** Legal pages stay hidden until the owner approves the drafts in docs/legal. */
  legal: {
    privacyApproved: false,
    termsApproved: false,
  },
} as const;

export function whatsappUrl(message: string) {
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

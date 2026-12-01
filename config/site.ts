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

  /** Planned maximum number of guests at the same time (shared rest areas). */
  capacity: { maxGuests: 7 },

  pricing: {
    currency: "US$",
    pricePerNight: 10,
    /** Approximate laundromat price (independent business, not affiliated). */
    laundryApprox: 4,
    /** Confirmed by the owner: the price is per person, per night. */
    priceUnit: "person" as const,
    /** Couples pay this amount per person, per night (shown in the pricing details and FAQ). */
    couplePricePerPerson: 8,
  },

  contact: {
    whatsappNumber: "5521990729679",
    whatsappDisplay: "+55 21 99072-9679",
    facebookProfileUrl: "https://www.facebook.com/profile.php?id=61574513840055",
    /**
     * Messenger destination — direct conversation link, confirmed working by the owner.
     * Override with NEXT_PUBLIC_MESSENGER_URL. Set NEXT_PUBLIC_MESSENGER_MODE=profile to show the
     * "tap Message" hint if you ever switch back to the Facebook profile URL.
     */
    messengerUrl: process.env.NEXT_PUBLIC_MESSENGER_URL || "https://www.messenger.com/t/61574513840055",
    messengerMode: (process.env.NEXT_PUBLIC_MESSENGER_MODE === "profile" ? "profile" : "direct") as "direct" | "profile",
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

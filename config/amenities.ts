/**
 * What guests actually share. Confirmed by the owner (2026-12).
 * Do NOT add items (A/C, Wi-Fi speed, towels, bedding, lockers, private room…) until confirmed.
 * `key` must exist in dictionary `house.amenities`.
 */
export const amenities = [
  { key: "restAreas", icon: "BedDouble" },
  { key: "mattress", icon: "Layers" },
  { key: "ownGear", icon: "Tent" },
  { key: "kitchen", icon: "CookingPot" },
  { key: "bathroom", icon: "ShowerHead" },
  { key: "markets", icon: "ShoppingBasket" },
  { key: "laundry", icon: "WashingMachine" },
] as const;

export type AmenityKey = (typeof amenities)[number]["key"];

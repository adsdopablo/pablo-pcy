/**
 * Confirmed amenities only. Do NOT add items (A/C, Wi-Fi speed, towels, bedding,
 * private bathroom, parking…) until the owner confirms them.
 * `key` must exist in dictionary `house.amenities`.
 */
export const amenities = [
  { key: "bedroom", icon: "BedDouble" },
  { key: "living", icon: "Sofa" },
  { key: "mattress", icon: "Layers" },
  { key: "kitchen", icon: "CookingPot" },
  { key: "stove", icon: "Flame" },
  { key: "fridge", icon: "Refrigerator" },
  { key: "bathroom", icon: "ShowerHead" },
  { key: "markets", icon: "ShoppingBasket" },
  { key: "cook", icon: "Utensils" },
  { key: "laundry", icon: "WashingMachine" },
] as const;

export type AmenityKey = (typeof amenities)[number]["key"];

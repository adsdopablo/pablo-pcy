/**
 * Real photos only. All files were resized and stripped of EXIF/GPS (sharp drops metadata).
 * `position` = CSS object-position used to keep the subject in frame.
 */
export type Photo = { src: string; width: number; height: number; position?: string };

/** Host: max. two photos — the stay is the product, the host is a complement. */
export const hostPhotos: Photo[] = [
  { src: "/images/host/pablo-1.jpg", width: 1200, height: 1600, position: "50% 45%" },
  { src: "/images/host/pablo-2.jpg", width: 1200, height: 900, position: "38% 50%" },
];

/**
 * House gallery (real photos provided by the owner). The first one is also the hero image.
 * `room` must be a key of dictionary `house.rooms`; `alt` is the index in `house.photoAlts`.
 */
export const housePhotos: (Photo & { room: "bedroom" | "living" | "kitchen" | "bathroom" | "other"; alt: number })[] = [
  { src: "/images/house/bedroom-1.jpg", width: 1122, height: 1402, room: "bedroom", alt: 0 },
  { src: "/images/house/living.jpg", width: 1122, height: 1402, room: "living", alt: 2 },
  { src: "/images/house/kitchen.jpg", width: 1122, height: 1402, room: "kitchen", alt: 3 },
  { src: "/images/house/bathroom.jpg", width: 1122, height: 1402, room: "bathroom", alt: 4 },
  { src: "/images/house/bedroom-2.jpg", width: 1122, height: 1402, room: "bedroom", alt: 1 },
];

/** Open Graph / social preview image: real photo of the house (not the host). */
export const ogImage = { src: "/images/og/og-house.jpg", width: 1200, height: 630 };

/**
 * Real photos only. Host photos were resized and stripped of EXIF/GPS with
 * `npm run images:host -- <folder>` (see scripts/process-images.mjs).
 * `position` = CSS object-position used to keep the face in frame.
 */
export type Photo = { src: string; width: number; height: number; position?: string };

export const hostPhotos: Photo[] = [
  { src: "/images/host/pablo-1.jpg", width: 1200, height: 1600, position: "50% 45%" },
  { src: "/images/host/pablo-2.jpg", width: 1200, height: 900, position: "38% 50%" },
  { src: "/images/host/pablo-3.jpg", width: 1200, height: 1600, position: "45% 40%" },
  { src: "/images/host/pablo-4.jpg", width: 1200, height: 1600, position: "45% 40%" },
];

/**
 * House gallery. Add REAL photos to public/images/house and list them here.
 * While this array is empty the gallery is not rendered at all (no placeholders).
 * `room` must be a key of dictionary `house.rooms`; `alt` is the index in `house.photoAlts`.
 * Photos were converted with sharp, which drops all metadata (EXIF/GPS).
 */
export const housePhotos: (Photo & { room: "bedroom" | "living" | "kitchen" | "bathroom" | "other"; alt: number })[] = [
  { src: "/images/house/bedroom-1.jpg", width: 1122, height: 1402, room: "bedroom", alt: 0 },
  { src: "/images/house/bedroom-2.jpg", width: 1122, height: 1402, room: "bedroom", alt: 1 },
  { src: "/images/house/living.jpg", width: 1122, height: 1402, room: "living", alt: 2 },
  { src: "/images/house/kitchen.jpg", width: 1122, height: 1402, room: "kitchen", alt: 3 },
  { src: "/images/house/bathroom.jpg", width: 1122, height: 1402, room: "bathroom", alt: 4 },
];

/** Open Graph / social preview image (real photo of the host). */
export const ogImage = { src: "/images/og/og-default.jpg", width: 1200, height: 630 };

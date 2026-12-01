"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Photo } from "@/config/photos";
import type { Dictionary } from "@/dictionaries/en";
import { fmt } from "@/lib/i18n";
import { track } from "@/lib/analytics";

/** Swipe / arrows / dots / keyboard. No autoplay. */
export function HostCarousel({ photos, t }: { photos: Photo[]; t: Dictionary["host"]["gallery"] }) {
  const [viewportRef, embla] = useEmblaCarousel({ loop: false, align: "start" });
  const [index, setIndex] = useState(0);
  const source = useRef<string>("swipe");

  useEffect(() => {
    if (!embla) return;
    const onSelect = () => {
      const i = embla.selectedScrollSnap();
      setIndex(i);
      track("host_gallery_interaction", { action: source.current, slide_index: i + 1 });
      source.current = "swipe";
    };
    embla.on("select", onSelect);
    return () => {
      embla.off("select", onSelect);
    };
  }, [embla]);

  const go = useCallback(
    (how: string, target: number | "prev" | "next") => {
      if (!embla) return;
      source.current = how;
      if (target === "prev") embla.scrollPrev();
      else if (target === "next") embla.scrollNext();
      else embla.scrollTo(target);
    },
    [embla],
  );

  const total = photos.length;
  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={t.label}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          go("keyboard", "prev");
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          go("keyboard", "next");
        }
      }}
      className="rounded-[2rem]"
    >
      <div className="overflow-hidden rounded-[2rem] bg-sand" ref={viewportRef}>
        <div className="flex touch-pan-y">
          {photos.map((p, i) => (
            <div
              key={p.src}
              className="relative aspect-[4/5] min-w-0 flex-[0_0_100%]"
              role="group"
              aria-roledescription="slide"
              aria-label={fmt(t.position, { n: i + 1, total })}
              aria-hidden={i !== index}
            >
              <Image
                src={p.src}
                alt={t.alts[i] ?? ""}
                fill
                sizes="(min-width: 1024px) 42vw, 92vw"
                className="object-cover"
                style={{ objectPosition: p.position }}
                loading={i === 0 ? "eager" : "lazy"}
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between gap-4">
        <div className="flex gap-1.5">
          {photos.map((p, i) => (
            <button
              key={p.src}
              type="button"
              onClick={() => go("dot", i)}
              aria-label={fmt(t.goTo, { n: i + 1 })}
              aria-current={i === index ? "true" : undefined}
              className="grid size-8 place-items-center"
            >
              <span className={`block h-2 rounded-full transition-all ${i === index ? "w-6 bg-forest" : "w-2 bg-ink/25"}`} />
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          {fmt(t.position, { n: index + 1, total })}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => go("prev", "prev")}
            disabled={index === 0}
            aria-label={t.prev}
            className="grid size-11 place-items-center rounded-full border border-forest/20 text-forest hover:bg-forest hover:text-white disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-forest"
          >
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => go("next", "next")}
            disabled={index === total - 1}
            aria-label={t.next}
            className="grid size-11 place-items-center rounded-full border border-forest/20 text-forest hover:bg-forest hover:text-white disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-forest"
          >
            <ChevronRight className="size-5" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}

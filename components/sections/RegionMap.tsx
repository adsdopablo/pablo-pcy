"use client";
import { useEffect, useRef, useState } from "react";
import { Map as MapIcon } from "lucide-react";
import { mapPoints } from "@/config/destinations";
import type { Dictionary } from "@/dictionaries/en";

/**
 * Privacy- and performance-friendly map: a schematic drawn from public coordinates
 * is shown first; OpenStreetMap tiles (Leaflet) load only when the visitor asks.
 */
const B = { minLat: -23.02, maxLat: -22.56, minLng: -43.52, maxLng: -43.12 };
const W = 400;
const H = 400 * ((B.maxLat - B.minLat) / (B.maxLng - B.minLng));
const project = (lat: number, lng: number) => ({
  x: ((lng - B.minLng) / (B.maxLng - B.minLng)) * W,
  y: ((B.maxLat - lat) / (B.maxLat - B.minLat)) * H,
});

export function RegionMap({ t }: { t: Dictionary["location"] }) {
  const [live, setLive] = useState(false);
  const [ready, setReady] = useState(false);
  const el = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!live || !el.current) return;
    let map: import("leaflet").Map | undefined;
    let cancelled = false;
    (async () => {
      const L = (await import("leaflet")).default;
      await import("leaflet/dist/leaflet.css");
      if (cancelled || !el.current) return;
      map = L.map(el.current, { scrollWheelZoom: false }).setView([-22.86, -43.3], 10);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 15,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors',
      }).addTo(map);
      const bounds: [number, number][] = [];
      for (const p of mapPoints) {
        const home = "home" in p && p.home;
        L.circleMarker([p.lat, p.lng], {
          radius: home ? 10 : 7,
          color: home ? "#C47750" : "#173D32",
          weight: 2,
          fillColor: home ? "#C47750" : "#657B4F",
          fillOpacity: 0.85,
        })
          .addTo(map)
          .bindTooltip(t.points[p.id], { direction: "top" });
        bounds.push([p.lat, p.lng]);
      }
      map.fitBounds(bounds, { padding: [24, 24] });
      setReady(true);
    })();
    return () => {
      cancelled = true;
      map?.remove();
    };
  }, [live, t.points]);

  return (
    <div className="mt-4 overflow-hidden rounded-3xl bg-paper text-ink">
      {live ? (
        <div className="relative aspect-square sm:aspect-[4/3]">
          <div ref={el} className="absolute inset-0" />
          {!ready && <p className="absolute inset-0 grid place-items-center text-sm text-muted">{t.mapLoading}</p>}
        </div>
      ) : (
        <div className="relative">
          <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full bg-sand" role="img" aria-label={t.mapTitle}>
            <defs>
              <pattern id="dots" width="8" height="8" patternUnits="userSpaceOnUse">
                <circle cx="1" cy="1" r="1" fill="#657B4F" opacity="0.18" />
              </pattern>
            </defs>
            <rect width={W} height={H} fill="url(#dots)" />
            {(() => {
              const a = project(-22.808, -43.418);
              const b = project(-22.904, -43.19);
              return <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#173D32" strokeWidth="2" strokeDasharray="6 5" opacity="0.55" />;
            })()}
            {mapPoints.map((p) => {
              const { x, y } = project(p.lat, p.lng);
              const home = "home" in p && p.home;
              const right = x < W * 0.6;
              const labelled = p.id !== "nilopolisStation" && p.id !== "gericino";
              return (
                <g key={p.id}>
                  <circle cx={x} cy={y} r={home ? 8 : 5} fill={home ? "#C47750" : "#173D32"} stroke="#FAF9F6" strokeWidth="2" />
                  {labelled && (<text
                    x={right ? x + 10 : x - 10}
                    y={y + 4}
                    textAnchor={right ? "start" : "end"}
                    fontSize={home ? 13 : 11}
                    fontWeight={home ? 700 : 500}
                    fill="#222C27"
                    style={{ paintOrder: "stroke", stroke: "#F5EFE4", strokeWidth: 3 }}
                  >
                    {t.points[p.id]}
                  </text>)}
                </g>
              );
            })}
          </svg>
          <button
            type="button"
            onClick={() => setLive(true)}
            className="absolute right-3 top-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-forest px-4 text-sm font-semibold text-white shadow-lg hover:bg-forest-deep"
          >
            <MapIcon className="size-4" aria-hidden />
            {t.loadMap}
          </button>
        </div>
      )}
      <ol className="grid gap-x-4 gap-y-1.5 border-t border-sand-deep px-5 py-4 text-sm sm:grid-cols-2">
        {mapPoints.map((p) => (
          <li key={p.id} className="flex items-center gap-2">
            <span aria-hidden className={`size-2.5 shrink-0 rounded-full ${"home" in p && p.home ? "bg-terracotta" : "bg-forest"}`} />
            {t.points[p.id]}
          </li>
        ))}
      </ol>
    </div>
  );
}

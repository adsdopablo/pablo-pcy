"use client";
import { useEffect, useState } from "react";
import { ContactButton } from "./contact/ContactButton";

/** Mobile-only bottom CTA. Appears after the hero and hides near the final CTA/footer. */
export function StickyCta({ label }: { label: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("hero");
    const end = document.getElementById("contact");
    const foot = document.querySelector("footer");
    const state = { pastHero: false, nearEnd: false, nearFoot: false };
    const update = () => setShow(state.pastHero && !state.nearEnd && !state.nearFoot);
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) state.pastHero = !e.isIntersecting && e.boundingClientRect.top < 0;
        if (e.target === end) state.nearEnd = e.isIntersecting;
        if (e.target === foot) state.nearFoot = e.isIntersecting;
      }
      update();
    });
    [hero, end, foot].forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div
      className={`sticky-cta fixed inset-x-0 bottom-0 z-30 border-t border-ink/10 bg-paper/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur transition-transform duration-300 lg:hidden ${
        show ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
      aria-hidden={!show}
      inert={!show}
    >
      <ContactButton location="mobile_sticky" className="w-full" size="md">
        {label}
      </ContactButton>
    </div>
  );
}

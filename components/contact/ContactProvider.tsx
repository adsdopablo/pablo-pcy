"use client";
import { createContext, useCallback, useContext, useRef, useState } from "react";
import { CalendarCheck, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { track, type CtaLocation } from "@/lib/analytics";
import type { Dictionary } from "@/dictionaries/en";
import { ContactLinks } from "./ContactLinks";

type Ctx = { open: (location: CtaLocation) => void };
const ContactContext = createContext<Ctx | null>(null);

export function useContact() {
  const ctx = useContext(ContactContext);
  if (!ctx) throw new Error("useContact must be used inside ContactProvider");
  return ctx;
}

/**
 * One reusable contact modal for every CTA (native <dialog>: focus trap, ESC, top layer).
 * Buttons carry stable ids + data-* attributes so GTM click triggers can target them.
 */
export function ContactProvider({
  t,
  whatsappMessage,
  children,
}: {
  t: Dictionary["modal"];
  whatsappMessage: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const [location, setLocation] = useState<CtaLocation>("hero");

  const open = useCallback((loc: CtaLocation) => {
    const d = ref.current;
    if (!d || d.open) return;
    lastFocus.current = document.activeElement as HTMLElement | null;
    setLocation(loc);
    d.showModal();
    document.documentElement.style.overflow = "hidden";
    track("contact_modal_open", { cta_location: loc });
  }, []);

  const onClose = () => {
    document.documentElement.style.overflow = "";
    lastFocus.current?.focus?.();
  };

  return (
    <ContactContext.Provider value={{ open }}>
      {children}
      <dialog
        ref={ref}
        className="contact-dialog fixed inset-x-0 bottom-0 top-auto m-0 max-h-[92dvh] w-full max-w-full overflow-y-auto rounded-t-[2rem] bg-paper p-0 text-ink shadow-2xl sm:inset-0 sm:m-auto sm:h-fit sm:max-w-md sm:rounded-[2rem]"
        aria-labelledby="contact-title"
        aria-describedby="contact-subtitle"
        onClose={onClose}
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close();
        }}
      >
        <div className="relative px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-6 sm:px-8 sm:pb-8 sm:pt-8">
          <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-sand-deep sm:hidden" aria-hidden />
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="absolute right-4 top-4 grid size-11 place-items-center rounded-full text-muted hover:bg-sand hover:text-ink"
            aria-label={t.close}
          >
            <X className="size-5" aria-hidden />
          </button>
          <span className="grid size-12 place-items-center rounded-2xl bg-sand text-terracotta-deep">
            <CalendarCheck className="size-6" aria-hidden />
          </span>
          <h2 id="contact-title" className="mt-4 pr-10 text-2xl font-extrabold leading-tight text-forest">
            {t.title}
          </h2>
          <p id="contact-subtitle" className="mt-2 text-[0.95rem] leading-relaxed text-muted">
            {t.subtitle}
          </p>
          <div className="mt-6 grid gap-3">
            <ContactLinks location={location} whatsappMessage={whatsappMessage} labels={t} inModal autoFocus />
            {siteConfig.contact.messengerMode === "profile" && <p className="text-center text-xs text-muted">{t.messengerProfileNote}</p>}
          </div>
          <p className="mt-6 border-t border-sand-deep pt-4 text-center text-sm text-muted">{t.footer}</p>
        </div>
      </dialog>
    </ContactContext.Provider>
  );
}

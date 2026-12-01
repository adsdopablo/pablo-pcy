"use client";
import { createContext, useCallback, useContext, useRef, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { siteConfig, whatsappUrl } from "@/config/site";
import { track, type CtaLocation } from "@/lib/analytics";
import type { Dictionary } from "@/dictionaries/en";

type Ctx = { open: (location: CtaLocation) => void };
const ContactContext = createContext<Ctx | null>(null);

export function useContact() {
  const ctx = useContext(ContactContext);
  if (!ctx) throw new Error("useContact must be used inside ContactProvider");
  return ctx;
}

function WhatsAppIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.85 9.85 0 0 0 12.04 2Zm5.8 14.13c-.25.69-1.44 1.32-1.98 1.37-.51.05-.99.24-3.33-.69-2.82-1.11-4.6-4-4.74-4.18-.14-.19-1.13-1.5-1.13-2.87s.72-2.03.97-2.31c.26-.28.56-.35.75-.35h.54c.17 0 .41-.06.64.49.25.58.82 2.01.89 2.16.07.14.12.31.02.5-.09.19-.14.31-.28.47-.14.17-.3.37-.42.5-.14.14-.29.29-.12.57.17.28.74 1.21 1.58 1.96 1.09.97 2 1.27 2.28 1.41.28.14.45.12.61-.07.17-.19.71-.83.9-1.11.19-.28.38-.24.64-.14.26.09 1.66.78 1.94.92.28.14.47.21.54.33.07.12.07.69-.18 1.37Z" />
    </svg>
  );
}

function MessengerIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.19 5.43 3.14 7.17.16.15.26.35.27.57l.05 1.78c.02.57.6.94 1.12.71l1.98-.87c.17-.07.36-.09.54-.04.91.25 1.87.38 2.9.38 5.64 0 10-4.13 10-9.7C22 6.13 17.64 2 12 2Zm6 7.46-2.94 4.66a1.5 1.5 0 0 1-2.17.4l-2.34-1.75a.6.6 0 0 0-.72 0l-3.16 2.4c-.42.32-.97-.18-.69-.63l2.94-4.66a1.5 1.5 0 0 1 2.17-.4l2.34 1.75a.6.6 0 0 0 .72 0l3.16-2.4c.42-.32.97.18.69.63Z" />
    </svg>
  );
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

  const { messengerUrl, messengerMode } = siteConfig.contact;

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
          <span className="grid size-12 place-items-center rounded-2xl bg-sand text-terracotta">
            <MessageCircle className="size-6" aria-hidden />
          </span>
          <h2 id="contact-title" className="mt-4 pr-10 text-2xl font-extrabold leading-tight text-forest">
            {t.title}
          </h2>
          <p id="contact-subtitle" className="mt-2 text-[0.95rem] leading-relaxed text-muted">
            {t.subtitle}
          </p>
          <div className="mt-6 grid gap-3">
            <a
              autoFocus
              id="btn-whatsapp"
              data-contact-channel="whatsapp"
              data-cta-location={location}
              href={whatsappUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("whatsapp_click", { contact_channel: "whatsapp", cta_location: location })}
              className="flex min-h-14 items-center justify-center gap-3 rounded-2xl bg-whatsapp px-5 font-display text-base font-bold text-white shadow-sm transition hover:brightness-110"
            >
              <WhatsAppIcon className="size-6" />
              {t.whatsapp}
            </a>
            <a
              id="btn-messenger"
              data-contact-channel="messenger"
              data-cta-location={location}
              href={messengerUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("messenger_click", { contact_channel: "messenger", cta_location: location, messenger_mode: messengerMode })}
              className="flex min-h-14 items-center justify-center gap-3 rounded-2xl bg-messenger px-5 font-display text-base font-bold text-white shadow-sm transition hover:brightness-110"
            >
              <MessengerIcon className="size-6" />
              {t.messenger}
            </a>
            {messengerMode === "profile" && <p className="text-center text-xs text-muted">{t.messengerProfileNote}</p>}
          </div>
          <p className="mt-6 border-t border-sand-deep pt-4 text-center font-serif text-[0.95rem] italic text-muted">{t.footer}</p>
        </div>
      </dialog>
    </ContactContext.Provider>
  );
}

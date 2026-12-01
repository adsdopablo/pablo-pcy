"use client";
import { siteConfig, whatsappUrl } from "@/config/site";
import { track, type CtaLocation } from "@/lib/analytics";

export function WhatsAppIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.85 9.85 0 0 0 12.04 2Zm5.8 14.13c-.25.69-1.44 1.32-1.98 1.37-.51.05-.99.24-3.33-.69-2.82-1.11-4.6-4-4.74-4.18-.14-.19-1.13-1.5-1.13-2.87s.72-2.03.97-2.31c.26-.28.56-.35.75-.35h.54c.17 0 .41-.06.64.49.25.58.82 2.01.89 2.16.07.14.12.31.02.5-.09.19-.14.31-.28.47-.14.17-.3.37-.42.5-.14.14-.29.29-.12.57.17.28.74 1.21 1.58 1.96 1.09.97 2 1.27 2.28 1.41.28.14.45.12.61-.07.17-.19.71-.83.9-1.11.19-.28.38-.24.64-.14.26.09 1.66.78 1.94.92.28.14.47.21.54.33.07.12.07.69-.18 1.37Z" />
    </svg>
  );
}

export function MessengerIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.19 5.43 3.14 7.17.16.15.26.35.27.57l.05 1.78c.02.57.6.94 1.12.71l1.98-.87c.17-.07.36-.09.54-.04.91.25 1.87.38 2.9.38 5.64 0 10-4.13 10-9.7C22 6.13 17.64 2 12 2Zm6 7.46-2.94 4.66a1.5 1.5 0 0 1-2.17.4l-2.34-1.75a.6.6 0 0 0-.72 0l-3.16 2.4c-.42.32-.97-.18-.69-.63l2.94-4.66a1.5 1.5 0 0 1 2.17-.4l2.34 1.75a.6.6 0 0 0 .72 0l3.16-2.4c.42-.32.97.18.69.63Z" />
    </svg>
  );
}

/**
 * WhatsApp + Messenger buttons. Used inside the contact modal and in the final CTA.
 * Fires `whatsapp_click` / `messenger_click` with the CTA location (GTM conversion signals).
 * ids: "btn-whatsapp"/"btn-messenger" in the modal, "btn-whatsapp-<location>" elsewhere.
 */
export function ContactLinks({
  location,
  whatsappMessage,
  labels,
  inModal = false,
  autoFocus = false,
}: {
  location: CtaLocation;
  whatsappMessage: string;
  labels: { whatsapp: string; messenger: string };
  inModal?: boolean;
  autoFocus?: boolean;
}) {
  const { messengerUrl, messengerMode } = siteConfig.contact;
  const suffix = inModal ? "" : `-${location.replace("_", "-")}`;
  const base = "flex min-h-14 items-center justify-center gap-3 rounded-2xl px-5 font-display text-base font-bold text-white shadow-sm transition hover:brightness-110";
  return (
    <>
      <a
        autoFocus={autoFocus}
        id={`btn-whatsapp${suffix}`}
        data-contact-channel="whatsapp"
        data-cta-location={location}
        href={whatsappUrl(whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("whatsapp_click", { contact_channel: "whatsapp", cta_location: location })}
        className={`${base} bg-whatsapp`}
      >
        <WhatsAppIcon className="size-6" />
        {labels.whatsapp}
      </a>
      <a
        id={`btn-messenger${suffix}`}
        data-contact-channel="messenger"
        data-cta-location={location}
        href={messengerUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("messenger_click", { contact_channel: "messenger", cta_location: location, messenger_mode: messengerMode })}
        className={`${base} bg-messenger`}
      >
        <MessengerIcon className="size-6" />
        {labels.messenger}
      </a>
    </>
  );
}

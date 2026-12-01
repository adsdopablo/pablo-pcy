import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/dictionaries/en";
import { siteConfig } from "@/config/site";
import { Logo } from "./ui/Logo";
import { LanguageList } from "./LanguageSwitcher";
import { ContactButton } from "./contact/ContactButton";
import { CookieSettingsButton } from "./CookieSettingsButton";
import { navItems } from "@/lib/nav";

export function Footer({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <footer className="bg-forest-deep pb-28 pt-16 text-white/85 lg:pb-12">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <Logo className="text-xl text-white" />
          <p className="mt-4 max-w-sm font-serif text-lg italic text-white/90">{siteConfig.slogan}</p>
          <p className="mt-3 text-sm text-white/70">{t.footer.location}</p>
          <p className="mt-6 max-w-sm text-xs leading-relaxed text-white/60">{t.footer.note}</p>
        </div>
        <div>
          <p className="eyebrow text-white/60">{t.footer.navTitle}</p>
          <ul className="mt-4 space-y-1" role="list">
            {navItems.map((n) => (
              <li key={n.key}>
                <a href={n.href} className="inline-flex min-h-10 items-center text-white/85 hover:text-white">
                  {t.nav[n.key]}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow text-white/60">{t.footer.contactTitle}</p>
          <p className="mt-4 text-sm text-white/75">{t.footer.contactText}</p>
          <ContactButton location="footer" variant="light" size="md" className="mt-4">
            {t.nav.contact}
          </ContactButton>
          <p className="eyebrow mt-8 text-white/60">{t.a11y.language}</p>
          <div className="mt-3">
            <LanguageList current={locale} labels={t.a11y} source="footer" tone="dark" />
          </div>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 px-4 pt-6 text-xs text-white/55 sm:px-6 lg:px-8">
        <span>© {new Date().getFullYear()} Rio Without Filters</span>
        <CookieSettingsButton label={t.footer.cookies} />
        {siteConfig.legal.privacyApproved && <a href={`/${locale}/privacy`}>{t.footer.privacy}</a>}
        {siteConfig.legal.termsApproved && <a href={`/${locale}/terms`}>{t.footer.terms}</a>}
      </div>
    </footer>
  );
}

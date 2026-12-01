"use client";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/dictionaries/en";
import { Logo } from "./ui/Logo";
import { LanguageDropdown, LanguageList } from "./LanguageSwitcher";
import { ContactButton } from "./contact/ContactButton";
import { navItems } from "@/lib/nav";

export function Header({ locale, t }: { locale: Locale; t: Dictionary }) {
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [menu]);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/5 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[4.5rem] lg:px-8">
        <a href="#main" className="text-forest" aria-label="Rio Without Filters">
          <Logo className="text-[1rem] sm:text-[1.05rem]" />
        </a>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1" role="list">
            {navItems.map((n) => (
              <li key={n.key}>
                <a href={n.href} className="rounded-full px-3 py-2 text-sm font-medium text-ink/80 hover:bg-sand hover:text-ink">
                  {t.nav[n.key]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1 sm:gap-2">
          <LanguageDropdown current={locale} labels={t.a11y} />
          <div className="hidden sm:block">
            <ContactButton location="header" size="md" variant="forest" arrow={false}>
              {t.nav.contact}
            </ContactButton>
          </div>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full text-ink hover:bg-sand lg:hidden"
            aria-expanded={menu}
            aria-controls="mobile-menu"
            aria-label={menu ? t.a11y.closeMenu : t.a11y.openMenu}
            onClick={() => setMenu((m) => !m)}
          >
            {menu ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
          </button>
        </div>
      </div>
      {menu && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-paper px-4 pb-10 pt-4 lg:hidden">
          <nav aria-label="Mobile">
            <ul className="divide-y divide-sand-deep" role="list">
              {navItems.map((n) => (
                <li key={n.key}>
                  <a href={n.href} onClick={() => setMenu(false)} className="flex min-h-14 items-center font-display text-xl font-bold text-forest">
                    {t.nav[n.key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-8">
            <p className="eyebrow mb-3 text-olive">{t.a11y.language}</p>
            <LanguageList current={locale} labels={t.a11y} source="mobile_menu" onNavigate={() => setMenu(false)} />
          </div>
        </div>
      )}
    </header>
  );
}

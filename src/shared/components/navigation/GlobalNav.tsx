"use client";

import Link from "next/link";
import { useTranslation } from "@/i18n";
import { ROUTES } from "@/constants/routes";
import { Logo } from "../brand/Logo";
import { ThemeToggle } from "../theme/ThemeToggle";

export function GlobalNav() {
  const { t, toggleLocale } = useTranslation();
  const links = [
    { href: "/#top", label: t.nav.links.platform },
    { href: ROUTES.how, label: t.nav.links.how },
    { href: ROUTES.build, label: t.nav.links.sectors },
    { href: ROUTES.delivery, label: t.nav.links.delivery },
    { href: ROUTES.faq, label: t.nav.links.support },
  ];

  return (
    <div className="on-dark glass-dark relative z-30 border-b border-white/10">
      <nav className="mx-auto flex h-11 max-w-[1040px] items-center justify-between gap-6 px-[22px] text-xs">
        <Logo label={t.nav.logoLabel} variant="dark" size={18} />
        <div className="hidden gap-[34px] desk:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-nav-link-dark transition-colors hover:text-white">
              {l.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-[18px]">
          <ThemeToggle tone="onDark" className="size-9" />
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={t.nav.switchLanguageLabel}
            className="min-h-11 font-latin text-nav-link-dark transition-colors hover:text-white"
          >
            {t.nav.switchLanguage}
          </button>
          <Link href={ROUTES.login} className="text-nav-link-dark transition-colors hover:text-white">
            {t.nav.login}
          </Link>
        </div>
      </nav>
    </div>
  );
}

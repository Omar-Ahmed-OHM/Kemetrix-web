"use client";

import Link from "next/link";
import { useTranslation } from "@/i18n";
import { ROUTES } from "@/constants/routes";
import { ButtonLink } from "../buttons/Button";

export function ProductSubNav() {
  const { t } = useTranslation();
  const links = [
    { href: "/#top", label: t.subNav.links.overview, current: true },
    { href: ROUTES.how, label: t.subNav.links.how },
    { href: ROUTES.build, label: t.subNav.links.build },
    { href: ROUTES.faq, label: t.subNav.links.faq },
  ];

  return (
    <div className="glass sticky top-0 z-20 border-b border-hairline text-ink">
      <div className="mx-auto flex h-[52px] max-w-[1040px] items-center justify-between gap-3 px-4 sm:gap-5 sm:px-[22px]">
        <span dir="ltr" className="min-w-0 truncate font-latin text-lg font-semibold tracking-[-0.02em] sm:text-xl">
          {t.subNav.product}
        </span>
        <div className="flex shrink-0 items-center gap-6 text-xs">
          <span className="hidden gap-6 desk:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={l.current ? "page" : undefined}
                className={l.current ? "font-medium text-ink" : "text-slate transition-colors hover:text-ink"}
              >
                {l.label}
              </Link>
            ))}
          </span>
          <ButtonLink href={ROUTES.build} variant="pill" className="min-h-0 whitespace-nowrap">
            {t.subNav.cta}
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}

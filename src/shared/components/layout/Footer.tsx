"use client";

import Link from "next/link";
import { useTranslation } from "@/i18n";
import { ROUTES, sectorBuildHref } from "@/constants/routes";
import { SECTOR_IDS } from "@/constants/catalog";
import { Logo } from "../brand/Logo";

const LINK = "text-slate transition-colors hover:text-ink";

export function Footer() {
  const { t } = useTranslation();
  const f = t.footer;

  return (
    <footer className="border-t border-hairline bg-canvas px-4 pt-12 pb-8 text-xs sm:px-6 text-slate">
      <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-10">
        <div className="flex max-w-[300px] flex-col gap-3.5">
          <Logo label={t.nav.logoLabel} size={22} className="self-start" />
          <p className="m-0 leading-[1.7]">{f.tagline}</p>
        </div>
        <div className="grid w-full grid-cols-2 gap-x-8 gap-y-10 min-[420px]:grid-cols-3 sm:flex sm:w-auto sm:flex-wrap sm:gap-[72px]">
          <nav aria-label={f.platform.title} className="flex flex-col gap-3">
            <span className="font-semibold text-ink">{f.platform.title}</span>
            <Link href={ROUTES.how} className={LINK}>{f.platform.how}</Link>
            <Link href={ROUTES.build} className={LINK}>{f.platform.build}</Link>
            <Link href={ROUTES.faq} className={LINK}>{f.platform.faq}</Link>
          </nav>
          <nav aria-label={f.sectors.title} className="flex flex-col gap-3">
            <span className="font-semibold text-ink">{f.sectors.title}</span>
            {SECTOR_IDS.map((id) => (
              <a key={id} href={sectorBuildHref(id)} className={LINK}>
                {f.sectors[id]}
              </a>
            ))}
          </nav>
          <nav aria-label={f.company.title} className="flex flex-col gap-3">
            <span className="font-semibold text-ink">{f.company.title}</span>
            <Link href="#" className={LINK}>{f.company.about}</Link>
            <Link href="#" className={LINK}>{f.company.contact}</Link>
            <Link href="#" className={LINK}>{f.company.terms}</Link>
          </nav>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-[1200px] border-t border-hairline pt-6">{f.copyright}</div>
    </footer>
  );
}

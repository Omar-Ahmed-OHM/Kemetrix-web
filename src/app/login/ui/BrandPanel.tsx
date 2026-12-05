"use client";

import { useTranslation } from "@/i18n";
import { LogoSymbol, MatrixPattern } from "@/shared/components";

export function BrandPanel() {
  const { t } = useTranslation();
  return (
    <div className="wallpaper relative m-3 hidden overflow-hidden rounded-[28px] p-16 text-white shadow-summary desk:flex desk:flex-col desk:justify-end">
      <MatrixPattern tone="dark" className="absolute top-12 end-12 opacity-50" />
      <span className="glass-dark inline-flex w-fit rounded-[32px] p-6">
        <LogoSymbol size={96} variant="dark" />
      </span>
      <p className="m-0 mt-10 max-w-[480px] text-5xl leading-[1.2] font-semibold">{t.login.panelLine}</p>
    </div>
  );
}

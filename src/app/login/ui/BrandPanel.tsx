"use client";

import { useTranslation } from "@/i18n";
import { LogoSymbol, MatrixPattern } from "@/shared/components";

export function BrandPanel() {
  const { t } = useTranslation();
  return (
    <div className="wallpaper relative m-3 hidden overflow-hidden rounded-[28px] p-10 text-white shadow-summary desk:sticky desk:top-3 desk:flex desk:h-[calc(100dvh-1.5rem)] desk:min-h-[520px] desk:flex-col desk:justify-end lg:p-12 xl:p-16">
      <MatrixPattern tone="dark" className="absolute top-8 end-8 opacity-50 xl:top-12 xl:end-12" />
      <span className="glass-dark inline-flex w-fit rounded-[24px] p-4 xl:rounded-[32px] xl:p-6">
        <LogoSymbol size={80} variant="dark" />
      </span>
      <p className="m-0 mt-8 max-w-[480px] text-3xl leading-[1.2] font-semibold text-balance lg:text-4xl xl:mt-10 xl:text-5xl">
        {t.login.panelLine}
      </p>
    </div>
  );
}

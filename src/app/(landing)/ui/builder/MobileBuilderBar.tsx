"use client";

import { useState } from "react";
import { useTranslation } from "@/i18n";
import { ROUTES } from "@/constants/routes";
import { interpolate } from "@/utils/interpolate";
import { cn } from "@/utils/cn";
import { Button, ButtonLink, PhoneStorePreview, SideSheet } from "@/shared/components";
import type { MobileBuilderBarProps } from "@/shared/interfaces";

export function MobileBuilderBar({ visible, selection, onCommit }: MobileBuilderBarProps) {
  const { t, formatNumber } = useTranslation();
  const [previewOpen, setPreviewOpen] = useState(false);
  const count = selection.features.length + 1;

  return (
    <>
      <div
        className={cn(
          "on-dark glass-dark fixed inset-x-3 bottom-3 z-30 flex items-center gap-2 rounded-[22px] border border-white/10 p-2 ps-4 text-white shadow-window transition-all duration-300 desk:hidden",
          visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[140%] opacity-0",
        )}
        aria-hidden={!visible}
      >
        <span className="min-w-0 flex-1 text-[13px] font-semibold whitespace-nowrap">
          {interpolate(t.common.featuresCount, { count: formatNumber(count) })}
        </span>
        <Button
          variant="ghost"
          onClick={() => setPreviewOpen(true)}
          tabIndex={visible ? 0 : -1}
          aria-label={t.builder.wizard.showPreview}
          className="size-11 shrink-0 rounded-[14px] bg-white/10 px-0 text-white hover:bg-white/20"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="6" y="2" width="12" height="20" rx="3" />
            <path d="M10 18h4" />
          </svg>
        </Button>
        <ButtonLink
          href={ROUTES.subscribe}
          onClick={onCommit}
          variant="pill"
          tabIndex={visible ? 0 : -1}
          className="min-h-11 bg-mint px-4 text-[13px] font-semibold whitespace-nowrap text-midnight"
        >
          {t.builder.summary.cta}
        </ButtonLink>
      </div>

      <SideSheet open={previewOpen} onClose={() => setPreviewOpen(false)} title={t.builder.wizard.preview}>
        <PhoneStorePreview selection={selection} className="mx-auto w-[260px]" />
      </SideSheet>
    </>
  );
}

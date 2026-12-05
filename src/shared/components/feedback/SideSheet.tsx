"use client";

import { useEffect, useRef } from "react";
import { useTranslation } from "@/i18n";
import type { SideSheetProps } from "@/shared/interfaces";

export function SideSheet({ open, title, onClose, children, footer }: SideSheetProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const { t } = useTranslation();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="sheet-title"
      className="glass ms-auto me-3 my-3 h-[calc(100dvh-24px)] max-h-none w-[min(420px,calc(100vw-24px))] max-w-none rounded-[18px] border-0 p-0 text-ink shadow-window backdrop:bg-black/30 backdrop:backdrop-blur-sm"
    >
      <div className="flex h-full flex-col">
        <header className="flex items-center justify-between border-b border-hairline px-5 py-3">
          <h2 id="sheet-title" className="m-0 text-base font-semibold">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.common.close}
            className="flex size-11 items-center justify-center rounded-full text-slate hover:bg-chip"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </header>
        <div className="flex-1 overflow-y-auto px-5 py-5">{children}</div>
        {footer && <footer className="border-t border-hairline px-5 py-4">{footer}</footer>}
      </div>
    </dialog>
  );
}

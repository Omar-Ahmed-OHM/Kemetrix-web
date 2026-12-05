"use client";

import Link from "next/link";
import { useTranslation } from "@/i18n";
import { cn } from "@/utils/cn";
import type { ArrowLinkProps } from "@/shared/interfaces";

export function ArrowLink({ href, children, tone = "light", className }: ArrowLinkProps) {
  const { t } = useTranslation();
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex min-h-11 items-center gap-1.5 text-[17px] hover:underline",
        tone === "dark" ? "text-indigo-300" : "text-indigo",
        className,
      )}
    >
      {children}
      <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5">
        {t.common.forwardArrow}
      </span>
    </Link>
  );
}

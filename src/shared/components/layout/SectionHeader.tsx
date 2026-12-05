import { cn } from "@/utils/cn";
import type { SectionHeaderProps } from "@/shared/interfaces";

export function SectionHeader({ eyebrow, line1, line2, tone = "light", className, id }: SectionHeaderProps) {
  return (
    <div className={cn("max-w-[920px]", className)}>
      {eyebrow && <p className={cn("m-0 mb-3 text-[15px] font-semibold", tone === "light" ? "text-mint-700" : "text-mint")}>{eyebrow}</p>}
      <h2 id={id} className={cn("m-0 text-[34px] leading-[1.2] font-semibold desk:text-[52px]", tone === "light" ? "text-ink" : "text-white")}>
        {line1}
        <br />
        <span className={tone === "indigo" ? "text-indigo-300" : "text-haze"}>{line2}</span>
      </h2>
    </div>
  );
}

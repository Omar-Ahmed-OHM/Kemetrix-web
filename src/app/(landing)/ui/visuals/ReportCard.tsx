import { StatusBadge } from "@/shared/components";
import type { ReportCardProps } from "@/shared/interfaces";

const SQUARE_COLORS = ["#2DD4BF", "#5856D6", "#F5B544", "#A9A8F2", "#0F766E"];

export function ReportCard({ title, badge, findings, footer }: ReportCardProps) {
  return (
    <div className="flex flex-col gap-3.5 rounded-option bg-surface p-5 text-ink shadow-ring">
      <div className="flex items-center justify-between">
        <span className="text-base font-semibold">{title}</span>
        <StatusBadge tone="indigo" className="text-xs">
          {badge}
        </StatusBadge>
      </div>
      <ul className="m-0 flex list-none flex-col gap-3.5 p-0">
        {findings.map((f, i) => (
          <li key={f} className="flex items-center gap-2.5 text-sm">
            <span aria-hidden="true" className="size-2 shrink-0 rounded-[2px]" style={{ background: SQUARE_COLORS[i % SQUARE_COLORS.length] }} />
            {f}
          </li>
        ))}
      </ul>
      <div className="mt-1 border-t border-row-divider pt-3.5 text-[13px] text-slate">{footer}</div>
    </div>
  );
}

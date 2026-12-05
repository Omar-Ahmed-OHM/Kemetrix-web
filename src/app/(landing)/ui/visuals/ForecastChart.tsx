import { cn } from "@/utils/cn";
import type { ForecastChartProps } from "@/shared/interfaces";

const DARK_FILLS = ["#2C2C2E", "#2C2C2E", "#2C2C2E", "#3F3E7A", "#A9A8F2", "#5856D6"];
const LIGHT_FILLS = ["var(--color-indigo-100)", "var(--color-indigo-100)", "var(--color-indigo-100)", "#C9C8F6", "#A9A8F2", "#5856D6"];

export function ForecastChart({ months, values, label, tone = "dark", height = 200 }: ForecastChartProps) {
  const fills = tone === "dark" ? DARK_FILLS : LIGHT_FILLS;
  const last = values.length - 1;

  const labelClass = (i: number) => {
    if (i === last) return tone === "dark" ? "text-mint" : "text-mint-700";
    if (i === last - 1 && tone === "dark") return "text-white";
    return tone === "dark" ? "text-haze" : "text-slate";
  };

  return (
    <div role="img" aria-label={label} className="flex items-end gap-1.5 sm:gap-3.5" style={{ height }}>
      {values.map((v, i) => {
        const isForecast = i === last;
        return (
          <div key={months[i]} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2.5">
            <span
              className={cn("w-full rounded-[8px] transition-[height] duration-700 ease-brand", isForecast && "border-2 border-dashed border-mint")}
              style={{
                height: `${v}%`,
                background: isForecast ? "rgb(45 212 191 / 0.14)" : fills[Math.min(i, fills.length - 1)],
              }}
            />
            <span className={cn("text-[10px] whitespace-nowrap sm:text-xs", (last - i) % 2 !== 0 && "max-sm:invisible", labelClass(i))}>{months[i]}</span>
          </div>
        );
      })}
    </div>
  );
}

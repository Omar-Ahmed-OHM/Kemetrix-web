import type { StepLegendProps } from "@/shared/interfaces";

export function StepLegend({ title, hint }: StepLegendProps) {
  return (
    <legend className="mb-5 p-0 text-xl font-semibold desk:text-[22px]">
      {title} <span className="text-haze">{hint}</span>
    </legend>
  );
}

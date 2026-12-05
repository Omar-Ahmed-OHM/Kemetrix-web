import { cn } from "@/utils/cn";
import type { MatrixPatternProps } from "@/shared/interfaces";

const CELLS: Array<[number, number]> = [
  [0, 0], [1, 0], [3, 0], [6, 0], [0, 1], [2, 1], [5, 1], [0, 2], [1, 2], [4, 2],
  [0, 3], [3, 3], [1, 4], [0, 5], [2, 5], [0, 6],
];

export function MatrixPattern({ tone = "light", className }: MatrixPatternProps) {
  const fill = tone === "dark" ? "#A9A8F2" : "#5856D6";
  return (
    <svg aria-hidden="true" width="136" height="136" viewBox="0 0 136 136" className={cn("pointer-events-none select-none", className)}>
      {CELLS.map(([cx, cy]) => {
        const fade = 1 - (cx + cy) / 10;
        return (
          <rect key={`${cx}-${cy}`} x={cx * 17} y={cy * 17} width="14" height="14" rx="3.5" fill={fill} opacity={Math.max(0.08, fade * 0.35)} />
        );
      })}
      <rect x={34} y={17} width="14" height="14" rx="3.5" fill="#2DD4BF" />
    </svg>
  );
}

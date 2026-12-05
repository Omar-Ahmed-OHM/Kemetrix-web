import type { LogoSymbolProps } from "@/shared/interfaces";

const CELLS: Array<[number, number, boolean]> = [
  [0, 0, false],
  [34, 0, true],
  [0, 17, false],
  [17, 17, false],
  [0, 34, false],
  [34, 34, false],
];

export function LogoSymbol({ size = 26, variant = "light", className }: LogoSymbolProps) {
  const moduleColor = variant === "dark" ? "#A9A8F2" : "#5856D6";
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" className={className}>
      {CELLS.map(([x, y, capstone]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="14" height="14" rx="3.5" fill={capstone ? "#2DD4BF" : moduleColor} />
      ))}
    </svg>
  );
}

import type { ColorSwatchProps } from "@/shared/interfaces";

export function ColorSwatch({ color, label, selected, onSelect }: ColorSwatchProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      aria-label={label}
      onClick={onSelect}
      className="size-11 cursor-pointer rounded-full border-0 transition-[box-shadow,transform] duration-200 active:scale-95"
      style={{
        background: color,
        boxShadow: selected ? `0 0 0 3px var(--color-surface), 0 0 0 5px ${color}` : "inset 0 0 0 1px rgb(0 0 0 / 0.12)",
      }}
    />
  );
}

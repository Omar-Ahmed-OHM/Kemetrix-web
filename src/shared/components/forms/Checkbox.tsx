import { cn } from "@/utils/cn";
import type { CheckboxProps } from "@/shared/interfaces";

export function Checkbox({ children, className, ...rest }: CheckboxProps) {
  return (
    <label className={cn("flex min-h-11 cursor-pointer items-center gap-3 text-sm text-ink", className)}>
      <input type="checkbox" className="size-[18px] shrink-0 accent-indigo" {...rest} />
      <span>{children}</span>
    </label>
  );
}

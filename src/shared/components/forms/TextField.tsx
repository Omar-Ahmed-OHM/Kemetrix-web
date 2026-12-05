import { forwardRef, useId } from "react";
import { cn } from "@/utils/cn";
import type { TextFieldProps } from "@/shared/interfaces";

const FIELD = "rounded-input border border-mist bg-surface shadow-[inset_0_1px_1px_rgb(0_0_0/0.03)] transition-[border-color,box-shadow]";

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, error, hint, prefix, suffix, ltr, className, id, ...rest },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const describedBy = error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined;
  const affixed = Boolean(prefix || suffix);

  const input = (
    <input
      ref={ref}
      id={inputId}
      dir={ltr || affixed ? "ltr" : undefined}
      aria-invalid={error ? true : undefined}
      aria-describedby={describedBy}
      className={cn(
        "h-12 w-full bg-transparent px-4 text-[15px] text-ink outline-none placeholder:text-haze disabled:opacity-60",
        !affixed && FIELD,
        !affixed && "focus:border-indigo focus:shadow-focus",
        !affixed && error && "border-danger",
        affixed && "px-0",
        className,
      )}
      {...rest}
    />
  );

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={inputId} className="text-sm font-medium text-slate">
        {label}
      </label>
      {affixed ? (
        <div
          dir="ltr"
          className={cn("flex h-12 items-center gap-2 px-4 focus-within:border-indigo focus-within:shadow-focus", FIELD, error && "border-danger")}
        >
          {prefix && <span className="font-latin text-[15px] text-slate">{prefix}</span>}
          {input}
          {suffix && <span className="shrink-0 font-latin text-[15px] text-slate">{suffix}</span>}
        </div>
      ) : (
        input
      )}
      {error ? (
        <p id={`${inputId}-error`} className="m-0 text-[13px] text-danger">
          {error}
        </p>
      ) : hint ? (
        <div id={`${inputId}-hint`} className="text-[13px]">
          {hint}
        </div>
      ) : null}
    </div>
  );
});

import { cn } from "@/utils/cn";
import type { BrowserFrameProps } from "@/shared/interfaces";

const LIGHTS = ["bg-[#FF5F57]", "bg-[#FEBC2E]", "bg-[#28C840]"];

export function BrowserFrame({ url, children, className }: BrowserFrameProps) {
  return (
    <div className={cn("overflow-hidden rounded-window bg-surface text-ink shadow-window", className)}>
      <div dir="ltr" className="relative flex h-[38px] items-center border-b border-hairline bg-chrome px-3.5">
        <div aria-hidden="true" className="flex gap-2">
          {LIGHTS.map((color) => (
            <span key={color} className={cn("size-3 rounded-full shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.2)]", color)} />
          ))}
        </div>
        <div className="pointer-events-none absolute inset-x-0 flex justify-center">
          <span className="flex h-6 w-[min(360px,55%)] items-center justify-center gap-1.5 rounded-[6px] bg-surface/80 px-3 font-latin text-xs text-slate shadow-[0_0_0_0.5px_rgb(0_0_0/0.08)]">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M7 10V7a5 5 0 0 1 10 0v3h1a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h1zm2 0h6V7a3 3 0 0 0-6 0v3z" />
            </svg>
            <span className="truncate">{url}</span>
          </span>
        </div>
      </div>
      {children}
    </div>
  );
}

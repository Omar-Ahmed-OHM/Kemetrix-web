import { cn } from "@/utils/cn";
import type { PhoneFrameProps } from "@/shared/interfaces";

export function PhoneFrame({ children, className }: PhoneFrameProps) {
  return (
    <div className={cn("rounded-[48px] bg-[#1d1d1f] p-[9px] shadow-[0_0_0_1px_rgb(255_255_255/0.08),0_0_0_3px_#3a3a3c,0_30px_60px_-20px_rgb(0_0_0/0.55)]", className)}>
      <div className="relative overflow-hidden rounded-[40px] bg-canvas">
        <div aria-hidden="true" className="absolute top-2.5 left-1/2 z-10 h-[22px] w-[84px] -translate-x-1/2 rounded-full bg-black" />
        {children}
      </div>
    </div>
  );
}

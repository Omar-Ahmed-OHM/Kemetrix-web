import type { ReactNode } from "react";
import type { DeliveryIconProps } from "@/shared/interfaces";

function Icon({ children }: DeliveryIconProps) {
  return (
    <svg width="40" height="40" viewBox="0 0 48 48" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

const CAP = { fill: "#2DD4BF", stroke: "none" } as const;

export const DELIVERY_ICONS: ReactNode[] = [
  <Icon key="site"><rect x="4" y="8" width="40" height="30" rx="7" /><path d="M4 17h40M16 44h16" /><rect x="31" y="24" width="7" height="7" rx="2" {...CAP} /></Icon>,
  <Icon key="dash"><rect x="5" y="5" width="16" height="16" rx="5" /><rect x="27" y="5" width="16" height="16" rx="5" /><rect x="5" y="27" width="16" height="16" rx="5" /><rect x="27" y="27" width="16" height="16" rx="5" {...CAP} /></Icon>,
  <Icon key="lock"><rect x="9" y="21" width="30" height="22" rx="6" /><path d="M16 21v-6a8 8 0 0 1 16 0v6" /><rect x="21" y="29" width="6" height="6" rx="2" {...CAP} /></Icon>,
  <Icon key="train"><circle cx="18" cy="16" r="7" /><path d="M5 41c1-7 6-11 13-11s12 4 13 11" /><rect x="33" y="12" width="9" height="9" rx="2.5" {...CAP} /></Icon>,
  <Icon key="support"><path d="M8 24a16 16 0 0 1 32 0v8" /><rect x="5" y="24" width="9" height="13" rx="3" /><rect x="34" y="24" width="9" height="13" rx="3" {...CAP} /></Icon>,
  <Icon key="more"><path d="M24 6v24M14 20l10 10 10-10" /><path d="M7 34v4a4 4 0 0 0 4 4h26a4 4 0 0 0 4-4v-4" /><rect x="21" y="35" width="6" height="5" rx="1.5" {...CAP} /></Icon>,
];

import type { Metadata } from "next";
import { ar } from "@/locales/ar";
import { GlobalNav } from "@/shared/components";
import { SuccessView } from "./ui/SuccessView";

export const metadata: Metadata = {
  title: ar.meta.success,
  robots: { index: false, follow: false },
};

export default function SubscribeSuccessPage() {
  return (
    <>
      <GlobalNav />
      <SuccessView />
    </>
  );
}

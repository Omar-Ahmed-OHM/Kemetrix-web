import type { Metadata } from "next";
import { ar } from "@/locales/ar";
import { GlobalNav } from "@/shared/components";
import { SubscribeView } from "./ui/SubscribeView";

export const metadata: Metadata = {
  title: ar.meta.subscribe,
  alternates: { canonical: "/subscribe/" },
  openGraph: { url: "/subscribe/" },
};

export default function SubscribePage() {
  return (
    <>
      <GlobalNav />
      <SubscribeView />
    </>
  );
}

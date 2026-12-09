import type { Metadata } from "next";
import { Footer, GlobalNav, ProductSubNav } from "@/shared/components";
import { Builder } from "./ui/Builder";
import { CtaBanner } from "./ui/CtaBanner";
import { Faq } from "./ui/Faq";
import { Features } from "./ui/Features";
import { Hero } from "./ui/Hero";
import { StepsStrip } from "./ui/StepsStrip";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
};

export default function LandingPage() {
  return (
    <>
      <GlobalNav />
      <ProductSubNav />
      <main>
        <Hero />
        <StepsStrip />
        <Builder />
        <Features />
        <Faq />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}

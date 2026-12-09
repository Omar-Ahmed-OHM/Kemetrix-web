import type { Metadata } from "next";
import { ar } from "@/locales/ar";
import { BrandPanel } from "./ui/BrandPanel";
import { LoginForm } from "./ui/LoginForm";

export const metadata: Metadata = {
  title: ar.meta.login,
  robots: { index: false, follow: true },
};

export default function LoginPage() {
  return (
    <main className="grid min-h-dvh grid-cols-1 desk:grid-cols-2 desk:items-start">
      <LoginForm />
      <BrandPanel />
    </main>
  );
}

import type { Metadata } from "next";
import { Readex_Pro, Sora } from "next/font/google";
import { I18nProvider } from "@/i18n";
import { ThemeProvider } from "@/theme";
import { THEME_INIT_SCRIPT } from "@/constants/theme";
import { ar } from "@/locales/ar";
import type { RootLayoutProps } from "@/shared/interfaces";
import "./globals.css";

const readex = Readex_Pro({
  variable: "--font-readex",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: ar.meta.title,
  description: ar.meta.description,
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="ar" dir="rtl" className={`${readex.variable} ${sora.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>
        <ThemeProvider>
          <I18nProvider>{children}</I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

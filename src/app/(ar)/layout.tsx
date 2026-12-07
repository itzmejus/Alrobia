import type { Metadata } from "next";
import { getDict } from "@/lib/i18n";
import { fontVars } from "../fonts";
import "../globals.css";

const t = getDict("ar");

export const metadata: Metadata = {
  title: t.meta.title,
  description: t.meta.description,
  alternates: { canonical: "/ar", languages: { en: "/", ar: "/ar" } },
  openGraph: { title: t.meta.title, description: t.meta.description, locale: "ar_AE", images: ["/logo-transparent.png"] },
};

export default function ArabicLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${fontVars} antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}

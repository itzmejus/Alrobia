import type { Metadata } from "next";
import { getDict } from "@/lib/i18n";
import { fontVars } from "../fonts";
import "../globals.css";

const t = getDict("en");

export const metadata: Metadata = {
  title: t.meta.title,
  description: t.meta.description,
  alternates: { canonical: "/", languages: { en: "/", ar: "/ar" } },
  openGraph: { title: t.meta.title, description: t.meta.description, locale: "en_AE", images: ["/logo-transparent.png"] },
};

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${fontVars} antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}

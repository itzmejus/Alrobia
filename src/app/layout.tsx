import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic-sans",
  subsets: ["arabic"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Alorobia Roastery | المحمصة الأوروبية — Coffee & Nuts, Abu Dhabi",
  description:
    "Alorobia Roastery — for coffee and nuts lovers. Freshly roasted coffee, nuts, dates, sweets and honey across six branches in Abu Dhabi.",
  openGraph: {
    title: "Alorobia Roastery | المحمصة الأوروبية",
    description: "For coffee and nuts lovers — six branches across Abu Dhabi.",
    images: ["/logo-transparent.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${manrope.variable} ${plexArabic.variable} antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}

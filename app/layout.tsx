import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import Navbar from "@/components/Navbar";
import MetaPixel from "@/components/MetaPixel";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://review.bizxthai.com"),
  title: {
    default: "BizXThai Review | รีวิวสินค้า Shopee คัดของดี คุ้มค่า สรุปตรงประเด็น",
    template: "%s",
  },
  description:
    "รวมรีวิวสินค้า Shopee จาก BizXThai สรุปจุดเด่น ข้อพิจารณา (Pros & Cons) และคำถามที่พบบ่อยก่อนตัดสินใจซื้อ",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    siteName: "BizXThai Review",
    locale: "th_TH",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;

  return (
    <html lang="th" suppressHydrationWarning>
      <body className={cn("min-h-screen bg-background font-sans antialiased", inter.className)}>
        <MetaPixel pixelId={pixelId} />
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
      </body>
    </html>
  );
}

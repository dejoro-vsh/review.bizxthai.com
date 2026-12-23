import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MetaPixel from "@/components/MetaPixel";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://review.bizxthai.com"),
  title: {
    default: "BizXThai Review | รีวิวสินค้า Shopee โดย นายรีวิว แซ่ตั้ง (@nai.reviews)",
    template: "%s",
  },
  description:
    "เว็บไซต์รีวิวสินค้า Shopee อย่างเป็นทางการโดย นายรีวิว แซ่ตั้ง (BizXThai) สรุปจุดเด่น ข้อพิจารณา (Pros & Cons) และคำถามที่พบบ่อยก่อนตัดสินใจซื้อ",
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
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "BizXThai Review",
    alternateName: "นายรีวิว แซ่ตั้ง (@nai.reviews)",
    url: "https://review.bizxthai.com",
    parentOrganization: {
      "@type": "Organization",
      name: "BizXThai",
      url: "https://bizxthai.com",
    },
    sameAs: [
      "https://www.tiktok.com/@nai.reviews",
      "https://www.facebook.com/745514498651035",
    ],
  };

  return (
    <html lang="th" suppressHydrationWarning>
      <body className={cn("min-h-screen bg-background font-sans antialiased flex flex-col", inter.className)}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <MetaPixel pixelId={pixelId} />
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ShieldCheck, BookOpen } from "lucide-react";
import { SITE_URL } from "@/lib/blog";

export const metadata: Metadata = {
  title: "เกี่ยวกับเรา — BizXThai Review โดย นายรีวิว แซ่ตั้ง (@nai.reviews)",
  description:
    "รู้จัก BizXThai Review และหลักการคัดสรรรีวิวสินค้าจาก Shopee อย่างตรงไปตรงมา ทั้งจุดเด่นและข้อสังเกตก่อนซื้อ",
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
};

export default function AboutPage() {
  return (
    <main className="container max-w-screen-md mx-auto py-10 px-4 space-y-6">
      <div className="bg-card rounded-2xl border border-border p-6 sm:p-8 shadow-sm space-y-6">
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground">
            เกี่ยวกับ BizXThai Review (นายรีวิว แซ่ตั้ง)
          </h1>
          <p className="text-sm text-muted-foreground">
            เว็บไซต์อย่างเป็นทางการในเครือ BizXThai สำหรับรวบรวมบทความรีวิวสินค้า เจาะสเปก และสรุปข้อดี-ข้อพิจารณาก่อนตัดสินใจซื้อบน Shopee ประเทศไทย
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary" /> แนวทางการจัดทำรีวิวของเรา
          </h2>
          <ul className="space-y-2 text-sm text-muted-foreground list-disc pl-5">
            <li>
              <strong className="text-foreground">คัดสินค้าจากข้อมูลจริง:</strong> พิจารณายอดขายสะสม คะแนนรีวิวเฉลี่ย (4.7★ ขึ้นไป) และร้านค้าที่น่าเชื่อถือหรือ Shopee Mall
            </li>
            <li>
              <strong className="text-foreground">สรุปทั้งจุดเด่นและข้อพิจารณา (Pros &amp; Cons):</strong> ไม่เชียร์เกินจริง บอกข้อสังเกตหรือข้อจำกัดที่ควรรู้ก่อนสั่งซื้อเสมอ
            </li>
            <li>
              <strong className="text-foreground">โครงสร้างอ่านไวใน 1 นาที:</strong> มีกล่องสรุปด่วนและคำถามที่พบบ่อย (FAQ) เพื่อช่วยให้เปรียบเทียบได้ตรงงบประมาณ
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" /> การเปิดเผยความโปร่งใส (Affiliate Disclosure)
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            <code>review.bizxthai.com</code> เป็นสื่ออิสระและพาร์ทเนอร์ทางการตลาดกับแพลตฟอร์ม Shopee (Shopee Affiliate Program)
            ปุ่ม &ldquo;เช็คราคาพิเศษ และส่วนลด บน Shopee&rdquo; จะนำทางผู้ใช้งานไปยังหน้าสินค้าอย่างเป็นทางการบน <code>shopee.co.th</code>{" "}
            โดยตรง ทางเว็บไซต์<strong>ไม่ได้เป็นร้านค้า ไม่รับโอนเงิน และไม่ขอข้อมูลรหัสผ่านหรือบัตรเครดิตจากผู้ใช้งานทุกกรณี</strong>
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-sky-600" /> ช่องทางอย่างเป็นทางการของเครือ BizXThai
          </h2>
          <ul className="space-y-1.5 text-sm text-muted-foreground">
            <li>
              • เว็บไซต์รีวิว: <Link href="/" className="text-primary underline">https://review.bizxthai.com</Link>
            </li>
            <li>
              • เว็บไซต์หลักเครือ BizXThai: <a href="https://bizxthai.com" target="_blank" rel="noopener noreferrer" className="text-primary underline">https://bizxthai.com</a>
            </li>
            <li>
              • TikTok: <a href="https://www.tiktok.com/@nai.reviews" target="_blank" rel="noopener noreferrer" className="text-primary underline">@nai.reviews (นาย รีวิว แซ่ ตั้ง)</a>
            </li>
            <li>
              • Facebook Page: <a href="https://www.facebook.com/745514498651035" target="_blank" rel="noopener noreferrer" className="text-primary underline">เพจนายรีวิว (BizXThai Review)</a>
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/blog";

export const metadata: Metadata = {
  title: "นโยบายความเป็นส่วนตัว & คำชี้แจง Affiliate | BizXThai Review",
  description:
    "นโยบายความเป็นส่วนตัว การใช้คุกกี้เพื่อวัดผลโฆษณา และคำชี้แจงความปลอดภัยของเว็บไซต์ review.bizxthai.com",
  alternates: {
    canonical: `${SITE_URL}/privacy`,
  },
};

export default function PrivacyPage() {
  return (
    <main className="container max-w-screen-md mx-auto py-10 px-4">
      <div className="bg-card rounded-2xl border border-border p-6 sm:p-8 shadow-sm space-y-5 text-sm text-muted-foreground leading-relaxed">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground">
          นโยบายความเป็นส่วนตัว &amp; คำชี้แจง Affiliate
        </h1>
        <p className="text-xs">อัปเดตล่าสุด: 23 ธันวาคม 2026 · เว็บไซต์: review.bizxthai.com</p>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">1. ความปลอดภัยและข้อมูลที่ไม่จัดเก็บ</h2>
          <p>
            เว็บไซต์ <code>review.bizxthai.com</code> ให้บริการเนื้อหาบทความรีวิวสินค้าเพียงอย่างเดียว{" "}
            <strong className="text-foreground">ไม่มีการสมัครสมาชิก ไม่มีระบบกรอกข้อมูลบัตรเครดิต ไม่มีแบบฟอร์มเก็บเลขบัตรประชาชนหรือรหัสผ่านใดๆ</strong>{" "}
            การทำธุรกรรมการสั่งซื้อและการชำระเงินทั้งหมดเกิดขึ้นโดยตรงบนระบบของแพลตฟอร์ม Shopee เท่านั้น
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">2. ลิงก์ออกไปยังแพลตฟอร์มภายนอก (Shopee Affiliate)</h2>
          <p>
            ปุ่มเช็กราคาหรือลิงก์สินค้าบนเว็บไซต์นี้เป็นลิงก์พาร์ทเนอร์ (Shopee Affiliate Link via{" "}
            <code>s.shopee.co.th</code> / <code>shopee.co.th</code>) เมื่อท่านคลิกออกไปจะเข้าสู่หน้าสินค้าร้านค้าจริงบน Shopee
            ผู้จัดทำเว็บอาจได้รับค่าแนะนำสินค้าจาก Shopee ตามเงื่อนไขพาร์ทเนอร์ โดยราคาสินค้าที่ท่านเห็นบน Shopee ไม่ได้แพงขึ้นแต่อย่างใด
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">3. การใช้คุกกี้ (Cookies) และเครื่องมือวัดผล</h2>
          <p>
            เว็บไซต์ใช้เครื่องมือวัดผลมาตรฐาน (เช่น Meta Pixel) เพื่อวิเคราะห์สถิติการเข้าชมบทความและประสิทธิภาพของลิงก์สินค้าในภาพรวม
            โดยไม่ระบุตัวตนส่วนบุคคลของผู้อ่าน
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">4. ช่องทางติดต่อผู้ดูแลเว็บไซต์</h2>
          <p>
            หากมีข้อสงสัย แจ้งแก้ไขข้อมูลสินค้า หรือพบปัญหาการใช้งานลิงก์ สามารถติดต่อผ่านเพจ{" "}
            <a href="https://www.facebook.com/745514498651035" target="_blank" rel="noopener noreferrer" className="text-primary underline">
              Facebook BizXThai Review
            </a>{" "}
            หรือดูรายละเอียดเพิ่มเติมที่หน้า <Link href="/about" className="text-primary underline">เกี่ยวกับเรา</Link>
          </p>
        </section>
      </div>
    </main>
  );
}

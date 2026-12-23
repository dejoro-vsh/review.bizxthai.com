import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card/60 mt-16">
      <div className="container max-w-screen-md mx-auto px-4 py-8 space-y-5 text-sm text-muted-foreground">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="font-bold text-base text-foreground">
              BizXThai Review <span className="font-normal text-xs text-muted-foreground">โดย นายรีวิว แซ่ตั้ง (@nai.reviews)</span>
            </div>
            <p className="text-xs mt-1">
              สื่อรีวิวเปรียบเทียบสเปก ข้อดี-ข้อสังเกต และคัดสรรสินค้าคุ้มค่าบน Shopee ประเทศไทย
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-xs font-medium">
            <Link href="/about" className="hover:text-primary transition-colors">
              เกี่ยวกับเรา
            </Link>
            <Link href="/privacy" className="hover:text-primary transition-colors">
              นโยบายความเป็นส่วนตัว &amp; Affiliate
            </Link>
            <a
              href="https://www.tiktok.com/@nai.reviews"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              TikTok @nai.reviews
            </a>
            <a
              href="https://www.facebook.com/745514498651035"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              Facebook เพจ
            </a>
          </div>
        </div>

        <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-muted/60 border border-border/80 text-xs leading-relaxed">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <strong className="text-foreground">ความโปร่งใสและความปลอดภัย:</strong>{" "}
            เว็บไซต์ <code>review.bizxthai.com</code> ให้บริการเนื้อหารีวิวและข้อมูลสินค้าเท่านั้น{" "}
            <strong>ไม่มีระบบรับชำระเงิน ไม่เก็บรหัสผ่าน หรือข้อมูลบัตรเครดิตใดๆ บนเว็บไซต์</strong>{" "}
            เมื่อกดปุ่มเช็กราคาหรือสั่งซื้อ ระบบจะพาไปยังหน้าเว็บไซต์/แอปทางการของ Shopee โดยตรง (ลิงก์อาจเป็น Shopee Affiliate Partner Link ซึ่งอาจได้รับค่าคอมมิชชันโดยไม่มีค่าใช้จ่ายเพิ่มเติมกับผู้ซื้อ)
          </div>
        </div>

        <div className="text-[11px] text-center sm:text-left text-muted-foreground/80">
          © {new Date().getFullYear()} BizXThai Review (review.bizxthai.com). All rights reserved.
        </div>
      </div>
    </footer>
  );
}

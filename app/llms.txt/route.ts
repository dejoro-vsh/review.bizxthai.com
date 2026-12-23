import { NextResponse } from "next/server";
import { CATEGORY_TO_SLUG, getAllPosts, SITE_URL } from "@/lib/blog";

export const revalidate = 300;

export async function GET() {
  const posts = await getAllPosts();

  const lines: string[] = [
    "# BizXThai Review (review.bizxthai.com)",
    "",
    "> เว็บรวมรีวิวสินค้าจาก Shopee ในประเทศไทย จัดทำในรูปแบบ Answer-First สรุปจุดเด่น ข้อพิจารณา (Pros & Cons) และคำถามที่พบบ่อย (FAQ) เพื่อช่วยให้ผู้ซื้อตัดสินใจได้ตรงความต้องการ",
    "",
    "## Main Sections",
    `- หน้าหลัก (รวมรีวิวล่าสุด): ${SITE_URL}/`,
    `- 10 อันดับแนะนำ (Top 10): ${SITE_URL}/top-10`,
    `- โปรโมชันเด่น (Hot Deals): ${SITE_URL}/hot-deals`,
    `- เกี่ยวกับเรา (About BizXThai / นายรีวิว แซ่ตั้ง): ${SITE_URL}/about`,
    `- นโยบายความเป็นส่วนตัว & Affiliate Disclosure: ${SITE_URL}/privacy`,
    "",
    "## Categories",
    ...Object.entries(CATEGORY_TO_SLUG).map(
      ([label, slug]) => `- ${label}: ${SITE_URL}/category/${slug}`
    ),
    "",
    "## Latest Product Reviews",
    ...posts.slice(0, 50).map((p) => {
      const slug = encodeURIComponent(String(p.slug || p.id));
      const cat = p.category || "ทั่วไป";
      const excerpt = (p.excerpt || "").replace(/\s+/g, " ").trim().slice(0, 140);
      return `- [${p.title}](${SITE_URL}/review/${slug}) (${cat})${excerpt ? `: ${excerpt}` : ""}`;
    }),
    "",
  ];

  return new NextResponse(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
    },
  });
}

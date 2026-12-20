import { NextRequest, NextResponse } from "next/server";

const AFFILIATE_ID = process.env.SHOPEE_AFFILIATE_ID || "15351730428";

export async function GET(
  request: NextRequest,
  { params }: { params: { target: string } }
) {
  const rawTarget = (params.target || "").trim();
  const subRaw = (request.nextUrl.searchParams.get("s") || "").trim();
  const cleanSub = subRaw.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 40);

  // 1. Numeric <shop_id>-<item_id> shortcut -> direct Shopee Affiliate an_redir
  const pair = rawTarget.match(/^(\d+)-(\d+)$/);
  if (pair) {
    const [, shopId, itemId] = pair;
    const productUrl = `https://shopee.co.th/product/${shopId}/${itemId}`;
    const encoded = encodeURIComponent(productUrl);
    let dest = `https://s.shopee.co.th/an_redir?origin_link=${encoded}?&affiliate_id=${AFFILIATE_ID}`;
    if (cleanSub) {
      dest += `&sub_id=${encodeURIComponent(cleanSub)}`;
    }
    return NextResponse.redirect(dest, 307);
  }

  // 2. Review blog slug -> resolve stored affiliate_link from blog API
  if (/^[a-zA-Z0-9_-]+$/.test(rawTarget)) {
    try {
      const res = await fetch(
        `https://shopee-scraper-vercel.vercel.app/api/blog/${encodeURIComponent(rawTarget)}?v=2`,
        { next: { revalidate: 300 } }
      );
      if (res.ok) {
        const post = await res.json();
        const aff = String(post?.affiliate_link || "").trim();
        if (
          aff.startsWith("https://s.shopee.co.th/") ||
          aff.startsWith("https://shopee.co.th/")
        ) {
          return NextResponse.redirect(aff, 307);
        }
      }
    } catch {
      // Fallback below
    }
  }

  return NextResponse.redirect("https://review.bizxthai.com/", 307);
}

export const SITE_URL = "https://review.bizxthai.com";
const BLOG_API_BASE = "https://shopee-scraper-vercel.vercel.app/api/blog";

export interface BlogPost {
  id: number | string;
  slug: string;
  title: string;
  content: string;
  excerpt?: string;
  image_url?: string;
  affiliate_link?: string;
  category?: string;
  type?: string;
  created_at: string;
}

export interface FaqPair {
  question: string;
  answer: string;
}

export const CATEGORY_TO_SLUG: Record<string, string> = {
  "ไอที & แกดเจ็ต": "it-gadgets",
  "เครื่องใช้ในบ้าน": "home-appliances",
  "สุขภาพ & ความงาม": "health-beauty",
  "กีฬา & ไลฟ์สไตล์": "sports-lifestyle",
};

export function getCategorySlug(category?: string): string | null {
  if (!category) return null;
  return CATEGORY_TO_SLUG[category.trim()] || null;
}

export async function getAllPosts(): Promise<BlogPost[]> {
  try {
    const res = await fetch(`${BLOG_API_BASE}?v=2`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch (err) {
    console.error("Failed to fetch blog posts:", err);
    return [];
  }
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  try {
    const res = await fetch(`${BLOG_API_BASE}/${encodeURIComponent(slug)}?v=2`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch (err) {
    console.error("Error fetching post:", err);
    return null;
  }
}

export function decodePostHtml(raw: string): string {
  return (raw || "")
    .replace(/```[a-z]*\s*|\s*```/gi, "")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&");
}

function stripTags(html: string): string {
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

export function extractFaqPairs(rawHtml: string): FaqPair[] {
  const html = decodePostHtml(rawHtml);
  const pairs: FaqPair[] = [];
  const regex =
    /<p>\s*<strong[^>]*>\s*Q:\s*([\s\S]*?)<\/strong>\s*(?:<br\s*\/?>|\s)*A:\s*([\s\S]*?)<\/p>/gi;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(html)) !== null && pairs.length < 8) {
    const question = stripTags(match[1]);
    const answer = stripTags(match[2]);
    if (question && answer) {
      pairs.push({ question, answer });
    }
  }
  return pairs;
}

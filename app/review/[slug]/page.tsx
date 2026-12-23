import Link from 'next/link';
import { Metadata } from 'next';
import { ChevronLeft, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

import SafeImage from "@/components/SafeImage";
import AffiliateCtaButton from "@/components/AffiliateCtaButton";
import ViewContentTracker from "@/components/ViewContentTracker";
import {
  decodePostHtml,
  extractFaqPairs,
  getAllPosts,
  getCategorySlug,
  getPostBySlug,
  SITE_URL,
} from "@/lib/blog";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getPostBySlug(params.slug);
  if (!post) {
    return { title: 'Not Found - BizXThai' };
  }
  const canonicalUrl = `${SITE_URL}/review/${encodeURIComponent(params.slug)}`;
  const desc = post.excerpt || `อ่านรีวิวเต็มๆ สำหรับ ${post.title}`;
  return {
    title: `${post.title} | BizXThai รีวิว`,
    description: desc,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: post.title,
      description: desc,
      url: canonicalUrl,
      type: "article",
      images: post.image_url ? [{ url: post.image_url }] : [],
    },
  };
}

export default async function ReviewPage({ params }: { params: { slug: string } }) {
  const [post, allPosts] = await Promise.all([
    getPostBySlug(params.slug),
    getAllPosts(),
  ]);

  if (!post) {
    return (
      <main className="container max-w-screen-md mx-auto py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">ไม่พบบทความที่คุณค้นหา</h2>
        <Link href="/">
          <Button variant="outline">
            <ChevronLeft className="w-4 h-4 mr-2" /> กลับหน้าแรก
          </Button>
        </Link>
      </main>
    );
  }

  const dateStr = new Date(post.created_at).toLocaleDateString('th-TH', { 
    year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' 
  });

  const canonicalUrl = `${SITE_URL}/review/${encodeURIComponent(params.slug)}`;
  const catName = post.category || "อื่นๆ";
  const catSlug = getCategorySlug(catName);
  const faqPairs = extractFaqPairs(post.content || "");

  const breadcrumbItems: any[] = [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "หน้าแรก",
      "item": SITE_URL,
    },
  ];
  if (catSlug) {
    breadcrumbItems.push({
      "@type": "ListItem",
      "position": 2,
      "name": catName,
      "item": `${SITE_URL}/category/${catSlug}`,
    });
  }
  breadcrumbItems.push({
    "@type": "ListItem",
    "position": breadcrumbItems.length + 1,
    "name": post.title,
    "item": canonicalUrl,
  });

  const jsonLdGraph: any[] = [
    {
      "@type": "Article",
      "headline": post.title,
      "description": post.excerpt,
      "image": post.image_url ? [post.image_url] : [],
      "datePublished": post.created_at,
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": canonicalUrl,
      },
      "author": [{
        "@type": "Organization",
        "name": "BizXThai Review",
        "url": SITE_URL,
      }],
      "publisher": {
        "@type": "Organization",
        "name": "BizXThai Review",
        "url": SITE_URL,
      },
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": breadcrumbItems,
    },
  ];

  if (faqPairs.length > 0) {
    jsonLdGraph.push({
      "@type": "FAQPage",
      "mainEntity": faqPairs.map((pair) => ({
        "@type": "Question",
        "name": pair.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": pair.answer,
        },
      })),
    });
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": jsonLdGraph,
  };

  const currentSlug = String(post.slug || params.slug);
  const sameCategory = allPosts.filter(
    (p) => String(p.slug || p.id) !== currentSlug && (p.category || "อื่นๆ") === catName
  );
  const otherPosts = allPosts.filter(
    (p) => String(p.slug || p.id) !== currentSlug && (p.category || "อื่นๆ") !== catName
  );
  const relatedPosts = [...sameCategory, ...otherPosts].slice(0, 4);

  return (
    <main className={`container max-w-screen-md mx-auto py-8 px-4 ${post.affiliate_link ? 'pb-24 md:pb-8' : ''}`}>
      <ViewContentTracker
        slug={params.slug}
        title={post.title}
        category={catName}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
        <Link href="/" className="inline-flex items-center font-medium hover:text-foreground transition-colors">
          <ChevronLeft className="w-4 h-4 mr-1" />
          หน้าแรก
        </Link>
        {catSlug && (
          <>
            <span>/</span>
            <Link href={`/category/${catSlug}`} className="hover:text-foreground transition-colors">
              {catName}
            </Link>
          </>
        )}
      </nav>
      
      <article className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
        {post.image_url && (
          <div className="w-full h-64 sm:h-80 md:h-96 relative bg-muted">
            <SafeImage 
              src={post.image_url} 
              alt={post.title} 
              className="absolute inset-0 w-full h-full object-cover" 
            />
          </div>
        )}

        <div className="p-6 sm:p-8 md:p-10">
          <div className="flex gap-2 mb-4">
             <Badge variant="secondary" className="text-xs">{post.category || 'อื่นๆ'}</Badge>
             <Badge variant="outline" className="text-xs border-primary text-primary">แนะนำ</Badge>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-foreground mb-6 leading-tight">
            {post.title}
          </h1>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-full overflow-hidden bg-muted border-2 border-background shadow-sm">
              <img src="https://i.pravatar.cc/150?img=11" alt="BizXThai" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="font-semibold text-foreground">BizXThai Review</div>
              <div className="flex items-center text-sm text-muted-foreground gap-3 mt-0.5">
                <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> {dateStr}</span>
              </div>
            </div>
          </div>

          {post.affiliate_link && (
            <div className="my-6 space-y-2">
              <AffiliateCtaButton
                href={post.affiliate_link}
                slug={params.slug}
                title={post.title}
                category={post.category || 'อื่นๆ'}
                placement="top"
                variant="full"
              />
              <p className="text-center text-xs text-muted-foreground">
                อัปเดตราคาล่าสุด โค้ดส่วนลด และรีวิวจากผู้ซื้อจริงบน Shopee
              </p>
            </div>
          )}

          <Separator className="my-6" />
          
          <div 
            className="prose prose-slate max-w-none prose-headings:font-bold prose-a:text-primary hover:prose-a:text-primary/80 prose-img:rounded-xl" 
            dangerouslySetInnerHTML={{ 
              __html: decodePostHtml(post.content)
            }}
          />

          {post.affiliate_link && (
            <>
              <Separator className="my-10" />
              <div className="bg-gradient-to-br from-orange-50/80 to-amber-50/40 dark:from-orange-950/25 dark:to-amber-950/15 border border-orange-200/80 dark:border-orange-800/50 rounded-2xl p-6 sm:p-8 flex flex-col items-center text-center gap-4">
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-foreground">เช็กโปรโมชันล่าสุดก่อนตัดสินใจ</h3>
                  <p className="text-sm text-muted-foreground">กดดูราคาล่าสุด โค้ดส่วนลด และรีวิวจากผู้ซื้อจริงบน Shopee ได้เลย</p>
                </div>
                <AffiliateCtaButton
                  href={post.affiliate_link}
                  slug={params.slug}
                  title={post.title}
                  category={catName}
                  placement="bottom"
                />
              </div>
            </>
          )}
        </div>
      </article>

      {relatedPosts.length > 0 && (
        <section aria-label="บทความรีวิวที่เกี่ยวข้อง" className="mt-8 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-foreground">📚 บทความรีวิวที่เกี่ยวข้อง</h2>
            {catSlug && (
              <Link href={`/category/${catSlug}`} className="text-xs font-medium text-primary hover:underline">
                ดูทั้งหมดใน {catName} →
              </Link>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {relatedPosts.map((rel) => {
              const relSlug = encodeURIComponent(String(rel.slug || rel.id));
              return (
                <Link
                  key={String(rel.id)}
                  href={`/review/${relSlug}`}
                  className="group flex gap-3 p-3 rounded-xl border border-border bg-card hover:border-primary/40 hover:shadow-sm transition-all"
                >
                  {rel.image_url && (
                    <div className="w-20 h-20 rounded-lg overflow-hidden bg-muted shrink-0 relative">
                      <SafeImage
                        src={rel.image_url}
                        alt={rel.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="text-sm font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                      {rel.title}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {rel.category || "รีวิวแนะนำ"}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {post.affiliate_link && (
        <AffiliateCtaButton
          href={post.affiliate_link}
          slug={params.slug}
          title={post.title}
          category={post.category || 'อื่นๆ'}
          placement="sticky"
          variant="sticky"
        />
      )}
    </main>
  );
}

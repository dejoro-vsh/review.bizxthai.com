import Link from 'next/link';
import { Metadata } from 'next';
import { ChevronLeft, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

import SafeImage from "@/components/SafeImage";
import AffiliateCtaButton from "@/components/AffiliateCtaButton";
import ViewContentTracker from "@/components/ViewContentTracker";

export const revalidate = 60;

async function getPost(slug: string) {
  try {
    const res = await fetch(`https://shopee-scraper-vercel.vercel.app/api/blog/${slug}?v=2`, {
      next: { revalidate: 60 }
    });
    if (!res.ok) return null;
    return await res.json();
  } catch (error) {
    console.error("Error fetching post:", error);
    return null;
  }
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getPost(params.slug);
  if (!post) {
    return { title: 'Not Found - BizXThai' };
  }
  return {
    title: `${post.title} | BizXThai รีวิว`,
    description: post.excerpt || `อ่านรีวิวเต็มๆ สำหรับ ${post.title}`,
    openGraph: {
      title: post.title,
      description: post.excerpt || `อ่านรีวิวเต็มๆ สำหรับ ${post.title}`,
      images: post.image_url ? [{ url: post.image_url }] : [],
    },
  };
}

export default async function ReviewPage({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug);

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

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "description": post.excerpt,
    "image": post.image_url ? [post.image_url] : [],
    "datePublished": post.created_at,
    "author": [{
        "@type": "Organization",
        "name": "BizXThai",
        "url": "https://review.bizxthai.com"
    }]
  };

  return (
    <main className={`container max-w-screen-md mx-auto py-8 px-4 ${post.affiliate_link ? 'pb-24 md:pb-8' : ''}`}>
      <ViewContentTracker
        slug={params.slug}
        title={post.title}
        category={post.category || 'อื่นๆ'}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      <div className="mb-6">
        <Link href="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
          <ChevronLeft className="w-4 h-4 mr-1" />
          กลับหน้าแรก
        </Link>
      </div>
      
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
            <div className="my-6 p-4 sm:px-5 sm:py-4 rounded-xl bg-gradient-to-r from-orange-50/90 to-amber-50/60 dark:from-orange-950/30 dark:to-amber-950/20 border border-orange-200/80 dark:border-orange-800/50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5">
              <div className="text-center sm:text-left space-y-0.5">
                <div className="text-sm font-bold text-foreground">
                  🔥 เช็กโปรล่าสุด & รีวิวจากผู้ซื้อจริง
                </div>
                <div className="text-xs text-muted-foreground">
                  เทียบราคาและดูโค้ดส่วนลดก่อนกดสั่งได้เลย
                </div>
              </div>
              <div className="shrink-0 w-full sm:w-auto">
                <AffiliateCtaButton
                  href={post.affiliate_link}
                  slug={params.slug}
                  title={post.title}
                  category={post.category || 'อื่นๆ'}
                  placement="top"
                />
              </div>
            </div>
          )}

          <Separator className="my-6" />
          
          <div 
            className="prose prose-slate max-w-none prose-headings:font-bold prose-a:text-primary hover:prose-a:text-primary/80 prose-img:rounded-xl" 
            dangerouslySetInnerHTML={{ 
              __html: post.content
                .replace(/```[a-z]*\s*|\s*```/gi, '')
                .replace(/&lt;/g, '<')
                .replace(/&gt;/g, '>')
                .replace(/&quot;/g, '"')
                .replace(/&#39;/g, "'")
                .replace(/&amp;/g, '&')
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
                  category={post.category || 'อื่นๆ'}
                  placement="bottom"
                />
              </div>
            </>
          )}
        </div>
      </article>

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

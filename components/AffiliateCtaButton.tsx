"use client";

import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AffiliateCtaButtonProps {
  href: string;
  slug: string;
  title: string;
  category?: string;
}

/**
 * Outbound Shopee CTA button that fires Meta Pixel InitiateCheckout and custom ShopeeClick events.
 */
export default function AffiliateCtaButton({
  href,
  slug,
  title,
  category = "อื่นๆ",
}: AffiliateCtaButtonProps) {
  const handleClick = () => {
    if (typeof window !== "undefined" && typeof window.fbq === "function") {
      window.fbq("track", "InitiateCheckout", {
        content_name: title,
        content_category: category,
        content_ids: [slug],
        content_type: "product",
      });
      window.fbq("trackCustom", "ShopeeClick", {
        slug,
        title,
        category,
      });
    }
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="block w-full sm:inline-block"
    >
      <Button
        size="lg"
        className="w-full sm:w-auto h-auto rounded-full px-4 sm:px-8 py-4 sm:py-6 text-sm sm:text-base whitespace-normal shadow-lg shadow-primary/25 hover:scale-105 transition-transform duration-200"
      >
        <ShoppingCart className="w-5 h-5 mr-2 shrink-0" />
        <span>ดูรายละเอียด / สั่งซื้อบน Shopee</span>
      </Button>
    </a>
  );
}

"use client";

import { ExternalLink, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AffiliateCtaButtonProps {
  href: string;
  slug: string;
  title: string;
  category?: string;
  label?: string;
  placement?: "top" | "bottom" | "sticky";
  variant?: "inline" | "sticky";
}

/**
 * Outbound Shopee CTA button that fires Meta Pixel InitiateCheckout and custom ShopeeClick events.
 */
export default function AffiliateCtaButton({
  href,
  slug,
  title,
  category = "อื่นๆ",
  label = "เช็คราคาพิเศษ และส่วนลด บน Shopee",
  placement = "bottom",
  variant = "inline",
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
        placement,
      });
    }
  };

  if (variant === "sticky") {
    return (
      <div className="fixed bottom-0 inset-x-0 z-50 md:hidden bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md border-t border-orange-200 dark:border-zinc-800 px-4 py-3 shadow-[0_-6px_24px_rgba(0,0,0,0.12)]">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleClick}
          className="block w-full"
        >
          <Button
            size="lg"
            className="w-full h-auto rounded-full px-4 py-3.5 text-sm font-bold bg-[#ee4d2d] hover:bg-[#d73211] text-white shadow-lg shadow-orange-500/30 flex items-center justify-center gap-2"
          >
            <ShoppingCart className="w-4 h-4 shrink-0" />
            <span>{label}</span>
            <ExternalLink className="w-4 h-4 shrink-0 opacity-90" />
          </Button>
        </a>
      </div>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="inline-flex w-full sm:w-auto justify-center"
    >
      <Button
        size="lg"
        className="w-full sm:w-auto h-auto rounded-full px-6 py-3.5 text-sm sm:text-base font-bold whitespace-normal bg-gradient-to-r from-[#ee4d2d] to-[#ff6534] hover:from-[#d73211] hover:to-[#ee4d2d] text-white shadow-md shadow-orange-500/20 hover:shadow-lg hover:scale-[1.02] transition-all duration-200 flex items-center justify-center gap-2"
      >
        <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
        <span>{label}</span>
        <ExternalLink className="w-4 h-4 shrink-0 opacity-90" />
      </Button>
    </a>
  );
}

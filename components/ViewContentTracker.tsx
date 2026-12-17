"use client";

import { useEffect } from "react";

interface ViewContentTrackerProps {
  slug: string;
  title: string;
  category?: string;
}

/**
 * Fires Meta Pixel ViewContent event when a review article is viewed.
 */
export default function ViewContentTracker({
  slug,
  title,
  category = "อื่นๆ",
}: ViewContentTrackerProps) {
  useEffect(() => {
    if (typeof window !== "undefined" && typeof window.fbq === "function") {
      window.fbq("track", "ViewContent", {
        content_name: title,
        content_category: category,
        content_ids: [slug],
        content_type: "product",
      });
    }
  }, [slug, title, category]);

  return null;
}

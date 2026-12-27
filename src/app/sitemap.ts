import type { MetadataRoute } from "next";
import { navLinks } from "@/data/navigation";
import { SITE_URL } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return navLinks.map(({ page }) => ({ url: new URL(page, SITE_URL).href }));
}

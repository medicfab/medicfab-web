import type { MetadataRoute } from "next";
import { PRODUCTS, productUrl } from "@/lib/products";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/nosotros"];
  const products = PRODUCTS.filter((p) => p.hasDetailPage).map(productUrl);

  return [...pages, ...products].map((path) => ({
    url: `${SITE.url}${path === "/" ? "" : path}`,
    changeFrequency: "weekly",
    priority: path === "/" ? 1 : 0.8,
  }));
}

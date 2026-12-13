import type { MetadataRoute } from "next";
import { PRODUCTS, productUrl } from "@/lib/products";
import { abs } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: abs("/"), lastModified, changeFrequency: "weekly", priority: 1 },
    {
      url: abs("/productos"),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...PRODUCTS.map((p) => ({
      url: abs(productUrl(p)),
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.8,
      images: [abs(p.image.src)],
    })),
    {
      url: abs("/nosotros"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];
}

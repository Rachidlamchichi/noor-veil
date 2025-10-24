import type { MetadataRoute } from "next"
import { products } from "@/lib/products"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://noorveil.com"

  // Static pages
  const staticPages = [
    "",
    "/shop",
    "/shop/hijabs",
    "/shop/kaftans",
    "/shop/accessories",
    "/shop/new-in",
    "/shop/sale",
    "/about",
    "/inspiration",
    "/values",
    "/contact",
    "/faq",
    "/shipping",
    "/returns",
    "/loyalty",
    "/newsletter",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }))

  // Product pages
  const productPages = products.map((product) => ({
    url: `${baseUrl}/shop/product/${product.slug}`,
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: 0.9,
  }))

  return [...staticPages, ...productPages]
}

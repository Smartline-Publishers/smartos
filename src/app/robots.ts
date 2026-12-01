import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/login", "/register", "/legal", "/help"],
        disallow: ["/api/", "/dashboard", "/books", "/orders", "/inventory", "/finance", "/production", "/sales", "/settings", "/users", "/reports", "/audit", "/tasks", "/manuscripts", "/customers", "/contributors", "/royalties", "/onboarding", "/profile"],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
  };
}
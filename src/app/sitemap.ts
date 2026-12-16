import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://the-bike-mech.vercel.app";
  const routes = [
    "",
    "/about",
    "/contact",
    "/events",
    "/faq",
    "/gallery",
    "/sales",
    "/services",
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}

import type { MetadataRoute } from "next";
import { getPublicClinicData } from "@/lib/data-store";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://varniclinic.com").replace(/\/$/, "");
  const staticRoutes = [
    "",
    "/about-doctor",
    "/about-clinic",
    "/general-healthcare",
    "/skin-hair-care",
    "/child-healthcare",
    "/homoeopathic-consultation",
    "/home-visit",
    "/online-consultation",
    "/book-appointment",
    "/health-blog",
    "/contact",
    "/privacy-policy",
  ];

  const clinic = await getPublicClinicData();
  const articleRoutes = clinic.articles.map((article) => ({
    url: `${baseUrl}/health-blog/${article.slug}`,
    lastModified: new Date(article.updatedAt || article.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "" ? 1.0 : route === "/book-appointment" ? 0.95 : 0.8,
    })),
    ...articleRoutes,
  ];
}

import { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/constants/site";
import { LOCAL_PAGES } from "@/constants/locations";
import { TV_LOCATION_PAGES } from "@/constants/tv-locations";
import { BLOG_POSTS } from "@/constants/blog";

export const revalidate = 3600;

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url;

  const staticRoutes = [
    "",
    "/rentals",
    "/tv-rental",
    "/about",
    "/gaming",
    "/pricing",
    "/faq",
    "/contact",
    "/book",
    "/blog",
    "/tv-rental-for-exhibitions-trivandrum",
    "/ps5-party-rental-trivandrum",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: "weekly" as const,
    priority: route === "" || route === "/rentals" || route === "/tv-rental" ? 1.0 : 0.8,
  }));


  const localRoutes = Object.values(LOCAL_PAGES).map((page) => ({
    url: `${baseUrl}/location/${page.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const blogRoutes = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const tvRentalRoutes = Object.values(TV_LOCATION_PAGES).map((page) => ({
    url: `${baseUrl}/tv-rental/${page.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...localRoutes, ...blogRoutes, ...tvRentalRoutes];
}

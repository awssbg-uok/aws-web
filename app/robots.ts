import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/admin",
        "/admin/*",
        "/dashboard",
        "/dashboard/*",
        "/login",
        "/forgot-password",
        "/reset-password",
      ],
    },
    sitemap: "https://www.aws-uok.com/sitemap.xml",
  };
}

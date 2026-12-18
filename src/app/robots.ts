import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/dashboard",
          "/dashboard/*",
          "/admin",
          "/admin/*",
          "/redeem",
          "/redeem/*",
          "/api/*",
          "/login",
          "/register",
          "/choose-plan",
        ],
      },
    ],
    sitemap: "https://www.thewinspot.com/sitemap.xml",
    host: "https://www.thewinspot.com",
  };
}
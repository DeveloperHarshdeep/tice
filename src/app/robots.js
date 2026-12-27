import { getMetadataBase } from "@/lib/site-config";

export default function robots() {
  const base = getMetadataBase().origin;
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin/",
          "/api/",
          "/typing-tutor/*/*",
        ],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
  };
}

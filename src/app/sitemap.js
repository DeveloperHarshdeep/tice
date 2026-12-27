import { getMetadataBase } from "@/lib/site-config";
import { courses } from "@/data/courses";
import { typingLanguages } from "@/data/typing-layouts";

export default function sitemap() {
  const base = getMetadataBase().origin;

  const staticRoutes = [
    { url: base, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/courses`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/certificate-verification`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/results`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/contact`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/typing-tutor`, changeFrequency: "weekly", priority: 0.8 },
  ];

  const courseRoutes = courses.map((course) => ({
    url: `${base}/courses/${course.id}`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const typingRoutes = typingLanguages.flatMap((language) => {
    const languageRoute = {
      url: `${base}/typing-tutor/${language.id}`,
      changeFrequency: "weekly",
      priority: 0.8,
    };
    return [languageRoute];
  });

  return [...staticRoutes, ...courseRoutes, ...typingRoutes];
}

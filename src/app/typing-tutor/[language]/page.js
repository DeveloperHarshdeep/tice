import { notFound, redirect } from "next/navigation";
import { TypingTutorDashboard } from "@/components/typing/TypingTutorDashboard";
import { typingChapters } from "@/data/typing-chapters";
import { getTypingChaptersByLanguage } from "@/data/typing-chapters-by-language";
import { getMetadataBase } from "@/lib/site-config";

export async function generateMetadata({ params }) {
  const { language } = await params;
  const label = language === "hindi" ? "Hindi" : language === "punjabi" ? "Punjabi" : "English";
  if (!getTypingChaptersByLanguage(language)) return { robots: { index: false, follow: false } };
  return {
    title: `${label} Typing Chapters`,
    description: `Choose ${label} typing chapters and practice speed and accuracy with TICE Typing Tutor.`,
    alternates: { canonical: `${getMetadataBase().origin}/typing-tutor/${language}` },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: `${getMetadataBase().origin}/typing-tutor/${language}`,
      title: `${label} Typing Practice | TICE Ludhiana`,
      description: `Choose ${label} typing chapters and practice speed and accuracy with TICE Typing Tutor.`,
      siteName: "Talent Institute of Computer & Education",
    },
  };
}

export default async function TypingChapterSelectionPage({ params }) {
  const { language } = await params;
  const chapters = getTypingChaptersByLanguage(language);

  if (!chapters) {
    if (typingChapters.some((chapter) => chapter.id === language)) {
      redirect(`/typing-tutor/english/${language}`);
    }
    notFound();
  }

  return (
    <main className="h-dvh overflow-hidden bg-slate-50 p-2 sm:p-3 lg:p-4">
      <TypingTutorDashboard language={language} chapters={chapters} />
    </main>
  );
}

import { notFound, redirect } from "next/navigation";
import { TypingTutorDashboard } from "@/components/typing/TypingTutorDashboard";
import { typingChapters } from "@/data/typing-chapters";
import { getTypingChaptersByLanguage } from "@/data/typing-chapters-by-language";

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

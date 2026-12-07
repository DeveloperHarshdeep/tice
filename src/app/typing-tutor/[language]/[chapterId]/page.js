import { notFound } from "next/navigation";
import { TypingPractice } from "@/components/typing/TypingPractice";
import { getTypingChaptersByLanguage } from "@/data/typing-chapters-by-language";

export const metadata = {
  title: "Typing Practice",
  robots: { index: false, follow: false },
};

export default async function TypingPracticePage({ params }) {
  const { language, chapterId } = await params;
  const chapters = getTypingChaptersByLanguage(language);
  const chapter = chapters?.find((item) => item.id === chapterId);

  if (!chapter) {
    notFound();
  }

  return (
    <main className="h-dvh overflow-x-hidden overflow-y-auto bg-slate-50 p-2 sm:p-3 lg:overflow-hidden lg:p-4">
      <TypingPractice
        key={`${language}:${chapterId}`}
        language={language}
        chapter={chapter}
      />
    </main>
  );
}

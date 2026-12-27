import { TypingLanguageSelection } from "@/components/typing/TypingLanguageSelection";

import { getMetadataBase } from "@/lib/site-config";

export const metadata = {
  title: "English, Hindi & Punjabi Typing Classes",
  description:
    "Practice English, Hindi and Punjabi typing with guided chapters, a virtual keyboard and instant accuracy feedback.",
  alternates: {
    canonical: `${getMetadataBase().origin}/typing-tutor`,
  },
  robots: { index: true, follow: true },
};

export default function TypingTutorPage() {
  return (
    <main className="h-dvh overflow-hidden bg-slate-50 p-2 sm:p-3 lg:p-4">
      <TypingLanguageSelection />
    </main>
  );
}

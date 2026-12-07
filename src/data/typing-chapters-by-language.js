import { typingChapters } from "./typing-chapters";
import { hindiChapters } from "./hindiChapters";
import { punjabiChapters } from "./punjabiChapters";

export const typingChaptersByLanguage = {
  english: typingChapters,
  hindi: hindiChapters,
  punjabi: punjabiChapters,
};

export function getTypingChaptersByLanguage(language) {
  return Object.hasOwn(typingChaptersByLanguage, language)
    ? typingChaptersByLanguage[language]
    : null;
}

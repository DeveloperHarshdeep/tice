import { ArrowRight, Home, Keyboard, Sparkles } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { typingLanguages } from "@/data/typing-layouts";

export function TypingLanguageSelection() {
  return (
    <div className="mx-auto flex h-full w-full max-w-[1500px] min-h-0 flex-col gap-3">
      <section className="flex shrink-0 flex-col gap-3 rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50 via-white to-cyan-50 p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="sky">TICE Typing Tutor</Badge>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600">
              <Sparkles className="h-3.5 w-3.5 text-sky-600" aria-hidden />
              Anonymous practice · no saved attempts
            </span>
          </div>
          <h1 className="mt-1 text-xl font-bold tracking-tight text-slate-950 sm:text-2xl">
            Choose a typing language
          </h1>
          <p className="mt-1 text-xs leading-5 text-slate-600 sm:text-sm">
            Select a language to browse its lessons, typing systems, and keyboard layouts.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2 self-start sm:self-center">
          <Link
            href="/"
            aria-label="Go to TICE website homepage"
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-sky-200 bg-white px-3 py-2 text-xs font-semibold text-sky-700 shadow-xs transition-colors hover:border-sky-300 hover:bg-sky-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
          >
            <Home className="h-4 w-4" aria-hidden />
            <span>Home</span>
          </Link>
          <div className="flex items-center gap-2 rounded-xl border border-sky-100 bg-white px-4 py-3">
            <Keyboard className="h-5 w-5 text-sky-600" aria-hidden />
            <div>
              <p className="text-lg font-bold leading-none text-slate-900">3</p>
              <p className="mt-1 text-[10px] font-semibold text-slate-500">
                languages
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="flex min-h-0 flex-1 flex-col">
        <div className="mb-2 shrink-0">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-sky-700">
            Practice library
          </p>
          <h2 className="mt-0.5 text-lg font-bold text-slate-900">
            Select your language
          </h2>
        </div>

        <div className="grid gap-2.5 pb-1 sm:grid-cols-2 xl:grid-cols-3">
          {typingLanguages.map((language) => (
            <Link
              key={language.id}
              href={`/typing-tutor/${language.id}`}
              className="group flex min-h-36 flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition-all hover:border-sky-200 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base font-bold text-slate-900">
                    {language.label}
                  </h3>
                  <Badge tone="sky">Language</Badge>
                </div>
                <p className="mt-2 text-xs leading-5 text-slate-600">
                  {language.description}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-semibold text-sky-700">
                Browse chapters
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden
                />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

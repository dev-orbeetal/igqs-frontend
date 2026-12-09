"use client";

import { useLocale } from "next-intl";
import { useEffect, useId, useRef, useState } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type AppLocale } from "@/i18n/routing";
import { hasLocaleChoice, rememberLocaleChoice } from "@/lib/locale-choice";

const CHOICES: { id: AppLocale; label: string; hint: string }[] = [
  { id: "bn", label: "বাংলা", hint: "আপনার ভাষা বেছে নিন" },
  { id: "en", label: "English", hint: "Choose your language" },
  { id: "ar", label: "العربية", hint: "اختر لغتك" },
];

export function LanguagePrompt() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const titleId = useId();
  const firstButton = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!hasLocaleChoice()) setOpen(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    firstButton.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const dialog = document.getElementById(titleId)?.closest("[role='dialog']");
      const items = dialog?.querySelectorAll<HTMLButtonElement>("button");
      if (!items || items.length === 0) return;
      const list = Array.from(items);
      const first = list[0];
      const last = list[list.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, titleId]);

  if (!open) return null;

  const choose = (next: AppLocale) => {
    rememberLocaleChoice();
    setOpen(false);
    if (next !== locale && routing.locales.includes(next)) {
      router.replace(pathname, { locale: next });
    }
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center p-4 sm:items-center">
      <div className="absolute inset-0 bg-[#0c1c16]/55" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative w-full max-w-md rounded-3xl border border-igqs-gold/40 bg-igqs-cream p-6 shadow-[0_24px_60px_rgb(12_28_22/0.28)] sm:p-8 dark:bg-[#10261e]"
      >
        <div id={titleId} className="space-y-1 text-center">
          {CHOICES.map((choice) => (
            <p
              key={choice.id}
              lang={choice.id}
              dir={choice.id === "ar" ? "rtl" : "ltr"}
              className={`text-lg font-semibold text-igqs-forest dark:text-igqs-gold-soft ${
                choice.id === "ar" ? "tri-arabic" : ""
              }`}
            >
              {choice.hint}
            </p>
          ))}
        </div>
        <div className="mt-6 grid gap-3">
          {CHOICES.map((choice, index) => (
            <button
              key={choice.id}
              ref={index === 0 ? firstButton : undefined}
              type="button"
              lang={choice.id}
              dir={choice.id === "ar" ? "rtl" : "ltr"}
              onClick={() => choose(choice.id)}
              className={`motion-micro min-h-12 rounded-2xl border px-4 text-base font-semibold ${
                choice.id === "ar" ? "tri-arabic" : ""
              } ${
                choice.id === locale
                  ? "border-igqs-forest bg-igqs-forest text-white dark:border-igqs-gold dark:bg-igqs-gold dark:text-igqs-ink"
                  : "border-igqs-gold/40 bg-white text-igqs-ink hover:border-igqs-gold dark:bg-white/5 dark:text-igqs-cream"
              }`}
            >
              {choice.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

"use client";

import { X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FormattedText } from "@/components/content/FormattedText";
import type { LocaleText } from "@/components/content/TrilingualText";

function flowing(value: string) {
  const plain = /<\/?[a-z][^>]*>/i.test(value)
    ? value.replace(/<br\s*\/?>/gi, " ").replace(/<\/(p|div|blockquote|li|h[1-3])>/gi, " ").replace(/<[^>]+>/g, " ")
    : value;
  return plain.replace(/\s+/g, " ").trim();
}

/** Two-line introduction on the hero. See more opens the full text in the active language. */
export function HeroIntroduction({
  text = "",
  texts,
}: {
  text?: string;
  texts?: LocaleText;
}) {
  const locale = useLocale();
  const code = locale === "en" || locale === "ar" ? locale : "bn";
  const copy = (texts?.[code] || text || "").trim();
  const title = useTranslations("home")("introduction");
  const seeMore = useTranslations("common")("seeMore");
  const closeLabel = useTranslations("common")("closeDetails");
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open, mounted]);

  if (!copy) return null;
  const preview = flowing(copy);

  const dialog = (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className="inset-0 m-auto h-fit max-h-[min(100%-2rem,44rem)] w-[min(100%-1.5rem,42rem)] overflow-y-auto rounded-2xl border border-igqs-gold/35 bg-igqs-cream p-0 text-igqs-ink shadow-[0_24px_60px_rgb(6_20_16/0.45)] backdrop:bg-[rgb(6_20_16/0.72)] dark:border-igqs-gold/50 dark:bg-[#10261e] dark:text-igqs-sand"
      onClick={(event) => {
        if (event.target === dialogRef.current) setOpen(false);
      }}
      onCancel={(event) => {
        event.preventDefault();
        setOpen(false);
      }}
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-igqs-forest px-5 py-4 text-igqs-cream sm:px-7">
        <h2 id={titleId} className="font-display text-2xl leading-tight text-white sm:text-3xl">
          {title}
        </h2>
        <button
          type="button"
          className="motion-micro inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-igqs-gold/40 text-igqs-gold hover:bg-white/10"
          aria-label={closeLabel}
          onClick={() => setOpen(false)}
        >
          <X className="size-5" aria-hidden />
        </button>
      </div>
      <div className="px-5 py-5 sm:px-7 sm:py-6" lang={code} dir={code === "ar" ? "rtl" : "ltr"}>
        <FormattedText text={copy} className="text-base leading-relaxed" />
      </div>
    </dialog>
  );

  return (
    <div className="pointer-events-auto mt-4 max-w-xl sm:mt-5">
      <p className="line-clamp-2 text-sm leading-relaxed text-igqs-cream/90 sm:text-base">{preview}</p>
      <button
        type="button"
        className="link-arrow motion-micro mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-igqs-gold"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        {seeMore}
      </button>
      {mounted ? createPortal(dialog, document.body) : null}
    </div>
  );
}

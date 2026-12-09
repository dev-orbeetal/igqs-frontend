"use client";

import { ChevronDown } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useId, useLayoutEffect, useRef, useState } from "react";
import { isRichHtml, ReadingParagraphs, sanitizeRichHtml } from "@/components/content/FormattedText";

export type LocaleText = {
  bn?: string;
  en?: string;
  ar?: string;
};

const ORDER = {
  bn: ["bn", "en", "ar"],
  en: ["en", "bn", "ar"],
  ar: ["ar", "bn", "en"],
} as const;

type Code = (typeof ORDER)["bn"][number];

/** Height of the first two laid-out lines, so the preview never slices a letter. */
function heightThroughSecondLine(el: HTMLElement) {
  const range = document.createRange();
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      return node.textContent?.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    },
  });
  const rects: DOMRect[] = [];
  let node = walker.nextNode();
  while (node) {
    range.selectNodeContents(node);
    for (const rect of range.getClientRects()) {
      if (rect.width > 0 && rect.height > 0) rects.push(rect);
    }
    node = walker.nextNode();
  }
  if (rects.length === 0) return el.scrollHeight;
  rects.sort((a, b) => a.top - b.top || a.left - b.left);
  const lines: { top: number; bottom: number; height: number }[] = [];
  for (const rect of rects) {
    const last = lines[lines.length - 1];
    if (!last || rect.top > last.top + last.height * 0.6) {
      lines.push({ top: rect.top, bottom: rect.bottom, height: rect.height });
    } else {
      last.bottom = Math.max(last.bottom, rect.bottom);
      last.height = last.bottom - last.top;
    }
  }
  const origin = el.getBoundingClientRect().top;
  const second = lines[Math.min(1, lines.length - 1)];
  const style = getComputedStyle(el);
  // max-height is the border box, so padding and border would otherwise
  // shrink the text and the card edge would slice the last visible line.
  const chrome =
    style.boxSizing === "border-box"
      ? (Number.parseFloat(style.paddingTop) || 0) +
        (Number.parseFloat(style.paddingBottom) || 0) +
        (Number.parseFloat(style.borderTopWidth) || 0) +
        (Number.parseFloat(style.borderBottomWidth) || 0)
      : 0;
  const end = second.bottom - origin + chrome;
  if (lines.length <= 2) return Math.ceil(end + 1);
  const nextTop = lines[2].top - origin + chrome;
  // Overlapping line boxes (Arabic marks) stop where the next line starts.
  // Separate lines keep the whole second line; do not pull the clip up into it.
  if (nextTop <= end) return Math.max(1, Math.floor(nextTop));
  return Math.ceil(Math.min(end + 1, nextTop - 1));
}

function hasText(texts: LocaleText) {
  return Boolean((texts.bn || "").trim() || (texts.en || "").trim() || (texts.ar || "").trim());
}

function LanguageBlock({
  code,
  text,
  open,
  quote,
  preferred,
  className,
  onOverflow,
}: {
  code: Code;
  text: string;
  open: boolean;
  quote: boolean;
  preferred: boolean;
  className: string;
  onOverflow: (code: Code, overflows: boolean) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [closed, setClosed] = useState(0);
  const [full, setFull] = useState(0);
  const rtl = code === "ar";
  const rich = isRichHtml(text);

  const report = useRef(onOverflow);
  report.current = onOverflow;

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const nextClosed = heightThroughSecondLine(el);
      const nextFull = el.scrollHeight;
      setClosed((current) => (current === nextClosed ? current : nextClosed));
      setFull((current) => (current === nextFull ? current : nextFull));
      report.current(code, nextFull > nextClosed + 1);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [code, text, className]);

  const overflows = full > closed + 1;
  const maxHeight = !overflows || open ? (full || undefined) : closed || undefined;

  return (
    <div
      lang={code}
      dir={rtl ? "rtl" : "ltr"}
      className={`tri-card tri-fill w-full ${preferred ? "is-preferred" : ""} ${code === "bn" ? "font-bn" : code === "en" ? "font-sans" : "tri-arabic"}`}
    >
      <div
        ref={ref}
        className={`tri-clip tri-fill w-full ${className}`}
        style={maxHeight ? { maxHeight } : undefined}
      >
        {rich ? (
          <div className="rich-prose" dangerouslySetInnerHTML={{ __html: sanitizeRichHtml(text) }} />
        ) : (
          <ReadingParagraphs text={text} quote={quote} />
        )}
      </div>
    </div>
  );
}

export function TrilingualText({
  texts,
  className = "",
  quote = false,
}: {
  texts: LocaleText;
  className?: string;
  quote?: boolean;
}) {
  const locale = useLocale();
  const t = useTranslations("common");
  const buttonId = useId();
  const [open, setOpen] = useState(false);
  const [overflows, setOverflows] = useState<Partial<Record<Code, boolean>>>({});
  const order = ORDER[locale === "en" || locale === "ar" ? locale : "bn"];
  const blocks = order
    .map((code) => ({ code, text: (texts[code] || "").trim() }))
    .filter((block) => block.text);

  const onOverflow = (code: Code, value: boolean) => {
    setOverflows((current) => (current[code] === value ? current : { ...current, [code]: value }));
  };

  if (!hasText(texts) || blocks.length === 0) return null;
  const expandable = blocks.some((block) => overflows[block.code]);

  return (
    <div className="tri-stack">
      {blocks.map((block, index) => (
        <LanguageBlock
          key={block.code}
          code={block.code}
          text={block.text}
          open={open}
          quote={quote && !isRichHtml(block.text)}
          preferred={index === 0}
          className={className}
          onOverflow={onOverflow}
        />
      ))}
      {expandable ? (
        <div className="flex justify-center">
          <button
            id={buttonId}
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="tri-more motion-micro inline-flex min-h-11 items-center gap-1.5 rounded-full border border-current/25 px-5 py-2 text-sm font-semibold"
          >
            {open ? t("readLess") : t("readMore")}
            <ChevronDown className={`tri-chevron size-4 ${open ? "rotate-180" : ""}`} aria-hidden />
          </button>
        </div>
      ) : null}
    </div>
  );
}

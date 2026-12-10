import type { LocaleText } from "@/components/content/TrilingualText";

export const LANGUAGE_ORDER = {
  bn: ["bn", "en", "ar"],
  en: ["en", "bn", "ar"],
  ar: ["ar", "bn", "en"],
} as const;

export type Lang = (typeof LANGUAGE_ORDER)["bn"][number];

export function languageOrder(locale: string): readonly Lang[] {
  if (locale === "en" || locale === "ar") return LANGUAGE_ORDER[locale];
  return LANGUAGE_ORDER.bn;
}

const FACE = {
  bn: "font-bn",
  en: "font-sans",
  ar: "tri-arabic",
} as const;

/** The site's three-language stack. The active language is the first card. */
export function LanguageStack({
  texts,
  order,
  titles,
  spread = false,
}: {
  texts: LocaleText;
  order: readonly Lang[];
  titles?: Partial<Record<Lang, string>>;
  /** On a laptop, lay the languages across the section instead of a narrow column. */
  spread?: boolean;
}) {
  const shown = order.filter((code) => (texts[code] || "").trim() || titles?.[code]);
  if (!shown.length) return null;

  return (
    <div className={spread ? "tri-stack tri-spread" : "tri-stack"}>
      {shown.map((code, index) => {
        const body = (texts[code] || "").trim();
        const title = titles?.[code]?.replace(/:\s*$/, "");
        return (
          <div
            key={code}
            lang={code}
            dir={code === "ar" ? "rtl" : "ltr"}
            className={`tri-card ${index === 0 ? "is-preferred" : ""} ${FACE[code]}`}
          >
            {title ? (
              <p
                className={
                  index === 0
                    ? "heading-strong text-lg leading-snug text-igqs-green dark:text-igqs-gold-soft"
                    : "text-sm font-semibold leading-snug text-igqs-forest dark:text-igqs-gold-soft"
                }
              >
                {title}
              </p>
            ) : null}
            {body ? (
              <p
                className={`${title ? "mt-1.5" : ""} leading-relaxed ${
                  index === 0 ? "text-base text-igqs-ink dark:text-igqs-sand" : "text-sm text-igqs-muted"
                }`}
              >
                {body}
              </p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

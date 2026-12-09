import { TrilingualText, type LocaleText } from "@/components/content/TrilingualText";
import { DetailsText } from "@/features/home/DetailsText";

export function hasLocaleCopy(texts?: LocaleText): texts is LocaleText {
  return Boolean((texts?.bn || "").trim() || (texts?.en || "").trim() || (texts?.ar || "").trim());
}

/** Three language cards when Arabic, Bangla, and English are stored; otherwise the single-language text. */
export function LocaleCopy({
  text = "",
  texts,
  className = "",
  quote = false,
}: {
  text?: string;
  texts?: LocaleText;
  className?: string;
  quote?: boolean;
}) {
  if (hasLocaleCopy(texts)) {
    return <TrilingualText texts={texts} className={className} quote={quote} />;
  }
  const plain = className.includes("whitespace-pre-line") ? className : `${className} whitespace-pre-line`.trim();
  return <DetailsText text={text} className={plain} quote={quote} />;
}

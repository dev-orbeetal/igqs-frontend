import type { LocaleText } from "@/components/content/TrilingualText";

export type BlockItem = {
  slug: string;
  section: string;
  title_texts: LocaleText;
  body_texts: LocaleText;
  image: string;
  icon: string;
};

const EMPTY: LocaleText = { bn: "", en: "", ar: "" };

function filled(texts?: LocaleText) {
  return Boolean(texts?.bn || texts?.en || texts?.ar);
}

/** Body when the card is a paragraph, otherwise the title line. */
export function blockTexts(block: BlockItem): LocaleText {
  if (filled(block.body_texts)) return block.body_texts;
  return block.title_texts || EMPTY;
}

export function blockTitles(block: BlockItem): LocaleText {
  return block.title_texts || EMPTY;
}

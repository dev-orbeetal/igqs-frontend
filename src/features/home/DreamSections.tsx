import { getLocale } from "next-intl/server";
import type { LocaleText } from "@/components/content/TrilingualText";
import { FadeIn } from "@/components/motion/FadeIn";
import { SectionHeading } from "@/components/ui/PageHero";
import type { BlockItem } from "@/features/home/blocks";
import { languageOrder, LanguageStack, type Lang } from "@/features/home/LanguageStack";
import { SectionPhoto } from "@/features/home/SectionPhoto";

const CODES = ["bn", "en", "ar"] as const;

/** Headings stored at the start of each half of the dreams copy. */
const HEADS: Record<(typeof CODES)[number], [string, string]> = {
  bn: ["কিভাবে পূরণ হবে সেই লালিত স্বপ্ন:", "আন্তর্জাতিক সম্মেলনে অংশগ্রহণ:"],
  en: ["How that cherished dream will be fulfilled:", "Participation in International Conferences:"],
  ar: ["كيف سيتحقق ذلك الحلم العزيز:", "المشاركة في المؤتمرات الدولية:"],
};

/** Academic year, shown after the scholarship and conference blocks. */
const CALENDAR: Record<(typeof CODES)[number], { heading: string; body: string }> = {
  bn: {
    heading: "শিক্ষাবর্ষ ও একাডেমিক ক্যালেন্ডার:",
    body: "জানুয়ারি হতে ডিসেম্বর মাস হবে শিক্ষা বর্ষ। পুরো বছরটাকে নিয়মিত ক্লাস, পরীক্ষা, ছুটি ও বিভিন্ন দিবসে বিভক্ত করে একাডেমিক ক্যালেন্ডার ও ডায়েরি প্রণয়ন করা হয়।",
  },
  en: {
    heading: "Academic Year and Academic Calendar:",
    body: "The academic year spans from January to December. An academic calendar and a diary are prepared, with the entire year structured to include regular classes, examinations, holidays, and the observance of various special days.",
  },
  ar: {
    heading: "السنة الدراسية والتقويم الدراسي:",
    body: "تمتد السنة الدراسية من شهر يناير إلى شهر ديسمبر. ويتم إعداد تقويم دراسي وجدول زمني، حيث يُنظَّم العام بأكمله ليشمل الحصص الدراسية المنتظمة، والامتحانات، والعطل، وإحياء المناسبات الخاصة المختلفة.",
  },
};

function part(text: string, heading: string, next?: string) {
  const start = text.indexOf(heading);
  if (start < 0) return "";
  const from = start + heading.length;
  const end = next ? text.indexOf(next, from) : -1;
  return (end >= 0 ? text.slice(from, end) : text.slice(from)).trim();
}

function topicsOf(texts: LocaleText) {
  return [0, 1].map((index) => {
    const blocks = CODES.flatMap((code) => {
      const source = (texts[code] || "").trim();
      const [first, second] = HEADS[code];
      const heading = index === 0 ? first : second;
      const body = part(source, heading, index === 0 ? second : undefined);
      if (!body) return [];
      return [{ code, heading, body }];
    });
    return blocks;
  });
}

function asCopy(blocks: Array<{ code: Lang; heading: string; body: string }>) {
  const texts: LocaleText = {};
  const titles: Partial<Record<Lang, string>> = {};
  for (const block of blocks) {
    texts[block.code] = block.body;
    titles[block.code] = block.heading;
  }
  return { texts, titles };
}

function titleOf(titles: Partial<Record<Lang, string>>, locale: Lang) {
  return (titles[locale] || titles.bn || titles.en || "").replace(/:\s*$/, "");
}

function otherTitles(titles: Partial<Record<Lang, string>>, locale: Lang) {
  const rest: Partial<Record<Lang, string>> = {};
  for (const code of CODES) {
    if (code !== locale && titles[code]) rest[code] = titles[code];
  }
  return rest;
}

/** Scholarship, conference, and academic-year copy, in Bangla, English, and Arabic. */
export async function DreamSections({
  texts,
  images,
  calendar,
}: {
  texts?: LocaleText;
  images?: Record<string, string>;
  calendar?: BlockItem;
}) {
  const locale = (await getLocale()) as Lang;
  const lang: Lang = locale === "en" || locale === "ar" ? locale : "bn";
  const order = languageOrder(lang);
  const topics = (texts ? topicsOf(texts) : []).filter((topic) => topic.length > 0);
  const calendarCopy = calendar
    ? asCopy(
        CODES.map((code) => ({
          code,
          heading: calendar.title_texts?.[code] || CALENDAR[code].heading,
          body: calendar.body_texts?.[code] || CALENDAR[code].body,
        })),
      )
    : asCopy(CODES.map((code) => ({ code, ...CALENDAR[code] })));
  const bands = [
    ...topics.map((topic, index) => ({
      id: index === 0 ? "dreams" : "conferences",
      tone: index % 2 === 0 ? "section-white" : "section-cream",
      ...asCopy(topic),
    })),
    {
      id: "academic-year",
      tone: "section-white",
      ...calendarCopy,
    },
  ];

  return (
    <>
      {bands.map((band) => (
        <section key={band.id} id={band.id} className={`${band.tone} section-pad scroll-mt-28`}>
          <div className="section-shell">
            <SectionHeading title={titleOf(band.titles, lang)} align="center" />
            <SectionPhoto src={images?.[band.id]} alt={titleOf(band.titles, lang)} />
            <FadeIn>
              <LanguageStack texts={band.texts} titles={otherTitles(band.titles, lang)} order={order} spread />
            </FadeIn>
          </div>
        </section>
      ))}
    </>
  );
}

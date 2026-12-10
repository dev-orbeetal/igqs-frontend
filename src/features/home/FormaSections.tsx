import {
  Award,
  Bell,
  BookOpen,
  CalendarCheck,
  CalendarDays,
  ClipboardList,
  CreditCard,
  NotebookPen,
  UserRound,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import Image from "next/image";
import { FadeIn } from "@/components/motion/FadeIn";
import { SectionHeading } from "@/components/ui/PageHero";
import { blockTexts, blockTitles, type BlockItem } from "@/features/home/blocks";
import { CulturalSection } from "@/features/home/CulturalSection";
import {
  ADMISSION_SUBJECTS,
  ADMISSION_TESTS,
  ATTACHMENT_LEAD,
  ATTACHMENTS,
  BENEFITS,
  GAIN_INTRO,
  GAIN_TITLES,
  GAIN_TOPICS,
  SOFTWARE_TITLE,
  STUDENT_FEATURES,
  TUITION,
  TUITION_TITLE,
  type Tri,
} from "@/features/home/forma";
import { languageOrder, LanguageStack, type Lang } from "@/features/home/LanguageStack";
import { SectionPhoto } from "@/features/home/SectionPhoto";

const FEATURE_ICONS: LucideIcon[] = [
  UserRound,
  CalendarCheck,
  CalendarDays,
  BookOpen,
  Bell,
  Wallet,
  CreditCard,
  ClipboardList,
  Award,
  NotebookPen,
];

const FEATURE_BY_ICON: Record<string, LucideIcon> = {
  user: UserRound,
  "calendar-check": CalendarCheck,
  "calendar-days": CalendarDays,
  "book-open": BookOpen,
  bell: Bell,
  wallet: Wallet,
  "credit-card": CreditCard,
  "clipboard-list": ClipboardList,
  award: Award,
  "notebook-pen": NotebookPen,
};

function lead(text: { bn?: string; en?: string; ar?: string }, lang: Lang) {
  return text[lang] || text.bn || text.en || "";
}

function listed(blocks: Record<string, BlockItem[]> | undefined, key: string, fallback: Tri[]) {
  const rows = blocks?.[key];
  if (!rows?.length) return fallback;
  return rows.map(blockTexts);
}

/** Forma no. 3, set in the homepage's own sections, cards, and language stack. */
export async function FormaSections({
  blocks,
  images = {},
}: {
  blocks?: Record<string, BlockItem[]>;
  images?: Record<string, string>;
}) {
  const locale = await getLocale();
  const lang: Lang = locale === "en" || locale === "ar" ? locale : "bn";
  const order = languageOrder(lang);
  const t = await getTranslations("home");
  const face = lang === "bn" ? "font-bn" : lang === "ar" ? "tri-arabic" : "font-sans";
  const gainIntro = blocks?.["gain-intro"]?.[0] ? blockTexts(blocks["gain-intro"][0]) : GAIN_INTRO;
  const topics = blocks?.gain?.length
    ? blocks.gain.map((item) => ({
        id: item.slug,
        title: blockTitles(item),
        body: blockTexts(item),
        image: item.image,
      }))
    : GAIN_TOPICS.map((topic, index) => ({
        id: topic.id,
        title: GAIN_TITLES[index],
        body: topic.body,
        image: "",
      }));
  const benefits = listed(blocks, "benefit", BENEFITS);
  const tests = listed(blocks, "admission-test", ADMISSION_TESTS);
  const leadTexts = blocks?.["admission-lead"]?.[0] ? blockTexts(blocks["admission-lead"][0]) : ATTACHMENT_LEAD;
  const attachments = listed(blocks, "admission-doc", ATTACHMENTS);
  const tuitionNotes = listed(blocks, "tuition-note", TUITION);
  const tuitionTitle = blocks?.["tuition-title"]?.[0] ? blockTitles(blocks["tuition-title"][0]) : TUITION_TITLE;
  const subjects = blocks?.["admission-subjects"]?.[0] ? blockTexts(blocks["admission-subjects"][0]) : ADMISSION_SUBJECTS;
  const softwareTitle = blocks?.["software-title"]?.[0] ? blockTitles(blocks["software-title"][0]) : SOFTWARE_TITLE;
  const features = blocks?.["student-feature"]?.length
    ? blocks["student-feature"].map((item) => ({ texts: blockTitles(item), image: item.image, icon: item.icon }))
    : STUDENT_FEATURES.map((item) => ({ texts: item, image: "", icon: "" }));

  return (
    <>
      <section id="gain" className="section-cream section-pad scroll-mt-28">
        <div className="section-shell">
          <SectionHeading title={t("gain")} align="center" />
          <SectionPhoto src={images.gain} alt={t("gain")} />
          <FadeIn>
            <LanguageStack texts={gainIntro} order={order} spread />
          </FadeIn>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {topics.map((topic) => {
              const title = topic.title;
              const wide = topic.id === "gain-hifz";
              return (
                <FadeIn key={topic.id} className={wide ? "md:col-span-2" : ""}>
                  <article id={topic.id} className="surface-card h-full scroll-mt-28 overflow-hidden bg-white dark:bg-[#12352b]">
                    {topic.image ? (
                      <div className="relative h-48 border-b border-igqs-gold/25">
                        <Image src={topic.image} alt="" fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
                      </div>
                    ) : null}
                    <div className="p-5 sm:p-6">
                    <h3
                      lang={lang}
                      dir={lang === "ar" ? "rtl" : "ltr"}
                      className={`heading-strong text-[1.35rem] leading-snug text-igqs-green dark:text-igqs-gold-soft ${face}`}
                    >
                      {title[lang]}
                    </h3>
                    <span className="mt-3 block h-px w-12 bg-igqs-gold" aria-hidden />
                    <div className="mt-4">
                      <LanguageStack texts={topic.body} order={order} spread={wide} />
                    </div>
                    </div>
                  </article>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      <CulturalSection
        intro={blocks?.["holistic-intro"]?.[0] ? blockTexts(blocks["holistic-intro"][0]) : undefined}
        items={blocks?.holistic?.map((item) => ({
          image: item.image,
          bn: item.title_texts?.bn || "",
          en: item.title_texts?.en || "",
          ar: item.title_texts?.ar || "",
        }))}
        image={images.holistic}
      />

      <section id="benefits" className="section-cream section-pad scroll-mt-28">
        <div className="section-shell">
          <SectionHeading title={t("benefits")} align="center" />
          <SectionPhoto src={images.benefits} alt={t("benefits")} />
          <div className="grid gap-5 md:grid-cols-2">
            {benefits.map((item, index) => (
              <FadeIn key={item.en} delay={index * 0.04}>
                <article className="surface-card h-full bg-white p-5 sm:p-6 dark:bg-[#12352b]">
                  <LanguageStack texts={item} order={order} />
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section id="admission-rules" className="section-white section-pad scroll-mt-28">
        <div className="section-shell">
          <SectionHeading title={t("admissionInstructions")} align="center" />
          <SectionPhoto src={images["admission-rules"]} alt={t("admissionInstructions")} />
          <FadeIn>
            <h3 className={`heading-strong text-center text-[1.45rem] text-igqs-green dark:text-igqs-gold-soft ${face}`}>
              {t("admissionTest")}
            </h3>
          </FadeIn>
          <div className="mt-6 grid gap-5 lg:grid-cols-3">
            {tests.map((item, index) => (
              <FadeIn key={item.en} delay={index * 0.05}>
                <article className="surface-card h-full bg-white p-5 sm:p-6 dark:bg-[#12352b]">
                  <p className="text-xs font-semibold tracking-[0.22em] text-igqs-forest dark:text-igqs-gold">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <div className="mt-3">
                    <LanguageStack texts={item} order={order} />
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>

          <FadeIn>
            <div className="mt-10">
              <h3 className={`heading-strong mb-4 text-[1.45rem] text-igqs-green dark:text-igqs-gold-soft ${face}`}>
                {t("admissionRequirements")}
              </h3>
              <LanguageStack texts={leadTexts} order={order} spread />
              <ol className="mt-5 grid gap-4 lg:grid-cols-2">
                {attachments.map((item, index) => (
                  <li key={item.en} className="surface-card bg-white p-5 dark:bg-[#12352b]">
                    <p className="mb-3 text-xs font-semibold tracking-[0.22em] text-igqs-forest dark:text-igqs-gold">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <LanguageStack texts={item} order={order} />
                  </li>
                ))}
              </ol>
            </div>
          </FadeIn>
        </div>
      </section>

      <section id="tuition" className="section-cream section-pad scroll-mt-28">
        <div className="section-shell">
          <SectionHeading title={lead(tuitionTitle, lang)} align="center" />
          <SectionPhoto src={images.tuition} alt={lead(tuitionTitle, lang)} />
          <FadeIn>
            <div className="space-y-5">
              {tuitionNotes.map((item) => (
                <LanguageStack key={item.en} texts={item} order={order} spread />
              ))}
              <article className="surface-card border-t-4 border-t-igqs-gold bg-white p-5 sm:p-6 dark:bg-[#12352b]">
                <LanguageStack texts={subjects} order={order} spread />
              </article>
            </div>
          </FadeIn>
        </div>
      </section>

      <section id="student-features" className="section-white section-pad scroll-mt-28">
        <div className="section-shell">
          <SectionHeading title={lead(softwareTitle, lang)} align="center" />
          <SectionPhoto src={images["student-features"]} alt={lead(softwareTitle, lang)} />
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {features.map((item, index) => {
              const Icon = FEATURE_BY_ICON[item.icon] ?? FEATURE_ICONS[index] ?? BookOpen;
              const rest = order.filter((code) => code !== lang);
              return (
                <li key={item.texts.en || index}>
                  <article className="surface-card flex h-full flex-col items-center bg-white px-3 py-5 text-center dark:bg-[#12352b]">
                    <span className="icon-well relative overflow-hidden">
                      {item.image ? (
                        <Image src={item.image} alt="" fill className="object-cover" sizes="44px" />
                      ) : (
                        <Icon className="size-5" strokeWidth={1.5} aria-hidden />
                      )}
                    </span>
                    <p lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className={`mt-3 text-sm leading-snug font-semibold text-igqs-green dark:text-igqs-gold-soft ${face}`}>
                      {item.texts[lang]}
                    </p>
                    {rest.map((code) => (
                      <p
                        key={code}
                        lang={code}
                        dir={code === "ar" ? "rtl" : "ltr"}
                        className={`mt-1 text-xs leading-snug text-igqs-muted ${code === "bn" ? "font-bn" : code === "ar" ? "tri-arabic" : "font-sans"}`}
                      >
                        {item.texts[code]}
                      </p>
                    ))}
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}

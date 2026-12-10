import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { FadeIn } from "@/components/motion/FadeIn";
import { SectionHeading } from "@/components/ui/PageHero";
import type { LocaleText } from "@/components/content/TrilingualText";
import { COCURRICULAR_INTRO } from "@/features/home/forma";
import { languageOrder, LanguageStack } from "@/features/home/LanguageStack";
import { SectionPhoto } from "@/features/home/SectionPhoto";

const LANGUAGE_ORDER = {
  bn: ["bn", "en", "ar"],
  en: ["en", "bn", "ar"],
  ar: ["ar", "bn", "en"],
} as const;

const ACTIVITIES = [
  {
    image: "/home/cultural/cultural-qiraat.jpg",
    bn: "হদর ও তারতিলসহ বিশুদ্ধ কিরাত প্রশিক্ষণ",
    en: "Training in authentic Quranic recitation (Tilawat) and Qira'at, incorporating Hadr (rapid recitation) and Tartil (measured, rhythmic recitation).",
    ar: "التدريب على التلاوة القرآنية الأصيلة والقراءات، مع تضمين أسلوبي الحدر (التلاوة السريعة) والترتيل (التلاوة المتأنية ذات الإيقاع المنتظم).",
  },
  {
    image: "/home/cultural/cultural-nasheed.jpg",
    bn: "ইসলামিক সংগীত প্রশিক্ষণ",
    en: "Islamic Music Training",
    ar: "التدريب على الموسيقى الإسلامية",
  },
  {
    image: "/home/cultural/cultural-calligraphy.jpg",
    bn: "ড্রয়িং-ক্রাফট (আর্ট চারুলিপি)",
    en: "Drawing & Craft: Art & Calligraphy",
    ar: "الرسم والأعمال اليدوية: الفن والخط",
  },
  {
    image: "/home/cultural/cultural-recitation.jpg",
    bn: "আবৃত্তি ও উপস্থাপনা",
    en: "Recitation & Presentation",
    ar: "الإلقاء والعرض",
  },
  {
    image: "/home/cultural/cultural-acting.jpg",
    bn: "অভিনয় প্রশিক্ষণ",
    en: "Acting Training",
    ar: "تدريب على التمثيل",
  },
  {
    image: "/home/cultural/cultural-news.jpg",
    bn: "সংবাদ পাঠ ও উপস্থাপনা",
    en: "News Reading and Presentation",
    ar: "قراءة الأخبار وتقديمها",
  },
  {
    image: "/home/cultural/cultural-journalism.jpg",
    bn: "সাংবাদিকতা ও স্পট রিপোর্টিং",
    en: "Journalism and Spot Reporting",
    ar: "الصحافة والتغطية الميدانية",
  },
] as const;

export async function CulturalSection({
  intro,
  items,
  image,
}: {
  intro?: LocaleText;
  items?: ReadonlyArray<{ image: string; bn: string; en: string; ar: string }>;
  image?: string;
} = {}) {
  const t = await getTranslations("home");
  const locale = await getLocale();
  const order = LANGUAGE_ORDER[locale === "en" || locale === "ar" ? locale : "bn"];
  const activities = items?.length ? items : ACTIVITIES;
  const lead = intro ?? COCURRICULAR_INTRO;

  return (
    <section id="holistic" className="section-white section-pad scroll-mt-28">
      <div className="section-shell">
        <SectionHeading title={t("holistic")} align="center" />
        <SectionPhoto src={image} alt={t("holistic")} />
        <FadeIn>
          <div className="mb-8">
            <LanguageStack texts={lead} order={languageOrder(locale)} spread />
          </div>
        </FadeIn>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {activities.map((item, index) => (
            <FadeIn key={`${item.en}-${index}`} delay={index * 0.05} className={index === 0 ? "sm:col-span-2 xl:col-span-3" : ""}>
              <article className="surface-card h-full overflow-hidden bg-white dark:bg-[#12352b]">
                {item.image ? (
                <div className={`relative overflow-hidden border-b border-igqs-gold/25 ${index === 0 ? "h-72 sm:h-80" : "h-56"}`}>
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes={index === 0 ? "(min-width: 1280px) 70vw, 100vw" : "(min-width: 1280px) 30vw, (min-width: 640px) 50vw, 100vw"}
                    className="object-cover"
                  />
                </div>
                ) : null}
                <div className="tri-stack p-4 sm:p-5">
                  {order.map((code, languageIndex) => (
                    <div
                      key={code}
                      lang={code}
                      dir={code === "ar" ? "rtl" : "ltr"}
                      className={`tri-card ${languageIndex === 0 ? "is-preferred" : ""} ${
                        code === "bn" ? "font-bn" : code === "en" ? "font-sans" : "tri-arabic"
                      }`}
                    >
                      {code === "bn" ? (
                        <h3 className="font-display text-2xl leading-snug text-igqs-forest dark:text-igqs-gold-soft">{item.bn}</h3>
                      ) : (
                        <p className="text-sm leading-relaxed text-igqs-muted">{item[code]}</p>
                      )}
                    </div>
                  ))}
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

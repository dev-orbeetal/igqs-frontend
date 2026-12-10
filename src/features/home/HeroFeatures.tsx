import { AirVent, Cctv, Projector, Zap, type LucideIcon } from "lucide-react";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { blockTitles, type BlockItem } from "@/features/home/blocks";
import { SectionPhoto } from "@/features/home/SectionPhoto";

const FEATURES = [
  { key: "featureCctv", icon: Cctv },
  { key: "featureAc", icon: AirVent },
  { key: "featureMultimedia", icon: Projector },
  { key: "featurePower", icon: Zap },
] as const;

const ICONS: Record<string, LucideIcon> = {
  cctv: Cctv,
  "air-vent": AirVent,
  projector: Projector,
  zap: Zap,
};

/** Facilities under the hero. Staff edit the lines and photos from the homepage cards. */
export async function HeroFeatures({ features, image }: { features?: BlockItem[]; image?: string }) {
  const t = await getTranslations("home");
  const locale = await getLocale();
  const lang = locale === "en" || locale === "ar" ? locale : "bn";
  const items = features?.length
    ? features.map((feature) => ({
        key: feature.slug,
        icon: ICONS[feature.icon] ?? Cctv,
        label: blockTitles(feature)[lang] || feature.title_texts.en,
        image: feature.image,
      }))
    : FEATURES.map((feature) => ({ key: feature.key, icon: feature.icon, label: t(feature.key), image: "" }));

  return (
    <section aria-label={t("featuresLabel")} className="section-cream border-b border-igqs-gold/30">
      <div className="section-shell pt-4">
        <SectionPhoto src={image} alt={t("featuresLabel")} />
      </div>
      <ul className="section-shell grid grid-cols-2 gap-3 py-4 md:grid-cols-4 md:gap-0 md:py-0">
        {items.map(({ key, icon: Icon, label, image: photo }, index) => (
          <li
            key={key}
            className={`flex items-center gap-3 px-3 py-3.5 max-md:rounded-2xl max-md:border max-md:border-igqs-gold/35 max-md:bg-white/80 md:px-5 md:py-5 dark:max-md:border-igqs-gold/25 dark:max-md:bg-[#10261e] ${
              index > 0 ? "md:border-l md:border-igqs-gold/30" : ""
            }`}
          >
            <span className="relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-full border border-igqs-gold/70 bg-igqs-green text-igqs-gold-soft shadow-[0_8px_18px_rgb(15_61_48/0.16)]">
              {photo ? (
                <Image src={photo} alt="" fill className="object-cover" sizes="44px" />
              ) : (
                <Icon className="size-5" strokeWidth={1.5} aria-hidden />
              )}
            </span>
            <p className="font-display text-[0.95rem] leading-snug text-igqs-green dark:text-igqs-cream sm:text-base">
              {label}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

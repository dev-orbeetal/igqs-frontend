import { getTranslations, setRequestLocale } from "next-intl/server";
import { GalleryGrid } from "@/features/content/GalleryGrid";
import { PageIntro } from "@/components/seo/PageIntro";
import { apiGet } from "@/lib/api/client";
import { type GalleryAlbum } from "@/lib/api/types";
import { translatedPageMetadata } from "@/lib/seo";
import { SectionBanner } from "@/features/home/SectionPhoto";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return translatedPageMetadata(locale, "gallery", "/gallery");
}

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("gallery");
  const nav = await getTranslations("nav");
  const albums = (await apiGet<GalleryAlbum[]>("/api/gallery/", locale)) ?? [];

  return (
    <div>
      <PageIntro
        title={t("title")}
        subtitle={t("subtitle")}
        crumbs={[
          { name: nav("home"), path: "/" },
          { name: t("title"), path: "/gallery" },
        ]}
      />
      <SectionBanner page="gallery" sectionKey="gallery" alt={t("title")} />
      <section className="section-cream section-pad">
        <div className="section-shell">
          <GalleryGrid albums={albums} />
        </div>
      </section>
    </div>
  );
}

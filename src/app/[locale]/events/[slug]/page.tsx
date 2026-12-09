import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CoverImage } from "@/components/content/CoverImage";
import { FormattedText } from "@/components/content/FormattedText";
import { FadeIn } from "@/components/motion/FadeIn";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageIntro } from "@/components/seo/PageIntro";
import { Link } from "@/i18n/navigation";
import { apiGet, requireRecord } from "@/lib/api/client";
import { type EventItem } from "@/lib/api/types";
import { formatDate } from "@/lib/format";
import { eventJsonLd, NOINDEX, publicPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const event = await apiGet<EventItem>(`/api/events/${slug}/`, locale);
  if (!event) return NOINDEX;
  return publicPageMetadata({
    title: event.title,
    description: event.description?.slice(0, 160) || event.location,
    path: `/events/${slug}`,
    image: event.image,
  });
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("events");
  const nav = await getTranslations("nav");
  const event = await requireRecord(
    await apiGet<EventItem>(`/api/events/${slug}/`, locale),
    "/api/events/",
    locale,
    `Events API unavailable while loading "${slug}"`,
  );

  return (
    <div>
      <PageIntro
        title={event.title}
        subtitle={t("details")}
        crumbs={[
          { name: nav("home"), path: "/" },
          { name: t("title"), path: "/events" },
          { name: event.title, path: `/events/${slug}` },
        ]}
      />
      {event.start_at ? (
        <JsonLd
          data={eventJsonLd({
            name: event.title,
            description: event.description,
            path: `/events/${slug}`,
            startDate: event.start_at,
            endDate: event.end_at,
            location: event.location,
            image: event.image,
          })}
        />
      ) : null}
      <article className="section-shell py-16">
        <FadeIn>
          <Link href="/events" className="link-gold inline-block">
            ← {t("backToEvents")}
          </Link>
          {event.image ? <CoverImage src={event.image} alt={event.title} /> : null}
          <p className="mt-6 text-sm text-igqs-forest dark:text-igqs-gold">
            {t("when")}: {formatDate(event.start_at, locale, true)}
          </p>
          <p className="mt-1 text-sm text-igqs-muted">
            {t("location")}: {event.location}
          </p>
          <FormattedText text={event.description} className="mt-8 w-full whitespace-pre-line text-lg leading-relaxed" />
        </FadeIn>
      </article>
    </div>
  );
}

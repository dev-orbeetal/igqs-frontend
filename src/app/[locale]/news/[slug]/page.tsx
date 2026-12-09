import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CoverImage } from "@/components/content/CoverImage";
import { FormattedText } from "@/components/content/FormattedText";
import { FadeIn } from "@/components/motion/FadeIn";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageIntro } from "@/components/seo/PageIntro";
import { Link } from "@/i18n/navigation";
import { apiGet, requireRecord } from "@/lib/api/client";
import { type NewsItem } from "@/lib/api/types";
import { formatDate, newsCategoryKey } from "@/lib/format";
import { articleJsonLd, NOINDEX, publicPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = await apiGet<NewsItem>(`/api/news/${slug}/`, locale);
  if (!post) return NOINDEX;
  return publicPageMetadata({
    title: post.title,
    description: post.description?.slice(0, 160),
    path: `/news/${slug}`,
    image: post.image,
    openGraphType: "article",
    publishedTime: post.published_at,
  });
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const post = await requireRecord(
    await apiGet<NewsItem>(`/api/news/${slug}/`, locale),
    "/api/news/",
    locale,
    `News API unavailable while loading "${slug}"`,
  );
  const t = await getTranslations("news");
  const nav = await getTranslations("nav");

  return (
    <div>
      <PageIntro
        title={post.title}
        subtitle={t(newsCategoryKey(post.category))}
        crumbs={[
          { name: nav("home"), path: "/" },
          { name: t("title"), path: "/news" },
          { name: post.title, path: `/news/${slug}` },
        ]}
      />
      <JsonLd
        data={articleJsonLd({
          headline: post.title,
          description: post.description,
          path: `/news/${slug}`,
          datePublished: post.published_at,
          image: post.image,
        })}
      />
      <article className="section-shell py-16">
        <FadeIn>
          <Link href="/news" className="link-gold inline-block">
            ← {t("title")}
          </Link>
          {post.image ? <CoverImage src={post.image} alt={post.title} /> : null}
          <p className="mt-6 text-sm text-igqs-forest dark:text-igqs-gold">{formatDate(post.published_at, locale)}</p>
          <FormattedText text={post.description} className="mt-6 w-full whitespace-pre-line text-lg leading-relaxed" />
        </FadeIn>
      </article>
    </div>
  );
}

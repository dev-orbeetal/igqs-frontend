import Image from "next/image";
import { getLocale } from "next-intl/server";
import { apiGet } from "@/lib/api/client";

export function SectionPhoto({ src, alt }: { src?: string; alt: string }) {
  if (!src) return null;
  return (
    <div className="img-frame relative mb-8 aspect-[21/9] overflow-hidden">
      <Image src={src} alt={alt} fill className="object-cover" sizes="(min-width: 1024px) 1200px, 100vw" />
    </div>
  );
}

/** Banner for a page that is not part of the homepage payload. */
export async function SectionBanner({
  page,
  sectionKey,
  alt,
}: {
  page: string;
  sectionKey: string;
  alt: string;
}) {
  const locale = await getLocale();
  const images = await apiGet<Record<string, string>>(`/api/section-images/?page=${encodeURIComponent(page)}`, locale);
  return <SectionPhoto src={images?.[sectionKey]} alt={alt} />;
}

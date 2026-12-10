import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { LocaleCopy, hasLocaleCopy } from "@/components/content/LocaleCopy";
import { PersonIdentity } from "@/components/content/PersonIdentity";
import { TrilingualText, type LocaleText } from "@/components/content/TrilingualText";
import { FadeIn } from "@/components/motion/FadeIn";
import { PageIntro } from "@/components/seo/PageIntro";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/PageHero";
import { DetailsText } from "@/features/home/DetailsText";
import { SectionPhoto } from "@/features/home/SectionPhoto";
import { apiGet } from "@/lib/api/client";
import { type AboutPayload } from "@/lib/api/types";
import { translatedPageMetadata } from "@/lib/seo";

type Person = AboutPayload["leadership"][number];

const PROSE = "w-full text-lg leading-relaxed text-igqs-muted dark:text-igqs-sand/80";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return translatedPageMetadata(locale, "about", "/about");
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");
  const nav = await getTranslations("nav");
  const tc = await getTranslations("common");
  const data = await apiGet<AboutPayload>("/api/about/", locale);
  if (!data) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <p>{tc("loadError")}</p>
      </div>
    );
  }
  const { about } = data;
  const photos = data.section_images ?? {};
  const ofPanel = (panel: Person["panel"]) => data.leadership.filter((person) => person.panel === panel);
  const chairman = ofPanel("chairman")[0];
  const principal = ofPanel("principal")[0];
  const directors = ofPanel("director");
  const teachers = ofPanel("teacher");
  const advisors = ofPanel("advisor");
  const chairmanMessage = (about.chairman_message || chairman?.bio || "").trim();
  const principalMessage = (about.principal_message || principal?.bio || "").trim();

  return (
    <div>
      <PageIntro
        title={t("title")}
        subtitle={t("subtitle")}
        crumbs={[
          { name: nav("home"), path: "/" },
          { name: t("title"), path: "/about" },
        ]}
      />
      <div className="mx-auto max-w-7xl space-y-20 px-4 py-16 sm:px-6">
        <section className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div>
            <SectionHeading title={t("introduction")} />
            <FadeIn>
              <LocaleCopy text={about.introduction} texts={about.introduction_texts} className={PROSE} />
            </FadeIn>
          </div>
          <FadeIn delay={0.1} variant="right" className="img-frame-offset mb-4 ml-4 sm:ml-5">
            <div className="img-frame aspect-[3/2] shadow-[0_18px_40px_rgb(16_35_28/0.14)]">
              <Image
                src={photos.introduction || "/home/beacon.jpg"}
                alt={t("introduction")}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </FadeIn>
        </section>

        <div className="flex flex-col gap-6">
          <FadeIn className="rounded-3xl bg-igqs-forest p-8 text-igqs-cream">
            <h2 className="font-display text-3xl text-igqs-gold">{t("vision")}</h2>
            <SectionPhoto src={photos.vision} alt={t("vision")} />
            <LocaleCopy
              text={about.vision}
              texts={about.vision_texts}
              className="mt-4 w-full leading-relaxed text-igqs-cream"
            />
          </FadeIn>
          <FadeIn delay={0.08} className="rounded-3xl border border-igqs-gold/25 p-8">
            <h2 className="font-display text-3xl text-igqs-forest dark:text-igqs-gold-soft">
              {t("mission")}
            </h2>
            <SectionPhoto src={photos.mission} alt={t("mission")} />
            <LocaleCopy text={about.mission} texts={about.mission_texts} className="mt-4 w-full leading-relaxed" />
          </FadeIn>
        </div>

        <section>
          <SectionHeading title={t("history")} />
          <SectionPhoto src={photos.history} alt={t("history")} />
          <FadeIn>
            <LocaleCopy text={about.history} texts={about.history_texts} className={PROSE} />
          </FadeIn>
        </section>

        <section>
          <SectionHeading title={t("quranic")} />
          <SectionPhoto src={photos.quranic} alt={t("quranic")} />
          <FadeIn>
            <LocaleCopy text={about.quranic_approach} texts={about.quranic_approach_texts} className={PROSE} />
          </FadeIn>
        </section>

        <section>
          <SectionHeading title={t("chairAndPrincipal")} />
          <div className="flex flex-col gap-6">
            <FeaturedPerson person={chairman} message={chairmanMessage} texts={about.chairman_message_texts} />
            <FeaturedPerson person={principal} message={principalMessage} texts={about.principal_message_texts} />
          </div>
        </section>

        {directors.length > 0 && (
          <PeoplePanel title={t("directors")} people={directors} empty={t("emptyDirectors")} />
        )}
        <PeoplePanel title={t("teachers")} people={teachers} empty={t("emptyTeachers")} />
        <PeoplePanel title={t("advisors")} people={advisors} empty={t("emptyAdvisors")} stacked />

        <section>
          <SectionHeading title={t("facilities")} />
          {data.facilities.length === 0 && (
            <EmptyState>{t("emptyFacilities")}</EmptyState>
          )}
          <div className="grid gap-6 md:grid-cols-2">
            {data.facilities.map((item, index) => (
              <FadeIn key={item.id} delay={index * 0.08} className="group hover-lift grid overflow-hidden rounded-3xl border border-igqs-gold/20 bg-white md:grid-cols-2 night-card">
                <div className="img-frame min-h-44 rounded-none border-y-0 border-l-0">
                  {item.image_url && (
                    <Image
                      src={item.image_url}
                      alt={item.title}
                      fill
                      sizes="(min-width: 768px) 25vw, 100vw"
                      className="img-zoom object-cover"
                    />
                  )}
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl">{item.title}</h3>
                  <DetailsText text={item.description} className="mt-2 text-sm leading-relaxed text-igqs-muted" />
                </div>
              </FadeIn>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function FeaturedPerson({
  person,
  message,
  texts,
}: {
  person?: Person;
  message: string;
  texts?: LocaleText;
}) {
  if (!person && !message) return null;
  return (
    <FadeIn className="rounded-3xl border border-igqs-gold/25 bg-igqs-sand/40 p-6 sm:p-8 dark:bg-white/5">
      {person ? (
        <PersonIdentity
          photo={person.photo_url}
          photoAlt={person.name}
          name={person.name}
          designation={person.role}
        />
      ) : null}
      {hasLocaleCopy(texts) ? (
        <TrilingualText
          texts={texts}
          quote
          className={`${person ? "mt-5" : ""} principal-quote w-full text-base leading-relaxed text-igqs-forest dark:text-igqs-gold-soft`}
        />
      ) : message ? (
        <DetailsText
          text={message}
          toggle="more"
          lines={6}
          quote
          className={`${person ? "mt-5" : ""} principal-quote w-full text-base leading-relaxed text-igqs-forest dark:text-igqs-gold-soft`}
        />
      ) : null}
    </FadeIn>
  );
}

function PeoplePanel({
  title,
  people,
  empty,
  stacked = false,
}: {
  title: string;
  people: Person[];
  empty: string;
  stacked?: boolean;
}) {
  return (
    <section>
      <SectionHeading title={title} />
      {people.length === 0 ? (
        <EmptyState>{empty}</EmptyState>
      ) : (
        <div className={stacked ? "flex flex-col gap-6" : "grid gap-6 md:grid-cols-3"}>
          {people.map((person, index) => (
            <FadeIn key={person.id} delay={index * 0.08} className="hover-lift rounded-3xl border border-igqs-gold/20 bg-white p-5 night-card">
              <PersonIdentity photo={person.photo_url} photoAlt={person.name} name={person.name} designation={person.role} />
              {person.bio_texts?.ar.trim() ? (
                <TrilingualText
                  texts={person.bio_texts}
                  className="mt-4 text-sm leading-relaxed text-igqs-muted"
                />
              ) : person.bio ? (
                <DetailsText text={person.bio} className="mt-4 whitespace-pre-line text-sm leading-relaxed text-igqs-muted" />
              ) : null}
            </FadeIn>
          ))}
        </div>
      )}
    </section>
  );
}

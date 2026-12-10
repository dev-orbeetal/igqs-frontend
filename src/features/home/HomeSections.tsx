import { getLocale, getTranslations } from "next-intl/server";
import { Compass, Eye } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { LocaleCopy, hasLocaleCopy } from "@/components/content/LocaleCopy";
import { PersonIdentity } from "@/components/content/PersonIdentity";
import { TrilingualText, type LocaleText } from "@/components/content/TrilingualText";
import { AdmissionNotes, DetailsText, Disclosure } from "@/features/home/DetailsText";
import { HOME_PROSE } from "@/features/home/prose";
import { FadeIn } from "@/components/motion/FadeIn";
import { SectionPhoto } from "@/features/home/SectionPhoto";
import { ArchCorner } from "@/components/ui/Ornaments";
import { SectionHeading } from "@/components/ui/PageHero";
import { Link } from "@/i18n/navigation";
import type { AdmissionFeeInfo, FeeSchedule, PaymentMethodInfo } from "@/lib/api/types";
import { isNoteLabel } from "@/lib/prose";

export function HomeBand({
  id,
  title,
  tone = "cream",
  align = "left",
  image,
  children,
}: {
  id: string;
  title: string;
  tone?: "cream" | "white";
  align?: "left" | "center";
  image?: string;
  children: ReactNode;
}) {
  const surface = tone === "white" ? "section-white" : "section-cream";
  return (
    <section id={id} className={`${surface} section-pad scroll-mt-28`}>
      <div className="section-shell">
        <SectionHeading title={title} align={align} />
        <SectionPhoto src={image} alt={title} />
        <FadeIn delay={0.05}>{children}</FadeIn>
      </div>
    </section>
  );
}

export function Prose({ children, texts }: { children?: string; texts?: LocaleText }) {
  return <LocaleCopy text={children ?? ""} texts={texts} className={HOME_PROSE} />;
}

export function SplitCopy({
  id,
  title,
  body,
  texts,
  image,
  imageAlt,
}: {
  id: string;
  title: string;
  body: string;
  texts?: LocaleText;
  image?: string;
  imageAlt: string;
}) {
  return (
    <section id={id} className="section-white section-pad scroll-mt-28">
      <div className={`section-shell grid items-center gap-10 ${image ? "lg:grid-cols-2 lg:gap-14" : ""}`}>
        <div>
          <SectionHeading title={title} />
          <FadeIn variant="left">
            <LocaleCopy text={body} texts={texts} className={HOME_PROSE} />
          </FadeIn>
        </div>
        {image ? (
          <FadeIn delay={0.1} variant="right" className="img-frame-offset ml-4 mb-4 sm:ml-5">
            <div className="img-frame aspect-[3/2] shadow-[0_18px_40px_rgb(16_35_28/0.14)]">
              <Image
                src={image}
                alt={imageAlt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="parallax-soft object-cover"
              />
            </div>
          </FadeIn>
        ) : null}
      </div>
    </section>
  );
}

type Speaker = {
  label: string;
  name?: string;
  title?: string;
  message?: string;
  texts?: LocaleText;
  photo?: string;
};

export function LeaderMessages({
  id,
  heading,
  people,
}: {
  id: string;
  heading: string;
  people: Speaker[];
}) {
  const shown = people.filter((person) => person.message || person.name || person.photo);
  if (!shown.length) return null;

  return (
    <section id={id} className="section-cream section-pad scroll-mt-28">
      <div className="section-shell">
        <SectionHeading title={heading} align="center" />
        <div className="flex w-full flex-col gap-6">
          {shown.map((person) => (
            <FadeIn key={person.label}>
              <article className="surface-card overflow-hidden border-t-4 border-t-igqs-gold bg-white p-5 sm:p-6 dark:bg-[#12352b]">
                <PersonIdentity
                  photo={person.photo}
                  photoAlt={person.name || person.label}
                  name={person.name}
                  designation={person.title}
                  kicker={person.label}
                />
                {hasLocaleCopy(person.texts) ? (
                  <TrilingualText
                    texts={person.texts!}
                    quote
                    className="principal-quote mt-4 text-base leading-relaxed text-igqs-green dark:text-igqs-gold-soft"
                  />
                ) : person.message ? (
                  <DetailsText
                    text={person.message}
                    toggle="more"
                    lines={6}
                    quote
                    className="principal-quote mt-4 whitespace-pre-line text-base leading-relaxed text-igqs-green dark:text-igqs-gold-soft"
                  />
                ) : null}
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export function VisionMission({
  visionTitle,
  vision,
  visionTexts,
  missionTitle,
  mission,
  missionTexts,
  visionImage,
  missionImage,
}: {
  visionTitle: string;
  vision: string;
  visionTexts?: LocaleText;
  missionTitle: string;
  mission: string;
  missionTexts?: LocaleText;
  visionImage?: string;
  missionImage?: string;
}) {
  return (
    <section className="section-cream section-pad scroll-mt-28">
      <div className="section-shell">
        <div className="paired-frame overflow-hidden rounded-[2rem] border border-igqs-gold/30 bg-white shadow-[0_24px_60px_-36px_rgba(15,61,46,0.55)]">
          <div className="flex flex-col">
            {vision ? (
              <FadeIn id="vision" className="vision-panel relative bg-igqs-forest px-7 py-10 text-igqs-cream sm:px-10 sm:py-14">
                <ArchCorner id="vision-arch" side="right" fit="corner" className="opacity-70" />
                <div className="relative">
                  <span className="inline-flex size-12 items-center justify-center rounded-2xl border border-igqs-gold/50 bg-igqs-gold/15 text-igqs-gold">
                    <Eye className="size-5" strokeWidth={1.5} />
                  </span>
                  <p className="mt-6 text-xs font-semibold tracking-[0.28em] text-igqs-gold uppercase">01</p>
                  <h2 className="heading-strong mt-2 text-[2rem] leading-tight text-white md:text-[2.6rem]">{visionTitle}</h2>
                  <SectionPhoto src={visionImage} alt={visionTitle} />
                  <span className="mt-4 block h-px w-16 bg-igqs-gold" aria-hidden />
                  <LocaleCopy
                    text={vision}
                    texts={visionTexts}
                    className="mt-5 w-full text-base leading-relaxed text-igqs-cream/90"
                  />
                </div>
              </FadeIn>
            ) : null}
            {mission ? (
              <FadeIn id="mission" className="mission-panel relative bg-igqs-sand/50 px-7 py-10 sm:px-10 sm:py-14">
                <div className="relative">
                  <span className="inline-flex size-12 items-center justify-center rounded-2xl border border-igqs-gold/40 bg-white text-igqs-forest dark:bg-[#3a3124] dark:text-igqs-gold">
                    <Compass className="size-5" strokeWidth={1.5} />
                  </span>
                  <p className="mt-6 text-xs font-semibold tracking-[0.28em] text-igqs-gold uppercase">02</p>
                  <h2 className="heading-strong mt-2 text-[2rem] leading-tight text-igqs-forest md:text-[2.6rem] dark:text-igqs-gold-soft">
                    {missionTitle}
                  </h2>
                  <SectionPhoto src={missionImage} alt={missionTitle} />
                  <span className="mt-4 block h-px w-16 bg-igqs-gold" aria-hidden />
                  <LocaleCopy
                    text={mission}
                    texts={missionTexts}
                    className="mt-5 w-full text-base leading-relaxed text-igqs-ink/90 dark:text-igqs-sand/90"
                  />
                </div>
              </FadeIn>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FacilityGrid({
  items,
}: {
  items: { id: number; title: string; description: string; image_url: string }[];
}) {
  if (!items.length) return null;
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {items.map((item, index) => (
        <FadeIn key={item.id} delay={index * 0.06}>
          <article className="surface-card grid overflow-hidden bg-white md:grid-cols-2 dark:bg-[#12352b]">
            {item.image_url ? (
              <div className="img-frame min-h-40 rounded-none border-y-0 border-l-0">
                <Image src={item.image_url} alt={item.title} fill sizes="(min-width: 768px) 25vw, 100vw" className="object-cover" />
              </div>
            ) : null}
            <div className="p-5">
              <h3 className="heading-strong text-[1.35rem] leading-snug text-igqs-green dark:text-igqs-gold-soft">
                {item.title}
              </h3>
              {item.description ? (
                <DetailsText
                  text={item.description}
                  className="mt-2 whitespace-pre-line text-sm leading-relaxed text-igqs-muted"
                />
              ) : null}
            </div>
          </article>
        </FadeIn>
      ))}
    </div>
  );
}

export function ProcedureList({
  steps,
  applyHref,
  applyLabel,
}: {
  steps: string[];
  applyHref: string;
  applyLabel: string;
}) {
  return (
    <div>
      <ol className="w-full space-y-3">
        {steps.map((step, index) => (
          <li
            key={step}
            className="night-card reveal flex gap-3 rounded-2xl border border-igqs-gold/25 bg-white px-4 py-3 text-sm leading-relaxed sm:text-base"
            suppressHydrationWarning
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-igqs-gold text-sm text-igqs-ink">
              {index + 1}
            </span>
            <span dir="auto">{step}</span>
          </li>
        ))}
      </ol>
      <Link href={applyHref} className="btn-green btn-shine btn-sparkle mt-7 inline-flex">
        {applyLabel}
      </Link>
    </div>
  );
}

function formatFee(amount: number | null, locale: string) {
  if (amount == null) return "—";
  return new Intl.NumberFormat(locale === "bn" ? "bn-BD" : "en-BD").format(amount);
}

async function FeeScheduleTables({ schedules }: { schedules: FeeSchedule[] }) {
  const t = await getTranslations("home");
  const shown = await getLocale();
  return (
    <div className="space-y-10">
      {schedules.map((schedule) => {
        const showHifz = schedule.classes.some((item) => item.hifz != null);
        return (
          <section key={schedule.track} className="space-y-6">
            <h3 className="font-display text-2xl text-igqs-forest dark:text-igqs-gold-soft">{schedule.title}</h3>
            <FeeGrid
              title={t("feeAdmissionSession")}
              columns={schedule.classes.map((item) => item.name)}
              rows={[
                { label: t("feeAdmissionOnce"), values: schedule.classes.map((item) => item.admission) },
                { label: t("feeSessionAnnual"), values: schedule.classes.map((item) => item.session) },
                {
                  label: t("feeTotal"),
                  values: schedule.classes.map((item) => item.admission + item.session),
                },
              ]}
              locale={shown}
            />
            <FeeGrid
              title={t("feeMonthly")}
              columns={schedule.classes.map((item) => item.name)}
              rows={[
                { label: t("feeMonthlyRow"), values: schedule.classes.map((item) => item.monthly) },
                ...(showHifz
                  ? [{ label: t("feeHifz"), values: schedule.classes.map((item) => item.hifz) }]
                  : []),
              ]}
              locale={shown}
            />
          </section>
        );
      })}
    </div>
  );
}

function FeeGrid({
  title,
  columns,
  rows,
  locale,
}: {
  title: string;
  columns: string[];
  rows: { label: string; values: (number | null)[] }[];
  locale: string;
}) {
  const t = { details: locale === "bn" ? "বিবরণ" : "Details" };
  return (
    <div>
      <h4 className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-igqs-forest dark:text-igqs-gold">
        {title}
      </h4>
      <div className="overflow-x-auto rounded-2xl border border-igqs-gold/25">
        <table className="w-full min-w-[720px] border-collapse text-sm">
          <thead className="bg-igqs-forest text-igqs-cream">
            <tr>
              <th className="px-3 py-3 text-left font-medium">{t.details}</th>
              {columns.map((column) => (
                <th key={column} className="px-3 py-3 text-right font-medium">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-t border-igqs-gold/15 odd:bg-white even:bg-igqs-sand/40 dark:odd:bg-transparent dark:even:bg-white/5">
                <th className="px-3 py-3 text-left font-medium">{row.label}</th>
                {row.values.map((value, index) => (
                  <td key={`${row.label}-${columns[index]}`} className="px-3 py-3 text-right tabular-nums">
                    {formatFee(value, locale)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function FeeTable({
  fees,
  allClassesLabel,
}: {
  fees: AdmissionFeeInfo[];
  allClassesLabel: string;
}) {
  if (!fees.length) return null;
  return (
    <ul className="surface-card divide-y divide-igqs-gold/15 overflow-hidden bg-white dark:bg-[#12352b]">
      {fees.map((fee) => (
        <li
          key={`${fee.grade_slug ?? "default"}-${fee.label}`}
          className="flex flex-wrap items-baseline justify-between gap-3 px-5 py-4"
        >
          <div>
            <p className="font-medium">{fee.grade_name || allClassesLabel}</p>
            <p className="text-sm text-igqs-muted">{fee.label}</p>
          </div>
          <p className="heading-strong text-[1.45rem] text-igqs-green dark:text-igqs-gold-soft">{fee.display}</p>
        </li>
      ))}
    </ul>
  );
}

function PaymentFacts({ method }: { method: PaymentMethodInfo }) {
  const rows = method.details ?? [];
  const notes = rows.filter((detail) => isNoteLabel(detail.label));
  const facts = rows.filter((detail) => !isNoteLabel(detail.label));
  return (
    <div className="mt-3 space-y-2">
      {facts.map((detail, index) => (
        <p key={`${detail.label}-${index}`} className="text-sm leading-relaxed text-igqs-muted">
          {detail.label ? <span className="text-igqs-gold">{detail.label}: </span> : null}
          <span className="whitespace-pre-wrap">{detail.value}</span>
        </p>
      ))}
      {notes.length > 0 ? (
        <Disclosure>
          <div className="space-y-2">
            {notes.map((detail, index) => (
              <p key={`${detail.label}-${index}`} className="text-sm leading-relaxed text-igqs-muted whitespace-pre-wrap">
                {detail.value}
              </p>
            ))}
          </div>
        </Disclosure>
      ) : null}
    </div>
  );
}

export async function AdmissionGuide({
  announcement,
  announcementIsRules,
  proceduresNote,
  proceduresAreRules,
  steps,
  methods,
  fees,
  schedules = [],
}: {
  announcement: string;
  announcementIsRules: boolean;
  proceduresNote: string;
  proceduresAreRules: boolean;
  steps: string[];
  methods: PaymentMethodInfo[];
  fees: AdmissionFeeInfo[];
  schedules?: FeeSchedule[];
}) {
  const t = await getTranslations("home");
  const common = await getTranslations("common");
  return (
    <>
      <HomeBand id="procedures" title={t("procedures")} tone="cream">
        {announcement ? (
          announcementIsRules ? <AdmissionNotes text={announcement} /> : <Prose>{announcement}</Prose>
        ) : null}
        {proceduresNote ? (
          <div className={announcement ? "mt-4" : ""}>
            {proceduresAreRules ? <AdmissionNotes text={proceduresNote} /> : <Prose>{proceduresNote}</Prose>}
          </div>
        ) : null}
        <div className={announcement || proceduresNote ? "mt-6" : ""}>
          <ProcedureList steps={steps} applyHref="/admission/apply" applyLabel={common("applyNow")} />
        </div>
      </HomeBand>
      <HomeBand id="instructions" title={t("admissionInstructions")} tone="white">
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="surface-card bg-white p-5 sm:p-6 dark:bg-[#12352b]">
            <h3 className="heading-strong text-2xl text-igqs-green dark:text-igqs-gold-soft">{t("admissionTest")}</h3>
            <p className="mt-2 text-sm leading-relaxed text-igqs-muted">{t("admissionSubjects")}</p>
            <ul className="mt-4 space-y-3">
              {(["admissionTest1", "admissionTest2", "admissionTest3"] as const).map((key) => (
                <li key={key} className="flex gap-2.5 text-sm leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-igqs-gold" aria-hidden />
                  <span>{t(key)}</span>
                </li>
              ))}
            </ul>
          </article>
          <article className="surface-card bg-white p-5 sm:p-6 dark:bg-[#12352b]">
            <h3 className="heading-strong text-2xl text-igqs-green dark:text-igqs-gold-soft">{t("admissionRequirements")}</h3>
            <p className="mt-2 text-sm leading-relaxed text-igqs-muted">{t("admissionRequirementsLead")}</p>
            <ul className="mt-4 space-y-3">
              {(["admissionDoc1", "admissionDoc2", "admissionDoc3", "admissionDoc4", "admissionDoc5"] as const).map((key) => (
                <li key={key} className="flex gap-2.5 text-sm leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-igqs-gold" aria-hidden />
                  <span>{t(key)}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </HomeBand>
      {schedules.length > 0 || fees.length > 0 ? (
        <HomeBand id="fees" title={t("fees")} tone="white">
          <Prose>{schedules.length > 0 ? t("feeScheduleIntro") : t("feesIntro")}</Prose>
          <div className="mt-6">
            {schedules.length > 0 ? (
              <FeeScheduleTables schedules={schedules} />
            ) : (
              <FeeTable fees={fees} allClassesLabel={t("feesAllClasses")} />
            )}
          </div>
        </HomeBand>
      ) : null}
      {methods.length > 0 ? (
        <HomeBand id="payments" title={t("payments")} tone="cream">
          <PaymentGrid methods={methods} />
        </HomeBand>
      ) : null}
    </>
  );
}

export function PaymentGrid({ methods }: { methods: PaymentMethodInfo[] }) {
  if (!methods.length) return null;
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {methods.map((method) => (
        <article key={method.code} className="surface-card bg-white p-5 dark:bg-[#12352b]">
          <h3 className="heading-strong text-[1.4rem] text-igqs-green dark:text-igqs-gold-soft">{method.name}</h3>
          <PaymentFacts method={method} />
        </article>
      ))}
    </div>
  );
}

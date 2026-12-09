import Image from "next/image";

export function PersonIdentity({
  photo,
  photoAlt,
  name,
  designation,
  kicker,
}: {
  photo?: string;
  photoAlt: string;
  name?: string;
  designation?: string;
  kicker?: string;
}) {
  if (!photo && !name && !designation && !kicker) return null;
  return (
    <div className="flex items-start gap-3.5">
      {photo ? (
        <div className="relative h-28 w-[4.75rem] shrink-0 overflow-hidden rounded-xl sm:h-36 sm:w-24">
          <Image src={photo} alt={photoAlt} fill sizes="96px" className="object-cover object-top" />
        </div>
      ) : null}
      <div className="min-w-0 flex-1 pt-0.5">
        {kicker ? <p className="eyebrow">{kicker}</p> : null}
        {name ? (
          <p className={`font-display text-xl leading-tight text-igqs-green dark:text-igqs-gold-soft ${kicker ? "mt-1.5" : ""}`}>
            {name}
          </p>
        ) : null}
        {designation ? (
          <p className="mt-1 whitespace-pre-line text-sm leading-snug text-igqs-muted">{designation}</p>
        ) : null}
      </div>
    </div>
  );
}

import Image from "next/image";

export function CoverImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="img-frame mt-6 mb-8 h-80 rounded-3xl">
      <Image src={src} alt={alt} fill sizes="(min-width: 768px) 48rem, 100vw" className="object-cover" />
    </div>
  );
}

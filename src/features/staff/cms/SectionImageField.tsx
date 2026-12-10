"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import type { CmsField } from "@/lib/cms/types";
import { requestBody } from "@/lib/cms/payload";
import { staffRequest } from "@/lib/staff/client";
import { CmsControl } from "./CmsControl";
import { isUnauthorized } from "./hooks";

const FIELD: CmsField = {
  type: "image",
  name: "image_url",
  fileName: "image",
  label: "sectionImage",
  hint: "sectionImageHint",
};

type Row = { id: number; image_src?: string };

/** Upload, replace, or remove the photo for one public section. Saves on its own. */
export function SectionImageField({
  page,
  sectionKey,
  label,
}: {
  page: string;
  sectionKey: string;
  label?: string;
}) {
  const t = useTranslations("cms");
  const router = useRouter();
  const [id, setId] = useState<number | null>(null);
  const [values, setValues] = useState<Record<string, unknown>>({ image_url: "" });
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    staffRequest<Row[]>(`/api/staff/section-images/?page=${encodeURIComponent(page)}&key=${encodeURIComponent(sectionKey)}`)
      .then((rows) => {
        if (!active) return;
        const row = rows[0];
        if (!row) return;
        setId(row.id);
        setValues({ image_url: row.image_src || "", image: "" });
      })
      .catch((err) => {
        if (isUnauthorized(err)) router.replace("/login");
      });
    return () => {
      active = false;
    };
  }, [page, sectionKey, router]);

  async function persist(next: Record<string, unknown>) {
    setValues(next);
    setStatus(t("saving"));
    setError("");
    try {
      const saved = await staffRequest<Row>(id ? `/api/staff/section-images/${id}/` : "/api/staff/section-images/", {
        method: id ? "PATCH" : "POST",
        body: requestBody([FIELD], { ...next, page, key: sectionKey }),
      });
      setId(saved.id);
      setValues({ image_url: saved.image_src || "", image: "", clear_image: false });
      setStatus(t("saved"));
    } catch (err) {
      if (isUnauthorized(err)) {
        router.replace("/login");
        return;
      }
      setStatus("");
      setError(t("fixHighlighted"));
    }
  }

  return (
    <div>
      {label ? <p className="mb-2 text-sm font-semibold text-igqs-forest dark:text-igqs-gold-soft">{label}</p> : null}
      <CmsControl
        field={FIELD}
        values={values}
        onChange={(next) => {
          void persist(next);
        }}
        errors={{}}
        englishLabel=""
        bengaliLabel=""
      />
      {status ? <p className="mt-2 text-xs text-igqs-muted">{status}</p> : null}
      {error ? <p className="mt-2 text-xs text-red-700 dark:text-red-300">{error}</p> : null}
    </div>
  );
}

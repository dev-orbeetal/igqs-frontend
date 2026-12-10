"use client";

import { useTranslations } from "next-intl";
import { contactFields } from "@/lib/cms/fields";
import { SectionNav } from "./CmsFields";
import { Card } from "./CmsChrome";
import { MessagesManager } from "./MessagesManager";
import { SectionImageField } from "./SectionImageField";
import { SingletonBlock } from "./SingletonBlock";

export function ContactEditor({ panel }: { panel?: "messages" }) {
  const t = useTranslations("cms");
  const current = panel ?? "contact";
  const sections = [
    { id: "contact", label: t("contact"), href: "/content/contact" },
    { id: "messages", label: t("messages"), href: "/content/contact/messages" },
  ];
  return (
    <div>
      <SectionNav sections={sections} />
      {current === "messages" ? (
        <MessagesManager />
      ) : (
        <div className="space-y-6">
          <SectionImageField page="contact" sectionKey="contact" label={t("contact")} />
          <Card title={t("contact")}>
            <SingletonBlock path="/api/staff/site/" fields={contactFields} />
          </Card>
        </div>
      )}
    </div>
  );
}

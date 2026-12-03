import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { getUpcomingEvents } from "@/lib/events";
import { breadcrumbSchema, itemListSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";

const url = `${SITE.url}/agenda`;

const title = "Agenda de shows de rock em Curitiba | Clay Highway Bar";
const description =
  "Agenda completa do Clay Highway Bar: shows de rock, tributos e festas toda sexta, sábado e domingo na Linha Verde, Curitiba. Ingressos e Nome na Lista.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/agenda" },
  openGraph: {
    title,
    description,
    url,
    type: "website",
    images: [{ url: SITE.ogImage, alt: "Agenda de shows do Clay Highway Bar" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [SITE.ogImage],
  },
};

export default function AgendaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const upcoming = getUpcomingEvents();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Início", url: SITE.url },
          { name: "Agenda de shows", url },
        ])}
      />
      {upcoming.length > 0 && (
        <JsonLd
          data={itemListSchema(
            upcoming.map((e) => ({
              name: e.title,
              url: `${SITE.url}/evento/${e.id}`,
            })),
          )}
        />
      )}
      {children}
    </>
  );
}

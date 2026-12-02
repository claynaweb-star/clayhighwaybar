import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { ContentBody } from "@/components/ContentBody";
import { CURITIBA_PAGE, stripInline } from "@/lib/blog";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";

const page = CURITIBA_PAGE;
const url = `${SITE.url}${page.slug}`;

export const metadata: Metadata = {
  title: { absolute: page.title },
  description: page.description,
  keywords: page.keywords,
  alternates: { canonical: page.slug },
  openGraph: {
    title: page.title,
    description: page.description,
    url,
    type: "article",
    images: [{ url: SITE.ogImage, alt: page.h1 }],
  },
  twitter: {
    card: "summary_large_image",
    title: page.title,
    description: page.description,
    images: [SITE.ogImage],
  },
};

export default function CuritibaCidadeDoRockPage() {
  const faq = page.blocks.find((b) => b.type === "faq");

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Início", url: SITE.url },
          { name: page.h1, url },
        ])}
      />
      {faq && faq.type === "faq" && (
        <JsonLd
          data={faqSchema(
            faq.items.map((it) => ({ q: it.q, a: stripInline(it.a) })),
          )}
        />
      )}

      <section className="mx-auto max-w-3xl px-5 py-16">
        <p className="text-sm font-semibold tracking-widest text-accent">
          CURITIBA CIDADE DO ROCK
        </p>
        <h1 className="font-display mt-3 text-4xl leading-tight text-white sm:text-6xl">
          {page.h1}
        </h1>

        <ContentBody blocks={page.blocks} />

        <div className="mt-12 flex flex-wrap gap-3">
          <Link
            href="/agenda"
            className="glow-accent rounded-lg bg-accent px-6 py-3 font-semibold text-ink transition-colors hover:bg-accent-strong"
          >
            Ver agenda de shows
          </Link>
          <Link
            href="/blog"
            className="rounded-lg border border-border px-6 py-3 font-semibold text-fog transition-colors hover:border-accent hover:text-accent"
          >
            Ler o blog
          </Link>
        </div>
      </section>
    </>
  );
}

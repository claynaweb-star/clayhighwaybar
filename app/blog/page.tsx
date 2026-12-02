import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { BLOG_POSTS } from "@/lib/blog";
import { breadcrumbSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";

const url = `${SITE.url}/blog`;
const DESCRICAO =
  "Guias e dicas sobre rock ao vivo em Curitiba: onde ouvir, festas flashback, bandas cover, shows de graça no domingo e o melhor da noite na cidade.";

export const metadata: Metadata = {
  title: { absolute: "Blog do Clay Highway Bar, rock ao vivo em Curitiba" },
  description: DESCRICAO,
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Blog do Clay Highway Bar",
    description: DESCRICAO,
    url,
    images: [{ url: SITE.ogImage, alt: "Blog do Clay Highway Bar" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog do Clay Highway Bar",
    description: DESCRICAO,
    images: [SITE.ogImage],
  },
};

export default function BlogPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Início", url: SITE.url },
          { name: "Blog", url },
        ])}
      />

      <section className="mx-auto max-w-3xl px-5 py-16">
        <p className="text-sm font-semibold tracking-widest text-accent">
          BLOG
        </p>
        <h1 className="font-display mt-3 text-4xl leading-tight text-white sm:text-6xl">
          Blog do Clay
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-fog">
          Guias e dicas para curtir rock ao vivo em Curitiba, do fim de semana na
          cidade às noites no Clay Highway Bar.
        </p>

        <ul className="mt-10 space-y-4">
          {BLOG_POSTS.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group block rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent"
              >
                <h2 className="font-display text-2xl text-white transition-colors group-hover:text-accent">
                  {post.h1}
                </h2>
                <p className="mt-2 text-muted">{post.description}</p>
                <span className="mt-3 inline-block text-sm font-semibold text-accent">
                  Ler artigo →
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <Link
            href="/curitiba-cidade-do-rock"
            className="text-sm font-semibold text-accent hover:underline"
          >
            Curitiba, a cidade mais rock do Brasil →
          </Link>
        </div>
      </section>
    </>
  );
}

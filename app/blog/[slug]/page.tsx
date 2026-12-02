import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ContentBody } from "@/components/ContentBody";
import { BLOG_POSTS, getPostBySlug, stripInline } from "@/lib/blog";
import { articleSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Post não encontrado, Clay Highway Bar" };

  const url = `${SITE.url}/blog/${post.slug}`;
  return {
    title: { absolute: post.title },
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      type: "article",
      images: [{ url: SITE.ogImage, alt: post.h1 }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [SITE.ogImage],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const url = `${SITE.url}/blog/${post.slug}`;
  const faq = post.blocks.find((b) => b.type === "faq");

  return (
    <>
      <JsonLd
        data={articleSchema({
          title: post.title,
          description: post.description,
          url,
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Início", url: SITE.url },
          { name: "Blog", url: `${SITE.url}/blog` },
          { name: post.h1, url },
        ])}
      />
      {faq && faq.type === "faq" && (
        <JsonLd
          data={faqSchema(
            faq.items.map((it) => ({ q: it.q, a: stripInline(it.a) })),
          )}
        />
      )}

      <article className="mx-auto max-w-3xl px-5 py-16">
        <p className="text-sm font-semibold tracking-widest text-accent">
          BLOG
        </p>
        <h1 className="font-display mt-3 text-4xl leading-tight text-white sm:text-5xl">
          {post.h1}
        </h1>

        <ContentBody blocks={post.blocks} />

        <div className="mt-12 border-t border-border pt-6">
          <Link
            href="/blog"
            className="text-sm font-semibold text-accent hover:underline"
          >
            ← Voltar para o blog
          </Link>
        </div>
      </article>
    </>
  );
}

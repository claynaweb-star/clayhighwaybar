import type { Metadata } from "next";
import Link from "next/link";
import { SITE, ogImageForBanner } from "@/lib/site";
import { events } from "@/lib/events";
import { diasAbertos, valorNormal } from "@/lib/nome-na-lista";
import { NomeNaListaForm } from "./NomeNaListaForm";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

const url = `${SITE.url}/nome-na-lista`;

/** Perguntas frequentes da promoção (também viram schema FAQPage). */
const NOME_NA_LISTA_FAQ = [
  {
    q: "Como colocar o nome na lista?",
    a: "Escolha a data do show nesta página, preencha seu nome e WhatsApp e confirme. Pronto: seu nome entra na lista daquela noite no Clay Highway Bar.",
  },
  {
    q: "Até que horas vale o valor promocional?",
    a: "O valor da lista vale para quem chega até as 21h. Depois desse horário, a entrada passa a ser a do valor normal da bilheteria.",
  },
  {
    q: "Quanto custa?",
    a: "O valor promocional muda conforme a data e aparece ao escolher o show no cadastro. É sempre menor que a entrada normal da noite.",
  },
];

// Imagem usada nas datas que não têm evento cadastrado.
const IMAGEM_SEM_EVENTO = "/nome-na-lista-destaque.jpg";

const ARTE_ALT =
  "Promoção Nome na Lista do Clay Highway Bar, ingresso com valor promocional chegando até as 21h";

export const metadata: Metadata = {
  // `absolute` evita o nome duplicado do template do layout ("%s · Clay Highway Bar").
  title: { absolute: "Nome na Lista | Clay Highway Bar" },
  description:
    "Coloque seu nome na lista do Clay Highway Bar e pague valor promocional chegando até as 21h. Bar de rock em Curitiba, na Linha Verde.",
  alternates: { canonical: "/nome-na-lista" },
  openGraph: {
    title: "Nome na Lista · Clay Highway Bar",
    description:
      "Coloque seu nome na lista do Clay Highway Bar e pague valor promocional chegando até as 21h. Bar de rock em Curitiba, na Linha Verde.",
    url: `${SITE.url}/nome-na-lista`,
    images: [
      { url: "/nome-na-lista-arte-v2.jpg", width: 1200, height: 675, alt: ARTE_ALT },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nome na Lista · Clay Highway Bar",
    description:
      "Coloque seu nome na lista do Clay Highway Bar e pague valor promocional chegando até as 21h. Bar de rock em Curitiba, na Linha Verde.",
    images: ["/nome-na-lista-arte-v2.jpg"],
  },
};

export const dynamic = "force-dynamic";

export default function NomeNaListaPage() {
  // Datas abertas, enriquecidas com preço, valor normal, arte e nome do evento.
  // Datas com evento usam a arte do evento; as sem evento usam a imagem padrão.
  const dias = diasAbertos().map((d) => {
    const ev = events.find((e) => e.date === d.data);
    return {
      data: d.data,
      preco: d.preco,
      valorNormal: valorNormal(d.preco),
      banner: ev?.banner ? ogImageForBanner(ev.banner) : IMAGEM_SEM_EVENTO,
      titulo: ev?.title ?? d.titulo,
    };
  });

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Início", url: SITE.url },
          { name: "Nome na Lista", url },
        ])}
      />
      <JsonLd data={faqSchema(NOME_NA_LISTA_FAQ)} />

      <section className="mx-auto max-w-5xl px-5 py-14">
      {/* Logo da promoção no topo, tamanho moderado */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/nome-na-lista-logo.webp"
        alt="Logo da promocao Nome na Lista do Clay Highway Bar"
        width={640}
        height={360}
        loading="eager"
        className="mb-6 h-auto w-44 sm:w-52"
      />

      <header className="pb-2">
        <p className="text-sm font-semibold tracking-widest text-accent">
          NOME NA LISTA
        </p>
        <h1 className="font-display mt-2 text-4xl text-white sm:text-5xl">
          Entre na lista VIP do Clay!
        </h1>
      </header>

      <div className="mt-6 grid gap-8 md:grid-cols-[1fr_minmax(0,420px)] md:items-start">
        {/* Texto no computador à esquerda; a arte à direita. */}
        <div className="md:order-1">
          <p className="text-fog">
            Garanta o valor promocional da noite: escolha uma data, entre na Nome
            na Lista e chegue até as 21h. Depois desse horário, vale o valor
            normal da noite.
          </p>
        </div>
        <div className="md:order-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/nome-na-lista-arte-v2.webp"
            alt={ARTE_ALT}
            width={1280}
            height={720}
            fetchPriority="high"
            loading="eager"
            decoding="async"
            className="aspect-video w-full rounded-2xl border border-border object-cover"
          />
        </div>
      </div>

      <div className="mt-10">
        {dias.length > 0 ? (
          <NomeNaListaForm dias={dias} />
        ) : (
          <div className="rounded-2xl border border-border bg-surface p-6">
            <p className="text-fog">Nenhuma lista aberta no momento.</p>
            <Link
              href="/agenda"
              className="mt-4 inline-block font-semibold text-accent hover:underline"
            >
              Ver agenda de shows
            </Link>
          </div>
        )}
      </div>
      </section>
    </>
  );
}

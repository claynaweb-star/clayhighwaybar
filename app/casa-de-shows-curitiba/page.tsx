import type { Metadata } from "next";
import Link from "next/link";
import { EventCard } from "@/components/EventCard";
import { JsonLd } from "@/components/JsonLd";
import { getUpcomingEvents } from "@/lib/events";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";

const url = `${SITE.url}/casa-de-shows-curitiba`;

export const metadata: Metadata = {
  title: {
    absolute: "Casa de shows em Curitiba com rock ao vivo | Clay Highway Bar",
  },
  description:
    "Procurando casa de shows em Curitiba? O Clay Highway Bar tem shows de rock ao vivo toda sexta, sábado e domingo na Linha Verde. Veja a agenda.",
  alternates: { canonical: "/casa-de-shows-curitiba" },
  openGraph: {
    title: "Casa de shows em Curitiba com rock ao vivo | Clay Highway Bar",
    description:
      "Shows de rock ao vivo toda sexta, sábado e domingo no Clay Highway Bar, na Linha Verde, em Curitiba.",
    url,
    type: "website",
    images: [{ url: SITE.ogImage, alt: "Casa de shows Clay Highway Bar, Curitiba" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Casa de shows em Curitiba com rock ao vivo | Clay Highway Bar",
    description:
      "Shows de rock ao vivo toda sexta, sábado e domingo no Clay Highway Bar, na Linha Verde, em Curitiba.",
    images: [SITE.ogImage],
  },
};

// Revalida de hora em hora para a lista dos próximos shows ficar sempre atual.
export const revalidate = 3600;

const FAQ = [
  {
    q: "Onde fica o Clay Highway Bar?",
    a: "Na Linha Verde (BR-116), 17.253, no Capão Raso, zona sul de Curitiba, com o letreiro iluminado à beira da via.",
  },
  {
    q: "Como comprar ingresso para os shows?",
    a: "Cada show tem o botão de compra na própria página do evento, que abre a plataforma oficial (Meaple, Sympla, Blueticket ou Articket) em uma nova aba. Para grupos, dá para reservar camarote pelo WhatsApp (41) 99677-5930.",
  },
  {
    q: "Tem entrada gratuita no Clay?",
    a: "Sim. Em datas selecionadas, geralmente aos domingos, a entrada é gratuita. Veja as próximas na página de Promoções.",
  },
];

export default function CasaDeShowsCuritibaPage() {
  const proximos = getUpcomingEvents(6);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Início", url: SITE.url },
          { name: "Casa de shows em Curitiba", url },
        ])}
      />
      <JsonLd data={faqSchema(FAQ)} />

      <section className="mx-auto max-w-3xl px-5 py-16">
        <p className="text-sm font-semibold tracking-widest text-accent">
          CASA DE SHOWS EM CURITIBA
        </p>
        <h1 className="font-display mt-3 text-4xl leading-tight text-white sm:text-6xl">
          Casa de shows em Curitiba com rock ao vivo toda semana
        </h1>

        <div className="mt-8 space-y-6 text-lg leading-relaxed text-fog">
          <p>
            O <strong className="text-white">Clay Highway Bar</strong> é, ao
            mesmo tempo, bar de rock e casa de shows em Curitiba. Há 11 anos na{" "}
            <strong className="text-white">Linha Verde (BR-116)</strong>, no
            Capão Raso, a casa tem palco, som potente e uma pista que recebe o
            público de sexta a domingo, sempre com banda ao vivo.
          </p>
          <p>
            É o bar de rock mais avaliado de Curitiba no Google, com mais de
            9.400 avaliações e nota 4,7.
          </p>

          <h2 className="font-display pt-2 text-2xl text-white sm:text-3xl">
            Que tipo de show rola no Clay
          </h2>
          <p>
            A programação é variada e muda toda semana: tributos a bandas
            clássicas, bandas cover, rock nacional, festas temáticas e noites
            flashback dos anos 70, 80 e 90. Tem desde hard rock e nu metal até
            disco e pop rock, para todo tipo de público.
          </p>
        </div>

        <h2 className="font-display mt-12 text-2xl text-white sm:text-3xl">
          Próximos shows
        </h2>
        <p className="mt-2 text-muted">
          Os próximos shows no palco do Clay, direto da agenda.
        </p>
        <div className="mt-6 grid gap-4">
          {proximos.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
        <div className="mt-6">
          <Link
            href="/agenda"
            className="text-sm font-semibold text-accent hover:underline"
          >
            Ver a agenda completa →
          </Link>
        </div>

        <div className="mt-12 space-y-6 text-lg leading-relaxed text-fog">
          <h2 className="font-display pt-2 text-2xl text-white sm:text-3xl">
            Ingresso, camarote e Nome na Lista
          </h2>
          <p>
            Você compra o ingresso na página de cada show, pela plataforma
            oficial. Para curtir com o grupo de um lugar reservado, a casa tem{" "}
            <strong className="text-white">camarotes</strong>, com reserva pelo
            WhatsApp. E com o{" "}
            <Link href="/nome-na-lista" className="text-accent hover:underline">
              Nome na Lista
            </Link>{" "}
            você paga um valor promocional chegando até as 21h.
          </p>

          <h2 className="font-display pt-2 text-2xl text-white sm:text-3xl">
            Horários
          </h2>
          <ul className="space-y-1">
            {SITE.openingHoursDisplay.map((h) => (
              <li key={h.label} className="flex justify-between gap-4">
                <span className="text-muted">{h.label}</span>
                <span>{h.value}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12">
          <h2 className="font-display text-2xl text-white sm:text-3xl">
            Perguntas frequentes
          </h2>
          <dl className="mt-4 space-y-4 text-fog">
            {FAQ.map((f) => (
              <div key={f.q}>
                <dt className="font-semibold text-white">{f.q}</dt>
                <dd className="mt-1">
                  {f.q.startsWith("Tem entrada") ? (
                    <>
                      Sim. Em datas selecionadas, geralmente aos domingos, a
                      entrada é gratuita. Veja as próximas na{" "}
                      <Link
                        href="/promocoes"
                        className="text-accent hover:underline"
                      >
                        página de Promoções
                      </Link>
                      .
                    </>
                  ) : (
                    f.a
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          <Link
            href="/agenda"
            className="glow-accent rounded-lg bg-accent px-6 py-3 font-semibold text-ink transition-colors hover:bg-accent-strong"
          >
            Ver agenda de shows
          </Link>
          <Link
            href="/nome-na-lista"
            className="rounded-lg border border-border px-6 py-3 font-semibold text-fog transition-colors hover:border-accent hover:text-accent"
          >
            Nome na Lista
          </Link>
          <Link
            href="/bar-de-rock-curitiba"
            className="rounded-lg border border-border px-6 py-3 font-semibold text-fog transition-colors hover:border-accent hover:text-accent"
          >
            Sobre o bar
          </Link>
          <Link
            href="/curitiba-cidade-do-rock"
            className="rounded-lg border border-border px-6 py-3 font-semibold text-fog transition-colors hover:border-accent hover:text-accent"
          >
            Curitiba cidade do rock
          </Link>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { EventCard } from "@/components/EventCard";
import { JsonLd } from "@/components/JsonLd";
import { getUpcomingEvents } from "@/lib/events";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";

const url = `${SITE.url}/balada-rock-curitiba`;

const title = "Balada rock em Curitiba com shows ao vivo | Clay";
const description =
  "Balada rock em Curitiba no Clay Highway Bar: pista, shows ao vivo, DJ e flashback até 3h30 na Linha Verde. Camarotes e Nome na Lista com valor promocional.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/balada-rock-curitiba" },
  openGraph: {
    title,
    description,
    url,
    type: "website",
    images: [{ url: SITE.ogImage, alt: "Balada rock no Clay Highway Bar, Curitiba" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [SITE.ogImage],
  },
};

// Revalida de hora em hora para a lista dos próximos shows ficar sempre atual.
export const revalidate = 3600;

const FAQ = [
  {
    q: "Até que horas vai a balada no Clay?",
    a: "Na sexta e no sábado a casa vai até 3h30. No domingo, das 19h às 00h. De segunda a quinta fica fechado.",
  },
  {
    q: "Como entrar mais barato?",
    a: "Com o Nome na Lista você paga o valor promocional chegando até as 21h. Basta escolher a data e preencher o cadastro.",
  },
  {
    q: "Tem camarote?",
    a: "Tem. Dá para reservar um camarote e curtir com o grupo de um lugar reservado, pelo WhatsApp (41) 99677-5930.",
  },
];

export default function BaladaRockCuritibaPage() {
  const proximos = getUpcomingEvents(6);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Início", url: SITE.url },
          { name: "Balada rock em Curitiba", url },
        ])}
      />
      <JsonLd data={faqSchema(FAQ)} />

      <section className="mx-auto max-w-3xl px-5 py-16">
        <p className="text-sm font-semibold tracking-widest text-accent">
          BALADA ROCK EM CURITIBA
        </p>
        <h1 className="font-display mt-3 text-4xl leading-tight text-white sm:text-6xl">
          Balada rock em Curitiba
        </h1>

        <div className="mt-8 space-y-6 text-lg leading-relaxed text-fog">
          <p>
            No <strong className="text-white">Clay Highway Bar</strong> a noite
            começa com show ao vivo e segue na pista. Depois das bandas, o DJ
            assume e rola <strong className="text-white">flashback</strong> dos
            anos 70, 80 e 90, rock nacional e os clássicos que lotam a pista, na{" "}
            <strong className="text-white">Linha Verde (BR-116)</strong>, no
            Capão Raso.
          </p>
          <p>
            Na sexta e no sábado a balada vai até{" "}
            <strong className="text-white">3h30</strong>. É a balada rock de
            Curitiba para quem quer ouvir guitarra de verdade e dançar sem
            fórmula pronta.
          </p>

          <h2 className="font-display pt-2 text-2xl text-white sm:text-3xl">
            Pista, camarote e Nome na Lista
          </h2>
          <p>
            Dá para curtir na pista, de frente para o palco, ou reservar um{" "}
            <strong className="text-white">camarote</strong> para ficar com o
            grupo num lugar reservado. E com o{" "}
            <Link href="/nome-na-lista" className="text-accent hover:underline">
              Nome na Lista
            </Link>{" "}
            você paga um valor promocional chegando até as 21h.
          </p>
        </div>

        <h2 className="font-display mt-12 text-2xl text-white sm:text-3xl">
          Próximos shows e festas
        </h2>
        <p className="mt-2 text-muted">
          As próximas noites no palco e na pista do Clay, direto da agenda.
        </p>
        <div className="mt-6 grid gap-4">
          {proximos.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

        <div className="mt-12">
          <h2 className="font-display text-2xl text-white sm:text-3xl">
            Perguntas frequentes
          </h2>
          <dl className="mt-4 space-y-4 text-fog">
            {FAQ.map((f) => (
              <div key={f.q}>
                <dt className="font-semibold text-white">{f.q}</dt>
                <dd className="mt-1">{f.a}</dd>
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
            href="/onde-ir-em-curitiba"
            className="rounded-lg border border-border px-6 py-3 font-semibold text-fog transition-colors hover:border-accent hover:text-accent"
          >
            Onde ir em Curitiba hoje
          </Link>
        </div>
      </section>
    </>
  );
}

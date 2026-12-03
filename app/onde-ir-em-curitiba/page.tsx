import type { Metadata } from "next";
import Link from "next/link";
import { EventCard } from "@/components/EventCard";
import { JsonLd } from "@/components/JsonLd";
import { getNextEvent, getTodayEvent } from "@/lib/events";
import { breadcrumbSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";

const url = `${SITE.url}/onde-ir-em-curitiba`;

const title = "Onde ir em Curitiba hoje: shows, rock e balada | Clay";
const description =
  "Onde ir em Curitiba hoje: shows ao vivo, bar de rock e balada no Clay Highway Bar. Veja o que tem hoje e monte o seu rolê na noite curitibana.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/onde-ir-em-curitiba" },
  openGraph: {
    title,
    description,
    url,
    type: "website",
    images: [{ url: SITE.ogImage, alt: "Onde ir em Curitiba hoje, Clay Highway Bar" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [SITE.ogImage],
  },
};

// Revalida de hora em hora para o bloco "Hoje no Clay" ficar sempre atual.
export const revalidate = 3600;

export default function OndeIrEmCuritibaPage() {
  const hoje = getTodayEvent();
  const proximo = getNextEvent();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Início", url: SITE.url },
          { name: "Onde ir em Curitiba hoje", url },
        ])}
      />

      <section className="mx-auto max-w-3xl px-5 py-16">
        <p className="text-sm font-semibold tracking-widest text-accent">
          ONDE IR EM CURITIBA
        </p>
        <h1 className="font-display mt-3 text-4xl leading-tight text-white sm:text-5xl">
          Onde ir em Curitiba hoje
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-fog">
          Procurando onde ir em Curitiba hoje? A noite curitibana tem bar de
          rock, show ao vivo e balada. O ponto de partida é o Clay Highway Bar,
          na Linha Verde, Capão Raso.
        </p>

        {/* HOJE NO CLAY */}
        <h2 className="font-display mt-12 text-2xl text-white sm:text-3xl">
          Hoje no Clay
        </h2>
        <div className="mt-4 grid gap-4">
          {hoje ? (
            <EventCard event={hoje} />
          ) : (
            <>
              <p className="text-fog">
                Hoje não tem show no Clay. Veja a próxima data:
              </p>
              {proximo && <EventCard event={proximo} />}
            </>
          )}
        </div>

        {/* DICAS DA NOITE */}
        <h2 className="font-display mt-12 text-2xl text-white sm:text-3xl">
          Como montar o rolê
        </h2>
        <ul className="mt-4 space-y-3 text-lg leading-relaxed text-fog">
          <li>
            <strong className="text-white">Comece pelo centro.</strong> O Largo
            da Ordem e o centro histórico têm bares para o esquenta antes do
            show.
          </li>
          <li>
            <strong className="text-white">Show ao vivo toda semana.</strong> No
            Clay tem rock, tributo e flashback de sexta a domingo. Veja a{" "}
            <Link href="/agenda" className="text-accent hover:underline">
              agenda
            </Link>
            .
          </li>
          <li>
            <strong className="text-white">A noite vai longe.</strong> Depois
            das bandas, a{" "}
            <Link
              href="/balada-rock-curitiba"
              className="text-accent hover:underline"
            >
              balada rock
            </Link>{" "}
            segue com DJ até 3h30 na sexta e no sábado.
          </li>
          <li>
            <strong className="text-white">Chegue cedo e pague menos.</strong>{" "}
            Com o{" "}
            <Link href="/nome-na-lista" className="text-accent hover:underline">
              Nome na Lista
            </Link>{" "}
            o valor é promocional até as 21h.
          </li>
        </ul>

        <div className="mt-12 flex flex-wrap gap-3">
          <Link
            href="/agenda"
            className="glow-accent rounded-lg bg-accent px-6 py-3 font-semibold text-ink transition-colors hover:bg-accent-strong"
          >
            Ver agenda de shows
          </Link>
          <Link
            href="/balada-rock-curitiba"
            className="rounded-lg border border-border px-6 py-3 font-semibold text-fog transition-colors hover:border-accent hover:text-accent"
          >
            Balada rock em Curitiba
          </Link>
          <Link
            href="/bar-de-rock-curitiba"
            className="rounded-lg border border-border px-6 py-3 font-semibold text-fog transition-colors hover:border-accent hover:text-accent"
          >
            Sobre o bar
          </Link>
          <Link
            href="/blog/o-que-fazer-em-curitiba-a-noite"
            className="rounded-lg border border-border px-6 py-3 font-semibold text-fog transition-colors hover:border-accent hover:text-accent"
          >
            O que fazer em Curitiba à noite
          </Link>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { EventCard } from "@/components/EventCard";
import { JsonLd } from "@/components/JsonLd";
import {
  getNextEvent,
  getTodayEvent,
  getUpcomingEvents,
  getWeekendEvents,
  type ClayEvent,
} from "@/lib/events";
import { breadcrumbSchema, itemListSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";

const url = `${SITE.url}/show-de-rock-curitiba-hoje`;

export const metadata: Metadata = {
  title: {
    absolute:
      "Show de rock em Curitiba hoje e neste fim de semana | Clay Highway Bar",
  },
  description:
    "Veja os shows de rock em Curitiba hoje e no fim de semana no Clay Highway Bar, na Linha Verde. Agenda atualizada, ingressos e Nome na Lista.",
  alternates: { canonical: "/show-de-rock-curitiba-hoje" },
  openGraph: {
    title:
      "Show de rock em Curitiba hoje e neste fim de semana | Clay Highway Bar",
    description:
      "Shows de rock em Curitiba hoje e no fim de semana no Clay Highway Bar, na Linha Verde.",
    url,
    type: "website",
    images: [{ url: SITE.ogImage, alt: "Show de rock em Curitiba no Clay Highway Bar" }],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Show de rock em Curitiba hoje e neste fim de semana | Clay Highway Bar",
    description:
      "Shows de rock em Curitiba hoje e no fim de semana no Clay Highway Bar, na Linha Verde.",
    images: [SITE.ogImage],
  },
};

// Revalida de hora em hora para "hoje" e "fim de semana" ficarem sempre atuais.
export const revalidate = 3600;

export default function ShowDeRockCuritibaHojePage() {
  const hoje = getTodayEvent();
  const proximo = getNextEvent();
  const weekend = getWeekendEvents();
  const weekendIds = new Set(weekend.map((e) => e.id));
  // "Próximas datas": tudo que vem depois do fim de semana atual.
  const proximas = getUpcomingEvents().filter((e) => !weekendIds.has(e.id));

  // Monta a lista (deduplicada, em ordem) para o schema ItemList.
  const listados: ClayEvent[] = [];
  const vistos = new Set<string>();
  for (const e of [
    ...(hoje ? [hoje] : proximo ? [proximo] : []),
    ...weekend,
    ...proximas,
  ]) {
    if (!vistos.has(e.id)) {
      vistos.add(e.id);
      listados.push(e);
    }
  }

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Início", url: SITE.url },
          { name: "Show de rock em Curitiba hoje", url },
        ])}
      />
      {listados.length > 0 && (
        <JsonLd
          data={itemListSchema(
            listados.map((e) => ({
              name: e.title,
              url: `${SITE.url}/evento/${e.id}`,
            })),
          )}
        />
      )}

      <section className="mx-auto max-w-3xl px-5 py-16">
        <p className="text-sm font-semibold tracking-widest text-accent">
          SHOW DE ROCK EM CURITIBA
        </p>
        <h1 className="font-display mt-3 text-4xl leading-tight text-white sm:text-5xl">
          Show de rock em Curitiba hoje e neste fim de semana
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-fog">
          Agenda sempre atualizada dos shows de rock ao vivo no Clay Highway
          Bar, na Linha Verde, Capão Raso. Veja o que tem hoje, no fim de semana
          e nas próximas datas.
        </p>

        {/* HOJE */}
        <h2 className="font-display mt-12 text-2xl text-white sm:text-3xl">
          Hoje
        </h2>
        <div className="mt-4 grid gap-4">
          {hoje ? (
            <EventCard event={hoje} />
          ) : (
            <>
              <p className="text-fog">
                Hoje não tem show no Clay. Veja o próximo:
              </p>
              {proximo && <EventCard event={proximo} />}
            </>
          )}
        </div>

        {/* NESTE FIM DE SEMANA */}
        <h2 className="font-display mt-12 text-2xl text-white sm:text-3xl">
          Neste fim de semana
        </h2>
        <div className="mt-4 grid gap-4">
          {weekend.length > 0 ? (
            weekend.map((event) => <EventCard key={event.id} event={event} />)
          ) : (
            <p className="text-fog">
              Ainda não há show confirmado para este fim de semana. Veja as
              próximas datas abaixo.
            </p>
          )}
        </div>

        {/* PRÓXIMAS DATAS */}
        <h2 className="font-display mt-12 text-2xl text-white sm:text-3xl">
          Próximas datas
        </h2>
        <div className="mt-4 grid gap-4">
          {proximas.length > 0 ? (
            proximas.map((event) => <EventCard key={event.id} event={event} />)
          ) : (
            <p className="text-fog">
              Novas datas são divulgadas toda semana. Acompanhe a agenda.
            </p>
          )}
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          <Link
            href="/agenda"
            className="glow-accent rounded-lg bg-accent px-6 py-3 font-semibold text-ink transition-colors hover:bg-accent-strong"
          >
            Ver agenda completa
          </Link>
          <Link
            href="/nome-na-lista"
            className="rounded-lg border border-border px-6 py-3 font-semibold text-fog transition-colors hover:border-accent hover:text-accent"
          >
            Nome na Lista
          </Link>
          <Link
            href="/casa-de-shows-curitiba"
            className="rounded-lg border border-border px-6 py-3 font-semibold text-fog transition-colors hover:border-accent hover:text-accent"
          >
            Casa de shows em Curitiba
          </Link>
        </div>
      </section>
    </>
  );
}

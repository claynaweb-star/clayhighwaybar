import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  events,
  formatEventDate,
  getEventById,
  getUpcomingEvents,
  hasTicketLink,
  isDirectSale,
  isFree,
  isUpcoming,
  type ClayEvent,
} from "@/lib/events";
import { EventCard } from "@/components/EventCard";
import { JsonLd } from "@/components/JsonLd";
import { eventSchema } from "@/lib/schema";
import { SITE, camaroteWhatsappUrl, ogImageForBanner } from "@/lib/site";
import { nomeNaListaVisivel } from "@/lib/nome-na-lista";

// Revalida de hora em hora para o selo/botão do Nome na Lista sumir sozinho
// depois do dia do evento, sem precisar de novo deploy.
export const revalidate = 3600;

export function generateStaticParams() {
  return events.map((event) => ({ id: event.id }));
}

/**
 * Título SEO padronizado do evento, no máximo 60 caracteres, no formato
 * "{Nome curto do evento} {dd/mm} em Curitiba | Clay". Se passar de 60, corta
 * só o nome do evento (nunca a data nem "Curitiba"), de preferência num limite
 * de vírgula ou dois-pontos, removendo conectores soltos no fim.
 */
function shortEventTitle(event: ClayEvent): string {
  const suffix = ` ${formatEventDate(event.date).dayMonth} em Curitiba | Clay`;
  const maxName = 60 - suffix.length;
  // Remove um "em Curitiba" final e um ano solto no fim (ex.: "2026") do nome,
  // para o título não ficar com "2026 06/12" nem duplicar "em Curitiba".
  let name = event.title
    .replace(/\s+em\s+Curitiba\b.*$/iu, "")
    .replace(/\s+(?:19|20)\d{2}$/u, "")
    .replace(/[\s,:;+&·-]+$/u, "")
    .trim();
  if (name.length > maxName) {
    let cut = "";
    for (let i = 0; i < name.length; i++) {
      if ((name[i] === "," || name[i] === ":") && i <= maxName) {
        cut = name.slice(0, i);
      }
    }
    if (!cut) {
      const sub = name.slice(0, maxName);
      const sp = sub.lastIndexOf(" ");
      cut = sp > 0 ? sub.slice(0, sp) : sub;
    }
    name = cut
      .replace(/\s+(?:do|da|de|dos|das|e|no|na|com|\+|&)$/iu, "")
      .replace(/[\s,:;+&·-]+$/u, "")
      .trim();
  }
  return `${name}${suffix}`;
}

/** Corta uma descrição em no máximo `max` caracteres (padrão 155), sem cortar palavra. */
function clampDescription(s: string, max = 155): string {
  if (s.length <= max) return s;
  const sub = s.slice(0, max - 1);
  const sp = sub.lastIndexOf(" ");
  const base = sp > 40 ? sub.slice(0, sp) : sub;
  return `${base.replace(/[\s,;:]+$/u, "")}…`;
}

/** Meta description ~150 caracteres com gênero, bandas, cidade e data. */
function metaDescription(event: ClayEvent): string {
  const bands = event.lineup.map((a) => a.name).join(", ");
  const date = formatEventDate(event.date).numeric;
  const genero = event.genre?.split("·")[0].trim();
  const tipo = genero ? `show de ${genero.toLowerCase()}` : "show ao vivo";
  const comBandas = bands ? ` Com ${bands}.` : "";
  const base = `${event.title}, ${tipo} em Curitiba no Clay Highway Bar, ${date}.${comBandas}`;
  return base.length > 157 ? `${base.slice(0, 154)}…` : base;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const event = getEventById(id);
  if (!event) return { title: "Evento não encontrado, Clay Highway" };

  // Título curto padronizado (<= 60 caracteres). `absolute` evita que o template
  // do layout ("%s · Clay Highway Bar") acrescente o nome de novo.
  const title = shortEventTitle(event);
  const description = clampDescription(
    event.seoDescription ?? metaDescription(event),
  );
  // Usa a versão leve da arte do evento (og/) — WhatsApp não renderiza a arte
  // original (2–3 MB). Sem banner, cai na imagem padrão do site.
  const image = ogImageForBanner(event.banner);

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/evento/${event.id}` },
    openGraph: {
      title,
      description,
      url: `${SITE.url}/evento/${event.id}`,
      type: "website",
      images: [{ url: image, alt: event.title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export default async function EventPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const event = getEventById(id);

  if (!event) notFound();

  const date = formatEventDate(event.date);
  const free = isFree(event);
  const direct = isDirectSale(event);
  const canBuy = hasTicketLink(event) && !event.soldOut;
  // Evento que já passou: a página fica no ar com um aviso e os próximos 3 shows.
  const jaPassou = !isUpcoming(event);
  const proximos = jaPassou
    ? getUpcomingEvents().filter((e) => e.id !== event.id).slice(0, 3)
    : [];
  // Venda por banda: cada artista tem seu próprio link de ingresso (ex.: Curitiba
  // Autoral Lab). Quando presente, substitui o botão único por um botão por banda.
  const perBandTickets = event.lineup.filter((artist) => artist.ticketUrl);

  return (
    <article>
      <JsonLd data={eventSchema(event)} />

      {/* HERO DO EVENTO */}
      <section className="relative overflow-hidden border-b border-border">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(55% 55% at 15% 0%, color-mix(in srgb, var(--color-accent) 20%, transparent) 0%, transparent 60%)",
          }}
        />
        <div className="relative mx-auto max-w-4xl px-5 py-14">
          <Link
            href="/agenda"
            className="text-sm font-medium text-accent hover:underline"
          >
            ← Voltar para a agenda
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted">
              {event.genre}
            </span>
            {event.category && (
              <span className="rounded-full border border-accent/40 bg-accent-soft/40 px-3 py-1 text-xs font-medium text-accent">
                {event.category}
              </span>
            )}
            {free && (
              <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-400">
                {event.freeBadge ?? "Entrada gratuita"}
              </span>
            )}
            {event.soldOut && (
              <span className="rounded-full bg-red-500/15 px-3 py-1 text-xs font-semibold text-red-400">
                Esgotado
              </span>
            )}
          </div>

          {jaPassou && (
            <div className="mt-6 rounded-xl border border-border bg-surface px-4 py-3 text-sm font-semibold text-fog">
              Este evento já aconteceu. Veja os próximos shows do Clay logo
              abaixo.
            </div>
          )}

          {event.banner && (
            <Image
              src={ogImageForBanner(event.banner)}
              alt={
                event.bannerAlt ??
                `Arte do evento ${event.title} no Clay Highway Bar, Curitiba`
              }
              width={1200}
              height={675}
              priority
              sizes="(min-width: 1024px) 896px, 100vw"
              className="mt-6 aspect-video w-full rounded-2xl border border-border object-cover"
            />
          )}

          <h1 className="font-display mt-3 text-4xl leading-none text-white sm:text-6xl">
            {event.title}
          </h1>

          <p className="mt-4 text-lg text-fog">
            <span className="capitalize">{date.full}</span>
            {event.time && !event.ocultarHorario && ` · ${event.time}`}
          </p>
          {event.timeNote && !event.ocultarHorario && (
            <p className="mt-1 text-sm text-muted">{event.timeNote}</p>
          )}
        </div>
      </section>

      {/* CORPO */}
      <section className="mx-auto grid max-w-4xl gap-10 px-5 py-12 md:grid-cols-[1fr_320px]">
        <div className="space-y-10">
          <div>
            <h2 className="font-display text-2xl text-white">Sobre o show</h2>
            <p className="mt-3 whitespace-pre-line leading-relaxed text-fog">
              {event.description}
            </p>
            {event.callToAction && (
              <p className="mt-4 text-lg font-semibold text-accent">
                {event.callToAction}
              </p>
            )}
          </div>

          {/* REPERTÓRIO / SETLIST (tags) */}
          {event.setlist && event.setlist.length > 0 && (
            <div>
              <h2 className="font-display text-2xl text-white">
                No repertório da noite
              </h2>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {event.setlist.map((band) => (
                  <span
                    key={band}
                    className="rounded-full border border-accent/40 bg-accent-soft/40 px-3 py-1 text-sm font-medium text-accent"
                  >
                    {band}
                  </span>
                ))}
                <span className="text-sm text-muted">e muito mais</span>
              </div>
            </div>
          )}

          {/* VÍDEO DE DIVULGAÇÃO (iframe responsivo 16:9) */}
          {event.video && (
            <div>
              <h2 className="font-display text-2xl text-white">
                {event.video.title}
              </h2>
              <div className="mt-4 aspect-video overflow-hidden rounded-xl border border-border">
                <iframe
                  src={event.video.url}
                  title={event.video.title}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="h-full w-full"
                />
              </div>
            </div>
          )}

          {/* VÍDEOS (vários players, um abaixo do outro) */}
          {event.videos && event.videos.length > 0 && (
            <div>
              <h2 className="font-display text-2xl text-white">Vídeos</h2>
              <div className="mt-4 space-y-4">
                {event.videos.map((url, i) => (
                  <div
                    key={url}
                    className="aspect-video overflow-hidden rounded-xl border border-border"
                  >
                    <iframe
                      src={url}
                      title={`${event.title}, vídeo ${i + 1}`}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                      className="h-full w-full"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ESTRUTURA E ATRAÇÕES (grade com ícone, estilo "A Estrutura do Clay") */}
          {event.highlights && event.highlights.length > 0 && (
            <div>
              <h2 className="font-display text-2xl text-white">
                {event.highlightsTitle ?? "Estrutura e atrações"}
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {event.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-border bg-surface p-4"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                      className="mt-0.5 h-6 w-6 shrink-0 text-accent"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    <span className="text-fog">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* LINE-UP */}
          {event.lineup.length > 0 && (
            <div>
              <h2 className="font-display text-2xl text-white">Line-up</h2>
              <ul className="mt-4 divide-y divide-border overflow-hidden rounded-xl border border-border">
                {event.lineup.map((artist) => (
                  <li
                    key={artist.name}
                    className="flex items-center justify-between gap-4 bg-surface px-4 py-3"
                  >
                    <span className="font-display text-lg text-white">
                      {artist.name}
                    </span>
                    {artist.role && (
                      <span className="text-right text-sm text-accent">
                        {artist.role}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* LOCAL */}
          <div>
            <h2 className="font-display text-2xl text-white">Local</h2>
            <div className="mt-4 rounded-xl border border-border bg-surface p-5">
              <p className="font-display text-xl text-white">
                {event.venue.name}
              </p>
              <p className="mt-1 text-fog">{event.venue.address}</p>
              <p className="text-muted">{event.venue.city}</p>
              <a
                href={SITE.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-sm font-medium text-accent hover:underline"
              >
                Ver no Google Maps →
              </a>
            </div>
          </div>

          {/* POLÍTICAS DO EVENTO (classificação, cancelamento etc.) */}
          {event.policies && event.policies.length > 0 && (
            <div>
              <h2 className="font-display text-2xl text-white">
                Políticas do evento
              </h2>
              <dl className="mt-4 space-y-4 rounded-xl border border-border bg-surface p-5">
                {event.policies.map((p) => (
                  <div key={p.title}>
                    <dt className="font-semibold text-white">{p.title}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-muted">
                      {p.text}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>

        {/* CARD DE INGRESSO (sticky) */}
        <aside className="md:sticky md:top-24 md:self-start">
          <div className="rounded-2xl border border-border bg-surface-2 p-6">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-muted">Ingresso</span>
              <span className="font-display text-2xl text-white">
                {free
                  ? "Grátis"
                  : direct
                    ? "Pelas bandas"
                    : event.price ?? event.plataforma}
              </span>
            </div>

            <div className="mt-4 space-y-2 text-sm text-muted">
              <div className="flex justify-between">
                <span>Data</span>
                <span className="text-fog">{date.numeric}</span>
              </div>
              {!event.ocultarHorario && (
                <div className="flex justify-between">
                  <span>{event.time ? "Início" : "Horário"}</span>
                  <span className="text-right text-fog">
                    {event.time ?? event.timeNote ?? "Em breve"}
                  </span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Local</span>
                <span className="text-fog">{event.venue.name}</span>
              </div>
            </div>

            {perBandTickets.length > 0 ? (
              <div className="mt-6 space-y-3">
                <p className="text-sm font-semibold text-white">
                  🎟️ Escolha sua banda:
                </p>
                <div className="space-y-2">
                  {perBandTickets.map((artist) => (
                    <a
                      key={artist.name}
                      href={artist.ticketUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glow-accent flex w-full items-center justify-between gap-3 rounded-lg bg-accent px-5 py-3 font-semibold text-ink transition-colors hover:bg-accent-strong"
                    >
                      <span>{artist.name}</span>
                      {artist.role && (
                        <span className="text-sm font-normal opacity-80">
                          {artist.role}
                        </span>
                      )}
                    </a>
                  ))}
                </div>
                <p className="text-xs text-muted">
                  1 ingresso é válido para todos os shows da noite. Os ingressos
                  são vendidos diretamente pelas bandas e a renda fica com elas.
                </p>
              </div>
            ) : canBuy ? (
              <div className="mt-6 space-y-2">
                <a
                  href={event.linkIngresso}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glow-accent block w-full rounded-lg bg-accent px-6 py-3 text-center font-semibold text-ink transition-colors hover:bg-accent-strong"
                >
                  Comprar ingresso
                </a>
                {event.secondaryTickets?.map((t) => (
                  <a
                    key={t.url}
                    href={t.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full rounded-lg border border-border px-6 py-3 text-center font-semibold text-fog transition-colors hover:border-accent hover:text-accent"
                  >
                    {t.label}
                  </a>
                ))}
                {/* Camarote: reserva via WhatsApp, com o nome do show na mensagem. */}
                <a
                  href={camaroteWhatsappUrl(event.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full rounded-lg border border-accent/50 px-6 py-3 text-center font-semibold text-accent transition-colors hover:bg-accent hover:text-ink"
                >
                  Reservar camarote
                </a>
              </div>
            ) : event.soldOut ? (
              <button
                disabled
                className="mt-6 w-full cursor-not-allowed rounded-lg border border-border bg-surface px-6 py-3 font-semibold text-muted"
              >
                Esgotado
              </button>
            ) : free ? (
              event.linkIngresso ? (
                <a
                  href={event.linkIngresso}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 block w-full rounded-lg border border-emerald-500/50 bg-emerald-500/15 px-6 py-3 text-center font-semibold text-emerald-400 transition-colors hover:bg-emerald-500/25"
                >
                  {event.freeCta ?? "Garantir entrada gratuita"}
                </a>
              ) : (
                <div className="mt-6 w-full rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-6 py-3 text-center font-semibold text-emerald-400">
                  Entrada gratuita
                </div>
              )
            ) : (
              <div className="mt-6 w-full rounded-lg border border-border bg-surface px-6 py-3 text-center text-sm font-medium text-fog">
                Ingressos vendidos diretamente pelas bandas
              </div>
            )}

            {perBandTickets.length === 0 && (
              <p className="mt-3 text-center text-xs text-muted">
                {event.soldOut
                  ? "Ingressos esgotados · Lista de espera na bilheteria"
                  : free
                    ? event.linkIngresso
                      ? "Entrada gratuita · reserve pela Meaple (abre em nova aba)"
                      : "Sem necessidade de ingresso · chegue cedo"
                    : direct
                      ? "Toda a arrecadação fica com as bandas"
                      : `Venda oficial via ${event.plataforma} · abre em nova aba`}
              </p>
            )}

            {event.ticketNote && (
              <p className="mt-3 rounded-lg border border-border bg-surface px-3 py-2 text-xs text-muted">
                ⚠️ {event.ticketNote}
              </p>
            )}

            {event.nomeNaLista && nomeNaListaVisivel(event.date) && (
              <div className="mt-4 rounded-lg border border-accent/40 bg-accent-soft/40 p-4 text-center">
                <span className="inline-block rounded-full bg-accent/15 px-3 py-1 text-xs font-bold tracking-wide text-accent">
                  Nome na Lista
                </span>
                <p className="mt-2 font-display text-xl text-accent">
                  R$ {event.nomeNaLista.preco} até 21h
                </p>
                <Link
                  href="/nome-na-lista"
                  className="glow-accent mt-3 block w-full rounded-lg bg-accent px-6 py-3 text-center font-bold text-ink transition-colors hover:bg-accent-strong"
                >
                  Nome na Lista
                </Link>
              </div>
            )}

            {event.id === "halloween-no-clay" && (
              <Link
                href="/fotos/halloween-2026"
                className="glow-accent mt-4 block w-full rounded-lg bg-accent px-6 py-3 text-center font-bold text-ink transition-colors hover:bg-accent-strong"
              >
                Ver fotos da festa
              </Link>
            )}

            {event.id === "baile-do-hawaii" && (
              <Link
                href="/fotos/baile-do-hawaii-2026"
                className="glow-accent mt-4 block w-full rounded-lg bg-accent px-6 py-3 text-center font-bold text-ink transition-colors hover:bg-accent-strong"
              >
                Ver fotos da festa
              </Link>
            )}

            <Link
              href="/informacoes"
              className="mt-4 block text-center text-xs font-medium text-accent hover:underline"
            >
              Meia-entrada e regras de acesso →
            </Link>
          </div>
        </aside>
      </section>

      {/* PRÓXIMOS SHOWS (só em evento que já passou) */}
      {jaPassou && proximos.length > 0 && (
        <section className="mx-auto max-w-4xl px-5 pb-12">
          <h2 className="font-display text-2xl text-white">
            Próximos shows no Clay
          </h2>
          <div className="mt-4 grid gap-4">
            {proximos.map((e) => (
              <EventCard key={e.id} event={e} />
            ))}
          </div>
          <Link
            href="/agenda"
            className="mt-6 inline-block text-sm font-semibold text-accent hover:underline"
          >
            Ver agenda completa →
          </Link>
        </section>
      )}

      {/* RODAPÉ DE INGRESSOS (política da plataforma / SAC) */}
      {event.ticketFooter && event.ticketFooter.length > 0 && (
        <section className="mx-auto max-w-4xl px-5 pb-12">
          <div className="space-y-3 rounded-xl border border-border bg-surface/40 p-5 text-xs leading-relaxed text-muted">
            <h2 className="font-display text-sm text-white">
              Informações sobre ingressos
            </h2>
            {event.ticketFooter.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

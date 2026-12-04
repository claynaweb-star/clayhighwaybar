import { SITE, ogImageForBanner } from "./site";
import { type ClayEvent, getUpcomingEvents, isFree } from "./events";

function postalAddress() {
  return {
    "@type": "PostalAddress",
    streetAddress: SITE.address.streetSchema,
    postalCode: SITE.address.postalCode,
    addressLocality: SITE.address.city,
    addressRegion: SITE.address.state,
    addressCountry: SITE.address.country,
  };
}

/** Coordenadas geográficas do Clay (mesmas da home), para reuso em schemas. */
function geoCoordinates() {
  return {
    "@type": "GeoCoordinates",
    latitude: SITE.geo.lat,
    longitude: SITE.geo.lng,
  };
}

/**
 * Menor valor de ingresso do evento, como string em reais (ex.: "20").
 * Eventos gratuitos retornam "0". Quando não há preço conhecido, retorna null
 * (o campo price é omitido do schema em vez de inventar um valor).
 */
function minEventPrice(event: ClayEvent): string | null {
  if (isFree(event)) return "0";
  const candidatos: number[] = [];
  if (event.price) {
    const n = Number(event.price.replace(/[^\d,]/g, "").replace(",", "."));
    if (!Number.isNaN(n) && n > 0) candidatos.push(n);
  }
  if (event.nomeNaLista?.preco) candidatos.push(event.nomeNaLista.preco);
  if (candidatos.length === 0) return null;
  const min = Math.min(...candidatos);
  return Number.isInteger(min) ? String(min) : min.toFixed(2);
}

/**
 * Data em que a oferta passa a valer (validFrom do Offer). Usa `publishedAt` do
 * evento quando informado; senão, estima 45 dias antes do show (quando os
 * ingressos costumam entrar à venda) em vez de usar o próprio dia do show.
 */
function offerValidFromISO(event: ClayEvent): string {
  if (event.publishedAt) return `${event.publishedAt}T00:00:00-03:00`;
  const [y, m, d] = event.date.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  dt.setUTCDate(dt.getUTCDate() - 45);
  const iso = `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(
    2,
    "0",
  )}-${String(dt.getUTCDate()).padStart(2, "0")}`;
  return `${iso}T00:00:00-03:00`;
}

function openingHoursSpecification() {
  return SITE.openingHours.map((slot) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: slot.days,
    opens: slot.opens,
    closes: slot.closes,
  }));
}

/** Schema.org BarOrPub (LocalBusiness) para a home. */
export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "BarOrPub",
    additionalType: "https://schema.org/MusicVenue",
    "@id": `${SITE.url}/#bar`,
    name: SITE.name,
    alternateName: [
      "Clay Highway",
      "Clay Bar Curitiba",
      "Claymore Highway",
      "Claymore",
    ],
    description: SITE.description,
    keywords:
      "bar de rock Curitiba, balada rock Curitiba, shows ao vivo Curitiba, noite curitibana, o que fazer em Curitiba",
    url: SITE.url,
    image: SITE.photos.map((p) => `${SITE.url}${p.src}`),
    telephone: SITE.telephoneE164,
    email: SITE.email,
    priceRange: SITE.priceRange,
    servesCuisine: ["Bar", "Petiscos"],
    hasMenu: SITE.menuUrl,
    hasMap: SITE.googleMapsUrl,
    address: postalAddress(),
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE.geo.lat,
      longitude: SITE.geo.lng,
    },
    openingHoursSpecification: openingHoursSpecification(),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: SITE.reviews.ratingValue,
      reviewCount: SITE.reviews.reviewCount,
      bestRating: 5,
      worstRating: 1,
    },
    sameAs: [
      SITE.social.instagram,
      SITE.social.facebook,
      SITE.social.tiktok,
      SITE.googleMapsUrl,
    ],
    event: getUpcomingEvents().map((e) => eventSchema(e, { nested: true })),
  };
}

/** Schema.org MusicEvent para as páginas de evento. */
export function eventSchema(
  event: ClayEvent,
  opts: { nested?: boolean } = {}
) {
  const startDate = event.time
    ? `${event.date}T${event.time}:00-03:00`
    : event.date;

  // endDate pelo horário de fechamento do bar no dia do evento (fuso -03:00):
  // domingo até 00h00 (meia-noite); sexta até 03h00 e sábado até 03h30 do dia
  // seguinte. Dias especiais fora de sex/sáb/dom usam 03h00 do dia seguinte.
  const [ey, em, ed] = event.date.split("-").map(Number);
  const diaSemana = new Date(Date.UTC(ey, em - 1, ed)).getUTCDay();
  const proximo = new Date(Date.UTC(ey, em - 1, ed));
  proximo.setUTCDate(proximo.getUTCDate() + 1);
  const proximoISO = `${proximo.getUTCFullYear()}-${String(
    proximo.getUTCMonth() + 1,
  ).padStart(2, "0")}-${String(proximo.getUTCDate()).padStart(2, "0")}`;
  const endDate = event.horaFim
    ? `${event.date}T${event.horaFim}:00-03:00`
    : diaSemana === 0
      ? `${proximoISO}T00:00:00-03:00`
      : diaSemana === 6
        ? `${proximoISO}T03:30:00-03:00`
        : `${proximoISO}T03:00:00-03:00`;

  const offer: Record<string, unknown> = {
    "@type": "Offer",
    url: event.linkIngresso ?? `${SITE.url}/evento/${event.id}`,
    priceCurrency: "BRL",
    availability: event.soldOut
      ? "https://schema.org/SoldOut"
      : "https://schema.org/InStock",
    validFrom: offerValidFromISO(event),
  };
  const price = minEventPrice(event);
  if (price !== null) {
    offer.price = price;
  }

  const data: Record<string, unknown> = {
    "@type": "MusicEvent",
    name: `${event.title}, ${SITE.shortName}`,
    description: event.description,
    ...(event.banner
      ? {
          // Lista com a arte do evento (og/ é a versão leve 16:9). A arte
          // original entra junto para o Google ter mais de uma opção.
          image: [
            `${SITE.url}${ogImageForBanner(event.banner)}`,
            `${SITE.url}${event.banner}`,
          ],
        }
      : {}),
    startDate,
    endDate,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: {
      "@type": "MusicVenue",
      name: SITE.name,
      url: SITE.url,
      address: postalAddress(),
      geo: geoCoordinates(),
    },
    ...(event.lineup.length > 0
      ? {
          performer: event.lineup.map((artist) => ({
            "@type": "MusicGroup",
            name: artist.name,
          })),
        }
      : {}),
    organizer: event.organizer
      ? { "@type": "Organization", name: event.organizer }
      : { "@type": "Organization", name: SITE.name, url: SITE.url },
    offers: offer,
    url: `${SITE.url}/evento/${event.id}`,
  };

  if (!opts.nested) {
    data["@context"] = "https://schema.org";
  }
  return data;
}

/** Schema.org BreadcrumbList (trilha de navegação). Usado em todas as páginas novas. */
export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
}

/** Schema.org Article para os posts do blog. */
export function articleSchema(a: {
  title: string;
  description: string;
  url: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    inLanguage: "pt-BR",
    image: `${SITE.url}${a.image ?? SITE.ogImage}`,
    mainEntityOfPage: { "@type": "WebPage", "@id": a.url },
    author: { "@type": "Organization", name: SITE.name, url: SITE.url },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      logo: {
        "@type": "ImageObject",
        url: `${SITE.url}/logo-clay-highway.webp`,
      },
    },
  };
}

/** Schema.org ItemList (lista ordenada de itens, ex.: eventos listados numa página). */
export function itemListSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: it.url,
      name: it.name,
    })),
  };
}

/** Schema.org FAQPage. O texto das respostas deve vir sem marcação (texto puro). */
export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };
}

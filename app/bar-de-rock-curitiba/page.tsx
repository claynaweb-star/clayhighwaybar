import type { Metadata } from "next";
import Link from "next/link";
import { SITE, fullAddress, whatsappLink } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema, localBusinessSchema } from "@/lib/schema";
import { SocialLinks } from "@/components/SocialLinks";
import { formatEventDate, getUpcomingEvents } from "@/lib/events";

/**
 * Perguntas frequentes da página (também viram schema FAQPage).
 * Só fatos confirmados. Respostas de 40 a 60 palavras.
 *
 * [A CONFIRMAR] (perguntas que ficaram FORA até o Clay confirmar):
 *  - Tem estacionamento? (próprio, conveniado ou só na rua)
 *  - Qual a idade mínima? (/informacoes fala em menores de 16 acompanhados;
 *    /politica-de-menores fala em qualquer menor só com um dos pais)
 *  - Quanto custa a entrada? (varia por show; falta uma faixa de preço oficial)
 */
const BAR_FAQ = [
  {
    q: "Onde fica o Clay Highway Bar?",
    a: "O Clay Highway Bar fica na Linha Verde (BR-116), 17.253, no Capão Raso, zona sul de Curitiba. O letreiro iluminado fica à beira da via. No site tem o botão Como chegar, com rota pronta no Google Maps e no Waze, e o mapa logo aqui nesta página.",
  },
  {
    q: "Que dias o Clay abre?",
    a: "O Clay abre três dias por semana: sexta e sábado a partir das 20h e domingo a partir das 19h. De segunda a quinta a casa fica fechada, a não ser em datas especiais anunciadas na agenda. O horário de cada show está na página do evento.",
  },
  {
    q: "Que tipo de música toca no Clay?",
    a: "Bandas cover, tributos, bandas autorais, noites de flashback, nu metal, rock nacional e shows especiais, sempre ao vivo. Na agenda do Clay já passaram o Nu Metal Generation, o Curitiba Autoral Lab, tributos a AC/DC, Legião Urbana e Raul Seixas, e a Camisa de Vênus na turnê de 40 anos. A programação muda toda semana.",
  },
  {
    q: "Como comprar ingresso?",
    a: "Cada show tem sua página na agenda do site, com o botão Comprar ingresso, que abre a plataforma oficial do evento, como Meaple ou Sympla. Alguns shows têm entrada free, e outros têm venda direta pelas bandas. Em datas com Nome na Lista, quem põe o nome na lista e chega até as 21h paga valor promocional na portaria.",
  },
  {
    q: "O Clay Highway Bar já teve outro nome?",
    a: "Sim. O Clay Highway Bar é o antigo Claymore Highway Bar. O nome mudou, mas a casa é a mesma: o bar de rock da Linha Verde (BR-116), 17.253, no Capão Raso, em Curitiba, aberto desde dezembro de 2015, com shows ao vivo de sexta a domingo.",
  },
  {
    q: "O Clay é bem avaliado?",
    a: "Sim. O Clay Highway Bar é o bar de rock mais avaliado de Curitiba, com nota 4,7 no Google e mais de 9.400 avaliações de quem já foi. As avaliações ficam no perfil do Google Maps, que você abre pelo botão Ver no Google Maps nesta página.",
  },
];

const DESCRICAO =
  "Clay Highway Bar, bar de rock em Curitiba na Linha Verde desde 2015: bandas cover, tributos, autorais, flashback, nu metal e rock nacional. Nota 4,7 no Google.";

export const metadata: Metadata = {
  title: { absolute: "Bar de rock em Curitiba na Linha Verde | Clay Highway Bar" },
  description: DESCRICAO,
  alternates: { canonical: "/bar-de-rock-curitiba" },
  openGraph: {
    title: "Bar de rock em Curitiba na Linha Verde | Clay Highway Bar",
    description: DESCRICAO,
    url: `${SITE.url}/bar-de-rock-curitiba`,
  },
};

// Revalida de hora em hora para a lista de próximos shows se atualizar sozinha.
export const revalidate = 3600;

export default function BarDeRockCuritibaPage() {
  const proximos = getUpcomingEvents(6);

  return (
    <>
      <JsonLd data={localBusinessSchema()} />
      <JsonLd data={faqSchema(BAR_FAQ)} />

      <section className="mx-auto max-w-3xl px-5 py-16">
        <p className="text-sm font-semibold tracking-widest text-accent">
          BAR DE ROCK EM CURITIBA
        </p>
        <h1 className="font-display mt-3 text-4xl leading-tight text-white sm:text-6xl">
          Clay Highway Bar: bar de rock em Curitiba na Linha Verde
        </h1>

        <div className="mt-8 space-y-6 text-lg leading-relaxed text-fog">
          <p>
            O <strong>Clay Highway Bar</strong> (antigo Claymore Highway Bar) é
            um <strong>bar de rock em Curitiba</strong> com banda ao vivo toda
            semana. Fica na <strong>Linha Verde (BR-116), 17.253, no Capão
            Raso</strong>, e está aberto desde dezembro de 2015.
          </p>
          <p>
            É <strong>o bar de rock mais avaliado de Curitiba</strong>: nota 4,7
            no Google, com mais de 9.400 avaliações.
          </p>
        </div>

        <div className="mt-10 max-w-2xl space-y-5 leading-relaxed text-fog">
          <h2 className="font-display text-2xl text-white">O que toca no Clay</h2>
          <p>
            A programação muda toda semana e mistura bandas cover, tributos,
            bandas autorais, noites de flashback, nu metal, rock nacional e shows
            especiais. Já passaram pelo palco o Nu Metal Generation, o Curitiba
            Autoral Lab com bandas da cidade, tributos a AC/DC, Legião Urbana e
            Raul Seixas, a Camisa de Vênus na turnê de 40 anos e o aniversário de
            11 anos da casa, com tributos a Raimundos, O Rappa, Charlie Brown Jr.
            e Legião Urbana.
          </p>

          {proximos.length > 0 && (
            <>
              <h2 className="font-display mt-2 text-2xl text-white">
                Próximos shows no Clay
              </h2>
              <ul className="space-y-2">
                {proximos.map((e) => (
                  <li key={e.id}>
                    <Link
                      href={`/evento/${e.id}`}
                      className="hover:text-accent"
                    >
                      <span className="font-semibold text-white">
                        {formatEventDate(e.date).short}
                      </span>{" "}
                      · {e.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <p>
                <Link
                  href="/agenda"
                  className="font-medium text-accent hover:underline"
                >
                  Ver a agenda completa →
                </Link>
              </p>
            </>
          )}

          <h2 className="font-display mt-2 text-2xl text-white">Quando abre</h2>
          <p>
            O Clay abre <strong>sexta e sábado a partir das 20h</strong> e{" "}
            <strong>domingo a partir das 19h</strong>. Em datas especiais, como
            feriados, pode ter show em outro dia: confira sempre a agenda.
          </p>

          <h2 className="font-display mt-2 text-2xl text-white">
            Ingresso e Nome na Lista
          </h2>
          <p>
            Cada show tem a sua página na agenda, com o botão para comprar o
            ingresso na plataforma oficial do evento. Alguns shows têm entrada
            free. Nas datas com{" "}
            <Link
              href="/nome-na-lista"
              className="font-medium text-accent hover:underline"
            >
              Nome na Lista
            </Link>
            , quem coloca o nome na lista e chega até as 21h paga valor
            promocional na portaria. Para assistir com o grupo, a casa tem
            camarotes, com reserva pelo WhatsApp.
          </p>

          <h2 className="font-display mt-2 text-2xl text-white">Como chegar</h2>
          <p>
            O Clay fica na Linha Verde, no Capão Raso, zona sul de Curitiba, com o
            letreiro iluminado à beira da via. Quem mora no{" "}
            <strong>Capão Raso</strong>, no <strong>Pinheirinho</strong>, no{" "}
            <strong>Sítio Cercado</strong>, no <strong>Novo Mundo</strong>, no{" "}
            <strong>Portão</strong>, no <strong>Xaxim</strong> ou na{" "}
            <strong>Fazendinha</strong> está perto da casa.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={SITE.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-accent hover:underline"
            >
              Rota no Google Maps →
            </a>
            <a
              href={SITE.wazeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-accent hover:underline"
            >
              Abrir no Waze →
            </a>
          </div>
        </div>

        {/* Bloco de informações práticas */}
        <div className="mt-10 grid gap-4 rounded-2xl border border-border bg-surface p-6 sm:grid-cols-2">
          <div>
            <h2 className="font-display text-xl text-white">Onde fica</h2>
            <p className="mt-2 text-fog">{fullAddress()}</p>
            <a
              href={SITE.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-sm font-medium text-accent hover:underline"
            >
              Ver no Google Maps →
            </a>
          </div>
          <div>
            <h2 className="font-display text-xl text-white">Horário</h2>
            <ul className="mt-2 space-y-0.5 text-fog">
              {SITE.openingHoursDisplay.map((h) => (
                <li key={h.label} className="flex justify-between gap-4">
                  <span className="text-muted">{h.label}</span>
                  <span>{h.value}</span>
                </li>
              ))}
            </ul>
            <h2 className="font-display mt-4 text-xl text-white">Contato</h2>
            <p className="mt-2 text-fog">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent"
              >
                {SITE.telephone}
              </a>{" "}
              <span className="text-muted">(WhatsApp)</span>
            </p>
            <p className="text-fog">
              <a href={`mailto:${SITE.email}`} className="hover:text-accent">
                {SITE.email}
              </a>
            </p>
            <SocialLinks className="mt-4" />
          </div>
        </div>

        {/* MAPA */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-border">
          <iframe
            src={SITE.mapsEmbedUrl}
            title="Mapa do Clay Highway Bar em Curitiba"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full min-h-[280px] w-full"
          />
        </div>

        {/* PERGUNTAS FREQUENTES */}
        <div className="mt-10">
          <h2 className="font-display text-2xl text-white">
            Perguntas frequentes
          </h2>
          <dl className="mt-4 space-y-4 text-fog">
            {BAR_FAQ.map((f) => (
              <div key={f.q}>
                <dt className="font-semibold text-white">{f.q}</dt>
                <dd className="mt-1">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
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
            href="/#como-chegar"
            className="rounded-lg border border-border px-6 py-3 font-semibold text-fog transition-colors hover:border-accent hover:text-accent"
          >
            Como chegar
          </Link>
        </div>
      </section>
    </>
  );
}

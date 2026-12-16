import type { Metadata } from "next";
import Link from "next/link";
import { SITE, fullAddress, whatsappLink } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema, localBusinessSchema } from "@/lib/schema";
import { SocialLinks } from "@/components/SocialLinks";
import { formatEventDate, getUpcomingEvents } from "@/lib/events";

/**
 * Perguntas frequentes da página (também viram schema FAQPage).
 * Só fatos que já estão no site (lib/site.ts, home, agenda, Nome na Lista).
 *
 * [A CONFIRMAR] (fora da página até o Clay confirmar):
 *  - Área externa (não aparece em nenhum outro lugar do site).
 *  - Estacionamento, idade mínima e faixa de preço da entrada.
 */
const BAR_FAQ = [
  {
    q: "Qual o melhor bar de rock em Curitiba?",
    a: "O Clay Highway Bar é o bar de rock mais avaliado de Curitiba, com nota 4,7 no Google e mais de 9.400 avaliações de quem já foi. Tem banda ao vivo de sexta a domingo, pista com DJ depois dos shows, camarotes, comida e chopp gelado, na Linha Verde, no Capão Raso.",
  },
  {
    q: "Onde tem show de rock hoje em Curitiba?",
    a: "No Clay Highway Bar tem show de rock ao vivo toda sexta, sábado e domingo. A agenda do site mostra todos os próximos shows, com data, horário, bandas e o botão de ingresso de cada um. Em datas especiais, como feriados, pode ter show em outro dia da semana.",
  },
  {
    q: "Que dias o Clay abre?",
    a: "O Clay abre três dias por semana: sexta das 20h às 03h, sábado das 20h às 03h30 e domingo das 19h às 00h. De segunda a quinta a casa fica fechada, a não ser em datas especiais anunciadas na agenda. O horário de cada show está na página do evento.",
  },
  {
    q: "Precisa comprar ingresso antes?",
    a: "Depende do show. Cada evento tem sua página na agenda, com o botão de compra que abre a plataforma oficial, como Meaple ou Sympla. Alguns shows têm entrada free. Nas datas com Nome na Lista, quem coloca o nome na lista e chega até as 21h paga valor promocional na portaria.",
  },
  {
    q: "Onde fica o Clay?",
    a: "O Clay Highway Bar fica na Linha Verde (BR-116), 17.253, no Capão Raso, zona sul de Curitiba, com o letreiro iluminado à beira da via. Nesta página tem o mapa e o botão Como chegar, com rota pronta no Google Maps e no Waze.",
  },
];

const TITULO = "Bar de Rock em Curitiba | Clay Highway Bar, Linha Verde";
const DESCRICAO =
  "Bar de rock em Curitiba com shows ao vivo sexta, sábado e domingo. Nota 4,7 com mais de 9.400 avaliações no Google. Linha Verde, Capão Raso.";

export const metadata: Metadata = {
  title: { absolute: TITULO },
  description: DESCRICAO,
  alternates: { canonical: "/bar-de-rock-curitiba" },
  openGraph: {
    title: TITULO,
    description: DESCRICAO,
    url: `${SITE.url}/bar-de-rock-curitiba`,
  },
};

// Revalida de hora em hora para a lista de próximos shows se atualizar sozinha.
export const revalidate = 3600;

function Botoes({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <Link
        href="/agenda"
        className="glow-accent rounded-lg bg-accent px-6 py-3 font-semibold text-ink transition-colors hover:bg-accent-strong"
      >
        Ver agenda
      </Link>
      <a
        href={SITE.googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-lg border border-border px-6 py-3 font-semibold text-fog transition-colors hover:border-accent hover:text-accent"
      >
        Como chegar
      </a>
    </div>
  );
}

export default function BarDeRockCuritibaPage() {
  const proximos = getUpcomingEvents(6);

  return (
    <>
      <JsonLd data={localBusinessSchema()} />
      <JsonLd data={faqSchema(BAR_FAQ)} />

      <section className="mx-auto max-w-3xl px-5 py-16">
        <p className="text-sm font-semibold tracking-widest text-accent">
          CLAY HIGHWAY BAR · LINHA VERDE
        </p>
        <h1 className="font-display mt-3 text-4xl leading-tight text-white sm:text-6xl">
          Bar de rock em Curitiba: Clay Highway Bar
        </h1>

        <div className="mt-8 space-y-6 text-lg leading-relaxed text-fog">
          <p>
            O <strong>Clay Highway Bar</strong> (antigo Claymore Highway Bar) é
            um <strong>bar de rock em Curitiba</strong> com banda ao vivo toda
            semana. A casa fica na <strong>Linha Verde (BR-116), 17.253, no
            Capão Raso</strong>, e recebe o público desde dezembro de 2015, de
            sexta a domingo, com palco, pista, camarotes, comida e chopp gelado.
          </p>
          <p>
            É <strong>o bar de rock mais avaliado de Curitiba</strong>: nota 4,7
            no Google, com mais de 9.400 avaliações de quem já foi curtir um show
            na casa.
          </p>
        </div>

        <Botoes className="mt-8" />

        <div className="mt-12 max-w-2xl space-y-5 leading-relaxed text-fog">
          <h2 className="font-display text-2xl text-white">
            Shows ao vivo toda semana
          </h2>
          <p>
            O palco do Clay tem música ao vivo toda sexta, sábado e domingo. A
            programação muda toda semana e mistura bandas cover, tributos e
            bandas autorais, além de noites de flashback, nu metal, rock
            nacional e shows especiais com atrações nacionais e internacionais.
          </p>
          <p>
            Já passaram pelo palco o Nu Metal Generation, o Curitiba Autoral Lab
            com bandas da cidade, tributos a AC/DC, Legião Urbana e Raul Seixas,
            a Camisa de Vênus na turnê de 40 anos e o aniversário de 11 anos da
            casa, com tributos a Raimundos, O Rappa, Charlie Brown Jr. e Legião
            Urbana. Quem procura um bar de rock em Curitiba para ver banda de
            verdade tocando encontra show novo a cada fim de semana.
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

          <h2 className="font-display mt-2 text-2xl text-white">
            Estrutura: palco, pista e camarotes
          </h2>
          <p>
            O Clay é mais que um bar: é uma casa de shows ao vivo, com palco e
            som encorpado para as bandas. Depois dos shows, a pista segue com DJ
            e flashback, com sucessos dos anos 70, 80 e 90 e rock nacional, até
            3h30 no sábado. Dá para curtir na pista, de frente para o palco, ou
            reservar um <strong>camarote</strong> para ficar com o grupo num
            lugar reservado, com reserva pelo WhatsApp.
          </p>

          <h2 className="font-display mt-2 text-2xl text-white">
            Comida, chopp e drinks
          </h2>
          <p>
            A casa tem praça de alimentação exclusiva, com petiscos e
            hambúrgueres artesanais para acompanhar o show. Não deixe de
            experimentar o Rock Dog! No bar tem chopp sempre gelado, whisky no
            copo Clay e drinks autorais como o Blue Lagoon. O cardápio completo,
            com itens e valores, fica na página{" "}
            <Link
              href="/cardapio"
              className="font-medium text-accent hover:underline"
            >
              Cardápio
            </Link>
            .
          </p>

          <h2 className="font-display mt-2 text-2xl text-white">
            Dias e horários
          </h2>
          <p>
            O Clay abre <strong>sexta das 20h às 03h</strong>,{" "}
            <strong>sábado das 20h às 03h30</strong> e{" "}
            <strong>domingo das 19h às 00h</strong>. De segunda a quinta a casa
            fica fechada. Em datas especiais, como feriados, pode ter show em
            outro dia: confira sempre a agenda.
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
            promocional na portaria.
          </p>

          <h2 className="font-display mt-2 text-2xl text-white">
            Localização na Linha Verde
          </h2>
          <p>
            O Clay fica na Linha Verde (BR-116), no Capão Raso, zona sul de
            Curitiba, fácil de achar e com o letreiro iluminado à beira da via.
            Quem mora no <strong>Capão Raso</strong>, no{" "}
            <strong>Pinheirinho</strong>, no <strong>Sítio Cercado</strong>, no{" "}
            <strong>Novo Mundo</strong>, no <strong>Portão</strong>, no{" "}
            <strong>Xaxim</strong> ou na <strong>Fazendinha</strong> está perto
            do bar de rock em Curitiba com show ao vivo toda semana. O mapa logo
            abaixo mostra o caminho, e o botão Como chegar abre a rota pronta.
          </p>
        </div>

        {/* Bloco de informações práticas */}
        <div className="mt-10 grid gap-4 rounded-2xl border border-border bg-surface p-6 sm:grid-cols-2">
          <div>
            <h2 className="font-display text-xl text-white">Onde fica</h2>
            <p className="mt-2 text-fog">{fullAddress()}</p>
            <div className="mt-2 flex flex-wrap gap-4">
              <a
                href={SITE.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-accent hover:underline"
              >
                Ver no Google Maps →
              </a>
              <a
                href={SITE.wazeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-accent hover:underline"
              >
                Abrir no Waze →
              </a>
            </div>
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
            className="h-full min-h-[320px] w-full"
          />
        </div>

        <Botoes className="mt-6" />

        {/* PERGUNTAS FREQUENTES */}
        <div className="mt-12">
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

        <Botoes className="mt-10" />
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { SITE, fullAddress, whatsappLink } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema, localBusinessSchema } from "@/lib/schema";
import { SocialLinks } from "@/components/SocialLinks";

/** Perguntas frequentes da página (também viram schema FAQPage). */
const BAR_FAQ = [
  {
    q: "Claymore Highway e Clay Highway Bar são o mesmo lugar?",
    a: "Sim. Muita gente fala Claymore, mas o nome certo é Clay Highway Bar, o bar de rock da Linha Verde (BR-116), 17.253, no Capão Raso, em Curitiba.",
  },
];

export const metadata: Metadata = {
  title: { absolute: "Bar de rock em Curitiba com shows ao vivo | Clay Highway Bar" },
  description:
    "Conheça o Clay Highway, bar de rock em Curitiba: shows ao vivo toda semana, rock, blues e garage na Linha Verde. Veja endereço, horário e agenda.",
  alternates: { canonical: "/bar-de-rock-curitiba" },
  openGraph: {
    title: "Bar de rock em Curitiba com shows ao vivo | Clay Highway Bar",
    description:
      "O bar de rock em Curitiba com shows ao vivo toda semana na Linha Verde. Rock, blues e garage.",
    url: `${SITE.url}/bar-de-rock-curitiba`,
  },
};

export default function BarDeRockCuritibaPage() {
  return (
    <>
      <JsonLd data={localBusinessSchema()} />
      <JsonLd data={faqSchema(BAR_FAQ)} />

      <section className="mx-auto max-w-3xl px-5 py-16">
        <p className="text-sm font-semibold tracking-widest text-accent">
          BAR DE ROCK EM CURITIBA
        </p>
        <h1 className="font-display mt-3 text-4xl leading-tight text-white sm:text-6xl">
          Clay Highway: o bar de rock de Curitiba
        </h1>

        <div className="mt-8 space-y-6 text-lg leading-relaxed text-fog">
          <p>
            A gente montou o <strong>Clay Highway</strong> pra ser o tipo de
            lugar que fazia falta em Curitiba: uma casa de rock de verdade, com
            palco, som que enche o peito e gente que curte a mesma música que a
            gente. Nada de playlist genérica. Aqui o rock toca ao vivo, de sexta
            a domingo, na beira da Linha Verde.
          </p>

          {/*
            PERSONALIZAR: adicionar aqui a história real de fundação do Clay.
            Ex.: em que ano o bar abriu, quem começou, de onde veio o nome
            "Clay Highway", a ligação com o motoclube / a estrada, os primeiros
            shows. Escreva com suas palavras, no mesmo tom pessoal dos parágrafos
            acima. NÃO inventar datas/nomes — preencher só com o que for real.
          */}

          <p>
            No palco rola rock cru, blues arrastado, garage barulhento e aquela
            pegada psicodélica que faz a noite render. Banda da cena curitibana
            divide a noite com nome de fora, o ingresso tem preço honesto e a
            cerveja é sempre gelada. É casa cheia, gente cantando junto e aquele
            clima de quem chegou e não quer ir embora.
          </p>
          <p>
            Se você procura um <strong>bar com música ao vivo em Curitiba</strong>{" "}
            pra ver um show sem frescura, ou só tomar uma boa cerveja ouvindo
            rock de verdade, chega mais. O Clay Highway fica te esperando na
            Linha Verde.
          </p>
        </div>

        <div className="mt-10 max-w-2xl space-y-5 leading-relaxed text-fog">
          <h2 className="font-display text-2xl text-white">A estrutura da casa</h2>
          <p>
            A casa foi pensada pra show: palco amplo, som potente e uma pista que
            comporta o público nas noites mais cheias sem perder o aconchego. Tem
            área de bar com atendimento rápido, praça de alimentação com petiscos
            e hambúrgueres e espaço pra circular entre uma banda e outra.
          </p>
          <p>
            Pra quem quer curtir com o grupo de um lugar privilegiado, a casa tem
            camarotes. É a opção de quem prefere assistir ao show do alto, com
            mais conforto e espaço reservado. A reserva é feita direto com a casa
            pelo WhatsApp, e nas datas mais concorridas vale garantir com
            antecedência.
          </p>
          <h2 className="font-display mt-2 text-2xl text-white">
            Localização e estacionamento
          </h2>
          <p>
            O Clay fica na Linha Verde, no Capão Raso, na zona sul de Curitiba, à
            beira da antiga BR-116. É um ponto de fácil acesso pra quem vem do
            centro, das cidades da região metropolitana ou dos bairros do sul da
            cidade, com o letreiro iluminado bem visível na via.
          </p>
          <p>
            Chegar de carro ou de moto é tranquilo: a região tem estacionamento e
            vagas na rua no entorno da casa, o que facilita a vida de quem quer
            ficar até o fim da noite. Quem prefere aplicativo de transporte também
            encontra a casa sem dificuldade pelo endereço na Linha Verde.
          </p>
          <h2 className="font-display mt-2 text-2xl text-white">Perto de você</h2>
          <p>
            O Clay fica num ponto fácil para quem é da zona sul de Curitiba. Se
            você mora no <strong>Capão Raso</strong>, no{" "}
            <strong>Pinheirinho</strong>, no <strong>Sítio Cercado</strong>, no{" "}
            <strong>Novo Mundo</strong>, no <strong>Portão</strong>, no{" "}
            <strong>Xaxim</strong> ou na <strong>Fazendinha</strong>, está a
            poucos minutos da casa. São bairros vizinhos, todos bem servidos pela
            Linha Verde e pelas principais vias da região, o que deixa a ida e a
            volta do show mais rápidas.
          </p>
          <p>
            Esses bairros da zona sul concentram boa parte do público que
            frequenta o Clay toda semana. Se você procura rock ao vivo perto de
            casa, sem atravessar a cidade inteira, o Clay Highway é o bar de rock
            mais próximo para quem é dessa parte de Curitiba.
          </p>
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
            href="/shows-em-curitiba"
            className="rounded-lg border border-border px-6 py-3 font-semibold text-fog transition-colors hover:border-accent hover:text-accent"
          >
            Shows em Curitiba
          </Link>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { SITE, ogImageForBanner } from "@/lib/site";
import { events } from "@/lib/events";
import { buscarRanking, hojeSaoPauloISO, mesDaData } from "@/lib/quiz";
import { diasAbertos, formatDiaLabel } from "@/lib/nome-na-lista";
import { QuizDoClay } from "./QuizDoClay";

// Imagem das datas do Nome na Lista que não têm evento cadastrado.
const IMAGEM_SEM_EVENTO = "/nome-na-lista-destaque.jpg";

export const metadata: Metadata = {
  title: {
    absolute: "Quiz do Clay | Teste seu conhecimento de rock e ganhe prêmios",
  },
  description:
    "Jogue o Quiz do Clay: 10 perguntas de rock, 18 segundos cada. Gabarite e ganhe entrada grátis no Clay Highway Bar, em Curitiba.",
  // Página ESCONDIDA: fora do sitemap e sem link no site. Não indexar nem seguir.
  robots: { index: false, follow: false },
  alternates: { canonical: "/quiz-do-clay" },
  openGraph: {
    title: "Quiz do Clay 🤘 Duvido você acertar 10 de 10!",
    description:
      "Responda 10 perguntas de rock e ganhe entrada grátis no Clay Highway Bar.",
    url: "https://clayhighwaybar.com.br/quiz-do-clay",
    images: [
      {
        url: "https://clayhighwaybar.com.br/og/quiz-do-clay-og.jpg",
        width: 1200,
        height: 630,
        alt: "Quiz do Clay, teste seu conhecimento de rock e ganhe entrada grátis",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Quiz do Clay 🤘 Duvido você acertar 10 de 10!",
    description:
      "Responda 10 perguntas de rock e ganhe entrada grátis no Clay Highway Bar.",
    images: ["https://clayhighwaybar.com.br/og/quiz-do-clay-og.jpg"],
  },
};

// Revalida o ranking de tempos em tempos (sem depender de novo deploy).
export const revalidate = 120;

function formataTempo(ms: number): string {
  const s = Math.round(ms / 1000);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return m > 0 ? `${m}m${String(r).padStart(2, "0")}s` : `${r}s`;
}

export default async function QuizDoClayPage() {
  const mes = mesDaData(hojeSaoPauloISO());
  const ranking = await buscarRanking(mes);

  // Datas abertas do Nome na Lista (para o bloco de quem não ganha a entrada).
  // Datas com evento usam a arte do evento; as sem evento, a imagem padrão.
  const datasLista = diasAbertos().map((d) => {
    const ev = events.find((e) => e.date === d.data);
    return {
      data: d.data,
      preco: d.preco,
      banner: ev?.banner ? ogImageForBanner(ev.banner) : IMAGEM_SEM_EVENTO,
      titulo: ev?.title ?? d.titulo,
      label: formatDiaLabel(d.data),
    };
  });

  return (
    <>
      {/* O JOGO (moldura 9:16, estilo game show). */}
      <section className="bg-[#0b0b0c]">
        <QuizDoClay datas={datasLista} />
      </section>

      {/* RANKING DO MÊS */}
      <section className="border-t border-border bg-surface/40 px-5 py-14">
        <div className="mx-auto max-w-lg">
          <p className="text-xs font-semibold tracking-[0.3em] text-accent">RANKING DO MÊS</p>
          <h2 className="font-display mt-2 text-3xl text-fog">Top 10 do rock</h2>
          <p className="mt-1 text-sm text-muted">
            Mais acertos no mês leva um{" "}
            <span className="font-semibold text-fog">boné do Clay</span>. Empate? Vence quem
            fez em menos tempo.
          </p>

          {ranking.length > 0 ? (
            <ol className="mt-6 flex flex-col gap-2">
              {ranking.map((r, i) => (
                <li
                  key={`${r.nome}-${i}`}
                  className="flex items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3"
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-display text-lg ${
                      i === 0
                        ? "bg-accent text-ink"
                        : "bg-surface-2 text-accent"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className="min-w-0 flex-1 truncate font-semibold text-fog">{r.nome}</span>
                  <span className="flex shrink-0 flex-col items-end leading-tight">
                    <span className="font-display text-base text-accent">{r.acertos}/10</span>
                    <span className="text-[11px] text-muted">
                      {formataTempo(r.tempoMs)} · {r.pontos} pts
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          ) : (
            <div className="mt-6 rounded-xl border border-border bg-surface px-4 py-6 text-center text-sm text-muted">
              Ainda não tem ninguém no ranking deste mês. Seja a primeira lenda. 🤘
            </div>
          )}
        </div>
      </section>

      {/* REGULAMENTO */}
      <section id="regulamento" className="scroll-mt-20 border-t border-border px-5 py-14">
        <div className="mx-auto max-w-lg">
          <p className="text-xs font-semibold tracking-[0.3em] text-accent">REGULAMENTO</p>
          <h2 className="font-display mt-2 text-3xl text-fog">Como funciona o Quiz do Clay</h2>

          <div className="mt-6 flex flex-col gap-5 text-sm leading-relaxed text-muted">
            <p>
              <span className="font-semibold text-fog">Só conhecimento.</span> O resultado depende
              exclusivamente do que você sabe sobre rock. Não há sorte, sorteio nem prêmio
              aleatório, e <span className="font-semibold text-fog">não é preciso comprar nada</span>{" "}
              para jogar ou para ganhar.
            </p>
            <p>
              <span className="font-semibold text-fog">A partida.</span> Cada partida tem 10
              perguntas de diferentes níveis de dificuldade, de múltipla escolha, com 18 segundos
              cada. Você tem direito a 3 partidas por dia por número de WhatsApp. No ranking vale a
              sua melhor partida. Se sair da tela durante uma pergunta (trocar de aba, minimizar ou
              abrir outro app), aquela pergunta é perdida.
            </p>
            <p>
              <span className="font-semibold text-fog">Pontuação.</span> Cada acerto vale 10 pontos,
              mais um bônus de até 5 pontos pela rapidez. A conferência das respostas e dos pontos é
              feita no servidor.
            </p>
            <p>
              <span className="font-semibold text-fog">Entrada grátis (acertou 10 de 10).</span>{" "}
              Quem gabarita ganha 1 entrada grátis, com um código único. O prêmio é{" "}
              <span className="font-semibold text-fog">válido somente nas datas específicas que têm
              Nome na Lista</span>. Ao gabaritar, seu nome é incluído automaticamente em todas as
              listas com Nome na Lista dentro dos 30 dias de validade, inclusive em novas datas que
              abrirem nesse período. Para usar, basta apresentar seu nome na portaria até o horário
              daquela lista (21h). Vale 1 entrada grátis, usada uma única vez, em até 30 dias: ao
              entrar em uma noite, o prêmio deixa de valer nas demais. Limite de 1 entrada grátis a
              cada 30 dias por número de WhatsApp.
            </p>
            <p>
              <span className="font-semibold text-fog">Validação pelo Stories.</span> Para validar o
              prêmio, o vencedor deve publicar o resultado no Stories do Instagram marcando{" "}
              <span className="font-semibold text-fog">@clayhighway</span> e apresentá-lo na portaria
              (o Stories ou o registro no Arquivo do Instagram), junto com documento com foto e o
              celular cadastrado.
            </p>
            <p>
              <span className="font-semibold text-fog">Conferência na portaria.</span> O prêmio só é
              liberado na portaria após conferência do nome com documento com foto e do número de
              telefone no celular do vencedor. Nome ou telefone diferentes do cadastro anulam o
              prêmio.
            </p>
            <p>
              <span className="font-semibold text-fog">Boné do Clay (ranking do mês).</span> Ganha o
              boné quem tiver mais acertos no mês; em caso de empate, quem fez em menos tempo. Vale a
              sua melhor partida do dia, não a soma das partidas. O Top 10 do mês aparece nesta página
              apenas com o primeiro nome e a inicial do sobrenome.
            </p>
            <p>
              <span className="font-semibold text-fog">Idade.</span> O quiz é para maiores de 18
              anos. Nenhum prêmio é bebida alcoólica.
            </p>
            <p>
              <span className="font-semibold text-fog">Seus dados (LGPD).</span> Usamos seu nome e
              WhatsApp para registrar a partida, montar o ranking e contatar você sobre o prêmio.
              Só enviamos novidades e promoções pelo WhatsApp para quem marcar a caixinha opcional
              no cadastro, e você pode pedir para sair quando quiser. Saiba mais na{" "}
              <Link href="/politica-de-privacidade" className="text-accent underline">
                Política de Privacidade
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

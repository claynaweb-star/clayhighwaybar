import { NextResponse, type NextRequest } from "next/server";
import {
  callListaWebhook,
  COOKIE_NAME,
  logWebhookFailure,
  looksLikeHtml,
  normalizeLista,
  verifySessionToken,
} from "@/lib/portaria";
import { diasDaPortaria } from "@/lib/nome-na-lista";

export const dynamic = "force-dynamic";
// Tempo máximo da função (segundos): a lista espera a planilha por até 25 s.
export const maxDuration = 26;

const SEM_CACHE = { "Cache-Control": "no-store" };

/**
 * Erro da lista com a causa TÉCNICA em `detalhe` (nunca nome, telefone ou
 * e-mail). A portaria mostra o detalhe em letra pequena para a equipe saber o
 * que aconteceu.
 */
function falha(detalhe: string, status = 502) {
  return NextResponse.json(
    { ok: false, error: "Nao foi possivel carregar a lista.", detalhe },
    { status, headers: SEM_CACHE },
  );
}

export async function POST(request: NextRequest) {
  if (!verifySessionToken(request.cookies.get(COOKIE_NAME)?.value)) {
    return NextResponse.json(
      { ok: false, error: "Sessao expirada. Entre novamente." },
      { status: 401, headers: SEM_CACHE },
    );
  }

  let data = "";
  try {
    const body = (await request.json()) as { data?: unknown };
    if (typeof body?.data === "string") data = body.data.trim();
  } catch {
    // corpo inválido tratado abaixo
  }

  // Só dias válidos da portaria (a noite atual e os dias futuros marcados).
  // Devolve os dias que o servidor aceita para o celular se acertar sozinho
  // (ex.: relógio ou fuso do aparelho diferente do servidor).
  const validos = diasDaPortaria().map((d) => d.data);
  if (!validos.includes(data)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Dia invalido.",
        detalhe: `dia recebido "${data || "vazio"}"; dias da portaria no servidor: ${validos.join(", ") || "nenhum"}`,
        dias: validos,
      },
      { status: 400, headers: SEM_CACHE },
    );
  }

  // A planilha pode demorar: espera até 25 s (a função da Netlify aguenta 26 s).
  const resultado = await callListaWebhook(
    { action: "list", data },
    { timeoutMs: 25_000 },
  );

  if (!resultado.ok) {
    logWebhookFailure("list", resultado.cause);
    return falha(resultado.cause);
  }

  const texto = resultado.text.trim();
  if (looksLikeHtml(texto)) {
    // Costuma ser o Apps Script estourando a espera da trava (LockService)
    // quando muitos pedidos chegam juntos, ou a página de erro/login do Google.
    const causa =
      "planilha respondeu com pagina HTML (fila ocupada ou erro do Google)";
    logWebhookFailure("list", causa);
    return falha(causa);
  }
  if (texto === "forbidden") {
    logWebhookFailure("list", "forbidden (token diferente)");
    return falha("planilha recusou o token (forbidden)");
  }

  try {
    const lista = normalizeLista(JSON.parse(texto));
    return NextResponse.json({ ok: true, lista }, { headers: SEM_CACHE });
  } catch {
    logWebhookFailure("list", "resposta inesperada (JSON invalido)");
    return falha("resposta inesperada da planilha (JSON invalido)");
  }
}

"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  diaPadraoDaPortaria,
  diasDaPortaria,
  formatDiaExtenso,
  formatDiaLabel,
  formatReais,
  horaSaoPaulo,
  precoDoDia,
  PROMO_LIMITE,
  statusDoDia,
} from "@/lib/nome-na-lista";

/** Atualização automática da lista (ms). */
const INTERVALO_ATUALIZACAO = 30_000;

/** Tentativas da lista antes de mostrar o erro (1 + 2 novas tentativas). */
const TENTATIVAS = 3;
/** Espera entre tentativas (ms): 1 s e depois 2 s. */
const ESPERA_MS = 1000;
/** Tempo limite de cada tentativa (a rota espera a planilha por até 25 s). */
const TIMEOUT_TENTATIVA_MS = 25_000;
/** Tempo máximo das 3 tentativas juntas, até mostrar o erro e "Tentar de novo". */
const LIMITE_TOTAL_MS = 80_000;

/**
 * Última lista de cada dia guardada no próprio celular (localStorage), para a
 * portaria abrir na hora mesmo quando a planilha demora. Vale por 12 h (o mesmo
 * prazo da sessão) e só para os dias da portaria; o resto é apagado.
 */
const CACHE_PREFIXO = "portaria-lista:";
const CACHE_VALIDADE_MS = 12 * 60 * 60 * 1000;

type ListaSalva = { salvoEm: number; lista: ListItem[] };

function lerCache(dia: string): ListaSalva | null {
  try {
    const bruto = window.localStorage.getItem(CACHE_PREFIXO + dia);
    if (!bruto) return null;
    const c = JSON.parse(bruto) as ListaSalva;
    if (!c || !Array.isArray(c.lista) || typeof c.salvoEm !== "number") return null;
    if (Date.now() - c.salvoEm > CACHE_VALIDADE_MS) return null;
    return c;
  } catch {
    return null;
  }
}

function salvarCache(dia: string, c: ListaSalva) {
  try {
    window.localStorage.setItem(CACHE_PREFIXO + dia, JSON.stringify(c));
  } catch {
    // sem espaço ou modo privado: segue sem guardar
  }
}

/** Apaga listas guardadas de dias que já saíram da portaria ou vencidas. */
function limparCacheAntigo(diasValidos: string[]) {
  try {
    const ls = window.localStorage;
    for (let i = ls.length - 1; i >= 0; i--) {
      const k = ls.key(i);
      if (!k || !k.startsWith(CACHE_PREFIXO)) continue;
      const dia = k.slice(CACHE_PREFIXO.length);
      if (!diasValidos.includes(dia) || !lerCache(dia)) ls.removeItem(k);
    }
  } catch {
    // ignora
  }
}

function esperar(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

/** Folha de estilo de impressão (A4, fundo branco, letra preta, 12pt). */
const PRINT_CSS = `
@media print {
  @page { size: A4; margin: 1.5cm; }
  html, body { background: #fff !important; }
  body { color: #000 !important; font-size: 12pt; }
  .print-area { color: #000; }
  .print-area h1 { font-size: 14pt; margin: 0 0 8pt; }
  .print-area table { width: 100%; border-collapse: collapse; }
  .print-area th, .print-area td { border: 1px solid #000; padding: 4pt 6pt; text-align: left; vertical-align: top; }
  .print-area thead { display: table-header-group; }
  .print-area tr { break-inside: avoid; }
  .print-box { display: inline-block; width: 12pt; height: 12pt; border: 1px solid #000; }
  .print-rodape { margin-top: 10pt; font-size: 10pt; }
}
`;

type ListItem = {
  id: string;
  nome: string;
  telefone: string;
  entrou: boolean;
  hora: string | null;
  premioQuiz: string;
  codigoQuiz: string;
  premioUsado: boolean;
  premioUsadoData: string;
};

/** Remove acentos e caixa para busca tolerante. */
function normalizar(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

export function PortariaApp() {
  const diasPortaria = useMemo(() => diasDaPortaria(), []);
  const [autenticado, setAutenticado] = useState<boolean | null>(null);
  const [dia, setDia] = useState<string>(() => diaPadraoDaPortaria() ?? "");
  const [lista, setLista] = useState<ListItem[]>([]);
  // Hora em que a lista na tela veio da planilha (null = nada guardado ainda).
  const [salvoEm, setSalvoEm] = useState<number | null>(null);
  // Dia a que a lista na tela pertence (só guarda no celular se bater).
  const listaDiaRef = useRef<string | null>(null);
  const [busca, setBusca] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  // Causa técnica do último erro da lista (letra pequena, sem dados pessoais).
  const [erroDetalhe, setErroDetalhe] = useState<string | null>(null);
  // Tentativa em andamento quando a lista falha ("2 de 3").
  const [tentativa, setTentativa] = useState(0);
  const [agora, setAgora] = useState<Date>(() => new Date());
  const [diag, setDiag] = useState<string[] | null>(null);
  const [diagLoading, setDiagLoading] = useState(false);
  // Vencedor do Quiz cujo painel de "Liberar entrada grátis" está aberto.
  const [confirmandoId, setConfirmandoId] = useState<string | null>(null);

  const buscaRef = useRef<HTMLInputElement>(null);
  // Senha digitada no login (só em memória): se o celular "preencher" a busca
  // com ela, a busca é limpa na hora.
  const senhaRef = useRef<string>("");
  // Evita pedidos da lista em paralelo (cada um entra na fila da planilha).
  const emAndamentoRef = useRef(false);
  const pendenteRef = useRef(false);
  const pedidoRef = useRef(0);
  const inicioRef = useRef(0);
  const diaEmAndamentoRef = useRef("");
  const abortRef = useRef<AbortController | null>(null);
  const diaAtualRef = useRef(dia);
  diaAtualRef.current = dia;

  // Relógio de 1s para a faixa do topo.
  useEffect(() => {
    const t = setInterval(() => setAgora(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const status = dia ? statusDoDia(dia, agora) : "futuro";
  const relogio = horaSaoPaulo(agora).label;
  const preco = dia ? precoDoDia(dia) : null;

  /**
   * Carrega a lista do dia selecionado. Um pedido por vez: se já houver um em
   * andamento, marca para buscar de novo quando ele terminar. Se falhar, tenta
   * de novo (até 3 vezes) e, no máximo em LIMITE_TOTAL_MS, mostra o erro e o
   * botão "Tentar de novo", mantendo na tela a última lista boa.
   *
   * Cada tentativa tem tempo limite próprio (AbortController): no iPhone um
   * pedido pode ficar "pendurado" para sempre (tela bloqueada, troca de app,
   * rede móvel) e, sem limite, a trava de um-pedido-por-vez prendia a tela em
   * "Carregando lista..." sem erro.
   */
  const carregarLista = useCallback(async (opcoes?: { auto?: boolean; forcar?: boolean }) => {
    if (!dia) return;
    if (emAndamentoRef.current) {
      const travado = Date.now() - inicioRef.current > LIMITE_TOTAL_MS + 5000;
      const outroDia = diaEmAndamentoRef.current !== dia;
      if (!travado && !outroDia && !opcoes?.forcar) {
        // Atualização automática não acumula: a próxima vem em 30 s.
        if (!opcoes?.auto) pendenteRef.current = true;
        return;
      }
      // Pedido velho (preso ou de outro dia): cancela e começa um novo.
      abortRef.current?.abort();
    }
    emAndamentoRef.current = true;
    diaEmAndamentoRef.current = dia;
    inicioRef.current = Date.now();
    const inicio = inicioRef.current;
    const pedido = ++pedidoRef.current;
    const atual = () => pedido === pedidoRef.current && dia === diaAtualRef.current;
    setCarregando(true);

    let erroFinal: string | null = null;
    let detalheFinal: string | null = null;
    try {
      for (let i = 1; i <= TENTATIVAS; i++) {
        const restante = LIMITE_TOTAL_MS - (Date.now() - inicio);
        if (restante < 2500) break;
        if (atual()) setTentativa(i > 1 ? i : 0);
        const limite = Math.min(TIMEOUT_TENTATIVA_MS, restante);
        const ctrl = new AbortController();
        abortRef.current = ctrl;
        const timer = setTimeout(() => ctrl.abort(), limite);
        let res: Response | null = null;
        let data: {
          ok?: boolean;
          lista?: ListItem[];
          error?: string;
          detalhe?: string;
          dias?: string[];
        } | null = null;
        try {
          res = await fetch("/api/portaria/lista", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ data: dia }),
            cache: "no-store",
            credentials: "same-origin",
            signal: ctrl.signal,
          });
          if (res.status !== 401) data = await res.json().catch(() => null);
        } catch (e) {
          if (!atual()) return; // cancelado por um pedido mais novo
          erroFinal = "Nao foi possivel carregar a lista.";
          detalheFinal = ctrl.signal.aborted
            ? `o site nao respondeu em ${Math.round(limite / 1000)} s (tentativa ${i})`
            : `sem resposta do site (${e instanceof Error ? e.message : "rede"})`;
          res = null;
        } finally {
          clearTimeout(timer);
        }
        if (!atual()) return; // resposta de um dia que já foi trocado: ignora
        if (res) {
          if (res.status === 401) {
            setAutenticado(false);
            return;
          }
          // Qualquer resposta que não seja 401 prova que a sessão vale.
          setAutenticado(true);
          if (res.ok && data?.ok) {
            setErro(null);
            setErroDetalhe(null);
            const nova = Array.isArray(data.lista) ? data.lista : [];
            const quando = Date.now();
            listaDiaRef.current = dia;
            setSalvoEm(quando);
            setLista(nova);
            salvarCache(dia, { salvoEm: quando, lista: nova });
            return;
          }
          // Dia que o servidor não aceita (relógio/fuso do celular diferente):
          // pula para o primeiro dia válido do servidor.
          if (res.status === 400 && data?.dias?.length && !data.dias.includes(dia)) {
            setDia(data.dias[0]);
            return;
          }
          erroFinal = data?.error ?? "Nao foi possivel carregar a lista.";
          detalheFinal =
            data?.detalhe ??
            `resposta HTTP ${res.status} do site${data ? "" : " (nao veio JSON)"}`;
          if (res.status === 400) break; // erro do pedido: repetir não resolve
        }
        if (i < TENTATIVAS) await esperar(ESPERA_MS * i);
      }
      if (atual()) {
        setAutenticado((a) => (a === null ? true : a));
        setErro(erroFinal ?? "Nao foi possivel carregar a lista.");
        setErroDetalhe(
          `${detalheFinal ?? "tempo esgotado"} · ${horaSaoPaulo(new Date()).label}`,
        );
      }
    } finally {
      if (pedido === pedidoRef.current) {
        emAndamentoRef.current = false;
        setTentativa(0);
        setCarregando(false);
        if (pendenteRef.current) {
          pendenteRef.current = false;
          // Busca de novo com o estado mais recente (ex.: depois de liberar alguém).
          setTimeout(() => carregarListaRef.current?.(), 0);
        }
      }
    }
  }, [dia]);

  const carregarListaRef = useRef<((opcoes?: { auto?: boolean; forcar?: boolean }) => void) | null>(null);
  carregarListaRef.current = carregarLista;

  // Ao abrir ou trocar de dia: mostra na hora a última lista guardada no
  // celular (se houver); a lista nova da planilha entra por cima quando chegar.
  useEffect(() => {
    if (!dia) return;
    limparCacheAntigo(diasPortaria.map((d) => d.data));
    const c = lerCache(dia);
    if (c) {
      listaDiaRef.current = dia;
      setLista(c.lista);
      setSalvoEm(c.salvoEm);
      // Este celular já entrou antes: abre a tela da lista sem esperar. Se a
      // sessão tiver vencido, a resposta 401 volta para a senha.
      setAutenticado((a) => (a === null ? true : a));
    } else {
      listaDiaRef.current = null;
      setLista([]);
      setSalvoEm(null);
    }
  }, [dia, diasPortaria]);

  // Liberações feitas na tela também ficam guardadas no celular.
  useEffect(() => {
    if (!dia || listaDiaRef.current !== dia || salvoEm == null) return;
    salvarCache(dia, { salvoEm, lista });
  }, [lista, dia, salvoEm]);

  // Primeira carga e recarga ao trocar de dia.
  useEffect(() => {
    carregarLista();
  }, [carregarLista]);

  // Atualização automática a cada 30s, só com a aba visível.
  useEffect(() => {
    if (!autenticado) return;
    const tick = () => {
      if (document.visibilityState === "visible") carregarLista({ auto: true });
    };
    const t = setInterval(tick, INTERVALO_ATUALIZACAO);
    const onVis = () => {
      if (document.visibilityState === "visible") carregarLista({ forcar: true }); // volta ao app: recomeça (o iPhone pode ter deixado o pedido pendurado)
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      clearInterval(t);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [autenticado, carregarLista]);

  // Ao entrar: busca sempre começa vazia. Foco automático só no computador
  // (no celular o foco abre o teclado com a sugestão da senha salva).
  useEffect(() => {
    if (!autenticado) return;
    setBusca("");
    if (buscaRef.current) buscaRef.current.value = "";
    if (window.matchMedia("(pointer: fine)").matches) buscaRef.current?.focus();
  }, [autenticado]);

  /** Muda a busca, recusando o preenchimento automático com a senha. */
  function mudarBusca(valor: string) {
    if (senhaRef.current && valor.trim() === senhaRef.current) {
      setBusca("");
      return;
    }
    setBusca(valor);
  }

  const filtrada = useMemo(() => {
    const termo = normalizar(busca.trim());
    if (!termo) return lista;
    const termoDigitos = termo.replace(/\D/g, "");
    return lista.filter((item) => {
      if (normalizar(item.nome).includes(termo)) return true;
      if (termoDigitos) {
        const digitos = item.telefone.replace(/\D/g, "");
        if (digitos.includes(termoDigitos)) return true;
      }
      return false;
    });
  }, [lista, busca]);

  const naLista = lista.length;
  const entraram = lista.filter((i) => i.entrou).length;
  const rotuloLiberar = preco != null ? `Liberar R$ ${preco}` : "Liberar";

  async function alternarEntrada(item: ListItem) {
    const novoEntrou = !item.entrou;
    if (novoEntrou) {
      // Fora do dia/horário válido, confirmar antes de liberar.
      if (statusDoDia(dia, new Date()) !== "valida") {
        const ok = window.confirm("Liberar mesmo assim?");
        if (!ok) return;
      }
    } else {
      const ok = window.confirm(
        `Desfazer a liberacao de ${item.nome}? A pessoa volta para a lista.`,
      );
      if (!ok) return;
    }
    const horaLocal = horaSaoPaulo(new Date()).label.slice(0, 5);
    setLista((atual) =>
      atual.map((i) =>
        i.id === item.id
          ? { ...i, entrou: novoEntrou, hora: novoEntrou ? horaLocal : null }
          : i,
      ),
    );
    try {
      const res = await fetch("/api/portaria/checkin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.id, entrou: novoEntrou, data: dia }),
        cache: "no-store",
      });
      if (res.status === 401) {
        setAutenticado(false);
        return;
      }
      if (!res.ok) setErro("Nao foi possivel salvar. Atualizando a lista.");
    } catch {
      setErro("Falha ao salvar. Atualizando a lista.");
    } finally {
      carregarLista();
    }
  }

  /** Teste de conexão com o webhook (so para a equipe, sem dados pessoais). */
  async function testarConexao() {
    setDiagLoading(true);
    setDiag(null);
    try {
      const res = await fetch("/api/portaria/diagnostico", { cache: "no-store" });
      if (res.status === 401) {
        setAutenticado(false);
        return;
      }
      const data = await res.json();
      if (!res.ok || !data?.ok) {
        setDiag(["Não foi possível testar a conexão."]);
        return;
      }
      const execTexto =
        data.urlTerminaExec === null
          ? "URL ausente"
          : data.urlTerminaExec
            ? "sim"
            : "não";
      setDiag([
        `LISTA_WEBHOOK_URL: ${data.ambiente.LISTA_WEBHOOK_URL}`,
        `LISTA_WEBHOOK_TOKEN: ${data.ambiente.LISTA_WEBHOOK_TOKEN}`,
        `PORTARIA_SENHA: ${data.ambiente.PORTARIA_SENHA}`,
        `PORTARIA_SECRET: ${data.ambiente.PORTARIA_SECRET}`,
        `URL termina em /exec: ${execTexto}`,
        `Ping ao webhook: ${data.ping}`,
      ]);
    } catch {
      setDiag(["Falha de conexão ao testar."]);
    } finally {
      setDiagLoading(false);
    }
  }

  // ---- TELA DE LOGIN -------------------------------------------------------
  if (autenticado === null) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-ink px-5 text-fog">
        <p className="text-muted">Carregando...</p>
      </main>
    );
  }

  if (!autenticado) {
    return (
      <TelaSenha
        aoEntrar={(senha) => {
          senhaRef.current = senha.trim();
          setBusca("");
          // Vai direto para a tela da lista ("Carregando lista...").
          setAutenticado(true);
          carregarLista();
        }}
      />
    );
  }

  // ---- FAIXA DO TOPO (muda de cor conforme a situação do dia) --------------
  const faixa =
    status === "valida"
      ? {
          classe: "border-green-700 bg-green-950",
          texto: `Promoção de ${formatDiaLabel(dia)}: ${preco != null ? formatReais(preco) : ""}, válida até ${PROMO_LIMITE}`,
          cor: "text-green-200",
        }
      : status === "encerrada"
        ? {
            classe: "border-red-700 bg-red-950",
            texto: "Promoção encerrada, cobrar valor normal",
            cor: "text-red-200",
          }
        : {
            classe: "border-yellow-600 bg-yellow-950",
            texto: "Esta lista é de outro dia",
            cor: "text-yellow-200",
          };

  const impressoEm = new Intl.DateTimeFormat("pt-BR", {
    timeZone: "America/Sao_Paulo",
    dateStyle: "short",
    timeStyle: "short",
  }).format(agora);

  // ---- TELA PRINCIPAL ------------------------------------------------------
  return (
    <main className="min-h-screen bg-ink text-fog">
      <style>{PRINT_CSS}</style>

      {/* VERSÃO DE IMPRESSÃO (só aparece ao imprimir): lista inteira do dia */}
      <section className="print-area hidden print:block">
        <h1>
          Clay Highway Bar, Nome na Lista, {dia ? formatDiaExtenso(dia) : ""},{" "}
          {preco != null ? formatReais(preco) : ""} até as 21h, total {naLista},
          impresso em {impressoEm}
        </h1>
        <table>
          <thead>
            <tr>
              <th>Nº</th>
              <th>Nome</th>
              <th>Telefone</th>
              <th>Entrou</th>
            </tr>
          </thead>
          <tbody>
            {lista.map((item, i) => (
              <tr key={item.id}>
                <td>{i + 1}</td>
                <td>{item.nome}</td>
                <td>{item.telefone}</td>
                <td>
                  {item.entrou ? (
                    `OK ${item.hora ?? ""}`
                  ) : (
                    <span className="print-box" />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="print-rodape">
          Contém dados pessoais. Guardar com o responsável e descartar no fim da
          noite.
        </p>
      </section>

      {/* VERSÃO DE TELA (escondida na impressão) */}
      <div className="print:hidden">
        {/* Faixa fixa no topo */}
        <div className={`sticky top-0 z-30 border-b px-4 py-3 text-center ${faixa.classe}`}>
          <p className={`text-lg font-bold ${faixa.cor}`}>{faixa.texto}</p>
          <p className="mt-0.5 text-sm text-muted">
            Agora em São Paulo: <span className="tabular-nums">{relogio}</span>
          </p>
        </div>

        <div className="mx-auto w-full max-w-2xl px-4 pb-24 pt-4">
          {diasPortaria.length === 0 ? (
            <p className="mt-6 text-center text-muted">
              Nenhuma lista para hoje nem para os próximos dias.
            </p>
          ) : (
            <>
              {/* Seletor de dia */}
              {diasPortaria.length > 1 ? (
                <label className="block">
                  <span className="text-sm text-muted">Dia</span>
                  <select
                    value={dia}
                    onChange={(e) => setDia(e.target.value)}
                    className="mt-1 min-h-[48px] w-full rounded-xl border border-border bg-surface px-3 text-lg text-fog"
                  >
                    {diasPortaria.map((d) => (
                      <option key={d.data} value={d.data}>
                        {formatDiaLabel(d.data)} ({formatReais(d.preco)})
                      </option>
                    ))}
                  </select>
                </label>
              ) : (
                <div className="rounded-xl border border-border bg-surface px-3 py-2">
                  <span className="text-sm text-muted">Dia</span>
                  <p className="text-lg font-semibold text-fog">
                    {formatDiaLabel(dia)}{" "}
                    {preco != null ? `(${formatReais(preco)})` : ""}
                  </p>
                </div>
              )}

              {/* Contadores */}
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-border bg-surface px-4 py-3 text-center">
                  <p className="text-sm text-muted">Na lista</p>
                  <p className="text-3xl font-bold tabular-nums text-fog">
                    {naLista}
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-surface px-4 py-3 text-center">
                  <p className="text-sm text-muted">Entraram</p>
                  <p className="text-3xl font-bold tabular-nums text-accent">
                    {entraram}
                  </p>
                </div>
              </div>

              {/* Busca */}
              <input
                ref={buscaRef}
                type="search"
                name="busca-portaria"
                id="busca-portaria"
                inputMode="search"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck={false}
                data-1p-ignore
                data-lpignore="true"
                data-form-type="other"
                enterKeyHint="search"
                placeholder="Buscar por nome ou telefone"
                value={busca}
                onChange={(e) => mudarBusca(e.target.value)}
                className="mt-4 min-h-[56px] w-full rounded-xl border border-border bg-surface px-4 text-xl text-fog placeholder:text-muted focus:border-accent focus:outline-none"
              />

              {/* Imprimir lista */}
              <button
                type="button"
                onClick={() => window.print()}
                className="mt-3 min-h-[48px] w-full rounded-xl border border-border bg-surface-2 px-4 text-base font-bold text-fog"
              >
                Imprimir lista
              </button>

              {salvoEm != null && (carregando || erro) ? (
                <p className="mt-3 text-sm text-muted">
                  Mostrando a lista salva às{" "}
                  {horaSaoPaulo(new Date(salvoEm)).label.slice(0, 5)}.{" "}
                  {carregando ? "Atualizando..." : ""}
                </p>
              ) : null}

              {tentativa > 1 ? (
                <p className="mt-3 text-sm text-yellow-200">
                  A lista demorou. Tentando de novo ({tentativa} de {TENTATIVAS})...
                </p>
              ) : null}

              {erro ? (
                <div className="mt-3 rounded-lg border border-red-800 bg-red-950 px-3 py-2 text-sm text-red-200">
                  <p>{erro}</p>
                  {erroDetalhe ? (
                    <p className="mt-1 break-words text-xs text-red-300/80">
                      Erro: {erroDetalhe}
                    </p>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => carregarLista({ forcar: true })}
                    className="mt-2 min-h-[44px] rounded-lg border border-red-600 px-4 font-bold text-red-100"
                  >
                    Tentar de novo
                  </button>
                </div>
              ) : null}

              {/* Lista */}
              <ul className="mt-4 space-y-3">
                {filtrada.map((item) => {
                  const vencedor = item.premioQuiz.trim() !== "";
                  // Prêmio já usado em OUTRA noite: aparece, mas não libera de novo.
                  const usadoEmOutra = vencedor && item.premioUsado && !item.entrou;
                  const confirmando = confirmandoId === item.id;
                  return (
                    <li
                      key={item.id}
                      className={`rounded-xl border p-3 ${
                        item.entrou
                          ? "border-green-700 bg-green-950"
                          : usadoEmOutra
                            ? "border-zinc-700 bg-zinc-900/60"
                            : vencedor
                              ? "border-green-500 bg-green-950/60"
                              : "border-border bg-surface"
                      }`}
                    >
                      {vencedor && (
                        <div className="mb-2 flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded-md px-2 py-0.5 text-sm font-extrabold ${
                              usadoEmOutra
                                ? "bg-zinc-600 text-zinc-100"
                                : "bg-green-400 text-black"
                            }`}
                          >
                            🏆 GANHADOR QUIZ
                          </span>
                          <span
                            className={`text-sm font-bold ${
                              usadoEmOutra ? "text-zinc-400 line-through" : "text-green-300"
                            }`}
                          >
                            ENTRADA GRÁTIS
                          </span>
                          {item.codigoQuiz ? (
                            <span className="text-xs tabular-nums text-green-200/70">
                              {item.codigoQuiz}
                            </span>
                          ) : null}
                        </div>
                      )}
                      <div className="flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="truncate text-lg font-semibold text-fog">
                            {vencedor ? "🏆 " : ""}
                            {item.nome}
                          </p>
                          <p className="text-sm tabular-nums text-muted">
                            {item.telefone}
                            {item.entrou && item.hora ? (
                              <span className="ml-2 font-semibold text-green-400">
                                entrou {item.hora}
                              </span>
                            ) : null}
                          </p>
                        </div>
                        {item.entrou ? (
                          <button
                            type="button"
                            onClick={() => alternarEntrada(item)}
                            className="min-h-[48px] shrink-0 rounded-xl border border-green-600 bg-transparent px-4 text-base font-bold text-green-300"
                          >
                            Desfazer
                          </button>
                        ) : usadoEmOutra ? (
                          <button
                            type="button"
                            disabled
                            className="min-h-[48px] shrink-0 rounded-xl bg-zinc-700 px-4 text-sm font-bold text-zinc-300"
                          >
                            PRÊMIO JÁ USADO{item.premioUsadoData ? ` EM ${item.premioUsadoData}` : ""}
                          </button>
                        ) : vencedor ? (
                          <button
                            type="button"
                            onClick={() =>
                              setConfirmandoId(confirmando ? null : item.id)
                            }
                            className="min-h-[48px] shrink-0 rounded-xl bg-green-500 px-4 text-base font-extrabold text-black"
                          >
                            GANHADOR QUIZ
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => alternarEntrada(item)}
                            className="min-h-[48px] shrink-0 rounded-xl bg-accent px-4 text-base font-bold text-ink"
                          >
                            {rotuloLiberar}
                          </button>
                        )}
                      </div>

                      {/* Painel de liberação do prêmio (só ao tocar em GANHADOR QUIZ) */}
                      {vencedor && !item.entrou && !usadoEmOutra && confirmando && (
                        <div className="mt-3 rounded-xl border border-green-600 bg-green-950/70 p-3">
                          <p className="text-sm font-semibold text-green-200">
                            Confira o Stories marcando @clayhighway (ou no Arquivo do Instagram),
                            documento com foto e o telefone.
                          </p>
                          <div className="mt-3 flex gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setConfirmandoId(null);
                                alternarEntrada(item);
                              }}
                              className="min-h-[48px] flex-1 rounded-xl bg-green-500 px-4 text-base font-extrabold text-black"
                            >
                              Liberar entrada grátis
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmandoId(null)}
                              className="min-h-[48px] shrink-0 rounded-xl border border-border px-4 text-base font-bold text-muted"
                            >
                              Cancelar
                            </button>
                          </div>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>

              {filtrada.length === 0 && !(erro && lista.length === 0 && !carregando) ? (
                <p className="mt-8 text-center text-muted">
                  {busca && lista.length > 0
                    ? "Ninguem encontrado com esse termo."
                    : carregando
                      ? "Carregando lista..."
                      : "Nenhum nome na lista ainda."}
                </p>
              ) : null}
            </>
          )}

          {/* Teste de conexão (discreto, uso da equipe) */}
          <div className="mt-10 border-t border-border pt-4">
            <button
              type="button"
              onClick={testarConexao}
              className="text-sm text-muted underline hover:text-accent"
            >
              {diagLoading ? "Testando..." : "Testar conexão"}
            </button>
            {diag ? (
              <pre className="mt-3 whitespace-pre-wrap rounded-lg border border-border bg-surface px-3 py-2 text-sm text-fog">
                {diag.join("\n")}
              </pre>
            ) : null}
          </div>
        </div>
      </div>
    </main>
  );
}

/** Tela inicial: só o campo de senha. */
function TelaSenha({ aoEntrar }: { aoEntrar: (senha: string) => void }) {
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  async function entrar(e: React.FormEvent) {
    e.preventDefault();
    setEnviando(true);
    setErro(null);
    try {
      const res = await fetch("/api/portaria/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ senha }),
        cache: "no-store",
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data?.ok) {
        const usada = senha;
        setSenha("");
        aoEntrar(usada);
        return;
      }
      setErro(data?.error ?? "Senha incorreta.");
    } catch {
      setErro("Falha de conexao. Tente de novo.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-ink px-5 text-fog">
      <form onSubmit={entrar} className="w-full max-w-sm">
        <h1 className="font-display text-3xl text-white">Portaria</h1>
        <p className="mt-1 text-sm text-muted">
          Acesso da equipe. Digite a senha.
        </p>
        {/* Usuário fixo e escondido: o gerenciador de senhas do celular guarda
            a senha junto deste campo, e não do campo de busca da lista. */}
        <input
          type="text"
          name="username"
          autoComplete="username"
          value="portaria"
          readOnly
          hidden
        />
        <input
          type="password"
          name="password"
          id="senha-portaria"
          autoFocus
          autoComplete="current-password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          placeholder="Senha"
          className="mt-5 min-h-[56px] w-full rounded-xl border border-border bg-surface px-4 text-xl text-fog placeholder:text-muted focus:border-accent focus:outline-none"
        />
        {erro ? <p className="mt-3 text-sm text-red-300">{erro}</p> : null}
        <button
          type="submit"
          disabled={enviando || !senha}
          className="mt-4 min-h-[56px] w-full rounded-xl bg-accent px-4 text-xl font-bold text-ink disabled:opacity-50"
        >
          {enviando ? "Entrando..." : "Entrar"}
        </button>
      </form>
    </main>
  );
}

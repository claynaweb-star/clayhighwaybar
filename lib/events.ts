import { SITE } from "./site";

export type Artist = {
  name: string;
  role?: string;
  /**
   * Link de ingresso próprio da banda (abre em nova aba). Usado quando a venda é
   * feita por banda separadamente (ex.: Curitiba Autoral Lab) — cada banda tem seu
   * checkout e a pessoa escolhe qual comprar.
   */
  ticketUrl?: string;
};

/**
 * Plataforma / forma de venda do ingresso.
 * - "Meaple/Sympla", "Sympla", "Blueticket", "Articket": venda externa (link em nova aba).
 * - "Bandas": venda direta pelas bandas (Curitiba Autoral Lab) — sem link no site.
 * - "Gratuito": entrada gratuita — sem venda.
 */
export type Plataforma =
  | "Meaple/Sympla"
  | "Meaple"
  | "Sympla"
  | "Pensa no Evento"
  | "Blueticket"
  | "Articket"
  | "Ticketmaster"
  | "Bandas"
  | "Gratuito";

export type ClayEvent = {
  id: string;
  title: string;
  /** Título SEO customizado (sobrescreve o gerado automaticamente). */
  seoTitle?: string;
  /** Meta description SEO customizada (sobrescreve a gerada automaticamente). */
  seoDescription?: string;
  /**
   * Data de publicação/anúncio do evento (ISO YYYY-MM-DD), usada como validFrom
   * do Offer no schema. Opcional: sem ela, estima-se 45 dias antes do show.
   */
  publishedAt?: string;
  /** ISO date (YYYY-MM-DD) */
  date: string;
  /** Horário de início "HH:MM" (opcional — alguns eventos ainda não têm horário divulgado). */
  time?: string;
  /** Observação de horário exibida junto ao card (ex.: "Bar abre 18h", "Abertura 20h"). */
  timeNote?: string;
  genre: string;
  /** Preço/faixa de preço. Opcional — a maioria dos eventos ainda não teve o valor divulgado. */
  price?: string;
  /** Plataforma / forma de venda, usada como rótulo. */
  plataforma: Plataforma;
  /**
   * URL real de venda do ingresso (abre em nova aba).
   * Ausente em eventos gratuitos e de venda direta pelas bandas.
   */
  linkIngresso?: string;
  /** Observação extra sobre o ingresso (ex.: pré-venda, produção externa). */
  ticketNote?: string;
  /**
   * Texto do selo de entrada gratuita na página do evento, quando o padrão
   * "Entrada gratuita" não serve (ex.: "ENTRADA FREE"). Só afeta este evento.
   */
  freeBadge?: string;
  /**
   * Texto do botão de entrada gratuita na página do evento, quando o padrão
   * "Garantir entrada gratuita" não serve (ex.: "Garantir entrada free").
   */
  freeCta?: string;
  /**
   * Arte/banner do evento (arquivo em /public). Ausente quando ainda não há arte.
   * O alt-text é gerado automaticamente a partir do `title` do show
   * (ex.: "Arte do evento {title} no Clay Highway Bar") nos componentes que
   * exibem o banner, então basta caprichar no nome do arquivo (kebab-case).
   * A versão leve para preview/social sai de scripts/generate-og-images.mjs.
   */
  banner?: string;
  /**
   * Alt-text opcional do banner. Se omitido, é gerado automaticamente a partir
   * do título. Use quando quiser descrever a CENA da arte (melhor p/ SEO/a11y),
   * ex.: "Motociclistas na noite de moto e rock no Clay Highway Bar em Curitiba".
   */
  bannerAlt?: string;
  /** Frase de chamada (CTA) opcional, exibida em destaque abaixo da descrição. */
  callToAction?: string;
  /**
   * Texto(s) de rodapé da página do evento sobre ingressos (política da
   * plataforma, taxas, SAC). Cada item do array vira um parágrafo. Opcional.
   */
  ticketFooter?: string[];
  /**
   * Políticas do evento (classificação etária, cancelamento etc.). Cada item
   * é um par título/texto, renderizado no bloco "Políticas do evento". Opcional.
   */
  policies?: { title: string; text: string }[];
  /**
   * Repertório/setlist em destaque: bandas cuja música vai tocar na noite.
   * Renderizado como tags. Opcional.
   */
  setlist?: string[];
  /**
   * Vídeo incorporado na página do evento (ex.: YouTube). `url` deve ser o
   * link de embed (https://www.youtube.com/embed/ID) e `title` é o título do
   * bloco e do iframe (acessibilidade). Opcional.
   */
  video?: { url: string; title: string };
  /**
   * Vários vídeos incorporados (YouTube embed), renderizados um abaixo do
   * outro no bloco "Vídeos". Cada item é a URL de embed. Opcional.
   */
  videos?: string[];
  /**
   * Destaques do evento, exibidos em grade com ícone (mesmo padrão visual de
   * "A Estrutura do Clay" na home). Serve tanto para estrutura/atrações quanto
   * para uma playlist em destaque, por exemplo. Opcional.
   */
  highlights?: string[];
  /** Título do bloco de `highlights`. Padrão: "Estrutura e atrações". Opcional. */
  highlightsTitle?: string;
  /**
   * Links de venda adicionais além do principal (`linkIngresso`), ex.: quando
   * o evento vende em mais de uma plataforma. Renderizados como botões
   * secundários no card de ingresso. Opcional.
   */
  secondaryTickets?: { label: string; url: string }[];
  /** Categoria recorrente para agrupar na agenda (ex.: "Curitiba Autoral Lab"). */
  category?: string;
  /** Destaque visual na agenda/home. */
  featured?: boolean;
  /**
   * Promoção "Nome na Lista" deste dia. Presente só nos eventos com lista
   * aberta; `preco` é o valor (em reais) pago na portaria chegando até as 21h.
   * A data da lista é a própria data do evento. Veja lib/nome-na-lista.ts.
   */
  nomeNaLista?: { preco: number };
  /**
   * Esconde TODOS os horários visíveis deste evento (no card e na página:
   * abertura, line-up com horário e "shows a partir de"). O schema MusicEvent
   * continua usando `time` para o startDate, então o horário segue completo
   * nos dados estruturados, só não aparece na tela.
   */
  ocultarHorario?: boolean;
  /**
   * Title de SEO exato, quando o padrão automático "{título}, Show de {gênero}
   * em Curitiba | Clay Highway Bar" não serve. Usado só quando presente.
   */
  tituloSeo?: string;
  /**
   * Hora de término "HH:MM" (fuso -03:00) para o endDate do schema, quando o
   * fechamento não segue a regra padrão do dia (ex.: evento de tarde). Usado só
   * quando presente; o término fica no mesmo dia da data do evento.
   */
  horaFim?: string;
  /** Organizador do evento no schema (quando não é o próprio Clay). */
  organizer?: string;
  soldOut?: boolean;
  lineup: Artist[];
  venue: {
    name: string;
    address: string;
    city: string;
  };
  description: string;
};

const CLAY_HIGHWAY = {
  name: SITE.name,
  address: SITE.address.street,
  city: `${SITE.address.city}, ${SITE.address.state}`,
};

/**
 * ATENÇÃO — LINKS DE INGRESSO:
 * Os 14 eventos abaixo são REAIS, mas as URLs específicas de venda ainda não foram
 * fornecidas pelo bar. Cada `linkIngresso` aponta para a plataforma correta como
 * PLACEHOLDER. Substitua pela URL real de cada evento (Meaple/Sympla/Blueticket/
 * Articket) antes de publicar. Eventos gratuitos e de venda direta pelas bandas
 * não têm link.
 */
const PLATAFORMA_URL: Record<Exclude<Plataforma, "Bandas" | "Gratuito">, string> = {
  "Meaple/Sympla": "https://www.sympla.com.br",
  Meaple: "https://meaple.com.br",
  Sympla: "https://www.sympla.com.br",
  "Pensa no Evento": "https://www.pensanoevento.com.br",
  Blueticket: "https://www.blueticket.com.br",
  Articket: "https://www.articket.com.br",
  Ticketmaster: "https://www.ticketmaster.com.br",
};

export const events: ClayEvent[] = [
  {
    id: "cwb-game-festival-6-edicao",
    title: "CWB Game Festival, 6ª Edição",
    tituloSeo:
      "CWB Game Festival 6ª Edição, Festival Gamer em Curitiba | Clay Highway Bar",
    seoDescription:
      "CWB Game Festival 6ª edição no Clay Highway Bar, Curitiba, em 29/11/2026. Torneios, RPG, cosplay, área indie, painéis e shows. Ingressos limitados.",
    date: "2026-11-29",
    time: "13:00",
    horaFim: "22:30",
    ocultarHorario: true,
    genre: "Festival gamer",
    plataforma: "Sympla",
    linkIngresso:
      "https://www.sympla.com.br/evento/cwb-game-festival---6-edicao/3560294",
    banner: "/cwb-game-festival-6-edicao-clay-highway-bar-29-11.png",
    bannerAlt:
      "Banner do CWB Game Festival 6ª edição no Clay Highway Bar em Curitiba",
    lineup: [],
    venue: CLAY_HIGHWAY,
    description:
      "A maior celebração gamer de Curitiba está de volta para a sua sexta edição! Depois de cinco edições seguidas com ingressos esgotados, o CWB Game Festival retorna ainda maior e mais épico, com um dia inteiro de experiências:\n- Painéis e bate-papos com convidados especiais\n- Mesas de RPG para todos os estilos de jogadores\n- Torneios presenciais com energia de arena\n- Dois shows musicais exclusivos\n- Criadores de conteúdo interagindo com o público\n- Área Indie com novos talentos e jogos autorais\n- Expositores locais com produtos e novidades\n- Concurso Cosplay e Cosplay Meme, ambos com premiação em dinheiro\nO encontro oficial da comunidade gamer curitibana. Os ingressos são limitados e todas as edições anteriores esgotaram rápido!",
  },
  {
    id: "rock-vs-polio-festival-06-12",
    title: "Rock vs Pólio Festival 2026",
    seoDescription:
      "Rock com propósito! Rock vs Pólio Festival no Clay Highway Bar, domingo 06/12, com rock nacional, baterias universitárias e Square Grid. Renda para vacinas contra a pólio.",
    date: "2026-12-06",
    time: "17:00",
    ocultarHorario: true,
    horaFim: "23:45",
    genre: "Festival beneficente / Rock",
    price: "R$ 35",
    banner: "/rock-vs-polio-festival-clay-highway-bar-06-12.jfif",
    bannerAlt:
      "Rock vs Pólio Festival 2026 no Clay Highway Bar, festival beneficente de rock em Curitiba no dia 06/12",
    plataforma: "Sympla",
    linkIngresso:
      "https://www.sympla.com.br/evento/rock-vs-polio-festival-2026/3629602",
    organizer: "Rotaract Club de Curitiba Oeste",
    lineup: [{ name: "Square Grid" }],
    venue: CLAY_HIGHWAY,
    description:
      "Rock com propósito! No domingo, 06/12, o Clay Highway Bar recebe o Rock vs Pólio Festival, realizado pelo Rotaract Club de Curitiba Oeste em parceria com o Rotary International. Tem rock nacional para cantar junto, as baterias universitárias C7 e Saúde UFPR e show de encerramento com a banda Square Grid. Toda a renda dos ingressos vai para o Fundo Pólio Plus, que compra vacinas contra a poliomielite, e cada doação é triplicada pela Fundação Bill & Melinda Gates. Ingressos pela Sympla.",
  },
  {
    id: "fever-night-abba-bee-gees",
    title: "Fever Night, ABBA Revivel + Bee Gees SC Cover",
    tituloSeo:
      "Fever Night, Tributo ABBA e Bee Gees em Curitiba | Clay Highway Bar",
    seoDescription:
      "Fever Night no Clay Highway Bar, Curitiba, em 11/12/2026. Tributo ao ABBA e aos Bee Gees com ABBA Revivel Cover e Bee Gees SC Cover.",
    date: "2026-12-11",
    time: "20:00",
    ocultarHorario: true,
    genre: "Flashback / Disco",
    nomeNaLista: { preco: 20 },
    banner: "/fever-night-abba-bee-gees-clay-highway-bar-11-12.jfif",
    bannerAlt:
      "Banner da Fever Night no Clay Highway Bar em Curitiba, tributo ao ABBA e aos Bee Gees",
    plataforma: "Meaple/Sympla",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/abbabeegees",
    lineup: [
      { name: "Bee Gees SC Cover" },
      { name: "ABBA Revivel Cover" },
    ],
    venue: CLAY_HIGHWAY,
    description:
      "Uma noite de pura nostalgia, energia e hits que você conhece de cor! A Bee Gees SC Cover revive a magia da era Disco com Stayin' Alive, Night Fever, How Deep Is Your Love e You Should Be Dancing. A ABBA Revivel Cover traz os hinos Dancing Queen, Gimme! Gimme! Gimme!, Mamma Mia, Waterloo e Take a Chance on Me. Duas lendas da música e uma noite para dançar do começo ao fim. Não é só show. É Clay!",
    ticketFooter: [
      "Os ingressos são vendidos exclusivamente pela plataforma Meaple, contratada pelo Clay apenas como intermediadora. Toda a gestão de cancelamentos, reembolsos, parcelamentos e cobrança de taxas é feita diretamente pela Meaple, conforme as políticas da própria plataforma. As taxas de serviço são aplicadas automaticamente pela Meaple, podendo variar de acordo com o tipo de ingresso, forma de pagamento e parcelamento escolhido. Em caso de dúvidas sobre pagamentos, reembolsos ou taxas, entrar em contato com o suporte da Meaple.",
      "Dúvidas sobre ingressos ou evento? Entre em contato com nosso SAC pelo WhatsApp: (41) 99677-5930",
    ],
  },
  {
    id: "youngs-acdc-cover-13-12",
    title: "Youngs AC/DC Cover, Entrada Free",
    tituloSeo:
      "Youngs AC/DC Cover, Tributo AC/DC com Entrada Free em Curitiba | Clay Highway Bar",
    seoDescription:
      "Youngs AC/DC Cover no Clay Highway Bar, Curitiba, em 13/12/2026. Domingo de tributo ao AC/DC com entrada free.",
    date: "2026-12-13",
    time: "19:00",
    ocultarHorario: true,
    genre: "Tributo AC/DC",
    banner: "/youngs-acdc-cover-clay-highway-bar-13-12.jfif",
    bannerAlt:
      "Banner do Youngs AC/DC Cover no Clay Highway Bar em Curitiba, domingo com entrada free",
    plataforma: "Gratuito",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/youngsfree",
    freeBadge: "ENTRADA FREE",
    freeCta: "Garantir entrada free",
    lineup: [{ name: "Youngs AC/DC Cover" }],
    venue: CLAY_HIGHWAY,
    description:
      "Domingo de rock pesado e entrada free no Clay! A Youngs AC/DC Cover sobe ao palco com os maiores clássicos do AC/DC, de Highway to Hell a Back in Black e Thunderstruck. Garanta sua entrada gratuita pelo link e venha cantar junto. Não é só show. É Clay!",
  },
  {
    id: "baile-80-27-11",
    title: "Baile 80 em Curitiba",
    tituloSeo: "Baile 80 em Curitiba, Festa Anos 80 | Clay Highway Bar",
    seoDescription:
      "Baile 80 no Clay Highway Bar, Curitiba, em 27/11/2026. Uma noite inteira com os maiores sucessos dos anos 80 ao vivo.",
    date: "2026-11-27",
    time: "20:00",
    ocultarHorario: true,
    genre: "Flashback anos 80",
    nomeNaLista: { preco: 20 },
    banner: "/baile-80-clay-highway-bar-27-11.png",
    bannerAlt:
      "Banner do Baile 80 no Clay Highway Bar em Curitiba, noite de flashbacks dos anos 80",
    plataforma: "Articket",
    linkIngresso: "https://articket.com.br/e/7324/baile-80-em-curitiba",
    lineup: [],
    venue: CLAY_HIGHWAY,
    description:
      "Prepare o figurino e a playlist da memória: o Baile 80 chega ao Clay! Uma noite inteira com os maiores sucessos dos anos 80, para cantar e dançar do começo ao fim. Não é só festa. É Clay!",
  },
  {
    id: "baile-do-hawaii",
    title: "Baile do Hawaii, Flashbacks Party",
    tituloSeo:
      "Baile do Hawaii, Festa de Flashback em Curitiba | Clay Highway Bar",
    seoDescription:
      "Baile do Hawaii no Clay Highway Bar, Curitiba, em 28/11/2026. Flashbacks dos anos 70, 80, 90 e 2000 com Gold Times, Delorean e Silvermoon.",
    date: "2026-11-28",
    time: "20:00",
    ocultarHorario: true,
    genre: "Flashback",
    nomeNaLista: { preco: 25 },
    banner: "/baile-do-hawaii-clay-highway-bar-28-11.jpeg",
    bannerAlt:
      "Banner do Baile do Hawaii no Clay Highway Bar em Curitiba, festa de flashbacks com Gold Times, Delorean e Silvermoon",
    plataforma: "Meaple/Sympla",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/bailedohawaii",
    lineup: [
      { name: "Gold Times" },
      { name: "Delorean" },
      { name: "Silvermoon" },
    ],
    venue: CLAY_HIGHWAY,
    description:
      "Prepare-se para uma noite tropical, cheia de nostalgia, energia e os maiores hits que fizeram gerações inteiras dançarem até o amanhecer! Dos embalos da Disco Music aos grandes sucessos do Pop, da Dance Music e dos flashbacks dos anos 70, 80, 90 e 2000, com Bee Gees, ABBA, Madonna, Michael Jackson, A-ha, Roxette, Cyndi Lauper, Queen e muitos outros. No palco, Gold Times, Delorean e Silvermoon. Uma noite para sair da rotina e viver algo diferente!",
    ticketFooter: [
      "Os ingressos são vendidos exclusivamente pela plataforma Meaple, contratada pelo Clay apenas como intermediadora. Toda a gestão de cancelamentos, reembolsos, parcelamentos e cobrança de taxas é feita diretamente pela Meaple, conforme as políticas da própria plataforma. As taxas de serviço são aplicadas automaticamente pela Meaple, podendo variar de acordo com o tipo de ingresso, forma de pagamento e parcelamento escolhido. Em caso de dúvidas sobre pagamentos, reembolsos ou taxas, entrar em contato com o suporte da Meaple.",
      "Dúvidas sobre ingressos ou evento? Entre em contato com nosso SAC pelo WhatsApp: (41) 99677-5930",
    ],
  },
  {
    id: "festa-american-pie",
    title: "American Pie, A Festa",
    tituloSeo: "American Pie, A Festa em Curitiba | Clay Highway Bar",
    seoDescription:
      "American Pie no Clay Highway Bar, Curitiba, em 04/12/2026. A energia das festinhas americanas invade o Clay. A noite promete, a dignidade não!",
    date: "2026-12-04",
    time: "20:00",
    ocultarHorario: true,
    genre: "Festa temática",
    banner: "/festa-american-pie-clay-highway-bar-04-12.jpg",
    bannerAlt: "Banner da festa American Pie no Clay Highway Bar em Curitiba",
    plataforma: "Meaple/Sympla",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/festa-american-pie",
    nomeNaLista: { preco: 20 },
    lineup: [],
    venue: CLAY_HIGHWAY,
    description:
      "Se sua mãe perguntar, você nem foi. Se seu ex descobrir, você nega. E se lembrar de tudo no dia seguinte, é porque bebeu pouco! American Pie: a noite promete, a dignidade não. No dia 04/12, a energia das festinhas americanas invade o Clay Highway. Uma noite em que o juízo pede demissão e todo mundo volta a ter 17 anos, só que agora com boleto, dor nas costas e menos cabelo. Prepare-se para diversão, histórias que não podem sair do grupo do WhatsApp e decisões que vão render arrependimento até o Natal!",
    ticketFooter: [
      "Os ingressos são vendidos exclusivamente pela plataforma Meaple, contratada pelo Clay apenas como intermediadora. Toda a gestão de cancelamentos, reembolsos, parcelamentos e cobrança de taxas é feita diretamente pela Meaple, conforme as políticas da própria plataforma. As taxas de serviço são aplicadas automaticamente pela Meaple, podendo variar de acordo com o tipo de ingresso, forma de pagamento e parcelamento escolhido. Em caso de dúvidas sobre pagamentos, reembolsos ou taxas, entrar em contato com o suporte da Meaple.",
      "Dúvidas sobre ingressos ou evento? Entre em contato com nosso SAC pelo WhatsApp: (41) 99677-5930",
    ],
  },
  {
    id: "festival-brasil-hits",
    title: "Festival Brasil Hits",
    tituloSeo:
      "Festival Brasil Hits, Rock Nacional Anos 80 em Curitiba | Clay Highway Bar",
    seoDescription:
      "Festival Brasil Hits no Clay Highway Bar, Curitiba, em 20/11/2026. Os hinos do rock nacional com Kid Abelha Cover Curitiba e Geração Coca Cola Hits 80.",
    date: "2026-11-20",
    time: "20:00",
    ocultarHorario: true,
    genre: "Rock nacional anos 80",
    banner: "/festival-brasil-hits-clay-highway-bar-20-11.jfif",
    bannerAlt:
      "Banner do Festival Brasil Hits no Clay Highway Bar em Curitiba, noite de rock nacional anos 80 com Kid Abelha Cover Curitiba e Geração Coca Cola Hits 80",
    plataforma: "Meaple/Sympla",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/brasilhits",
    nomeNaLista: { preco: 20 },
    lineup: [
      { name: "Kid Abelha Cover Curitiba" },
      { name: "Geração Coca Cola Hits 80" },
    ],
    venue: CLAY_HIGHWAY,
    description:
      "O Festival Brasil Hits está de volta! Uma noite inteira dedicada aos maiores hinos do rock nacional. Kid Abelha Cover Curitiba traz sucessos como Como Eu Quero, Pintura Íntima e Fixação, e a Geração Coca Cola Hits 80 revive Legião Urbana, Cazuza, Barão Vermelho, RPM, Paralamas, Titãs, Ultraje a Rigor e Engenheiros do Hawaii. É a trilha sonora da sua juventude ao vivo. Se os anos 80 fazem parte da sua história, essa noite é obrigatória. Não é só festa. É Clay!",
    ticketFooter: [
      "Os ingressos são vendidos exclusivamente pela plataforma Meaple, contratada pelo Clay apenas como intermediadora. Toda a gestão de cancelamentos, reembolsos, parcelamentos e cobrança de taxas é feita diretamente pela Meaple, conforme as políticas da própria plataforma. As taxas de serviço são aplicadas automaticamente pela Meaple, podendo variar de acordo com o tipo de ingresso, forma de pagamento e parcelamento escolhido. Em caso de dúvidas sobre pagamentos, reembolsos ou taxas, entrar em contato com o suporte da Meaple.",
      "Dúvidas sobre ingressos ou evento? Entre em contato com nosso SAC pelo WhatsApp: (41) 99677-5930",
    ],
  },
  {
    id: "festival-cada-um-na-sua",
    title: "Festival Cada Um Na Sua",
    tituloSeo:
      "Festival Cada Um Na Sua, Tributos ao Rock em Curitiba | Clay Highway Bar",
    seoDescription:
      "Festival Cada Um Na Sua no Clay Highway Bar, Curitiba, em 19/11/2026, véspera de feriado. Rock ao vivo com blocos nacional, feminino e internacional.",
    date: "2026-11-19",
    time: "20:00",
    ocultarHorario: true,
    genre: "Tributo / Rock",
    banner: "/festival-cada-um-na-sua-clay-highway-bar-19-11.webp",
    bannerAlt:
      "Banner do Festival Cada Um Na Sua no Clay Highway Bar em Curitiba",
    plataforma: "Meaple/Sympla",
    linkIngresso:
      "https://meaple.com.br/festivalcadaumnasua/festival-cada-um-na-sua-em-curitiba19112026",
    nomeNaLista: { preco: 20 },
    lineup: [
      { name: "Palinha" },
      { name: "Anderson Correia" },
      { name: "Diego Bovo" },
      { name: "Pearl Jam Cover Ribeirão" },
    ],
    venue: CLAY_HIGHWAY,
    description:
      "Diferenças conectando existências! Na véspera de feriado, três vocalistas convidados, Palinha, Anderson Correia e Diego Bovo, com a banda base Pearl Jam Cover Ribeirão, comandam uma noite de rock com blocos nacional, feminino e internacional, além de cardápio e drinks especiais. Não é só festa. É Clay!",
    policies: [
      {
        title: "Classificação etária",
        text: "Evento somente para maiores de 18 anos.",
      },
    ],
    ticketFooter: [
      "Os ingressos são vendidos exclusivamente pela plataforma Meaple, contratada pelo Clay apenas como intermediadora. Toda a gestão de cancelamentos, reembolsos, parcelamentos e cobrança de taxas é feita diretamente pela Meaple, conforme as políticas da própria plataforma. As taxas de serviço são aplicadas automaticamente pela Meaple, podendo variar de acordo com o tipo de ingresso, forma de pagamento e parcelamento escolhido. Em caso de dúvidas sobre pagamentos, reembolsos ou taxas, entrar em contato com o suporte da Meaple.",
      "Dúvidas sobre ingressos ou evento? Entre em contato com nosso SAC pelo WhatsApp: (41) 99677-5930",
    ],
  },
  {
    id: "sabado-revival",
    title: "Sábado Revival",
    seoDescription:
      "Sábado Revival no Clay Highway Bar, Curitiba, em 07/11/2026. Uma noite inteira de flashbacks com Varal do Wando, Club Soda e Boogie Night.",
    date: "2026-11-07",
    time: "20:30",
    ocultarHorario: true,
    genre: "Flashback",
    banner: "/sabado-revival-clay-highway-bar-07-11.png",
    bannerAlt:
      "Banner do Sábado Revival no Clay Highway Bar em Curitiba, noite de flashbacks com Varal do Wando, Club Soda e Boogie Night",
    plataforma: "Meaple/Sympla",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/sabadorevivel",
    lineup: [
      { name: "Varal do Wando" },
      { name: "Club Soda" },
      { name: "Boogie Night" },
    ],
    venue: CLAY_HIGHWAY,
    description:
      "Uma noite inteira de flashbacks, de A a Z, só com os melhores! O Clay prepara uma viagem pelas músicas que marcaram gerações, para cantar e dançar do início ao fim com Varal do Wando, Club Soda e Boogie Night.",
    policies: [
      {
        title: "Classificação etária",
        text: "18 anos. Permitida a entrada de menores de 18 anos acompanhados por um dos pais, com documentos de ambos, ou com autorização por escrito de um dos pais assinada no gov.br.",
      },
    ],
    ticketFooter: [
      "Os ingressos são vendidos exclusivamente pela plataforma Meaple, contratada pelo Clay apenas como intermediadora. Toda a gestão de cancelamentos, reembolsos, parcelamentos e cobrança de taxas é feita diretamente pela Meaple, conforme as políticas da própria plataforma. As taxas de serviço são aplicadas automaticamente pela Meaple, podendo variar de acordo com o tipo de ingresso, forma de pagamento e parcelamento escolhido. Em caso de dúvidas sobre pagamentos, reembolsos ou taxas, entrar em contato com o suporte da Meaple.",
      "Dúvidas sobre ingressos ou evento? Entre em contato com nosso SAC pelo WhatsApp: (41) 99677-5930",
    ],
  },
  {
    id: "sabado-revival-21-11",
    title: "Sábado Revival, Candyman Club + Queen Tributo + Mega Drive",
    tituloSeo:
      "Sábado Revival, Queen Tributo e Flashbacks em Curitiba | Clay Highway Bar",
    seoDescription:
      "Sábado Revival no Clay Highway Bar, Curitiba, em 21/11/2026. Noite de flashbacks com Candyman Club, Queen Tributo e Mega Drive.",
    date: "2026-11-21",
    time: "20:00",
    ocultarHorario: true,
    genre: "Flashback",
    nomeNaLista: { preco: 25 },
    banner: "/sabado-revival-candyman-queen-clay-highway-bar-21-11.webp",
    bannerAlt:
      "Banner do Sábado Revival no Clay Highway Bar em Curitiba, com Candyman Club, Queen Tributo e Mega Drive Flashbacks",
    plataforma: "Meaple/Sympla",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/sabadorevivel2",
    lineup: [
      { name: "Candyman Club" },
      { name: "Queen Tributo" },
      { name: "Mega Drive Flashbacks" },
    ],
    venue: CLAY_HIGHWAY,
    description:
      "Mais uma noite de Sábado Revival no Clay! Uma viagem pelos maiores hits que marcaram gerações, com Candyman Club, o tributo ao Queen e os flashbacks da Mega Drive. Para cantar e dançar do começo ao fim. Não é só festa. É Clay!",
    ticketFooter: [
      "Os ingressos são vendidos exclusivamente pela plataforma Meaple, contratada pelo Clay apenas como intermediadora. Toda a gestão de cancelamentos, reembolsos, parcelamentos e cobrança de taxas é feita diretamente pela Meaple, conforme as políticas da própria plataforma. As taxas de serviço são aplicadas automaticamente pela Meaple, podendo variar de acordo com o tipo de ingresso, forma de pagamento e parcelamento escolhido. Em caso de dúvidas sobre pagamentos, reembolsos ou taxas, entrar em contato com o suporte da Meaple.",
      "Dúvidas sobre ingressos ou evento? Entre em contato com nosso SAC pelo WhatsApp: (41) 99677-5930",
    ],
  },
  {
    id: "roupa-nova-cover-rw-18-12",
    title: "Roupa Nova Cover + RW",
    tituloSeo: "Roupa Nova Cover + RW, Tributo em Curitiba | Clay Highway Bar",
    seoDescription:
      "Roupa Nova Cover e Banda RW no Clay Highway Bar, Curitiba, em 18/12/2026. Os maiores sucessos do Roupa Nova ao vivo.",
    date: "2026-12-18",
    time: "20:00",
    ocultarHorario: true,
    genre: "Tributo / Pop rock nacional",
    nomeNaLista: { preco: 20 },
    banner: "/roupa-nova-cover-rw-clay-highway-bar-18-12.jfif",
    bannerAlt:
      "Banner do Roupa Nova Cover + RW no Clay Highway Bar em Curitiba, tributo ao Roupa Nova com a Banda RW",
    plataforma: "Meaple/Sympla",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/roupanovarw",
    lineup: [{ name: "Roupa Nova Cover" }, { name: "Banda RW" }],
    venue: CLAY_HIGHWAY,
    description:
      "Uma sexta para cantar junto do começo ao fim! O Roupa Nova Cover traz os maiores sucessos de uma das bandas mais queridas do Brasil, e a Banda RW completa a noite. Não é só show. É Clay!",
    ticketFooter: [
      "Os ingressos são vendidos exclusivamente pela plataforma Meaple, contratada pelo Clay apenas como intermediadora. Toda a gestão de cancelamentos, reembolsos, parcelamentos e cobrança de taxas é feita diretamente pela Meaple, conforme as políticas da própria plataforma. As taxas de serviço são aplicadas automaticamente pela Meaple, podendo variar de acordo com o tipo de ingresso, forma de pagamento e parcelamento escolhido. Em caso de dúvidas sobre pagamentos, reembolsos ou taxas, entrar em contato com o suporte da Meaple.",
      "Dúvidas sobre ingressos ou evento? Entre em contato com nosso SAC pelo WhatsApp: (41) 99677-5930",
    ],
  },
  {
    id: "radio-vinil-club-soda-flash-in-back-19-12",
    title: "Rádio Vinil + Club Soda + Flash In Back",
    tituloSeo:
      "Rádio Vinil, Club Soda e Flash In Back, Flashback em Curitiba | Clay Highway Bar",
    seoDescription:
      "Rádio Vinil, Club Soda e Flash In Back no Clay Highway Bar, Curitiba, em 19/12/2026. Uma noite inteira de flashbacks ao vivo.",
    date: "2026-12-19",
    time: "20:00",
    ocultarHorario: true,
    genre: "Flashback",
    nomeNaLista: { preco: 25 },
    banner: "/radio-vinil-club-soda-flash-in-back-clay-highway-bar-19-12.jfif",
    bannerAlt:
      "Banner do Rádio Vinil, Club Soda e Flash In Back no Clay Highway Bar em Curitiba, noite de flashbacks",
    plataforma: "Meaple/Sympla",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/clubsoda",
    lineup: [
      { name: "Rádio Vinil" },
      { name: "Club Soda" },
      { name: "Flash In Back" },
    ],
    venue: CLAY_HIGHWAY,
    description:
      "Três bandas e uma noite inteira de flashbacks! Rádio Vinil, Club Soda e Flash In Back trazem os hits que marcaram gerações, para cantar e dançar até o fim. Não é só festa. É Clay!",
    ticketFooter: [
      "Os ingressos são vendidos exclusivamente pela plataforma Meaple, contratada pelo Clay apenas como intermediadora. Toda a gestão de cancelamentos, reembolsos, parcelamentos e cobrança de taxas é feita diretamente pela Meaple, conforme as políticas da própria plataforma. As taxas de serviço são aplicadas automaticamente pela Meaple, podendo variar de acordo com o tipo de ingresso, forma de pagamento e parcelamento escolhido. Em caso de dúvidas sobre pagamentos, reembolsos ou taxas, entrar em contato com o suporte da Meaple.",
      "Dúvidas sobre ingressos ou evento? Entre em contato com nosso SAC pelo WhatsApp: (41) 99677-5930",
    ],
  },
  {
    id: "freework-tributo-nazareth-20-12",
    title: "Freework, Tributo Nazareth, Entrada Free",
    tituloSeo:
      "Freework, Tributo Nazareth com Entrada Free em Curitiba | Clay Highway Bar",
    seoDescription:
      "Freework faz tributo ao Nazareth no Clay Highway Bar, Curitiba, em 20/12/2026. Domingo de hard rock com entrada free.",
    date: "2026-12-20",
    time: "19:00",
    ocultarHorario: true,
    genre: "Tributo / Hard rock",
    banner: "/freework-tributo-nazareth-clay-highway-bar-20-12.webp",
    bannerAlt:
      "Banner do Freework no Clay Highway Bar em Curitiba, tributo ao Nazareth com entrada free",
    plataforma: "Gratuito",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/nazarethfree",
    freeBadge: "ENTRADA FREE",
    freeCta: "Garantir entrada free",
    lineup: [{ name: "Freework" }],
    venue: CLAY_HIGHWAY,
    description:
      "Domingo de hard rock com entrada free! A Freework sobe ao palco do Clay com um tributo ao Nazareth e clássicos como Love Hurts e Hair of the Dog. Garanta sua entrada gratuita pelo link. Não é só show. É Clay!",
  },
  {
    id: "after-christmas-flashbacks-26-12",
    title: "After Christmas Flashbacks",
    seoDescription:
      "Depois do Natal, a festa continua! After Christmas Flashbacks no Clay Highway Bar, sábado 26/12, com os maiores hits do flashback na Linha Verde, Curitiba.",
    date: "2026-12-26",
    time: "20:00",
    ocultarHorario: true,
    genre: "Flashback anos 80, 90 e 2000",
    banner: "/after-christmas-flashbacks-clay-highway-bar-26-12-2026.jpg",
    bannerAlt:
      "After Christmas Flashbacks no Clay Highway Bar, balada de flashback em Curitiba no dia 26/12",
    plataforma: "Meaple",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/natal",
    lineup: [],
    venue: CLAY_HIGHWAY,
    description:
      "O Natal passou, mas a festa continua! No sábado, 26/12, o Clay Highway Bar recebe o After Christmas Flashbacks, uma noite com os maiores sucessos dos anos 80, 90 e 2000 para dançar e cantar junto, na Linha Verde, no Capão Raso. A balada perfeita para quem quer o que fazer em Curitiba no fim de semana depois do Natal. Ingressos pela Meaple.",
    policies: [
      {
        title: "Classificação etária",
        text: "18 anos. Menores apenas com autorização do responsável com firma reconhecida, conforme a Meaple.",
      },
    ],
  },
  {
    id: "geracao-coca-cola-27-12",
    title: "Geração Coca-Cola, Entrada Free",
    tituloSeo:
      "Geração Coca-Cola, Rock Nacional Anos 80 com Entrada Free | Clay Highway Bar",
    seoDescription:
      "Geração Coca-Cola no Clay Highway Bar, Curitiba, em 27/12/2026. A maior festa de rock nacional dos anos 80, com entrada free.",
    date: "2026-12-27",
    time: "19:00",
    ocultarHorario: true,
    genre: "Rock nacional anos 80",
    banner: "/geracao-coca-cola-clay-highway-bar-27-12.jfif",
    bannerAlt:
      "Banner da Geração Coca-Cola no Clay Highway Bar em Curitiba, festa de rock nacional dos anos 80 com entrada free",
    plataforma: "Gratuito",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/geracaofree",
    freeBadge: "ENTRADA FREE",
    freeCta: "Garantir entrada free",
    lineup: [{ name: "Geração Coca-Cola" }],
    venue: CLAY_HIGHWAY,
    description:
      "A maior festa de rock nacional dos anos 80 fecha o ano no Clay, com entrada free! A Geração Coca-Cola revive os hinos de Legião Urbana, Cazuza, Barão Vermelho, Titãs, Paralamas e muito mais. Não é só festa. É Clay!",
  },
  {
    id: "curitiba-autoral-lab-3",
    title: "Curitiba Autoral Lab",
    tituloSeo:
      "Curitiba Autoral Lab, Rock Autoral em Curitiba | Clay Highway Bar",
    seoDescription:
      "Curitiba Autoral Lab no Clay Highway Bar em 08/11/2026. Noite de rock autoral com Stereo Overdrive e Alty F4. Entrada gratuita.",
    date: "2026-11-08",
    time: "20:00",
    ocultarHorario: true,
    genre: "Rock autoral",
    category: "Curitiba Autoral Lab",
    banner: "/curitiba-autoral-lab-clay-highway-bar-08-11.jpg",
    bannerAlt:
      "Banner do Curitiba Autoral Lab no Clay Highway Bar, noite de rock autoral com entrada gratuita",
    plataforma: "Gratuito",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/rock",
    lineup: [{ name: "Stereo Overdrive" }, { name: "Alty F4" }],
    venue: CLAY_HIGHWAY,
    description:
      "Uma noite dedicada ao rock feito aqui, por bandas daqui. O projeto valoriza e impulsiona as bandas autorais de Curitiba e região. Nesta edição, Stereo Overdrive e Alty F4. Entrada gratuita.",
  },
  {
    id: "nu-metal-generation-14-11",
    title: "NU METAL GENERATION",
    seoTitle:
      "NU METAL GENERATION, Nu Metal no bar de rock em Curitiba | Clay Highway Bar",
    seoDescription:
      "NU METAL GENERATION no Clay Highway Bar, o bar de rock em Curitiba. Fuck the System (System of a Down), Mein Teil (Rammstein cover) e Nameless. Sábado 14/11, Nu Metal dos anos 2000.",
    date: "2026-11-14",
    time: "20:30",
    timeNote: "Shows a partir das 20h30",
    genre: "Nu Metal · Ao vivo",
    banner: "/nu-metal-generation-clay-highway-bar-14-11.webp",
    bannerAlt:
      "NU METAL GENERATION no Clay Highway Bar, sábado 14 de novembro, Curitiba",
    plataforma: "Meaple/Sympla",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/nugeneration",
    lineup: [
      { name: "Nameless", role: "20h30" },
      { name: "Fuck the System", role: "22h30 · System of a Down" },
      { name: "Mein Teil", role: "01h00 · Rammstein cover" },
    ],
    venue: CLAY_HIGHWAY,
    description:
      "Atenção Curitiba, a banda FUCK THE SYSTEM (System of a Down), o maior cover da América Latina, volta a Curitiba para uma noite inesquecível. A noite que quem viveu o Nu Metal não pode perder.\n\nNo sábado, o Clay mergulha nos anos 2000, pesado, intenso e do jeito que você curte. Se essas bandas marcaram a sua história, essa noite é compromisso.\n\nNão é apenas um show. É uma viagem para a geração que transformou música em identidade.\n\nUma noite feita para quem viveu intensamente os anos 2000. Para quem cantava cada palavra sem precisar olhar a letra. Para quem carregou essas músicas como trilha sonora da própria história.\n\nO QUE VOCÊ VAI OUVIR: System of a Down, Rammstein, Marilyn Manson, Trivium, Korn, Slipknot, Papa Roach, Disturbed e muito mais!",
    callToAction: "Garanta seu ingresso antecipado.",
    policies: [
      {
        title: "Classificação etária",
        text: "18 anos. Permitida a entrada de menores de 18 anos acompanhados por um dos pais, com documentos de ambos, ou com autorização por escrito de um dos pais assinada no gov.br.",
      },
    ],
    ticketFooter: [
      "Os ingressos são vendidos exclusivamente pela plataforma Meaple, contratada pelo Clay apenas como intermediadora. Toda a gestão de cancelamentos, reembolsos, parcelamentos e cobrança de taxas é feita diretamente pela Meaple, conforme as políticas da própria plataforma. As taxas de serviço são aplicadas automaticamente pela Meaple, podendo variar de acordo com o tipo de ingresso, forma de pagamento e parcelamento escolhido. Em caso de dúvidas sobre pagamentos, reembolsos ou taxas, entrar em contato com o suporte da Meaple.",
      "Dúvidas sobre ingressos ou evento? Entre em contato com nosso SAC pelo WhatsApp: (41) 99677-5930",
    ],
  },
  {
    id: "nu-metal-generation-22-11",
    title: "Nu Metal Generation",
    tituloSeo:
      "Nu Metal Generation, Domingo de Nu Metal em Curitiba | Clay Highway Bar",
    seoDescription:
      "Nu Metal Generation no Clay Highway Bar, Curitiba, em 22/11/2026. Domingo com os hinos de Korn, Limp Bizkit, Linkin Park, System of a Down e Deftones.",
    date: "2026-11-22",
    time: "19:00",
    ocultarHorario: true,
    genre: "Nu Metal",
    banner: "/nu-metal-generation-clay-highway-bar-22-11.jfif",
    bannerAlt:
      "Banner do Nu Metal Generation no Clay Highway Bar em Curitiba, domingo de tributos a Korn, Limp Bizkit, Linkin Park, System of a Down e Deftones",
    plataforma: "Meaple/Sympla",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/free-copia",
    lineup: [],
    venue: CLAY_HIGHWAY,
    description:
      "O domingo é do Nu Metal! O Nu Metal Generation volta ao Clay com os maiores hinos de Korn, Limp Bizkit, Linkin Park, System of a Down, Deftones e muito mais. Uma noite para quem cresceu com os riffs pesados e os refrões que marcaram os anos 2000. Não é só show. É Clay!",
    ticketFooter: [
      "Os ingressos são vendidos exclusivamente pela plataforma Meaple, contratada pelo Clay apenas como intermediadora. Toda a gestão de cancelamentos, reembolsos, parcelamentos e cobrança de taxas é feita diretamente pela Meaple, conforme as políticas da própria plataforma. As taxas de serviço são aplicadas automaticamente pela Meaple, podendo variar de acordo com o tipo de ingresso, forma de pagamento e parcelamento escolhido. Em caso de dúvidas sobre pagamentos, reembolsos ou taxas, entrar em contato com o suporte da Meaple.",
      "Dúvidas sobre ingressos ou evento? Entre em contato com nosso SAC pelo WhatsApp: (41) 99677-5930",
    ],
  },
  {
    id: "roupa-nova-cover-varal-do-wando",
    title: "Roupa Nova Cover + Varal do Wando",
    date: "2026-09-04",
    time: "21:30",
    genre: "Cover · Romântico",
    banner: "/banner-roupa-nova-04set.png",
    plataforma: "Meaple/Sympla",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/roupanova",
    lineup: [
      { name: "Roupa Nova Cover", role: "Headliner" },
      { name: "Varal do Wando", role: "Wando, Reginaldo Rossi, Sidney Magal, Fábio Jr." },
    ],
    venue: CLAY_HIGHWAY,
    description:
      "Uma noite de nostalgia, romance e brega rock pra cantar do primeiro ao último refrão. Roupa Nova Cover e Varal do Wando (Wando, Reginaldo Rossi, Sidney Magal, Fábio Jr.) no mesmo palco.",
  },
  {
    id: "a-era-nu-metal",
    title: "A Era Nu Metal: Linkin Park, Limp Bizkit & Evanescence Cover",
    date: "2026-09-05",
    genre: "Nu Metal · Tributo",
    banner: "/banner-nu-metal-05set.png",
    plataforma: "Meaple/Sympla",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/numetal",
    lineup: [
      { name: "Linkin Park Brasil Cover" },
      { name: "Limp Bizkit Brazil Cover" },
      { name: "Imaginary Evanescence" },
    ],
    venue: CLAY_HIGHWAY,
    description:
      "Uma noite pesada e nostálgica com três tributos aos maiores nomes do rock dos anos 2000: Linkin Park Brasil Cover, Limp Bizkit Brazil Cover e Imaginary Evanescence. In the End, Numb, Break Stuff, My Immortal e outros hinos que marcaram uma geração.",
  },
  {
    id: "curitiba-autoral-lab-1",
    title: "Curitiba Autoral Lab: Old Four, Celinne e Retravo",
    seoDescription:
      "Curitiba Autoral Lab reúne Old Four, Celinne e Retravo em uma noite de rock autoral no Clay Highway Bar. Ingresso único válido para todos os shows. A renda fica direto com as bandas. Domingo 13/09, Curitiba.",
    date: "2026-09-13",
    timeNote: "Bar abre 18h",
    genre: "Autoral · Curitiba",
    banner: "/curitiba-autoral-lab-old-four-celinne-retravo-13-09.png",
    category: "Curitiba Autoral Lab",
    plataforma: "Bandas",
    lineup: [
      {
        name: "Old Four",
        role: "19h",
        ticketUrl: "https://meaple.com.br/curitibaautorallab/oudfour",
      },
      {
        name: "Celinne",
        role: "20h",
        ticketUrl: "https://meaple.com.br/curitibaautorallab/celinne",
      },
      {
        name: "Retravo",
        role: "21h",
        ticketUrl: "https://meaple.com.br/retravo/curitiba-autoral-lab",
      },
    ],
    venue: CLAY_HIGHWAY,
    description:
      "O Clay abre o palco pra cena autoral de Curitiba: Old Four (19h), Celinne (20h) e Retravo (21h). Ingressos vendidos diretamente pelas bandas. Toda a arrecadação fica com elas.",
  },
  {
    id: "route-cwb80-paranoia-raul-seixas",
    title: "Route CWB 80 + Paranoia: Tributo Raul Seixas",
    seoTitle:
      "Tributo Raul Seixas com Paranoia Banda + Route CWB 80 | Clay Highway Bar",
    seoDescription:
      "Noite de rock nacional no Clay Highway Bar: Paranoia Banda faz tributo a Raul Seixas (Maluco Beleza, Gita, Ouro de Tolo) e Route CWB 80 abre com clássicos de Barão Vermelho, Titãs e Legião. Sexta 11/09, Curitiba.",
    date: "2026-09-11",
    time: "21:30",
    genre: "Rock Nacional · Tributo",
    price: "R$ 20 (antecipado)",
    banner: "/raul-seixas-tributo-paranoia-route-cwb80-11-09.png",
    plataforma: "Meaple/Sympla",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/paranoia",
    lineup: [
      { name: "Route CWB 80", role: "21h30 · Rock nacional anos 80" },
      { name: "Paranoia", role: "23h00 · Tributo Raul Seixas" },
    ],
    venue: CLAY_HIGHWAY,
    description:
      "Route CWB 80 (21h30) abre a noite com o melhor do rock nacional anos 80. Em seguida, Paranoia Banda (23h) sobe ao palco com tributo completo a Raul Seixas.",
  },
  {
    id: "matine-domingo-jeison-sales",
    title: "Matinê de Domingo: Anos 70, 80 e 90 com DJ Jeison Sales",
    seoTitle:
      "Matinê de Domingo: Anos 70, 80 e 90 com DJ Jeison Sales | Clay Highway Bar",
    seoDescription:
      "Matinê de domingo no Clay Highway Bar com DJ Jeison Sales tocando os melhores sucessos dos anos 70, 80 e 90. Entrada livre mediante doação de alimento, leite ou ração para pets. Domingo 20/09, a partir das 17h, em Curitiba.",
    date: "2026-09-20",
    time: "17:00",
    genre: "DJ · Flashback",
    banner: "/matine-domingo-anos-70-80-90-jeison-sales-20-09.png",
    plataforma: "Gratuito",
    ticketNote:
      "Entrada livre mediante doação de 1 alimento não-perecível, 1 litro de leite ou 1 pacote de ração para pets.",
    lineup: [{ name: "DJ Jeison Sales", role: "Flashbacks anos 70, 80 e 90" }],
    venue: CLAY_HIGHWAY,
    description:
      "DJ Jeison Sales comanda a matinê de domingo com os maiores sucessos dos anos 70, 80 e 90. Entrada livre mediante doação de 1 alimento não-perecível, 1 litro de leite ou 1 pacote de ração para pets. A partir das 17h.",
  },
  {
    id: "radio-show-nando-fernandes",
    title: "Rádio Show com Nando Fernandes (SP)",
    date: "2026-09-18",
    time: "21:30",
    genre: "Heavy Rock",
    banner: "/banner-nando-18set.webp",
    featured: true,
    plataforma: "Meaple/Sympla",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/radioshow",
    lineup: [
      { name: "Nando Fernandes", role: "Headliner (Sinistra, ex-Hangar)" },
      { name: "Shiftshaders", role: "Abertura" },
    ],
    venue: CLAY_HIGHWAY,
    description:
      "Nando Fernandes, vocalista da Sinistra e ex-Hangar, uma das vozes mais impressionantes do heavy rock nacional, comanda a Rádio Show direto de São Paulo. Abertura com a banda Shiftshaders.",
  },
  {
    id: "miro-penna-tributo-legiao-urbana",
    title: "Miro Penna & Banda: Tributo Legião Urbana",
    date: "2026-09-19",
    time: "20:30",
    genre: "Tributo · Legião Urbana",
    banner: "/banner-miro-legiao-19set.webp",
    plataforma: "Meaple/Sympla",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/legiaourbana",
    lineup: [
      { name: "Radio Vinil", role: "20h30" },
      { name: "Legião Urbana Cover CWB", role: "22h30" },
      { name: "Putz Hits", role: "01h" },
    ],
    venue: CLAY_HIGHWAY,
    description:
      "A maior homenagem a Legião Urbana do Brasil: Miro Penna traz mais de 25 anos de estrada perpetuando a obra de Renato Russo. Line-up: Radio Vinil (20h30), Legião Urbana Cover CWB (22h30), Putz Hits (01h).",
  },
  {
    id: "camisa-de-venus-40-anos",
    title: "Camisa de Vênus: Turnê 40 Anos",
    date: "2026-09-25",
    time: "20:00",
    timeNote: "Abertura 20h · show principal 22h30",
    genre: "Rock Nacional",
    banner: "/evento-06-camisa-de-venus-25set.jpg",
    featured: true,
    plataforma: "Articket",
    linkIngresso: "https://articket.com.br/e/6193/camisa-de-venus-em-curitiba",
    ticketNote:
      "Evento externo (produção Mister Rock), venda pela Articket, fora do fluxo padrão do Clay.",
    lineup: [
      { name: "Camisa de Vênus", role: "22h30" },
      { name: "Geração Coca Cola", role: "Abertura · 20h30" },
    ],
    venue: CLAY_HIGHWAY,
    description:
      'Camisa de Vênus celebra 40 anos dos discos "Viva" e "Correndo o Risco" com clássicos como Hoje, Só o Fim e Simca Chambord. Abertura com Geração Coca Cola (20h30), show principal às 22h30.',
  },
  {
    id: "freework-os-extintos",
    title:
      "Uma Noite de Led Zeppelin, Guns N' Roses, Black Sabbath, Dio e Nazareth",
    seoTitle:
      "Uma Noite de Led Zeppelin, Guns N' Roses, Black Sabbath, Dio e Nazareth | Clay Highway Bar",
    seoDescription:
      "Tributo triplo no Clay Highway Bar: Freework (Nazareth), Os Extintos (Led Zeppelin, Guns N' Roses, Greta Van Fleet) e Stormgazer (Dio, Black Sabbath). Sábado 26/09, Curitiba.",
    date: "2026-09-26",
    time: "20:30",
    genre: "Rock Clássico · Tributo",
    banner: "/tributo-zeppelin-gnr-sabbath-dio-nazareth-26-09.png",
    plataforma: "Meaple/Sympla",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/extintos",
    lineup: [
      { name: "Freework", role: "20h30 · Tributo Nazareth" },
      {
        name: "Os Extintos",
        role: "22h30 · Led Zeppelin, Guns N' Roses, Greta Van Fleet",
      },
      { name: "Stormgazer", role: "01h00 · Dio, Black Sabbath" },
    ],
    venue: CLAY_HIGHWAY,
    description:
      "Freework abre às 20h30 com tributo a Nazareth. Os Extintos (22h30), vencedores do Prêmio Mundial Rock e já no Programa de Calouros do SBT, trazem Led Zeppelin, Guns N' Roses e Greta Van Fleet. Stormgazer fecha à 01h com Dio e Black Sabbath.",
  },
  {
    id: "curitiba-autoral-lab-2",
    title: "Curitiba Autoral Lab: 2ª edição",
    date: "2026-09-27",
    timeNote: "Bar abre 18h",
    genre: "Autoral · Curitiba",
    banner: "/evento-08-curitiba-autoral-lab-27set.jpg",
    category: "Curitiba Autoral Lab",
    plataforma: "Bandas",
    lineup: [
      { name: "Phanton Division", role: "19h" },
      { name: "The Hero Crown", role: "20h" },
      { name: "Sr Barão", role: "21h" },
    ],
    venue: CLAY_HIGHWAY,
    description:
      "Segunda edição do palco autoral do Clay: Phanton Division (19h), The Hero Crown (20h) e Sr Barão (21h). Ingressos vendidos diretamente pelas bandas.",
  },
  {
    id: "halloween-no-clay",
    title: "Halloween no Clay (Pitty Cover, RW, Jamp)",
    date: "2026-10-24",
    time: "20:30",
    timeNote: "Shows a partir das 20h30",
    genre: "Rock · Especial",
    banner: "/banner-halloween-24out.webp",
    featured: true,
    plataforma: "Meaple/Sympla",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/halloween",
    lineup: [
      { name: "Pitty Cover Brasil", role: "20h30" },
      { name: "RW Pop Rock", role: "22h30" },
      { name: "Jamp", role: "Rock Nacional 90/2000 · 01h" },
    ],
    venue: CLAY_HIGHWAY,
    description:
      "Edição especial e antecipada de Halloween com decoração temática, cabine capa de revista, plataforma 360° e três shows: Pitty Cover Brasil (20h30), RW Pop Rock (22h30) e Jamp, Rock Nacional 90/2000 (01h).",
  },
  {
    id: "the-eurodance-tour",
    title: "The Eurodance Tour: Taleesa, Nicki French, Gottsha",
    date: "2026-10-31",
    genre: "Eurodance · Internacional",
    banner: "/evento-07-eurodance-tour-31out.jpg",
    featured: true,
    plataforma: "Sympla",
    linkIngresso: PLATAFORMA_URL["Sympla"],
    lineup: [
      { name: "Taleesa", role: "Itália" },
      { name: "Nicki French", role: "Reino Unido · Total Eclipse of the Heart" },
      { name: "Gottsha" },
      { name: "DJ Jeison Sales", role: "Clássicos 70/80/90" },
    ],
    venue: CLAY_HIGHWAY,
    description:
      'Atração internacional: Taleesa (Itália), Nicki French (Reino Unido, voz de "Total Eclipse of the Heart") e Gottsha, com DJ Jeison Sales comandando os clássicos dos anos 70, 80 e 90.',
  },
  {
    id: "roxette-uk-tribute-show",
    title: "Roxette UK: The Tribute Show",
    // Data confirmada pelo bar: sexta-feira 13/11/2026, 22h.
    // (A arte antiga trazia "12/11"; a data oficial é 13/11.)
    date: "2026-11-13",
    time: "22:00",
    genre: "Tributo · Internacional",
    banner: "/roxette-uk-tribute-show-13-11.png",
    plataforma: "Blueticket",
    linkIngresso: "https://www.blueticket.com.br/evento/41433",
    featured: true,
    lineup: [{ name: "Roxette UK", role: "The Tribute Show · Brazil Tour 2026" }],
    venue: CLAY_HIGHWAY,
    description:
      "Direto da Europa, o tributo mais fiel ao Roxette chega à Curitiba na Brazil Tour 2026, recriando a energia de Marie Fredriksson e Per Gessle com quase 2h de show. Repertório com The Look, Joyride, It Must Have Been Love, Listen to Your Heart e outros clássicos.",
  },
  {
    id: "freaks-nu-metal",
    title: "Freaks: Tributo Korn, Slipknot & System of a Down",
    date: "2026-10-10",
    genre: "Nu Metal · Tributo",
    banner: "/evento-01-freaks-10out.png",
    plataforma: "Meaple/Sympla",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/korn",
    lineup: [
      { name: "Freaks", role: "Tributo Korn" },
      { name: "Burn in Out", role: "Tributo System of a Down" },
      { name: "Disaster", role: "Tributo Slipknot" },
    ],
    venue: CLAY_HIGHWAY,
    description:
      "Uma noite dedicada ao nu metal e ao peso dos anos 2000: Freaks (tributo Korn), Burn in Out (tributo System of a Down) e Disaster (tributo Slipknot) sobem ao palco do Clay para reviver os hinos que sacudiram uma geração.",
  },
  {
    id: "flash-n-back-gallo-jack",
    title: "Flash'n Back + Gallo Jack: Matinê de Flashbacks",
    date: "2026-09-06",
    time: "18:00",
    timeNote: "Bar abre 18h",
    genre: "Flashback · Ao vivo",
    banner: "/banner-flash-n-back-gallo-jack-06set.png",
    plataforma: "Gratuito",
    lineup: [
      { name: "Flash'n Back", role: "Flashbacks" },
      { name: "Gallo Jack Show", role: "Ao vivo" },
    ],
    venue: CLAY_HIGHWAY,
    description:
      "Domingo de flashbacks com duas bandas ao vivo: Flash'n Back e Gallo Jack Show revisitam os grandes hits que marcaram gerações. O bar abre às 18h e a entrada é gratuita.",
  },
  {
    id: "feriado-no-clay-fabio-jrs-cpm22",
    title: "Feriado no Clay: The Fábio Jr's + CPM 22 Cover Brasil",
    date: "2026-09-07",
    genre: "Rock 2000 · Tributo",
    banner: "/banner-fabio-jrs-07set.png",
    plataforma: "Meaple/Sympla",
    linkIngresso: PLATAFORMA_URL["Meaple/Sympla"],
    lineup: [
      { name: "The Fábio Jr's", role: "Rock 2000" },
      { name: "CPM 22 Cover Brasil", role: "Convidados" },
    ],
    venue: CLAY_HIGHWAY,
    description:
      "Feriado no Clay com o melhor do rock nacional dos anos 2000: The Fábio Jr's passeia por Legião Urbana, Paralamas, Charlie Brown Jr., Raimundos, O Rappa, Detonautas, Ultraje a Rigor, Los Hermanos e Mamonas Assassinas, com participação da CPM 22 Cover Brasil.",
  },
  {
    id: "volta-que-eu-gosto-5-boogie-delorean-double-deck",
    title: "Volta Que Eu Gosto: 5ª Edição (Flashback Anos 80 e 90)",
    seoTitle:
      "Volta Que Eu Gosto 5ª Edição: Flashback Anos 80 e 90 | Clay Highway Bar",
    seoDescription:
      "Festa de flashback com três bandas ao vivo no Clay Highway Bar: Boogie Night, DeLorean e Double Deck (post punk). Sucessos dos anos 80 e 90 pra cantar e dançar a noite toda. Sábado 12/09, Curitiba.",
    date: "2026-09-12",
    time: "20:30",
    genre: "Flashback · Ao vivo",
    price: "R$ 25 (antecipado)",
    banner: "/volta-que-eu-gosto-anos-80-90-boogie-delorean-double-deck-12-09.png",
    plataforma: "Meaple/Sympla",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/flashback",
    lineup: [
      { name: "Boogie Night", role: "20h30 · Flashback" },
      { name: "DeLorean", role: "22h30 · Flashback" },
      { name: "Double Deck", role: "01h00 · Post punk" },
    ],
    venue: CLAY_HIGHWAY,
    description:
      "Boogie Night (20h30) e DeLorean (22h30) trazem os clássicos flashback anos 80/90. Double Deck (01h) fecha com post punk (The Cure, Depeche Mode, The Smiths).",
  },
  {
    id: "acdc-uk-tribute",
    title: "AC/DC UK: O Maior Tributo ao AC/DC do Mundo",
    date: "2026-10-01",
    genre: "Tributo · Internacional",
    banner: "/banner-acdc-uk-01out.png",
    featured: true,
    plataforma: "Blueticket",
    linkIngresso: PLATAFORMA_URL["Blueticket"],
    lineup: [{ name: "AC/DC UK", role: "Direto da Inglaterra" }],
    venue: CLAY_HIGHWAY,
    description:
      "Direto da Inglaterra, o AC/DC UK, apontado como o maior tributo ao AC/DC do mundo, chega ao Clay Highway para uma noite de puro rock'n'roll com os maiores clássicos da banda.",
  },
  {
    id: "ventania-banda-hippie",
    title: "Ventania: Banda Hippie",
    date: "2026-11-06",
    genre: "Rock · Banda Hippie",
    banner: "/banner-ventania-06nov.png",
    plataforma: "Pensa no Evento",
    linkIngresso:
      "https://www.pensanoevento.com.br/eventos/105819/ventania-banda-hippie-clay-high-way-curitiba",
    lineup: [{ name: "Ventania", role: "Banda Hippie" }],
    venue: CLAY_HIGHWAY,
    description:
      "A Ventania traz a energia da sua Banda Hippie para uma noite de rock em Curitiba, no palco do Clay Highway.",
  },
  {
    id: "grand-theft-party-cwb-city",
    title: "Grand Theft Party: CWB City",
    seoTitle: "Grand Theft Party: CWB City | Clay Highway Bar",
    seoDescription:
      "R2 Produções e Clay Highway Bar apresentam Grand Theft Party CWB City: ambientação anos 80, DJ, banda ao vivo, drinks temáticos e missões especiais. Sexta 02/10, Curitiba.",
    date: "2026-10-02",
    time: "21:30",
    timeNote: "Casa abre 20h · festa a partir das 21h30",
    genre: "Festa Temática · Anos 80",
    banner: "/grand-theft-party-cwb-city-02-10.webp",
    plataforma: "Meaple/Sympla",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/grandparty",
    ticketNote: "Realização: R2 Produções + Clay Highway Bar.",
    lineup: [
      { name: "DJ + Banda ao vivo", role: "Festa temática GTA · anos 80" },
    ],
    venue: CLAY_HIGHWAY,
    description:
      "Uma festa temática inspirada em GTA, com ambientação anos 80, DJ, banda ao vivo, drinks temáticos, missões especiais com recompensas e personagens circulando pelo evento. Realização R2 Produções + Clay Highway Bar.",
  },
  {
    id: "pearl-jam-linkin-park-cover",
    title: "Pearl Jam + Linkin Park Cover",
    seoTitle: "Pearl Jam + Linkin Park Cover ao Vivo | Clay Highway Bar",
    seoDescription:
      "Noite dupla de covers no Clay Highway Bar: Pearl Jam Cover Ribeirão e Linkin Park Cover Brasil tocando Alive, Black, Numb, In The End e muito mais. Sexta 23/10, Curitiba.",
    date: "2026-10-23",
    time: "21:30",
    genre: "Cover · Rock 90/2000",
    banner: "/pearl-jam-linkin-park-cover-23-10.jpg",
    plataforma: "Meaple/Sympla",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/pearljam",
    lineup: [
      { name: "Pearl Jam Ribeirão Cover", role: "21h30" },
      { name: "Linkin Park Brasil Cover", role: "00h00" },
    ],
    venue: CLAY_HIGHWAY,
    description:
      "Pearl Jam Ribeirão Cover (21h30) e Linkin Park Brasil Cover (00h) revivem os maiores hinos das duas bandas que marcaram uma geração.",
  },
  {
    id: "noite-moto-rock-clay",
    title: "Noite Moto e Rock no Clay",
    date: "2026-09-24",
    time: "20:00",
    timeNote: "Casa abre 20h",
    genre: "Rock · Ao vivo",
    banner: "/noite-moto-rock-clay-highway-bar-24-09.webp",
    bannerAlt:
      "Motociclistas na noite de moto e rock no Clay Highway Bar em Curitiba",
    plataforma: "Gratuito",
    // Link de referência externo (Meaple) usado como "Entrada gratuita, reserve pela Meaple".
    linkIngresso: "https://meaple.com.br/clayhighwaybar/role",
    lineup: [
      { name: "DJ Santiago", role: "20h" },
      { name: "Banda Silvermoon", role: "21h" },
    ],
    venue: CLAY_HIGHWAY,
    description:
      "Noite Moto e Rock no Clay com entrada gratuita: DJ Santiago abre às 20h e a Banda Silvermoon sobe ao palco às 21h. Destaque da noite: os motociclistas podem entrar com a moto dentro da casa, com vagas limitadas no interior. Clay Highway Bar, referência em rock e música ao vivo em Curitiba.",
  },
  {
    id: "anos-80-na-pista-clay",
    title: "Anos 80 na Pista do Clay",
    date: "2026-10-03",
    time: "20:30",
    timeNote: "Shows a partir das 20h30",
    genre: "Flashback · Anos 80",
    banner: "/anos-80-na-pista-clay-highway-bar-03-10.webp",
    bannerAlt:
      "Banners de divulgação da noite anos 80 no Clay Highway Bar, com tributos a Bon Jovi, Gold Times e Candyman Club",
    plataforma: "Meaple/Sympla",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/candyman",
    lineup: [
      { name: "Gold Times", role: "20h30" },
      { name: "Candyman Club", role: "22h30" },
      { name: "Bon Jovi (cover)", role: "01h00" },
    ],
    venue: CLAY_HIGHWAY,
    description:
      "Tem músicas que não envelhecem. Elas viram hinos. Prepare-se para uma noite feita dos clássicos que dominaram rádios, pistas e gerações. É refrão atrás de refrão, nostalgia, energia e aquela sensação de voltar à melhor época da música. Dia 03/10, a Era Gold vai estar viva no Clay! Clay Highway Bar, referência em rock e música ao vivo em Curitiba, comemorando 10 anos de casa.",
    callToAction: "Garante seu ingresso antecipado e vem viver essa noite!",
    ticketFooter: [
      "Os ingressos são vendidos exclusivamente pela plataforma Meaple, contratada pelo Clay apenas como intermediadora. Toda a gestão de cancelamentos, reembolsos, parcelamentos e cobrança de taxas é feita diretamente pela Meaple, conforme as políticas da própria plataforma. As taxas de serviço são aplicadas automaticamente pela Meaple, podendo variar de acordo com o tipo de ingresso, forma de pagamento e parcelamento escolhido. Em caso de dúvidas sobre pagamentos, reembolsos ou taxas, entrar em contato com o suporte da Meaple.",
      "Dúvidas sobre ingressos ou evento? Entre em contato com nosso SAC pelo WhatsApp: (41) 99677-5930",
    ],
  },
  {
    id: "bailinho-de-garagem-czar-club-soda",
    title: "Bailinho de Garagem",
    date: "2026-10-09",
    time: "21:30",
    timeNote: "Shows a partir das 21h30",
    genre: "Flashback · Pop Rock",
    banner: "/bailinho-de-garagem-clay-highway-bar-09-10.webp",
    bannerAlt:
      "Banner de divulgação do Bailinho de Garagem no Clay Highway Bar, com as bandas Czar e Club Soda",
    plataforma: "Meaple/Sympla",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/nostalgia",
    lineup: [
      { name: "Czar", role: "21h30" },
      { name: "Club Soda", role: "00h00" },
    ],
    venue: CLAY_HIGHWAY,
    description:
      "O Bailinho de Garagem está de volta, com muita nostalgia para você lembrar como era bom! Uma festa para voltar aos tempos dos bailinhos, quando a música começava e ninguém queria ficar parado. Czar e Club Soda trazem pop rock e flashbacks, grandes hits e aqueles refrões que fizeram parte das nossas festas, amizades e histórias. Dia 09/10 é para cantar, dançar e sentir aquela nostalgia boa outra vez! Clay Highway Bar, referência em rock e música ao vivo em Curitiba.",
    callToAction:
      "Garante seu ingresso antecipado e vem para o Bailinho de Garagem!",
    policies: [
      {
        title: "Classificação etária",
        text: "18 anos. Permitida a entrada de menores de 18 anos acompanhados por um dos pais, com documentos de ambos, ou com autorização por escrito de um dos pais assinada no gov.br.",
      },
      {
        title: "Cancelamento de pedidos pagos",
        text: "Cancelamentos aceitos até 7 dias após a compra, desde que a solicitação seja enviada até 48 horas antes do início do evento.",
      },
    ],
    ticketFooter: [
      "Os ingressos são vendidos exclusivamente pela plataforma Meaple, contratada pelo Clay apenas como intermediadora. Toda a gestão de cancelamentos, reembolsos, parcelamentos e cobrança de taxas é feita diretamente pela Meaple, conforme as políticas da própria plataforma. As taxas de serviço são aplicadas automaticamente pela Meaple, podendo variar de acordo com o tipo de ingresso, forma de pagamento e parcelamento escolhido. Em caso de dúvidas sobre pagamentos, reembolsos ou taxas, entrar em contato com o suporte da Meaple.",
      "Dúvidas sobre ingressos ou evento? Entre em contato com nosso SAC pelo WhatsApp: (41) 99677-5930",
    ],
  },
  {
    id: "rock-kids-dia-das-criancas",
    title: "Rock Kids, Especial Dia das Crianças",
    date: "2026-10-11",
    time: "16:00",
    timeNote: "Abertura 16h, fechamento 23h",
    genre: "Especial Família · Ao vivo",
    banner: "/rock-kids-dia-das-criancas-clay-highway-bar-11-10.webp",
    bannerAlt:
      "Banner do evento Rock Kids, especial Dia das Crianças no Clay Highway Bar, com show cover de Mamonas Assassinas",
    plataforma: "Meaple/Sympla",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/rockids",
    ticketNote:
      "Crianças não pagam entrada. O ingresso é apenas para os adultos acompanhantes.",
    lineup: [
      { name: "Palhaço Batata", role: "17h" },
      { name: "Mamonas Assassinas Cover", role: "18h" },
      { name: "Gallo Jack", role: "20h30" },
    ],
    venue: CLAY_HIGHWAY,
    description:
      "O Clay preparou uma festa linda para você trazer seu filho curtir o Dia das Crianças aqui. Vai ter brinquedos, bandas ao vivo, games e muita diversão. A casa abre às 16h e fecha às 23h. No palco: Palhaço Batata (17h), Mamonas Assassinas Cover (18h) tocando Pelados em Santos, Robocop Gay, Vira-Vira e todas as que você cantava e agora seu filho vai cantar junto, e Gallo Jack (20h30) com pop e disco music. E tem atrações extras gratuitas: pula-pula e escorregador, algodão doce e a GAMEScola, com games e oficina de arte para a criança aprender a criar um jogo. Crianças não pagam entrada. Traz a família, traz os primos, traz a turma da escola. Uma tarde de rock para quem tem 6 e para quem tem 46, 56, 66... Clay Highway Bar, referência em rock e música ao vivo em Curitiba.",
    callToAction: "Não é só show. É Clay!",
    policies: [
      {
        title: "Classificação etária",
        text: "Livre para todas as idades. Evento família, especial de Dia das Crianças. Crianças não pagam entrada e o ingresso é apenas para os adultos acompanhantes.",
      },
    ],
    ticketFooter: [
      "Os ingressos são vendidos exclusivamente pela plataforma Meaple, contratada pelo Clay apenas como intermediadora. Toda a gestão de cancelamentos, reembolsos, parcelamentos e cobrança de taxas é feita diretamente pela Meaple, conforme as políticas da própria plataforma. As taxas de serviço são aplicadas automaticamente pela Meaple, podendo variar de acordo com o tipo de ingresso, forma de pagamento e parcelamento escolhido. Em caso de dúvidas sobre pagamentos, reembolsos ou taxas, entrar em contato com o suporte da Meaple.",
      "Dúvidas sobre ingressos ou evento? Entre em contato com nosso SAC pelo WhatsApp: (41) 99677-5930",
    ],
  },
  {
    id: "the-dicksons-engenheiros-hawaii",
    title: "The Dicksons + Engenheiros do Hawaii CWB",
    date: "2026-10-16",
    time: "21:30",
    timeNote: "Shows a partir das 21h30",
    genre: "Rock nacional · Ao vivo",
    banner: "/the-dicksons-engenheiros-hawaii-clay-highway-bar-16-10-v2.webp",
    bannerAlt:
      "Banner de divulgação do show de The Dicksons e Engenheiros do Hawaii CWB no Clay Highway Bar",
    plataforma: "Meaple/Sympla",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/thedicksons",
    lineup: [
      { name: "Engenheiros do Hawaii CWB", role: "21h30" },
      { name: "The Dicksons", role: "00h00" },
    ],
    venue: CLAY_HIGHWAY,
    description:
      "Sexta de rock ao vivo no Clay: Engenheiros do Hawaii CWB abre a noite às 21h30 com o melhor do rock nacional, e a banda The Dicksons fecha à 00h com rock, punk rock, grunge e nu metal. Clay Highway Bar, referência em rock e música ao vivo em Curitiba.",
    policies: [
      {
        title: "Classificação etária",
        text: "18 anos. Permitida a entrada de menores de 18 anos acompanhados por um dos pais, com documentos de ambos, ou com autorização por escrito de um dos pais assinada no gov.br.",
      },
    ],
    ticketFooter: [
      "Os ingressos são vendidos exclusivamente pela plataforma Meaple, contratada pelo Clay apenas como intermediadora. Toda a gestão de cancelamentos, reembolsos, parcelamentos e cobrança de taxas é feita diretamente pela Meaple, conforme as políticas da própria plataforma. As taxas de serviço são aplicadas automaticamente pela Meaple, podendo variar de acordo com o tipo de ingresso, forma de pagamento e parcelamento escolhido. Em caso de dúvidas sobre pagamentos, reembolsos ou taxas, entrar em contato com o suporte da Meaple.",
      "Dúvidas sobre ingressos ou evento? Entre em contato com nosso SAC pelo WhatsApp: (41) 99677-5930",
    ],
  },
  {
    // PERSONALIZAR: adicionar line-up, horários e descrição completa quando recebidos.
    id: "geracao-flashback",
    title: "Geração Flashback",
    seoDescription:
      "Noite Geração Flashback no Clay Highway Bar, o bar de rock de Curitiba. Garanta seu ingresso antecipado. Sábado 17/10.",
    date: "2026-10-17",
    genre: "Flashback",
    banner: "/geracao-flashback-clay-highway-bar-17-10.webp",
    bannerAlt:
      "Banner de divulgação da Geração Flashback no Clay Highway Bar em Curitiba",
    plataforma: "Meaple/Sympla",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/geracaoflashback",
    lineup: [],
    venue: CLAY_HIGHWAY,
    description:
      "Noite Geração Flashback no Clay Highway Bar, o bar de rock de Curitiba. Garanta seu ingresso antecipado.",
    policies: [
      {
        title: "Classificação etária",
        text: "18 anos. Permitida a entrada de menores de 18 anos acompanhados por um dos pais, com documentos de ambos, ou com autorização por escrito de um dos pais assinada no gov.br.",
      },
    ],
    ticketFooter: [
      "Os ingressos são vendidos exclusivamente pela plataforma Meaple, contratada pelo Clay apenas como intermediadora. Toda a gestão de cancelamentos, reembolsos, parcelamentos e cobrança de taxas é feita diretamente pela Meaple, conforme as políticas da própria plataforma. As taxas de serviço são aplicadas automaticamente pela Meaple, podendo variar de acordo com o tipo de ingresso, forma de pagamento e parcelamento escolhido. Em caso de dúvidas sobre pagamentos, reembolsos ou taxas, entrar em contato com o suporte da Meaple.",
      "Dúvidas sobre ingressos ou evento? Entre em contato com nosso SAC pelo WhatsApp: (41) 99677-5930",
    ],
  },
  {
    id: "motorblack-rock-festival",
    title: "Motorblack Rock Festival",
    date: "2026-10-18",
    time: "15:00",
    timeNote: "Portões abrem 15h",
    genre: "Rock · Festival",
    banner: "/motorblack-rock-festival-clay-highway-bar-18-10.png",
    bannerAlt:
      "Banner de divulgação do Motorblack Rock Festival no Clay Highway Bar, com bandas de rock e motoclubes",
    plataforma: "Sympla",
    linkIngresso:
      "https://www.sympla.com.br/evento/motorblack-rock-festval/3511569",
    secondaryTickets: [
      {
        label: "Comprar pela Meaple",
        url: "https://meaple.com.br/clayhighwaybar/motorblack",
      },
    ],
    ticketNote:
      "Ingressos limitados. Garanta o seu antecipadamente pelo Sympla para evitar filas. Acesso liberado mediante apresentação do ingresso digital, diretamente no app do Sympla, ou impresso.",
    lineup: [
      { name: "Motorocker" },
      { name: "Motorblack" },
      { name: "Flashmetal" },
      { name: "Jailbreak (AC/DC)" },
      { name: "Criminal Action" },
    ],
    venue: CLAY_HIGHWAY,
    description:
      "Prepare-se para um dia de muita adrenalina, guitarras distorcidas, cerveja gelada e estilo de vida custom no Clay Highway Bar! O Motorblack Rock Festival reúne Motorocker, Motorblack, Flashmetal, Jailbreak (AC/DC) e Criminal Action, com portões abrindo às 15h. Clay Highway Bar, referência em rock e música ao vivo em Curitiba.",
    highlights: [
      "Espaço e recepção dedicados a motoclubes",
      "Praça de alimentação com opções variadas e muita cerveja gelada",
      "Espaço lifestyle e exposição",
      "Ambiente seguro e familiar",
    ],
    policies: [
      {
        title: "Classificação etária",
        text: "Livre. Menores devem estar acompanhados pelos pais ou responsáveis legais.",
      },
    ],
  },
  {
    id: "reggae-no-clay",
    title: "Reggae no Clay",
    date: "2026-10-30",
    time: "21:30",
    timeNote: "Shows a partir das 21h30",
    genre: "Reggae · Ao vivo",
    banner: "/reggae-no-clay-highway-bar-30-10.webp",
    bannerAlt:
      "Banner de divulgação da noite de reggae no Clay Highway Bar, especial Natiruts com a Banda Castanheira",
    plataforma: "Meaple/Sympla",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/reggae",
    lineup: [
      { name: "Especial 41 Natiruts", role: "21h30" },
      { name: "Banda Castanheira", role: "00h00" },
    ],
    venue: CLAY_HIGHWAY,
    description:
      "Uma sexta de reggae ao vivo no Clay: o Especial 41 Natiruts abre a noite às 21h30 e a Banda Castanheira segue a partir da 00h. Clay Highway Bar, referência em rock e música ao vivo em Curitiba.",
    callToAction: "Não é só show. É Clay!",
    policies: [
      {
        title: "Classificação etária",
        text: "18 anos. Permitida a entrada de menores de 18 anos acompanhados por um dos pais, com documentos de ambos, ou com autorização por escrito de um dos pais assinada no gov.br.",
      },
      {
        title: "Cancelamento de pedidos pagos",
        text: "Cancelamentos aceitos até 7 dias após a compra, desde que a solicitação seja enviada até 48 horas antes do início do evento.",
      },
    ],
    ticketFooter: [
      "Os ingressos são vendidos exclusivamente pela plataforma Meaple, contratada pelo Clay apenas como intermediadora. Toda a gestão de cancelamentos, reembolsos, parcelamentos e cobrança de taxas é feita diretamente pela Meaple, conforme as políticas da própria plataforma. As taxas de serviço são aplicadas automaticamente pela Meaple, podendo variar de acordo com o tipo de ingresso, forma de pagamento e parcelamento escolhido. Em caso de dúvidas sobre pagamentos, reembolsos ou taxas, entrar em contato com o suporte da Meaple.",
      "Dúvidas sobre ingressos ou evento? Entre em contato com nosso SAC pelo WhatsApp: (41) 99677-5930",
    ],
  },
  {
    id: "summer-eletrohits-andre-werneck",
    title: "A História da Summer Eletrohits ao Vivo no Clay",
    date: "2026-12-05",
    genre: "Dance anos 2000 · DJ set",
    seoDescription:
      "A História da Summer Eletrohits ao vivo no Clay Highway Bar, Curitiba, em 05/12/2026. DJ set de dance anos 2000 com DJ André Werneck e DJ Murillo Mongelo.",
    banner: "/summer.png",
    bannerAlt:
      "Banner de divulgação da festa Summer Eletrohits com DJ André Werneck e DJ Murillo Mongelo no Clay Highway Bar",
    plataforma: "Meaple/Sympla",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/summerhits",
    nomeNaLista: { preco: 25 },
    lineup: [
      { name: "DJ André Werneck", role: "Criador da Summer Eletrohits" },
      { name: "DJ Murillo Mongelo" },
    ],
    venue: CLAY_HIGHWAY,
    description:
      "Atenção: você está prestes a presenciar a história da Summer Eletrohits ao vivo no Clay! Se você viveu os anos 2000, você sabe exatamente o que é a sensação de colocar um CD no som e aumentar o volume até o talo. Aquela batida que definiu as suas férias, as suas viagens com amigos e as noites mais inesquecíveis da sua juventude tem um nome por trás. E agora, ele está vindo para a sua cidade. Não é só uma festa, é o criador da Summer Eletrohits fazendo a festa! Pela primeira vez, o lendário DJ André Werneck, o homem que idealizou e assinou a maior coletânea de dance music da história do Brasil, assume as picapes para uma noite que vai parar o tempo. Prepare o seu coração para uma viagem no tempo absurda. Você vai explodir na pista ao som dos maiores hinos que ele mesmo escolheu para dominar o país. Clay Highway Bar, referência em rock e música ao vivo em Curitiba.",
    callToAction:
      "É a energia do Summer Eletrohits purinha, comandada pelo cara que deu vida a tudo isso. O cronômetro está correndo. Garanta o seu lugar na pista mais nostálgica e épica do ano agora mesmo, antes que vire sold out!",
    highlightsTitle: "Os hinos da noite",
    highlights: [
      "\"Can't Get Over\" (Kasino), o hino absoluto das pistas brasileiras vai ecoar no talo",
      "\"Satisfaction\" (Benny Benassi), aquela linha de baixo icônica que vai fazer o chão tremer",
      "\"World, Hold On\" (Bob Sinclar), para todo mundo cantar junto de braços abertos",
      "\"Destination Calabria\" (Alex Gaudino), o saxofone mais famoso das baladas vai assumir o controle",
      "E dezenas de outros clássicos que fizeram você dançar a vida inteira",
    ],
    ticketFooter: [
      "Os ingressos são vendidos exclusivamente pela plataforma Meaple, contratada pelo Clay apenas como intermediadora. Toda a gestão de cancelamentos, reembolsos, parcelamentos e cobrança de taxas é feita diretamente pela Meaple, conforme as políticas da própria plataforma. As taxas de serviço são aplicadas automaticamente pela Meaple, podendo variar de acordo com o tipo de ingresso, forma de pagamento e parcelamento escolhido. Em caso de dúvidas sobre pagamentos, reembolsos ou taxas, entrar em contato com o suporte da Meaple.",
      "Dúvidas sobre ingressos ou evento? Entre em contato com nosso SAC pelo WhatsApp: (41) 99677-5930",
    ],
  },
  {
    id: "aniversario-11-anos-clay",
    title: "Aniversário de 11 Anos do Clay",
    date: "2026-12-12",
    genre: "Aniversário · Rock nacional",
    category: "Aniversário",
    featured: true,
    banner: "/aniversario-11-anos-clay-highway-bar-12-12.webp",
    bannerAlt:
      "Banner do aniversário de 11 anos do Clay Highway Bar, com tributos a Raimundos, O Rappa, Charlie Brown Jr. e Legião Urbana",
    plataforma: "Meaple/Sympla",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/aniversario",
    lineup: [
      { name: "Raimundos", role: "Tributo" },
      { name: "O Rappa", role: "Tributo" },
      { name: "Charlie Brown Jr.", role: "Tributo" },
      { name: "Legião Urbana", role: "Tributo" },
    ],
    venue: CLAY_HIGHWAY,
    description:
      "Você não leu errado: Raimundos, O Rappa, Charlie Brown Jr. e Legião Urbana Curitiba no aniversário de 11 anos do Clay! Shows que já protagonizaram noites inesquecíveis no Clay agora se encontram em uma única festa para celebrar 11 anos de história. Quatro universos que marcaram gerações. Uma casa inteira cantando junto. Uma noite para celebrar as músicas que fazem parte da nossa vida e também da história do Clay. São 11 anos de shows e noites inesquecíveis. 11 anos de encontros. 11 anos de amizades. 11 anos de histórias que começaram aqui. 11 anos de vocês fazendo o Clay ser o que é. Clay Highway Bar, referência em rock e música ao vivo em Curitiba.",
    callToAction:
      "Essa é daquelas noites para não deixar o ingresso para a última hora. Garanta seu ingresso antecipado e venha fazer parte dessa comemoração! 11 anos, quatro tributos, uma única noite para entrar para a história. Não é só show. É Clay!",
    videos: [
      "https://www.youtube.com/embed/UyBtZo7_ZSY",
      "https://www.youtube.com/embed/wqHW3iM8N_c",
      "https://www.youtube.com/embed/RK4AY2bbokk",
    ],
    policies: [
      {
        title: "Classificação etária",
        text: "18 anos. Permitida a entrada de menores de 18 anos acompanhados por um dos pais, com documentos de ambos, ou com autorização por escrito de um dos pais assinada no gov.br.",
      },
    ],
    ticketFooter: [
      "Os ingressos são vendidos exclusivamente pela plataforma Meaple, contratada pelo Clay apenas como intermediadora. Toda a gestão de cancelamentos, reembolsos, parcelamentos e cobrança de taxas é feita diretamente pela Meaple, conforme as políticas da própria plataforma. As taxas de serviço são aplicadas automaticamente pela Meaple, podendo variar de acordo com o tipo de ingresso, forma de pagamento e parcelamento escolhido. Em caso de dúvidas sobre pagamentos, reembolsos ou taxas, entrar em contato com o suporte da Meaple.",
      "Dúvidas sobre ingressos ou evento? Entre em contato com nosso SAC pelo WhatsApp: (41) 99677-5930",
    ],
  },
  {
    id: "summerfest-reggae-a-festa",
    title: "SUMMERFEST REGGAE, A FESTA",
    seoDescription:
      "SUMMERFEST REGGAE no Clay Highway Bar, Curitiba, sábado 23/01/2027, a partir das 17h. Reggae e rock nacional com 4 bandas: tributos a Bob Marley, Natiruts e O Rappa, Banda Mocken e discotecagem.",
    date: "2027-01-23",
    time: "17:00",
    timeNote: "A partir das 17h",
    genre: "Reggae / Festival",
    featured: true,
    banner: "/summerfest-reggae-a-festa-clay-highway-bar-23-01.jfif",
    bannerAlt:
      "Flyer do SUMMERFEST REGGAE, a festa no Clay Highway Bar em Curitiba, sábado 23/01, festival de reggae com leão rastafári ao pôr do sol",
    plataforma: "Meaple",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/summereggae",
    lineup: [
      { name: "O Melhor do Reggae com Discotecagem", role: "17h" },
      { name: "Marley e Elas", role: "18h · Bob Marley Tributo" },
      {
        name: "Banda Mocken",
        role: "20h · Armandinho, Maneva, Dazaranha, Cidade Negra, Planta e Raiz, Chimaruts, Maskavo",
      },
      { name: "Especial Natiruts 41", role: "22h30 · Natiruts Tributo" },
      { name: "MTX MFire Band", role: "01h · O Rappa Tributo" },
    ],
    venue: CLAY_HIGHWAY,
    description:
      "Se Bob Marley, Armandinho, Natiruts, O Rappa e os melhores reggaes fazem parte da sua vida, não marque nada para 23/01! O verão vai pegar fogo no Clay! ☀️🎸\n\nPrepare-se para uma noite com aquela energia que faz você esquecer da hora, cantar de olhos fechados e querer que a festa nunca acabe!\n\n🌅 No sábado, 23/01, o Clay entra no clima do verão com uma mistura irresistível de reggae, rock nacional e os hits que marcaram gerações!\n\n🔥 4 bandas para fazer essa noite acontecer! Os hits que fizeram história e transformam qualquer noite em uma festa!\n\n🪩 Não é só uma festa. É a trilha sonora dos seus melhores verões ao vivo! Aquelas músicas que você ama. Aquela energia que você sente falta. Uma noite inteira para viver tudo isso!\n\n📅 Sábado, 23 de janeiro, a partir das 17h.\nNão é só show. É Clay!\n📍 Clay Highway Bar, referência em rock e música ao vivo em Curitiba.",
    ticketFooter: [
      "Os ingressos são vendidos exclusivamente pela plataforma Meaple, contratada pelo Clay apenas como intermediadora. Toda a gestão de cancelamentos, reembolsos, parcelamentos e cobrança de taxas é feita diretamente pela Meaple, conforme as políticas da própria plataforma. As taxas de serviço são aplicadas automaticamente pela Meaple, podendo variar de acordo com o tipo de ingresso, forma de pagamento e parcelamento escolhido. Em caso de dúvidas sobre pagamentos, reembolsos ou taxas, entrar em contato com o suporte da Meaple.",
      "Dúvidas sobre ingressos ou evento? Entre em contato com nosso SAC pelo WhatsApp: (41) 99677-5930",
    ],
  },
  {
    id: "after-reveillon-party-baile-da-ressaca",
    title: "After Réveillon Party, Baile da Ressaca",
    seoDescription:
      "After Réveillon Party, Baile da Ressaca, no Clay Highway Bar, Curitiba, sábado 02/01/2027. Discotecagem e bandas ao vivo com flashbacks dos anos 70, 80, 90 e 2000.",
    date: "2027-01-02",
    time: "20:00",
    horaFim: "03:30",
    genre: "Flashback anos 70, 80, 90 e 2000",
    featured: true,
    banner: "/after-reveillon-party-clay-highway-bar-02-01.jfif",
    bannerAlt:
      "Flyer do After Réveillon Party, Baile da Ressaca, no Clay Highway Bar em Curitiba, sábado 02/01, com discotecagem e bandas ao vivo e flashbacks dos anos 70, 80, 90 e 2000",
    plataforma: "Meaple",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/reveillon",
    lineup: [],
    venue: CLAY_HIGHWAY,
    description:
      "O réveillon passou, mas a festa não! 🎉 No sábado, 02/01, o Clay abre o ano com o After Réveillon Party, o Baile da Ressaca! 🥂\n\nUma noite inteira de flashbacks dos anos 70, 80, 90 e 2000, para cantar e dançar do começo ao fim. ✨\n\n🎧 Discotecagem e bandas ao vivo comandam a pista com os hits que marcaram gerações.\n\nTraz a galera e vem começar o ano dançando! Não é só show. É Clay! 📍 Clay Highway Bar, Linha Verde (BR-116), 17.253, Capão Raso, Curitiba.",
    policies: [
      {
        title: "Classificação etária",
        text: "18 anos. Permitida a entrada de menores de 18 anos mediante apresentação de autorização do responsável legal, com firma reconhecida em cartório.",
      },
      {
        title: "Cancelamento de pedidos pagos",
        text: "Cancelamentos aceitos até 7 dias após a compra, desde que a solicitação seja enviada até 48 horas antes do início do evento.",
      },
    ],
    ticketFooter: [
      "Os ingressos são vendidos exclusivamente pela plataforma Meaple, contratada pelo Clay apenas como intermediadora. Toda a gestão de cancelamentos, reembolsos, parcelamentos e cobrança de taxas é feita diretamente pela Meaple, conforme as políticas da própria plataforma. As taxas de serviço são aplicadas automaticamente pela Meaple, podendo variar de acordo com o tipo de ingresso, forma de pagamento e parcelamento escolhido. Em caso de dúvidas sobre pagamentos, reembolsos ou taxas, entrar em contato com o suporte da Meaple.",
      "Dúvidas sobre ingressos ou evento? Entre em contato com nosso SAC pelo WhatsApp: (41) 99677-5930",
    ],
  },
  {
    id: "in-concert-hits-entrada-free-03-01",
    title: "In Concert Hits, Domingo com Entrada Free",
    tituloSeo:
      "In Concert Hits, Hits do Rock com Entrada Free em Curitiba | Clay Highway Bar",
    seoDescription:
      "In Concert Hits no Clay Highway Bar, Curitiba, domingo 03/01/2027. Hits do rock com Bon Jovi, Roxette, Madonna, AC/DC, Depeche Mode e Queen, estreia da banda no Clay. Entrada free.",
    date: "2027-01-03",
    time: "19:00",
    horaFim: "23:00",
    ocultarHorario: true,
    genre: "Hits do rock",
    banner: "/in-concert-hits-entrada-free-clay-highway-bar-03-01-2027.jpg",
    bannerAlt:
      "Arte do In Concert Hits no Clay Highway Bar em Curitiba, domingo 03/01 com hits do rock e entrada free",
    plataforma: "Gratuito",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/inconcert",
    freeBadge: "ENTRADA FREE",
    freeCta: "Garantir entrada free",
    lineup: [{ name: "In Concert Hits" }],
    venue: CLAY_HIGHWAY,
    description:
      "Domingo, 03/01, tem os melhores hits do rock no Clay, com estreia de banda no palco! 🎸 A In Concert Hits toca Bon Jovi, Roxette, Madonna, Cyndi Lauper, AC/DC, Depeche Mode, Queen e muitos outros hits que marcaram época.\n\nE o melhor: a entrada é free! Garanta sua entrada pelo link.\n\nNão é só show. É Clay! 📍 Clay Highway Bar, referência em rock e música ao vivo em Curitiba.",
    policies: [
      {
        title: "Classificação etária",
        text: "18 anos. Permitida a entrada de menores de 18 anos acompanhados por um dos pais, com documentos dos pais e do menor, ou com autorização por escrito de um dos pais assinada no gov.",
      },
    ],
  },
  {
    id: "sexta-grunge-08-01",
    title: "Sexta Grunge, Nirvana, Alice in Chains e Foo Fighters Tributos",
    tituloSeo:
      "Sexta Grunge, Tributos Nirvana, Alice in Chains e Foo Fighters em Curitiba | Clay Highway Bar",
    seoDescription:
      "Sexta Grunge no Clay Highway Bar, Curitiba, sexta 08/01/2027. Três tributos: Nirvana e Alice in Chains com a Banda Rock Seattle e Foo Fighters com a Banda Breakout.",
    publishedAt: "2026-12-09",
    date: "2027-01-08",
    time: "20:00",
    ocultarHorario: true,
    genre: "Grunge / Tributos",
    banner: "/sexta-grunge-nirvana-alice-in-chains-foo-fighters-tributo-clay-highway-bar-08-01-2027.jpg",
    bannerAlt:
      "Arte da Sexta Grunge no Clay Highway Bar em Curitiba, 08/01, tributos a Nirvana, Alice in Chains e Foo Fighters",
    plataforma: "Meaple",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/sextagrunge",
    lineup: [
      { name: "Banda Rock Seattle", role: "Nirvana e Alice in Chains Tributos" },
      { name: "Banda Breakout", role: "Foo Fighters Tributo" },
    ],
    setlist: ["Nirvana", "Alice in Chains", "Foo Fighters"],
    venue: CLAY_HIGHWAY,
    description:
      "Três tributos. Três gigantes do rock. Uma noite para cantar no volume máximo! 🎸 Se Nirvana, Alice in Chains e Foo Fighters fizeram parte da sua vida, essa sexta, 08/01, é obrigatória.\n\n🔥 Nirvana Tributo, Banda Rock Seattle: Smells Like Teen Spirit, Come As You Are, Lithium, In Bloom e muito mais.\n\n🔥 Alice in Chains Tributo, Banda Rock Seattle: Man in the Box, Would?, Rooster, Down in a Hole e outros clássicos.\n\n🔥 Foo Fighters Tributo, Banda Breakout: Everlong, The Pretender, Best of You, Learn to Fly e muito mais.\n\nTem lista VIP com desconto para pagamento na entrada da casa: é só colocar o nome na lista pelo site do Clay.\n\n📍 Clay Highway Bar, referência em rock e música ao vivo em Curitiba.",
    policies: [
      {
        title: "Classificação etária",
        text: "18 anos. Permitida a entrada de menores de 18 anos acompanhados por um dos pais, com documentos dos pais e do menor, ou com autorização por escrito de um dos pais assinada no gov.",
      },
      {
        title: "Cancelamento de pedidos pagos",
        text: "Feito diretamente na plataforma Meaple. Cancelamentos aceitos até 7 dias após a compra, desde que a solicitação seja enviada até 48 horas antes do início do evento.",
      },
    ],
    ticketFooter: [
      "Os ingressos são vendidos exclusivamente pela plataforma Meaple, contratada pelo Clay apenas como intermediadora. Toda a gestão de cancelamentos, reembolsos, parcelamentos e cobrança de taxas é feita diretamente pela Meaple, conforme as políticas da própria plataforma. As taxas de serviço são aplicadas automaticamente pela Meaple, podendo variar de acordo com o tipo de ingresso, forma de pagamento e parcelamento escolhido. Em caso de dúvidas sobre pagamentos, reembolsos ou taxas, entrar em contato com o suporte da Meaple.",
      "Dúvidas sobre ingressos ou evento? Entre em contato com nosso SAC pelo WhatsApp: (41) 99677-5930",
    ],
  },
  {
    id: "os-monstros-do-rock-16-01",
    title: "Os Monstros do Rock, Judas Priest, Iron Maiden e AC/DC Covers",
    tituloSeo:
      "Os Monstros do Rock, Covers de Judas Priest, Iron Maiden e AC/DC em Curitiba | Clay Highway Bar",
    seoDescription:
      "Os Monstros do Rock no Clay Highway Bar, Curitiba, sábado 16/01/2027. The Metal Beasts (Judas Priest), Made in CWB (Iron Maiden cover) e Motormouse (AC/DC cover).",
    publishedAt: "2026-12-09",
    date: "2027-01-16",
    time: "20:00",
    ocultarHorario: true,
    genre: "Heavy metal / Tributos",
    banner: "/os-monstros-do-rock-judas-priest-iron-maiden-acdc-cover-clay-highway-bar-16-01-2027.jpg",
    bannerAlt:
      "Arte de Os Monstros do Rock no Clay Highway Bar em Curitiba, 16/01, covers de Judas Priest, Iron Maiden e AC/DC",
    plataforma: "Meaple",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/sabadorock",
    lineup: [
      { name: "The Metal Beasts", role: "Judas Priest" },
      { name: "Made in CWB", role: "Iron Maiden Cover" },
      { name: "Motormouse", role: "AC/DC Cover" },
    ],
    setlist: ["Judas Priest", "Iron Maiden", "AC/DC"],
    venue: CLAY_HIGHWAY,
    description:
      "Os monstros do rock vão fazer o Clay tremer! 🤘 No sábado, 16/01, são três tributos explosivos e três gigantes da história do rock na mesma noite: Iron Maiden, Judas Priest e AC/DC.\n\n⚡ The Metal Beasts, Judas Priest\n⚡ Made in CWB, Iron Maiden Cover\n⚡ Motormouse, AC/DC Cover\n\nImagine o Clay inteiro cantando Fear of the Dark, vibrando com Painkiller e explodindo com Thunderstruck! Não é só uma festa. É uma noite com os maiores hinos do rock ao vivo.\n\nTem lista VIP com desconto para pagamento na entrada da casa: é só colocar o nome na lista pelo site do Clay.\n\nNão é só show. É Clay! 📍 Clay Highway Bar, referência em rock e música ao vivo em Curitiba.",
    policies: [
      {
        title: "Classificação etária",
        text: "18 anos. Permitida a entrada de menores de 18 anos acompanhados por um dos pais, com documentos dos pais e do menor, ou com autorização por escrito de um dos pais assinada no gov.",
      },
      {
        title: "Cancelamento de pedidos pagos",
        text: "Feito diretamente na plataforma Meaple. Cancelamentos aceitos até 7 dias após a compra, desde que a solicitação seja enviada até 48 horas antes do início do evento.",
      },
    ],
    ticketFooter: [
      "Os ingressos são vendidos exclusivamente pela plataforma Meaple, contratada pelo Clay apenas como intermediadora. Toda a gestão de cancelamentos, reembolsos, parcelamentos e cobrança de taxas é feita diretamente pela Meaple, conforme as políticas da própria plataforma. As taxas de serviço são aplicadas automaticamente pela Meaple, podendo variar de acordo com o tipo de ingresso, forma de pagamento e parcelamento escolhido. Em caso de dúvidas sobre pagamentos, reembolsos ou taxas, entrar em contato com o suporte da Meaple.",
      "Dúvidas sobre ingressos ou evento? Entre em contato com nosso SAC pelo WhatsApp: (41) 99677-5930",
    ],
  },
  {
    id: "grito-de-carnaval-flashbacks-30-01",
    title: "Grito de Carnaval Flashbacks",
    tituloSeo:
      "Grito de Carnaval Flashbacks, Festa Anos 70, 80, 90 e 2000 em Curitiba | Clay Highway Bar",
    seoDescription:
      "Grito de Carnaval Flashbacks no Clay Highway Bar, Curitiba, sábado 30/01/2027. Os maiores hits dos anos 70, 80, 90 e 2000: Bee Gees, ABBA, Madonna, Michael Jackson, A-ha e Roxette.",
    publishedAt: "2026-12-09",
    date: "2027-01-30",
    time: "20:00",
    ocultarHorario: true,
    genre: "Flashback anos 70, 80, 90 e 2000",
    banner: "/grito-de-carnaval-flashbacks-clay-highway-bar-30-01-2027.jpg",
    bannerAlt:
      "Arte do Grito de Carnaval Flashbacks no Clay Highway Bar em Curitiba, sábado 30/01, flashbacks dos anos 70, 80, 90 e 2000",
    plataforma: "Meaple",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/gritocarnaval",
    lineup: [],
    setlist: ["Bee Gees", "ABBA", "Madonna", "Michael Jackson", "A-ha", "Roxette", "Cyndi Lauper", "Kasino"],
    venue: CLAY_HIGHWAY,
    description:
      "Grito de Carnaval Flashbacks: no Clay, a festa começa antes! 🎭🪩 No sábado, 30/01, os maiores hits de 4 décadas em uma noite que promete não deixar ninguém parado.\n\n🎶 Bee Gees, ABBA, Madonna, Michael Jackson, A-ha, Roxette, Cyndi Lauper, Kasino e muitos outros ícones que marcaram gerações. Flashbacks dos anos 70, 80, 90 e 2000, dos embalos da Disco Music aos hits mais contagiantes do Pop e da Dance Music.\n\nMuita alegria, música boa, gente animada e uma pista pronta para dançar sem hora para acabar!\n\nNão é só festa. É Clay! 📍 Clay Highway Bar, referência em rock e música ao vivo em Curitiba.",
    policies: [
      {
        title: "Classificação etária",
        text: "18 anos. Permitida a entrada de menores de 18 anos acompanhados por um dos pais, com documentos dos pais e do menor, ou com autorização por escrito de um dos pais assinada no gov.",
      },
      {
        title: "Cancelamento de pedidos pagos",
        text: "Feito diretamente na plataforma Meaple. Cancelamentos aceitos até 7 dias após a compra, desde que a solicitação seja enviada até 48 horas antes do início do evento.",
      },
    ],
    ticketFooter: [
      "Os ingressos são vendidos exclusivamente pela plataforma Meaple, contratada pelo Clay apenas como intermediadora. Toda a gestão de cancelamentos, reembolsos, parcelamentos e cobrança de taxas é feita diretamente pela Meaple, conforme as políticas da própria plataforma. As taxas de serviço são aplicadas automaticamente pela Meaple, podendo variar de acordo com o tipo de ingresso, forma de pagamento e parcelamento escolhido. Em caso de dúvidas sobre pagamentos, reembolsos ou taxas, entrar em contato com o suporte da Meaple.",
      "Dúvidas sobre ingressos ou evento? Entre em contato com nosso SAC pelo WhatsApp: (41) 99677-5930",
    ],
  },
  {
    id: "ls-jack-curitiba-dvl-rock-festival-18-02",
    title: "LS Jack em Curitiba, DVL Rock Festival",
    tituloSeo:
      "LS Jack em Curitiba, DVL Rock Festival no Clay Highway Bar",
    seoDescription:
      "Show da banda LS Jack em Curitiba no DVL Rock Festival, quinta 18/02/2027, no Clay Highway Bar. Ingressos pela Ticketmaster. Classificação 18 anos.",
    date: "2027-02-18",
    time: "21:00",
    timeNote: "Portões 19h",
    ocultarHorario: true,
    genre: "Rock nacional",
    featured: true,
    banner: "/ls-jack-curitiba-clay-highway-bar-18-02-2027.jpg",
    bannerAlt:
      "Arte do DVL Rock Festival com a banda LS Jack em Curitiba, 18/02, no Clay Highway Bar",
    plataforma: "Ticketmaster",
    linkIngresso: "https://www.ticketmaster.com.br/event/ls-jack-curitiba",
    lineup: [{ name: "LS Jack" }],
    venue: CLAY_HIGHWAY,
    description:
      "A banda LS Jack faz show em Curitiba! 🎸 O DVL Rock Festival traz o LS Jack ao palco do Clay Highway Bar na quinta, 18/02.\n\nIngressos à venda pela Ticketmaster, com limite de 10 ingressos por CPF. Também há bilheteria física na Associação Duovizinhense de Rock'n Roll, sem taxa de serviço.\n\n📍 Clay Highway Bar, Linha Verde (BR-116), 17.253, Capão Raso, Curitiba.",
    policies: [
      {
        title: "Classificação etária",
        text: "18 anos. Menores de 18 anos somente acompanhados do responsável legal.",
      },
      {
        title: "Limite de compra",
        text: "Até 10 ingressos por CPF.",
      },
    ],
    ticketFooter: [
      "Os ingressos são vendidos pela Ticketmaster. Bilheteria física na Associação Duovizinhense de Rock'n Roll, sem taxa de serviço.",
      "Dúvidas sobre o evento? Entre em contato com nosso SAC pelo WhatsApp: (41) 99677-5930",
    ],
  },
  {
    id: "clube-80-flashback-marion-k-14-03",
    title: "Clube 80 Flashback com Marion K + DJ Jeison Sales",
    tituloSeo:
      "Marion K em Curitiba, Clube 80 Flashback com DJ Jeison Sales | Clay Highway Bar",
    seoDescription:
      "Marion K ao vivo no Clay Highway Bar, Curitiba, domingo 14/03/2027, no Clube 80 Flashback com DJ Jeison Sales. Hits como It Feels So Good, Love Me Baby e What Can I Do.",
    publishedAt: "2026-11-16",
    date: "2027-03-14",
    time: "18:00",
    horaFim: "23:00",
    ocultarHorario: true,
    genre: "Flashback / Dance Music",
    featured: true,
    banner: "/clube-80-flashback-marion-k-dj-jeison-sales-clay-highway-bar-14-03-2027.jpg",
    bannerAlt:
      "Arte do Clube 80 Flashback com Marion K e DJ Jeison Sales no Clay Highway Bar em Curitiba, 14/03",
    plataforma: "Meaple",
    linkIngresso: "https://meaple.com.br/clayhighwaybar/marionk",
    lineup: [
      { name: "Marion K", role: "Ao vivo" },
      { name: "DJ Jeison Sales" },
    ],
    venue: CLAY_HIGHWAY,
    description:
      "A musa internacional do flashback está chegando ao Clay! 🌟 Diretamente da Jamaica, Marion K, a cantora que conquistou o Brasil com sucessos como It Feels So Good, Love Me Baby e What Can I Do, sobe ao palco para uma noite de pura nostalgia da Dance Music dos anos 90 e 2000.\n\n🎤 Não é só uma festa tocando flashbacks. É a voz original de hits que marcaram uma geração, ao vivo, no palco do Clay!\n\n🎧 E a festa não para: o DJ Jeison Sales comanda a pista com os grandes clássicos da Dance Music e os hits dos anos 80, 90 e 2000.\n\nTem lista VIP com desconto para pagamento na entrada da casa: é só colocar o nome na lista pelo site do Clay.\n\nNão é só festa. É Clay! 📍 Clay Highway Bar, referência em rock e música ao vivo em Curitiba.",
    policies: [
      {
        title: "Classificação etária",
        text: "18 anos. Permitida a entrada de menores de 18 anos acompanhados por um dos pais, com documentos dos pais e do menor, ou com autorização por escrito de um dos pais assinada no gov.",
      },
      {
        title: "Cancelamento de pedidos pagos",
        text: "Feito diretamente na plataforma Meaple. Cancelamentos aceitos até 7 dias após a compra, desde que a solicitação seja enviada até 48 horas antes do início do evento.",
      },
    ],
    ticketFooter: [
      "Os ingressos são vendidos exclusivamente pela plataforma Meaple, contratada pelo Clay apenas como intermediadora. Toda a gestão de cancelamentos, reembolsos, parcelamentos e cobrança de taxas é feita diretamente pela Meaple, conforme as políticas da própria plataforma. As taxas de serviço são aplicadas automaticamente pela Meaple, podendo variar de acordo com o tipo de ingresso, forma de pagamento e parcelamento escolhido. Em caso de dúvidas sobre pagamentos, reembolsos ou taxas, entrar em contato com o suporte da Meaple.",
      "Dúvidas sobre ingressos ou evento? Entre em contato com nosso SAC pelo WhatsApp: (41) 99677-5930",
    ],
  },
];

export function getSortedEvents(): ClayEvent[] {
  return [...events].sort((a, b) => a.date.localeCompare(b.date));
}

/**
 * Próximos shows: apenas eventos de hoje em diante (data >= hoje), ordenados por
 * data mais próxima primeiro. Nunca inclui eventos que já aconteceram.
 */
export function getUpcomingEvents(limit?: number): ClayEvent[] {
  const upcoming = getSortedEvents().filter(isUpcoming);
  return typeof limit === "number" ? upcoming.slice(0, limit) : upcoming;
}

export function getEventById(id: string): ClayEvent | undefined {
  return events.find((event) => event.id === id);
}

/**
 * Data de referência (ISO YYYY-MM-DD, fuso local) para decidir se um evento já
 * passou — com CORTE ÀS 3h DA MANHÃ. Shows de bar varam a madrugada, então um
 * evento continua "ativo" até as 3h do dia seguinte: se agora for antes das 3h,
 * a referência recua para o dia anterior (o show de ontem à noite ainda conta
 * como atual). Ponto ÚNICO de verdade — todas as listagens do site usam isto.
 */
function referenceDateIso(): string {
  const now = new Date();
  if (now.getHours() < 3) now.setDate(now.getDate() - 1);
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/**
 * Um evento é "próximo/ativo" se sua data ainda não passou do corte de 3h.
 * Use este predicado em QUALQUER lugar que liste eventos (exceto histórico).
 */
export function isUpcoming(event: ClayEvent): boolean {
  return event.date >= referenceDateIso();
}

/** Próximo show a partir de hoje (ou o mais próximo, se todos já passaram). */
export function getNextEvent(): ClayEvent | undefined {
  const sorted = getSortedEvents();
  return sorted.find(isUpcoming) ?? sorted[0];
}

/** Show de HOJE (mesma data de referência, com o corte de 3h), se houver. */
export function getTodayEvent(): ClayEvent | undefined {
  const ref = referenceDateIso();
  return getSortedEvents().find((e) => e.date === ref);
}

/** ISO (AAAA-MM-DD) do domingo que fecha o fim de semana da data de referência. */
function endOfWeekendIso(): string {
  const ref = new Date(`${referenceDateIso()}T00:00:00`);
  const diaSemana = ref.getDay(); // 0=domingo ... 6=sábado
  const ateDomingo = (7 - diaSemana) % 7; // domingo = 0
  ref.setDate(ref.getDate() + ateDomingo);
  const y = ref.getFullYear();
  const m = String(ref.getMonth() + 1).padStart(2, "0");
  const d = String(ref.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/**
 * Shows DESTE fim de semana: de hoje (corte de 3h) até o domingo da semana
 * atual, inclusive. Como a casa só abre de sexta a domingo, a janela até o
 * domingo cobre naturalmente o fim de semana corrente.
 */
export function getWeekendEvents(): ClayEvent[] {
  const fim = endOfWeekendIso();
  return getUpcomingEvents().filter((e) => e.date <= fim);
}

/** Total de shows confirmados na agenda. */
export function getConfirmedCount(): number {
  return events.length;
}

/**
 * Eventos em destaque (shows maiores/mais especiais — internacionais, tributos
 * grandes, datas especiais), marcados com `featured`. Não é por proximidade de
 * data. Ordem cronológica entre os destaques; cai nos próximos se nenhum marcado.
 */
export function getFeaturedEvents(): ClayEvent[] {
  // Só destaques que ainda não passaram (mesmo corte de 3h das demais listagens).
  const featured = getUpcomingEvents().filter((e) => e.featured);
  return featured.length > 0 ? featured : getUpcomingEvents(5);
}

/**
 * Destaques da semana: os 3 próximos shows a partir de hoje, sempre em ordem
 * cronológica (data mais próxima primeiro), independente do dia da semana.
 * (Antes selecionava só sexta/sábado/domingo, o que escondia eventos de outros
 * dias, como uma quinta, mesmo sendo a data mais próxima.)
 */
export function getWeekHighlights(): ClayEvent[] {
  return getUpcomingEvents(3);
}

/**
 * Destaques para o carrossel "Em destaque" do hero: os destaques normais
 * (getFeaturedEvents) SEM repetir os que já aparecem em "Destaques da semana"
 * (getWeekHighlights) — evita duplicação entre as duas seções da home. Parte do
 * mesmo corte de 3h; a exclusão é o único acréscimo. Se a exclusão esvaziar,
 * cai para os próximos eventos após a semana (também sem os da semana).
 */
export function getHeroFeaturedEvents(): ClayEvent[] {
  const weekIds = new Set(getWeekHighlights().map((e) => e.id));
  const featured = getFeaturedEvents().filter((e) => !weekIds.has(e.id));
  if (featured.length > 0) return featured;
  return getUpcomingEvents().filter((e) => !weekIds.has(e.id));
}

/** Eventos gratuitos não têm venda de ingresso. */
export function isFree(event: ClayEvent): boolean {
  return event.plataforma === "Gratuito";
}

/** Venda feita diretamente pelas bandas — sem link/checkout no site. */
export function isDirectSale(event: ClayEvent): boolean {
  return event.plataforma === "Bandas";
}

/** Tem botão externo de compra (Meaple/Sympla/Blueticket/Articket). */
export function hasTicketLink(event: ClayEvent): boolean {
  return Boolean(event.linkIngresso) && !isFree(event) && !isDirectSale(event);
}

export function formatEventDate(iso: string): {
  weekday: string;
  day: string;
  month: string;
  full: string;
  /** dd/mm/aaaa */
  numeric: string;
  /** "Sex, 04/09" */
  short: string;
  /** Dia da semana por extenso em maiúsculas, ex.: "SÁBADO" */
  weekdayLong: string;
  /** "dd/mm" */
  dayMonth: string;
} {
  const date = new Date(`${iso}T00:00:00`);
  const weekday = date.toLocaleDateString("pt-BR", { weekday: "short" });
  const day = date.toLocaleDateString("pt-BR", { day: "2-digit" });
  const month = date.toLocaleDateString("pt-BR", { month: "short" });
  const full = date.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
  const numeric = date.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
  const weekdayClean = weekday.replace(".", "");
  const shortWeekday =
    weekdayClean.charAt(0).toUpperCase() + weekdayClean.slice(1);
  return {
    weekday: weekdayClean.toUpperCase(),
    day,
    month: month.replace(".", "").toUpperCase(),
    full,
    numeric,
    short: `${shortWeekday}, ${date.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
    })}`,
    weekdayLong: date
      .toLocaleDateString("pt-BR", { weekday: "long" })
      .replace("-feira", "")
      .toUpperCase(),
    dayMonth: date.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
    }),
  };
}

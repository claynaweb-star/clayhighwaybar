/**
 * Conteúdo do /blog e da página /curitiba-cidade-do-rock.
 *
 * A fonte original veio de arquivos .md (pasta seo-clay), mas o conteúdo é
 * transcrito aqui como dados estruturados para ser renderizado com o visual do
 * site (componente ContentBody), sem depender de arquivos .md publicados nem de
 * bibliotecas de markdown. Marcação inline suportada no texto: **negrito** e
 * [link](/rota-interna).
 */

/** Um bloco de conteúdo de artigo. */
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "faq"; items: { q: string; a: string }[] };

/** Um artigo (post do blog ou página de conteúdo). */
export type Article = {
  /** Segmento do slug. Nos posts é só o final (sem "blog/"); nas páginas soltas é o caminho completo. */
  slug: string;
  /** Title de SEO (cabeçalho do arquivo). */
  title: string;
  /** Meta description (cabeçalho do arquivo). */
  description: string;
  /** Palavras-chave (cabeçalho do arquivo). */
  keywords: string[];
  /** H1 visível. */
  h1: string;
  /** Corpo do artigo, em ordem. */
  blocks: Block[];
};

/** Remove a marcação inline (**negrito** e [texto](link)), deixando só o texto. */
export function stripInline(s: string): string {
  return s
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1");
}

/** Página solta /curitiba-cidade-do-rock. */
export const CURITIBA_PAGE: Article = {
  slug: "/curitiba-cidade-do-rock",
  title: "Curitiba, a cidade mais rock do Brasil | Clay Highway Bar",
  description:
    "Por que Curitiba respira rock: festivais, bandas, palcos históricos e onde ouvir rock ao vivo hoje. Conheça o Clay Highway Bar, o bar de rock mais avaliado da cidade.",
  keywords: [
    "curitiba cidade do rock",
    "rock em curitiba",
    "cena rock curitiba",
    "rock ao vivo curitiba",
    "bar de rock curitiba",
    "onde ouvir rock em curitiba",
  ],
  h1: "Curitiba, a cidade mais rock do Brasil",
  blocks: [
    {
      type: "p",
      text: "Tem cidade que gosta de rock. E tem Curitiba, onde o rock faz parte do jeito de ser. O frio que pede jaqueta de couro, as noites que começam tarde e terminam com a voz rouca de tanto cantar, as bandas que lotam bares de quinta a domingo. Para quem vive aqui, chamar Curitiba de cidade mais rock do Brasil não é exagero: é só descrever a rotina.",
    },
    { type: "h2", text: "Uma cidade que cresceu ouvindo rock" },
    {
      type: "p",
      text: "Curitiba tem uma história longa com o rock. Bandas como **Blindagem** e **Relespública** saíram daqui e viraram referência para gerações de músicos paranaenses. Casas que marcaram época, como Aeroanta, Circus e Jail, ainda são lembradas por quem viveu a noite curitibana nos anos 80 e 90.",
    },
    {
      type: "p",
      text: "A cidade também tem palcos que fazem parte do imaginário de qualquer fã: a **Pedreira Paulo Leminski** e a **Ópera de Arame** já receberam grandes nomes nacionais e internacionais. E todo ano o **Psycho Carnival** transforma o carnaval curitibano em uma festa de rockabilly e psychobilly que atrai gente de vários estados.",
    },
    { type: "h2", text: "O rock que acontece toda semana" },
    {
      type: "p",
      text: "Grandes shows são incríveis, mas o rock de verdade acontece toda semana, em bares onde a banda está a poucos metros do público. É nesse circuito que Curitiba mostra sua força: bandas autorais, bandas cover e tributos que tocam de AC/DC a Legião Urbana, de Nirvana a Roupa Nova.",
    },
    { type: "h2", text: "Clay Highway Bar: o bar de rock mais avaliado de Curitiba" },
    {
      type: "p",
      text: "Há 11 anos o **Clay Highway Bar** é um dos endereços mais procurados por quem quer rock ao vivo em Curitiba. São mais de **9.400 avaliações no Google, com nota 4,7**, de gente que vem pela música e volta pelo clima.",
    },
    {
      type: "ul",
      items: [
        "**Shows ao vivo toda semana**, com bandas cover, tributos e festas temáticas",
        "**Domingos com entrada gratuita** em datas selecionadas",
        "**Nome na Lista**, com valor promocional para quem chega até as 21h",
        "**Camarotes** para aniversários e grupos",
        "**Endereço fácil**: Linha Verde (BR-116), 17.253, Capão Raso, com letreiro iluminado à beira da via",
      ],
    },
    {
      type: "p",
      text: "**Horários:** sexta das 20h às 03h, sábado das 20h às 03h30 e domingo das 19h às 00h.",
    },
    {
      type: "p",
      text: "[Ver a agenda de shows](/agenda) · [Colocar meu nome na lista](/nome-na-lista) · [Reservar camarote](/agenda)",
    },
    { type: "h2", text: "Faça parte: #CuritibaCidadeRock" },
    {
      type: "p",
      text: "Foi a um show em Curitiba? Poste uma foto ou vídeo com a hashtag **#CuritibaCidadeRock** e marque **@clayhighway**. As melhores publicações podem aparecer na nossa galeria e nos stories.",
    },
    {
      type: "faq",
      items: [
        {
          q: "Qual é o melhor bar de rock em Curitiba?",
          a: "Depende do seu estilo, mas o Clay Highway Bar é o bar de rock mais avaliado da cidade no Google, com mais de 9.400 avaliações e nota 4,7.",
        },
        {
          q: "Onde ouvir rock ao vivo em Curitiba hoje?",
          a: "Confira a [agenda do Clay](/agenda). Tem show às sextas, sábados e domingos.",
        },
        {
          q: "Tem rock ao vivo de graça em Curitiba?",
          a: "Sim. O Clay tem domingos com entrada gratuita em datas selecionadas. Veja em [Promoções](/promocoes).",
        },
        {
          q: "O Clay fica em qual bairro?",
          a: "No Capão Raso, na Linha Verde (BR-116), 17.253, zona sul de Curitiba.",
        },
      ],
    },
  ],
};

/** Posts do /blog, na ordem de exibição na listagem. */
export const BLOG_POSTS: Article[] = [
  {
    slug: "onde-ouvir-rock-ao-vivo-em-curitiba",
    title: "Onde ouvir rock ao vivo em Curitiba: guia para o fim de semana",
    description:
      "Guia prático para curtir rock ao vivo em Curitiba: dias, horários, como economizar na entrada e por que o Clay Highway Bar é o bar de rock mais avaliado da cidade.",
    keywords: [
      "rock ao vivo curitiba",
      "onde ouvir rock em curitiba",
      "bares de rock em curitiba",
      "música ao vivo curitiba",
      "shows de rock curitiba hoje",
    ],
    h1: "Onde ouvir rock ao vivo em Curitiba: guia para o fim de semana",
    blocks: [
      {
        type: "p",
        text: "Curitiba tem rock para todo gosto, mas achar um lugar com banda boa, som alto e público animado no mesmo dia nem sempre é fácil. Este guia junta o que você precisa saber para acertar o rolê.",
      },
      { type: "h2", text: "Quando tem rock ao vivo em Curitiba" },
      {
        type: "p",
        text: "A maior parte dos shows em bar acontece de **sexta a domingo**. Na sexta e no sábado a noite começa por volta das 20h e vai até de madrugada. No domingo o clima é mais tranquilo, com shows que terminam mais cedo.",
      },
      { type: "h2", text: "Como escolher o lugar certo" },
      {
        type: "ol",
        items: [
          "**Veja as avaliações.** Um bar com milhares de avaliações recentes mostra que o público volta.",
          "**Confira a agenda antes de sair.** Banda cover, tributo ou festa temática mudam totalmente a noite.",
          "**Chegue cedo.** Muitos bares têm entrada mais barata no começo da noite.",
          "**Pense no acesso.** Um endereço fácil de achar e de voltar faz diferença no fim da noite.",
        ],
      },
      { type: "h2", text: "Clay Highway Bar: rock ao vivo toda semana" },
      {
        type: "p",
        text: "O **Clay Highway Bar** é o bar de rock mais avaliado de Curitiba, com **mais de 9.400 avaliações e nota 4,7 no Google**. Fica na **Linha Verde (BR-116), 17.253, no Capão Raso**, com o letreiro iluminado à beira da via.",
      },
      {
        type: "ul",
        items: [
          "**Sexta:** 20h às 03h",
          "**Sábado:** 20h às 03h30",
          "**Domingo:** 19h às 00h",
        ],
      },
      {
        type: "p",
        text: "A programação mistura tributos a bandas clássicas, rock nacional, flashback e festas temáticas. Veja a [agenda completa](/agenda).",
      },
      { type: "h2", text: "Como pagar menos" },
      {
        type: "ul",
        items: [
          "**Nome na Lista:** chegando até as 21h, a entrada sai por um valor promocional. [Coloque seu nome aqui](/nome-na-lista).",
          "**Domingos com entrada gratuita:** em datas selecionadas. Veja em [Promoções](/promocoes).",
          "**Meia-entrada:** estudantes, idosos, PcD e jovens de baixa renda pagam meia, conforme a lei.",
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "Tem show de rock em Curitiba hoje?",
            a: "Se hoje for sexta, sábado ou domingo, provavelmente sim. Confira a [agenda do Clay](/agenda).",
          },
          {
            q: "Precisa reservar?",
            a: "Para grupos, vale reservar um [camarote](/agenda). Para entrar, basta o ingresso ou o Nome na Lista.",
          },
        ],
      },
      {
        type: "p",
        text: "Leia também: [Curitiba, a cidade mais rock do Brasil](/curitiba-cidade-do-rock)",
      },
    ],
  },
  {
    slug: "bandas-cover-e-tributos-em-curitiba",
    title: "Bandas cover e tributos em Curitiba: onde assistir",
    description:
      "Tributo a AC/DC, Legião Urbana, Roupa Nova, Nazareth e muito mais. Veja onde assistir bandas cover e tributos ao vivo em Curitiba.",
    keywords: [
      "banda cover curitiba",
      "tributo curitiba",
      "show tributo curitiba",
      "cover acdc curitiba",
      "cover legião urbana curitiba",
      "rock nacional curitiba",
    ],
    h1: "Bandas cover e tributos em Curitiba: onde assistir",
    blocks: [
      {
        type: "p",
        text: "Tem coisa melhor do que ouvir os clássicos que marcaram a sua vida tocados ao vivo, com volume de show e o público cantando cada refrão? Curitiba tem uma cena forte de bandas cover e tributos, e o **Clay Highway Bar** é um dos palcos onde elas mais tocam.",
      },
      { type: "h2", text: "Tributos que já passaram pelo Clay" },
      {
        type: "ul",
        items: [
          "AC/DC, com Youngs e AC/DC UK Tribute",
          "Legião Urbana, com Miro Penna e Legião Urbana Cover Curitiba",
          "Raul Seixas, com Route CWB80 e Paranoia",
          "Roupa Nova, com Coração Pirata",
          "Nazareth, com Freework",
          "Pearl Jam e Linkin Park, nu metal e muito mais",
        ],
      },
      { type: "p", text: "Veja os próximos na [agenda](/agenda)." },
      { type: "h2", text: "Por que tributo lota" },
      {
        type: "p",
        text: "Tributo junta gerações: quem viveu a época e quem conheceu as músicas depois. É a chance de ouvir o repertório completo, ao vivo, num bar a poucos metros do palco.",
      },
      { type: "h2", text: "Você tem uma banda?" },
      {
        type: "p",
        text: "O Clay está sempre aberto a novas bandas cover, tributos e autorais. Mande seu material pela página [Venha tocar](/venha-tocar).",
      },
      { type: "h2", text: "Informações" },
      {
        type: "ul",
        items: [
          "**Endereço:** Linha Verde (BR-116), 17.253, Capão Raso, Curitiba",
          "**Horários:** sexta 20h às 03h, sábado 20h às 03h30, domingo 19h às 00h",
          "**Entrada mais barata:** [Nome na Lista](/nome-na-lista) até as 21h",
        ],
      },
      {
        type: "p",
        text: "Leia também: [Onde ouvir rock ao vivo em Curitiba](/blog/onde-ouvir-rock-ao-vivo-em-curitiba)",
      },
    ],
  },
  {
    slug: "festa-anos-80-e-flashback-em-curitiba",
    title: "Festa anos 80 e flashback em Curitiba: onde dançar os clássicos",
    description:
      "Saudade dos anos 80 e 90? Veja onde curtir festa flashback e rock nacional ao vivo em Curitiba, com bandas no palco.",
    keywords: [
      "festa anos 80 curitiba",
      "flashback curitiba",
      "balada flashback curitiba",
      "rock nacional anos 80 curitiba",
      "festa anos 90 curitiba",
    ],
    h1: "Festa anos 80 e flashback em Curitiba: onde dançar os clássicos",
    blocks: [
      {
        type: "p",
        text: "Se você canta Legião, Paralamas, Roupa Nova e Bee Gees sem errar uma letra, a noite flashback é para você. No **Clay Highway Bar**, os clássicos dos anos 70, 80 e 90 ganham vida com bandas ao vivo.",
      },
      { type: "h2", text: "Próximas noites flashback" },
      {
        type: "ul",
        items: [
          "**Sex 18/12:** Roupa Nova Cover + RW",
          "**Sáb 19/12:** Rádio Vinil + Club Soda + Flash In Back",
          "**Dom 27/12:** Geração Coca-Cola, rock nacional dos anos 80, com entrada gratuita",
        ],
      },
      { type: "p", text: "Veja tudo na [agenda](/agenda)." },
      { type: "h2", text: "Festas que já são tradição" },
      {
        type: "p",
        text: "Baile 80, Geração Flashback, Anos 80 na Pista, Fever Night com ABBA e Bee Gees, Summer Eletrohits e Eurodance são algumas das festas que lotam o Clay.",
      },
      { type: "h2", text: "Dicas" },
      {
        type: "ul",
        items: [
          "**Chegue até as 21h** com o [Nome na Lista](/nome-na-lista) e pague menos.",
          "**Vá com a turma** e reserve um camarote.",
        ],
      },
      {
        type: "p",
        text: "**Endereço:** Linha Verde (BR-116), 17.253, Capão Raso, Curitiba. Sexta 20h às 03h, sábado 20h às 03h30, domingo 19h às 00h.",
      },
      {
        type: "p",
        text: "Leia também: [Bandas cover e tributos em Curitiba](/blog/bandas-cover-e-tributos-em-curitiba)",
      },
    ],
  },
  {
    slug: "rock-de-graca-em-curitiba-no-domingo",
    title: "Rock de graça em Curitiba: domingos com entrada gratuita no Clay",
    description:
      "Procurando programa gratuito em Curitiba no domingo? O Clay Highway Bar tem domingos com rock ao vivo e entrada gratuita. Veja as próximas datas.",
    keywords: [
      "rock de graça curitiba",
      "programa gratuito curitiba domingo",
      "show gratuito curitiba",
      "o que fazer em curitiba domingo à noite",
      "entrada free curitiba",
    ],
    h1: "Rock de graça em Curitiba: domingos com entrada gratuita no Clay",
    blocks: [
      {
        type: "p",
        text: "Domingo à noite em Curitiba não precisa ser só sofá. No **Clay Highway Bar** tem domingos com banda no palco e **entrada gratuita** em datas selecionadas.",
      },
      { type: "h2", text: "Próximos domingos com entrada gratuita" },
      {
        type: "ul",
        items: [
          "**13/12:** Youngs, tributo AC/DC",
          "**20/12:** Freework, tributo Nazareth",
          "**27/12:** Geração Coca-Cola, rock nacional dos anos 80",
        ],
      },
      {
        type: "p",
        text: "As datas podem mudar. Confira sempre a [página de Promoções](/promocoes) e a [agenda](/agenda).",
      },
      { type: "h2", text: "Como garantir a entrada gratuita" },
      {
        type: "ol",
        items: [
          "Abra a página do evento na [agenda](/agenda).",
          "Clique para garantir a entrada gratuita.",
          "Chegue no horário: domingo o Clay abre às 19h e vai até 00h.",
        ],
      },
      { type: "h2", text: "Por que vale a pena" },
      {
        type: "p",
        text: "O Clay é o bar de rock mais avaliado de Curitiba, com **mais de 9.400 avaliações e nota 4,7 no Google**. No domingo o clima é mais tranquilo, ideal para ir com amigos ou em casal e voltar cedo para casa.",
      },
      {
        type: "p",
        text: "**Endereço:** Linha Verde (BR-116), 17.253, Capão Raso, Curitiba.",
      },
      {
        type: "p",
        text: "Leia também: [O que fazer em Curitiba à noite](/blog/o-que-fazer-em-curitiba-a-noite)",
      },
    ],
  },
  {
    slug: "o-que-fazer-em-curitiba-a-noite",
    title: "O que fazer em Curitiba à noite: ideias para o fim de semana",
    description:
      "Ideias do que fazer em Curitiba à noite, de passeios clássicos a shows de rock ao vivo. Termine a noite no Clay Highway Bar, na Linha Verde.",
    keywords: [
      "o que fazer em curitiba à noite",
      "o que fazer em curitiba no fim de semana",
      "balada curitiba",
      "rolê curitiba",
      "vida noturna curitiba",
    ],
    h1: "O que fazer em Curitiba à noite: ideias para o fim de semana",
    blocks: [
      {
        type: "p",
        text: "Curitiba tem fama de cidade tranquila, mas quem conhece a noite sabe que ela tem muito mais a oferecer. Separamos ideias para montar o seu roteiro.",
      },
      { type: "h2", text: "1. Comece pelos cartões-postais iluminados" },
      {
        type: "p",
        text: "A **Ópera de Arame** e o **Jardim Botânico** ficam bonitos no fim de tarde, e o **Largo da Ordem** é ponto de encontro clássico para começar a noite no centro histórico.",
      },
      { type: "h2", text: "2. Jante com calma" },
      {
        type: "p",
        text: "Curitiba tem boa gastronomia em vários bairros. Para quem vai seguir para a zona sul, dá para jantar no caminho e chegar ao show cedo, aproveitando a entrada promocional.",
      },
      { type: "h2", text: "3. Termine com rock ao vivo" },
      {
        type: "p",
        text: "Nada fecha melhor uma noite em Curitiba do que uma banda no palco e o público cantando junto. O **Clay Highway Bar**, na **Linha Verde (BR-116), 17.253, Capão Raso**, é o bar de rock mais avaliado da cidade, com **mais de 9.400 avaliações e nota 4,7 no Google**.",
      },
      {
        type: "p",
        text: "Toda semana tem tributo, rock nacional, flashback ou festa temática. Veja a [agenda](/agenda).",
      },
      { type: "h2", text: "4. Domingo também tem programa" },
      {
        type: "p",
        text: "No domingo o Clay abre das 19h às 00h, e em datas selecionadas a entrada é gratuita. Confira em [Promoções](/promocoes).",
      },
      { type: "h2", text: "Dicas rápidas" },
      {
        type: "ul",
        items: [
          "**Chegue até as 21h** com o [Nome na Lista](/nome-na-lista) e pague menos.",
          "**Vai em grupo?** Reserve um camarote.",
          "**Combine a volta** antes de sair: o endereço na Linha Verde facilita para aplicativos de transporte.",
        ],
      },
      {
        type: "p",
        text: "Leia também: [Onde ouvir rock ao vivo em Curitiba](/blog/onde-ouvir-rock-ao-vivo-em-curitiba)",
      },
    ],
  },
  {
    slug: "onde-comemorar-aniversario-em-curitiba",
    title: "Onde comemorar aniversário em Curitiba com rock ao vivo",
    description:
      "Quer comemorar aniversário em Curitiba com música ao vivo? Reserve um camarote no Clay Highway Bar e curta o show com seus amigos.",
    keywords: [
      "onde comemorar aniversário em curitiba",
      "bar para aniversário curitiba",
      "camarote curitiba",
      "festa de aniversário bar curitiba",
      "aniversário com música ao vivo curitiba",
    ],
    h1: "Onde comemorar aniversário em Curitiba com rock ao vivo",
    blocks: [
      {
        type: "p",
        text: "Aniversário pede um lugar onde todo mundo se diverte, tem música boa e ninguém precisa se preocupar com a organização. Em Curitiba, o **Clay Highway Bar** é uma escolha certeira para quem curte rock.",
      },
      { type: "h2", text: "Camarote para o seu grupo" },
      {
        type: "p",
        text: "No Clay você reserva um **camarote** direto na página do show escolhido. É o jeito mais prático de garantir lugar para a turma e curtir a banda do alto. Veja as datas na [agenda](/agenda).",
      },
      { type: "h2", text: "Por que comemorar no Clay" },
      {
        type: "ul",
        items: [
          "**Bar de rock mais avaliado de Curitiba**, com mais de 9.400 avaliações e nota 4,7 no Google",
          "**Show ao vivo** toda sexta, sábado e domingo",
          "**Endereço fácil** na Linha Verde (BR-116), 17.253, Capão Raso",
          "**Opções para todos os bolsos**: camarote, ingresso ou [Nome na Lista](/nome-na-lista) com valor promocional até as 21h",
        ],
      },
      { type: "h2", text: "Como organizar em 3 passos" },
      {
        type: "ol",
        items: [
          "Escolha a data e o show na [agenda](/agenda).",
          "Reserve o camarote na página do evento.",
          "Mande o link do [Nome na Lista](/nome-na-lista) para os convidados que vão chegar cedo.",
        ],
      },
      {
        type: "p",
        text: "Dúvidas? Fale com a gente pelo WhatsApp (41) 99677-5930.",
      },
      {
        type: "p",
        text: "Leia também: [Curitiba, a cidade mais rock do Brasil](/curitiba-cidade-do-rock)",
      },
    ],
  },
  {
    slug: "moto-e-rock-em-curitiba",
    title: "Moto e rock em Curitiba: o ponto de encontro dos motociclistas",
    description:
      "Motociclista em Curitiba? O Clay Highway Bar, na Linha Verde, é ponto de encontro de moto e rock, com noites temáticas e rock ao vivo.",
    keywords: [
      "bar de motociclista curitiba",
      "moto e rock curitiba",
      "motoclube curitiba",
      "encontro de motos curitiba",
      "bar motoqueiro curitiba",
    ],
    h1: "Moto e rock em Curitiba: o ponto de encontro dos motociclistas",
    blocks: [
      {
        type: "p",
        text: "Moto e rock sempre andaram juntos. Em Curitiba, essa combinação tem endereço: o **Clay Highway Bar**, na **Linha Verde (BR-116)**, com uma moto no logo e rock ao vivo no palco.",
      },
      { type: "h2", text: "Noites de moto e rock" },
      {
        type: "p",
        text: "O Clay recebe noites temáticas para motociclistas, como a **Noite Moto e Rock**, e festivais como o **Motorblack Rock Festival**. Fique de olho na [agenda](/agenda) para as próximas datas.",
      },
      { type: "h2", text: "Motoclubes e grupos" },
      {
        type: "p",
        text: "Tem um motoclube ou grupo de motociclistas e quer marcar um encontro no Clay? Fale com a gente pelo WhatsApp (41) 99677-5930. Para grupos, dá para reservar camarote.",
      },
      { type: "h2", text: "Por que o Clay" },
      {
        type: "ul",
        items: [
          "Na **Linha Verde**, fácil de chegar de qualquer região de Curitiba e da região metropolitana",
          "**Rock ao vivo** toda sexta, sábado e domingo",
          "**Bar de rock mais avaliado de Curitiba**, com mais de 9.400 avaliações e nota 4,7 no Google",
        ],
      },
      {
        type: "p",
        text: "**Endereço:** Linha Verde (BR-116), 17.253, Capão Raso, Curitiba.",
      },
      {
        type: "p",
        text: "Leia também: [Curitiba, a cidade mais rock do Brasil](/curitiba-cidade-do-rock)",
      },
    ],
  },
];

/** Busca um post pelo segmento de slug (sem "blog/"). */
export function getPostBySlug(slug: string): Article | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

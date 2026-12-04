/**
 * BANCO DE PERGUNTAS do "Quiz do Clay" (rock e flashback).
 *
 * IMPORTANTE: este arquivo SÓ pode ser importado por rotas de API / código de
 * servidor (lib/quiz.ts). Ele contém as respostas certas e NUNCA deve ir para o
 * navegador. A cada partida o servidor sorteia 10 perguntas daqui, embaralha as
 * alternativas e envia ao cliente apenas enunciado + alternativas (sem a certa).
 *
 * DIFICULDADE: a partida tem 5 perguntas "facil", 4 "medio" e 1 "dificil"
 * (ver QTD_FACEIS/QTD_MEDIAS/QTD_DIFICEIS em lib/quiz-tipos.ts). A difícil cai
 * numa posição sorteada a partir da 3ª pergunta (PRIMEIRA_POSICAO_DIFICIL).
 * Perguntas com `ativa: false` (ex.: as de ano/data) ficam fora do sorteio.
 *
 * COMO EDITAR: cada pergunta tem um `id` único e estável (não reaproveite ids
 * de perguntas removidas), um `nivel` ("medio" ou "dificil"), um `enunciado`, 4
 * `alternativas` e `correta` = o índice (0 a 3) da alternativa certa NESTA ordem
 * de autoria. A ordem aqui não importa para o jogo: o servidor embaralha as 4 a
 * cada partida. Nas perguntas de ANO (nível difícil), as alternativas erradas
 * ficam a pelo menos 4 anos da certa e em épocas diferentes, para não exigir
 * precisão de data nem gerar dúvida por lançamento em países diferentes. REGRA
 * DE OURO: se houver qualquer dúvida sobre o fato ou a data, a pergunta não entra.
 */
export type NivelPergunta = "facil" | "medio" | "dificil";

export type Pergunta = {
  id: number;
  nivel: NivelPergunta;
  /**
   * Quando false, a pergunta NÃO entra no sorteio (fica guardada no banco para
   * voltar depois). Ausente/true = ativa. Usado para tirar as perguntas de
   * ano/data sem apagá-las.
   */
  ativa?: boolean;
  enunciado: string;
  alternativas: [string, string, string, string];
  correta: 0 | 1 | 2 | 3;
  /** Tema para o CSV de revisão: "curiosidade", "nacional", "ano", "pegadinha"... */
  tema?: string;
  /**
   * Banda/artista principal da pergunta. Usado no sorteio da partida para NÃO
   * repetir a mesma banda na mesma partida (no máximo 1 por partida). Perguntas
   * sem banda (eventos, curiosidades gerais) não entram nessa trava.
   */
  banda?: string;
  /**
   * Quando true, a 4ª alternativa (índice 3) é mantida FIXA na última posição ao
   * embaralhar — usado nas pegadinhas com "Nenhuma das alternativas", que só faz
   * sentido aparecer por último. As 3 primeiras continuam embaralhadas.
   */
  ultimaFixa?: boolean;
};

export const PERGUNTAS: Pergunta[] = [
  // ===================== NÍVEL MÉDIO (ids 1–190) =====================
  { id: 1, nivel: "medio", banda: "Pink Floyd", enunciado: "Quem foi o principal letrista do Pink Floyd na fase de “The Dark Side of the Moon”?", alternativas: ["Roger Waters", "David Gilmour", "Nick Mason", "Richard Wright"], correta: 0 },
  { id: 2, nivel: "medio", banda: "Iron Maiden", enunciado: "Em qual álbum Bruce Dickinson estreou como vocalista do Iron Maiden?", alternativas: ["The Number of the Beast", "Killers", "Iron Maiden", "Powerslave"], correta: 0 },
  { id: 3, nivel: "medio", banda: "Boston", tema: "curiosidade", enunciado: "O riff de “Smells Like Teen Spirit”, do Nirvana, é frequentemente comparado ao de “More Than a Feeling”, de qual banda?", alternativas: ["Boston", "Kansas", "Foreigner", "Journey"], correta: 0 },
  { id: 4, nivel: "medio", banda: "Lynyrd Skynyrd", enunciado: "“Sweet Home Alabama” é de qual banda?", alternativas: ["Lynyrd Skynyrd", "Eagles", "Creedence Clearwater Revival", "The Allman Brothers Band"], correta: 0 },
  { id: 5, nivel: "medio", banda: "Queen", enunciado: "Em qual álbum do Queen está “Bohemian Rhapsody”?", alternativas: ["A Night at the Opera", "A Day at the Races", "Sheer Heart Attack", "News of the World"], correta: 0 },
  { id: 6, nivel: "medio", banda: "Queen", enunciado: "Como é apelidada a guitarra artesanal que Brian May, do Queen, construiu com o pai?", alternativas: ["Red Special", "Frankenstrat", "Blackie", "Lucille"], correta: 0 },
  { id: 7, nivel: "medio", banda: "Led Zeppelin", enunciado: "Quem compôs “Stairway to Heaven”, do Led Zeppelin?", alternativas: ["Jimmy Page e Robert Plant", "John Bonham e John Paul Jones", "Robert Plant e John Paul Jones", "Jimmy Page e John Bonham"], correta: 0 },
  { id: 8, nivel: "medio", banda: "Led Zeppelin", enunciado: "Quem foi o baterista do Led Zeppelin?", alternativas: ["John Bonham", "Keith Moon", "Ginger Baker", "Cozy Powell"], correta: 0 },
  { id: 9, nivel: "medio", banda: "Barão Vermelho", tema: "nacional", enunciado: "Com qual vocalista o Barão Vermelho gravou a versão clássica de “Pro Dia Nascer Feliz”?", alternativas: ["Cazuza", "Roberto Frejat", "Maurício Barros", "Guto Goffi"], correta: 0 },
  { id: 10, nivel: "medio", banda: "Legião Urbana", tema: "nacional", enunciado: "“Faroeste Caboclo” é de qual banda?", alternativas: ["Legião Urbana", "Titãs", "Capital Inicial", "Barão Vermelho"], correta: 0 },
  { id: 11, nivel: "medio", banda: "Pink Floyd", enunciado: "“Comfortably Numb” está em qual álbum do Pink Floyd?", alternativas: ["The Wall", "Animals", "Wish You Were Here", "Meddle"], correta: 0 },
  { id: 12, nivel: "medio", banda: "AC/DC", enunciado: "Quem cantou no álbum “Back in Black”, do AC/DC?", alternativas: ["Brian Johnson", "Bon Scott", "Angus Young", "Axl Rose"], correta: 0 },
  { id: 13, nivel: "medio", banda: "AC/DC", enunciado: "Em que país nasceram os irmãos Young, do AC/DC, antes de ir para a Austrália?", alternativas: ["Escócia", "Irlanda", "Inglaterra", "Nova Zelândia"], correta: 0 },
  { id: 14, nivel: "medio", banda: "Black Sabbath", enunciado: "Ozzy Osbourne ficou famoso nos anos 70 em qual banda?", alternativas: ["Black Sabbath", "Deep Purple", "Judas Priest", "Motörhead"], correta: 0 },
  { id: 15, nivel: "medio", banda: "Guns N’ Roses", enunciado: "Quem criou o riff de abertura de “Sweet Child O’ Mine”, do Guns N’ Roses?", alternativas: ["Slash", "Izzy Stradlin", "Duff McKagan", "Axl Rose"], correta: 0 },
  { id: 16, nivel: "medio", banda: "Queen", enunciado: "“We Will Rock You” é de qual banda?", alternativas: ["Queen", "Kiss", "Slade", "Sweet"], correta: 0 },
  { id: 17, nivel: "medio", banda: "Metallica", enunciado: "Quem produziu o “Black Album” (1991) do Metallica, de “Enter Sandman”?", alternativas: ["Bob Rock", "Rick Rubin", "Flemming Rasmussen", "Rick Parashar"], correta: 0 },
  { id: 18, nivel: "medio", banda: "Sepultura", enunciado: "Qual banda brasileira gravou “Roots Bloody Roots”?", alternativas: ["Sepultura", "Angra", "Krisiun", "Ratos de Porão"], correta: 0 },
  { id: 19, nivel: "medio", enunciado: "Qual guitarrista imortalizou “Purple Haze”?", alternativas: ["Jimi Hendrix", "Eric Clapton", "B.B. King", "Carlos Santana"], correta: 0 },
  { id: 20, nivel: "medio", enunciado: "Qual guitarrista dos Eagles divide o solo duplo de “Hotel California” com Don Felder?", alternativas: ["Joe Walsh", "Glenn Frey", "Don Henley", "Bernie Leadon"], correta: 0 },
  { id: 21, nivel: "medio", enunciado: "Qual integrante do The Doors compôs a maior parte de “Light My Fire”?", alternativas: ["Robby Krieger", "Jim Morrison", "Ray Manzarek", "John Densmore"], correta: 0 },
  { id: 22, nivel: "medio", enunciado: "Qual banda gravou “Creep” e “Paranoid Android”?", alternativas: ["Radiohead", "Blur", "Oasis", "Muse"], correta: 0 },
  { id: 23, nivel: "medio", banda: "Oasis", enunciado: "Em qual álbum do Oasis está “Wonderwall”?", alternativas: ["(What’s the Story) Morning Glory?", "Definitely Maybe", "Be Here Now", "Heathen Chemistry"], correta: 0 },
  { id: 24, nivel: "medio", banda: "Oasis", enunciado: "Qual dos irmãos Gallagher era o principal compositor do Oasis?", alternativas: ["Noel Gallagher", "Liam Gallagher", "Paul Gallagher", "Bonehead"], correta: 0 },
  { id: 25, nivel: "medio", banda: "The Who", enunciado: "Quem foi o baterista lendário do The Who?", alternativas: ["Keith Moon", "John Bonham", "Ginger Baker", "Neil Peart"], correta: 0 },
  { id: 26, nivel: "medio", banda: "AC/DC", enunciado: "“Highway to Hell” é de qual banda?", alternativas: ["AC/DC", "Guns N’ Roses", "Scorpions", "Judas Priest"], correta: 0 },
  { id: 27, nivel: "medio", banda: "The Beatles", enunciado: "Qual Beatle compôs “Here Comes the Sun” e “Something”?", alternativas: ["George Harrison", "John Lennon", "Paul McCartney", "Ringo Starr"], correta: 0 },
  { id: 28, nivel: "medio", tema: "nacional", banda: "Titãs", enunciado: "Qual banda paulista gravou “Epitáfio” e “Enquanto Houver Sol”?", alternativas: ["Titãs", "Legião Urbana", "Capital Inicial", "Paralamas do Sucesso"], correta: 0 },
  { id: 29, nivel: "medio", banda: "The Clash", enunciado: "“Should I Stay or Should I Go” é de qual banda?", alternativas: ["The Clash", "Sex Pistols", "Ramones", "The Damned"], correta: 0 },
  { id: 30, nivel: "medio", banda: "Ramones", enunciado: "Qual banda punk gravou “Blitzkrieg Bop”?", alternativas: ["Ramones", "Sex Pistols", "Green Day", "Misfits"], correta: 0 },
  { id: 31, nivel: "medio", banda: "Green Day", enunciado: "Quem é o baixista do Green Day?", alternativas: ["Mike Dirnt", "Tré Cool", "Billie Joe Armstrong", "Jason White"], correta: 0 },
  { id: 32, nivel: "medio", banda: "Survivor", enunciado: "“Eye of the Tiger”, tema do filme “Rocky III”, é de qual banda?", alternativas: ["Survivor", "Europe", "Journey", "Foreigner"], correta: 0 },
  { id: 33, nivel: "medio", banda: "Deep Purple", enunciado: "“Smoke on the Water”, com um dos riffs mais famosos do rock, é de qual banda?", alternativas: ["Deep Purple", "Led Zeppelin", "Black Sabbath", "Rainbow"], correta: 0 },
  { id: 34, nivel: "medio", banda: "Pearl Jam", enunciado: "Em qual álbum de estreia do Pearl Jam estão “Alive” e “Even Flow”?", alternativas: ["Ten", "Vs.", "Vitalogy", "No Code"], correta: 0 },
  { id: 35, nivel: "medio", banda: "Steppenwolf", enunciado: "“Born to Be Wild”, hino das estradas, é de qual banda?", alternativas: ["Steppenwolf", "The Doors", "Lynyrd Skynyrd", "Creedence Clearwater Revival"], correta: 0 },
  { id: 36, nivel: "medio", banda: "Soundgarden", enunciado: "“Black Hole Sun” é de qual banda?", alternativas: ["Soundgarden", "Nirvana", "Foo Fighters", "Alice in Chains"], correta: 0 },
  { id: 37, nivel: "medio", enunciado: "Qual banda gravou “Seven Nation Army”?", alternativas: ["The White Stripes", "The Black Keys", "Arctic Monkeys", "Kings of Leon"], correta: 0 },
  { id: 38, nivel: "medio", enunciado: "“Mr. Brightside” é de qual banda?", alternativas: ["The Killers", "Franz Ferdinand", "The Strokes", "Interpol"], correta: 0 },
  { id: 39, nivel: "medio", enunciado: "“Do I Wanna Know?” é de qual banda?", alternativas: ["Arctic Monkeys", "The Vaccines", "Kasabian", "The Strokes"], correta: 0 },
  { id: 40, nivel: "medio", enunciado: "Quem faz os vocais melódicos do Linkin Park, ao lado dos raps de Mike Shinoda?", alternativas: ["Chester Bennington", "Brad Delson", "Joe Hahn", "Rob Bourdon"], correta: 0 },
  { id: 41, nivel: "medio", banda: "Nirvana", enunciado: "“Smells Like Teen Spirit” é de qual banda?", alternativas: ["Nirvana", "Pearl Jam", "Soundgarden", "Alice in Chains"], correta: 0 },
  { id: 42, nivel: "medio", enunciado: "“Chop Suey!” é de qual banda?", alternativas: ["System of a Down", "Slipknot", "Disturbed", "Deftones"], correta: 0 },
  { id: 43, nivel: "medio", enunciado: "A banda alemã de “Du Hast” é a?", alternativas: ["Rammstein", "Scorpions", "Accept", "Helloween"], correta: 0 },
  { id: 44, nivel: "medio", banda: "Scorpions", enunciado: "“Wind of Change”, com o famoso assovio, é de qual banda?", alternativas: ["Scorpions", "Europe", "Whitesnake", "Def Leppard"], correta: 0 },
  { id: 45, nivel: "medio", enunciado: "“The Final Countdown” é de qual banda?", alternativas: ["Europe", "Journey", "Toto", "Foreigner"], correta: 0 },
  { id: 46, nivel: "medio", banda: "Guns N’ Roses", enunciado: "“Paradise City” é de qual banda?", alternativas: ["Guns N’ Roses", "Mötley Crüe", "Aerosmith", "Bon Jovi"], correta: 0 },
  { id: 47, nivel: "medio", banda: "The Cranberries", enunciado: "“Zombie” é de qual banda?", alternativas: ["The Cranberries", "No Doubt", "Garbage", "The Pretenders"], correta: 0 },
  { id: 48, nivel: "medio", banda: "Legião Urbana", tema: "nacional", enunciado: "“Pais e Filhos” é de qual banda?", alternativas: ["Legião Urbana", "Titãs", "Capital Inicial", "Engenheiros do Hawaii"], correta: 0 },
  { id: 49, nivel: "medio", enunciado: "Herbert Vianna é o vocalista de qual banda?", alternativas: ["Os Paralamas do Sucesso", "Barão Vermelho", "Kid Abelha", "RPM"], correta: 0 },
  { id: 50, nivel: "medio", enunciado: "“Exagerado” e “O Tempo Não Para” são de qual artista?", alternativas: ["Cazuza", "Renato Russo", "Lobão", "Lulu Santos"], correta: 0 },
  { id: 51, nivel: "medio", banda: "Engenheiros do Hawaii", enunciado: "“Infinita Highway” é de qual banda?", alternativas: ["Engenheiros do Hawaii", "Legião Urbana", "Titãs", "Paralamas do Sucesso"], correta: 0 },
  { id: 52, nivel: "medio", banda: "Raul Seixas", enunciado: "Em qual cidade nasceu Raul Seixas?", alternativas: ["Salvador", "Rio de Janeiro", "São Paulo", "Recife"], correta: 0 },
  { id: 53, nivel: "medio", enunciado: "“Ovelha Negra” é de qual artista do rock brasileiro?", alternativas: ["Rita Lee", "Gal Costa", "Marina Lima", "Baby do Brasil"], correta: 0 },
  { id: 54, nivel: "medio", enunciado: "Em qual cidade nasceu Rita Lee?", alternativas: ["São Paulo", "Rio de Janeiro", "Belo Horizonte", "Porto Alegre"], correta: 0 },
  { id: 55, nivel: "medio", enunciado: "Ney Matogrosso foi vocalista de qual banda?", alternativas: ["Secos & Molhados", "Mutantes", "Camisa de Vênus", "Blitz"], correta: 0 },
  { id: 56, nivel: "medio", banda: "AC/DC", enunciado: "Quem cantava no AC/DC no álbum “Highway to Hell” (1979)?", alternativas: ["Bon Scott", "Brian Johnson", "Dave Evans", "Angus Young"], correta: 0 },
  { id: 57, nivel: "medio", banda: "Aerosmith", enunciado: "“Walk This Way” e “Dream On” são de qual banda?", alternativas: ["Aerosmith", "Bon Jovi", "Kiss", "Mötley Crüe"], correta: 0 },
  { id: 58, nivel: "medio", banda: "Motörhead", enunciado: "Qual o nome do baixista e vocalista do Motörhead?", alternativas: ["Lemmy", "Ozzy", "Dio", "Bruce Dickinson"], correta: 0 },
  { id: 59, nivel: "medio", banda: "Judas Priest", enunciado: "“Breaking the Law” é de qual banda?", alternativas: ["Judas Priest", "Iron Maiden", "Saxon", "Accept"], correta: 0 },
  { id: 60, nivel: "medio", banda: "Iron Maiden", enunciado: "Quem é o baixista e fundador do Iron Maiden?", alternativas: ["Steve Harris", "Dave Murray", "Bruce Dickinson", "Nicko McBrain"], correta: 0 },
  { id: 61, nivel: "medio", banda: "Van Halen", enunciado: "Quem é o guitarrista virtuoso do Van Halen?", alternativas: ["Eddie Van Halen", "David Lee Roth", "Sammy Hagar", "Michael Anthony"], correta: 0 },
  { id: 62, nivel: "medio", enunciado: "Quem canta “Don’t Stop Believin’”, do Journey?", alternativas: ["Steve Perry", "Steve Augeri", "Arnel Pineda", "Gregg Rolie"], correta: 0 },
  { id: 63, nivel: "medio", banda: "Deep Purple", enunciado: "Quem canta “Smoke on the Water”, do Deep Purple?", alternativas: ["Ian Gillan", "David Coverdale", "Rod Evans", "Glenn Hughes"], correta: 0 },
  { id: 64, nivel: "medio", banda: "The Police", enunciado: "“Every Breath You Take” é de qual banda?", alternativas: ["The Police", "Dire Straits", "U2", "The Cure"], correta: 0 },
  { id: 65, nivel: "medio", banda: "Journey", enunciado: "“Don’t Stop Believin’” é de qual banda?", alternativas: ["Journey", "Foreigner", "Toto", "Boston"], correta: 0 },
  { id: 66, nivel: "medio", banda: "Kiss", tema: "curiosidade", enunciado: "“I Was Made for Lovin’ You”, do Kiss, foi influenciada por qual estilo em alta no fim dos anos 70?", alternativas: ["Disco", "Punk", "Reggae", "Funk"], correta: 0 },
  { id: 67, nivel: "medio", banda: "Kiss", enunciado: "Quem cospe fogo e “sangue” nos shows do Kiss?", alternativas: ["Gene Simmons", "Paul Stanley", "Ace Frehley", "Peter Criss"], correta: 0 },
  { id: 68, nivel: "medio", enunciado: "“Crazy Train” é do disco solo de qual artista?", alternativas: ["Ozzy Osbourne", "Dio", "Alice Cooper", "Rob Halford"], correta: 0 },
  { id: 69, nivel: "medio", enunciado: "Como se chama a banda que acompanha Bruce Springsteen?", alternativas: ["E Street Band", "The Heartbreakers", "The Silver Bullet Band", "The Wailers"], correta: 0 },
  { id: 70, nivel: "medio", banda: "David Bowie", enunciado: "“Space Oddity” e “Heroes” são de qual artista?", alternativas: ["David Bowie", "Lou Reed", "Iggy Pop", "Bryan Ferry"], correta: 0 },
  { id: 71, nivel: "medio", banda: "David Bowie", enunciado: "Qual o alter ego de David Bowie nos anos 70?", alternativas: ["Ziggy Stardust", "Major Tom", "The Thin White Duke", "Aladdin"], correta: 0 },
  { id: 72, nivel: "medio", enunciado: "Em qual estado dos EUA aconteceu o festival de Woodstock de 1969?", alternativas: ["Nova York", "Califórnia", "Flórida", "Texas"], correta: 0 },
  { id: 73, nivel: "medio", banda: "The Beatles", enunciado: "“Hey Jude” é de qual banda?", alternativas: ["The Beatles", "The Rolling Stones", "The Kinks", "The Beach Boys"], correta: 0 },
  { id: 74, nivel: "medio", banda: "Pink Floyd", enunciado: "“Another Brick in the Wall” é de qual banda?", alternativas: ["Pink Floyd", "Dire Straits", "Genesis", "Supertramp"], correta: 0 },
  { id: 75, nivel: "medio", enunciado: "Qual festival de rock estreou no Brasil em 1985?", alternativas: ["Rock in Rio", "Lollapalooza", "Monsters of Rock", "João Rock"], correta: 0 },
  { id: 76, nivel: "medio", banda: "Capital Inicial", enunciado: "Dinho Ouro Preto é o vocalista de qual banda?", alternativas: ["Capital Inicial", "Biquíni Cavadão", "Ira!", "Camisa de Vênus"], correta: 0 },
  { id: 77, nivel: "medio", banda: "Engenheiros do Hawaii", enunciado: "Humberto Gessinger lidera qual banda gaúcha?", alternativas: ["Engenheiros do Hawaii", "Nenhum de Nós", "Replicantes", "Cachorro Grande"], correta: 0 },
  { id: 78, nivel: "medio", banda: "Angra", enunciado: "Angra é uma banda brasileira de qual gênero?", alternativas: ["Heavy/Power Metal", "Pagode", "Forró", "Axé"], correta: 0 },
  { id: 79, nivel: "medio", enunciado: "O gesto dos “chifrinhos” no metal foi popularizado por?", alternativas: ["Ronnie James Dio", "Ozzy Osbourne", "Lemmy", "Gene Simmons"], correta: 0 },
  { id: 80, nivel: "medio", enunciado: "“Paint It Black” é de qual banda?", alternativas: ["The Rolling Stones", "The Kinks", "The Animals", "The Yardbirds"], correta: 0 },

  // ---- Flashback e pop (anos 80/90) ----
  { id: 81, nivel: "medio", tema: "curiosidade", enunciado: "O clipe de “Take On Me”, do a-ha, ficou famoso por misturar imagem real e desenho em qual técnica?", alternativas: ["Rotoscopia", "Stop motion", "Pixel art", "Claymation"], correta: 0 },
  { id: 82, nivel: "medio", enunciado: "A banda de “Take On Me” é de qual país?", alternativas: ["Noruega", "Suécia", "Alemanha", "Inglaterra"], correta: 0 },
  { id: 83, nivel: "medio", enunciado: "Qual passo de dança Michael Jackson popularizou ao apresentar “Billie Jean” em 1983?", alternativas: ["Moonwalk", "Robô", "Vogue", "Breakdance"], correta: 0 },
  { id: 84, nivel: "medio", enunciado: "Qual álbum de Michael Jackson é o mais vendido da história?", alternativas: ["Thriller", "Bad", "Off the Wall", "Dangerous"], correta: 0 },
  { id: 85, nivel: "medio", banda: "Prince", enunciado: "“Purple Rain” é de qual artista?", alternativas: ["Prince", "Michael Jackson", "Lionel Richie", "Stevie Wonder"], correta: 0 },
  { id: 86, nivel: "medio", enunciado: "Qual destes foi o álbum de estreia de Madonna?", alternativas: ["Madonna", "Like a Virgin", "True Blue", "Like a Prayer"], correta: 0 },
  { id: 87, nivel: "medio", enunciado: "“Vogue” e “Hung Up” são de qual artista?", alternativas: ["Madonna", "Kylie Minogue", "Cher", "Gwen Stefani"], correta: 0 },
  { id: 88, nivel: "medio", enunciado: "“Girls Just Want to Have Fun” é de qual artista?", alternativas: ["Cyndi Lauper", "Madonna", "Blondie", "Pat Benatar"], correta: 0 },
  { id: 89, nivel: "medio", banda: "The Cure", enunciado: "“Boys Don’t Cry” e “Friday I’m in Love” são de qual banda?", alternativas: ["The Cure", "Depeche Mode", "Joy Division", "The Smiths"], correta: 0 },
  { id: 90, nivel: "medio", banda: "R.E.M.", enunciado: "“Losing My Religion” é de qual banda?", alternativas: ["R.E.M.", "U2", "The Smiths", "Talking Heads"], correta: 0 },
  { id: 91, nivel: "medio", banda: "Green Day", enunciado: "“Basket Case” é de qual banda?", alternativas: ["Green Day", "The Offspring", "Blink-182", "Sum 41"], correta: 0 },
  { id: 92, nivel: "medio", enunciado: "“The Reflex” e “Hungry Like the Wolf” são de qual banda?", alternativas: ["Duran Duran", "Spandau Ballet", "Wham!", "Culture Club"], correta: 0 },
  { id: 93, nivel: "medio", enunciado: "“Shout” e “Everybody Wants to Rule the World” são de qual banda?", alternativas: ["Tears for Fears", "Simple Minds", "Talk Talk", "Ultravox"], correta: 0 },
  { id: 94, nivel: "medio", enunciado: "“The Look” e “Listen to Your Heart” são de qual dupla?", alternativas: ["Roxette", "Eurythmics", "Ace of Base", "Modern Talking"], correta: 0 },
  { id: 95, nivel: "medio", banda: "Toto", enunciado: "“Africa” é de qual banda?", alternativas: ["Toto", "Journey", "Foreigner", "Chicago"], correta: 0 },
  { id: 96, nivel: "medio", enunciado: "Em qual cidade o grupo ABBA se formou?", alternativas: ["Estocolmo", "Oslo", "Copenhague", "Helsinque"], correta: 0 },
  { id: 97, nivel: "medio", enunciado: "Qual festival a ABBA venceu em 1974 com “Waterloo”?", alternativas: ["Eurovision", "Festival de Sanremo", "Glastonbury", "Festival de Woodstock"], correta: 0 },
  { id: 98, nivel: "medio", enunciado: "A trilha de qual filme de 1977 impulsionou os Bee Gees com “Stayin’ Alive”?", alternativas: ["Os Embalos de Sábado à Noite", "Grease", "Flashdance", "Footloose"], correta: 0 },
  { id: 99, nivel: "medio", banda: "U2", enunciado: "Em qual álbum do U2 está “With or Without You”?", alternativas: ["The Joshua Tree", "Achtung Baby", "War", "Rattle and Hum"], correta: 0 },
  { id: 100, nivel: "medio", banda: "U2", enunciado: "“Sunday Bloody Sunday” é de qual banda?", alternativas: ["U2", "Simple Minds", "The Cranberries", "R.E.M."], correta: 0 },
  { id: 101, nivel: "medio", banda: "Bon Jovi", enunciado: "“It’s My Life” e “Always” são de qual banda?", alternativas: ["Bon Jovi", "Aerosmith", "Def Leppard", "Journey"], correta: 0 },
  { id: 102, nivel: "medio", banda: "Eurythmics", enunciado: "“Sweet Dreams (Are Made of This)” é de qual dupla?", alternativas: ["Eurythmics", "Depeche Mode", "Yazoo", "Pet Shop Boys"], correta: 0 },
  { id: 103, nivel: "medio", banda: "Soft Cell", enunciado: "A versão de sucesso de “Tainted Love”, dos anos 80, é de qual banda?", alternativas: ["Soft Cell", "Depeche Mode", "The Human League", "Yazoo"], correta: 0 },

  // ---- Rock e metal (clássicos) ----
  { id: 104, nivel: "medio", banda: "Metallica", enunciado: "Quem foi o baixista do Metallica no álbum “Master of Puppets”?", alternativas: ["Cliff Burton", "Jason Newsted", "Robert Trujillo", "Ron McGovney"], correta: 0 },
  { id: 105, nivel: "medio", banda: "Metallica", enunciado: "Quem é o vocalista e guitarrista base do Metallica?", alternativas: ["James Hetfield", "Lars Ulrich", "Kirk Hammett", "Robert Trujillo"], correta: 0 },
  { id: 106, nivel: "medio", banda: "Metallica", enunciado: "Quem é o baterista do Metallica?", alternativas: ["Lars Ulrich", "Dave Lombardo", "Nicko McBrain", "Vinnie Paul"], correta: 0 },
  { id: 107, nivel: "medio", enunciado: "A banda de metal que usa máscaras e macacões e gravou “Duality” é a?", alternativas: ["Slipknot", "Mushroomhead", "Mudvayne", "GWAR"], correta: 0 },
  { id: 108, nivel: "medio", banda: "Iron Maiden", enunciado: "“The Trooper” e “Fear of the Dark” são de qual banda?", alternativas: ["Iron Maiden", "Judas Priest", "Saxon", "Dio"], correta: 0 },
  { id: 109, nivel: "medio", banda: "AC/DC", enunciado: "Em qual álbum do AC/DC está “Thunderstruck”?", alternativas: ["The Razors Edge", "Back in Black", "Ballbreaker", "Fly on the Wall"], correta: 0 },
  { id: 110, nivel: "medio", banda: "AC/DC", enunciado: "“T.N.T.” e “Dirty Deeds Done Dirt Cheap” são de qual banda?", alternativas: ["AC/DC", "Kiss", "Aerosmith", "Guns N’ Roses"], correta: 0 },
  { id: 111, nivel: "medio", banda: "Linkin Park", enunciado: "“In the End” é de qual banda?", alternativas: ["Linkin Park", "Limp Bizkit", "Papa Roach", "Staind"], correta: 0 },
  { id: 112, nivel: "medio", banda: "Guns N’ Roses", enunciado: "Quem é o guitarrista de cartola do Guns N’ Roses?", alternativas: ["Slash", "Izzy Stradlin", "Duff McKagan", "Steven Adler"], correta: 0 },
  { id: 113, nivel: "medio", banda: "Nirvana", enunciado: "Em qual álbum do Nirvana estão “Come As You Are” e “Lithium”?", alternativas: ["Nevermind", "In Utero", "Bleach", "Incesticide"], correta: 0 },
  { id: 114, nivel: "medio", banda: "Nirvana", enunciado: "Em qual cidade do estado de Washington o Nirvana foi formado?", alternativas: ["Aberdeen", "Seattle", "Olympia", "Tacoma"], correta: 0 },
  { id: 115, nivel: "medio", banda: "Pearl Jam", enunciado: "“Jeremy” é de qual banda?", alternativas: ["Pearl Jam", "Soundgarden", "Nirvana", "Temple of the Dog"], correta: 0 },
  { id: 116, nivel: "medio", enunciado: "“Crawling” e “One Step Closer” são de qual banda?", alternativas: ["Linkin Park", "Papa Roach", "P.O.D.", "Staind"], correta: 0 },
  { id: 117, nivel: "medio", enunciado: "“Toxicity” e “Aerials” são de qual banda?", alternativas: ["System of a Down", "Rage Against the Machine", "Deftones", "Korn"], correta: 0 },
  { id: 118, nivel: "medio", enunciado: "Quem é o vocalista do System of a Down?", alternativas: ["Serj Tankian", "Daron Malakian", "Zack de la Rocha", "Jonathan Davis"], correta: 0 },
  { id: 119, nivel: "medio", banda: "Red Hot Chili Peppers", enunciado: "“Californication” e “By the Way” são de qual banda?", alternativas: ["Red Hot Chili Peppers", "Jane’s Addiction", "Incubus", "311"], correta: 0 },
  { id: 120, nivel: "medio", banda: "Red Hot Chili Peppers", enunciado: "Qual guitarrista gravou o álbum “Californication”, do Red Hot Chili Peppers?", alternativas: ["John Frusciante", "Josh Klinghoffer", "Dave Navarro", "Hillel Slovak"], correta: 0 },
  { id: 121, nivel: "medio", banda: "Red Hot Chili Peppers", enunciado: "Como é chamado o baixista do Red Hot Chili Peppers?", alternativas: ["Flea", "Sting", "Geddy Lee", "Les Claypool"], correta: 0 },
  { id: 122, nivel: "medio", banda: "Pink Floyd", enunciado: "Em qual álbum duplo do Pink Floyd está “Another Brick in the Wall”?", alternativas: ["The Wall", "The Dark Side of the Moon", "Animals", "Wish You Were Here"], correta: 0 },
  { id: 123, nivel: "medio", banda: "Pink Floyd", enunciado: "“Wish You Were Here” é de qual banda?", alternativas: ["Pink Floyd", "Dire Straits", "Supertramp", "Camel"], correta: 0 },
  { id: 124, nivel: "medio", banda: "Led Zeppelin", enunciado: "“Kashmir” e “Whole Lotta Love” são de qual banda?", alternativas: ["Led Zeppelin", "Deep Purple", "Bad Company", "Free"], correta: 0 },
  { id: 125, nivel: "medio", banda: "Led Zeppelin", enunciado: "Quem era o vocalista do Led Zeppelin?", alternativas: ["Robert Plant", "Roger Daltrey", "Paul Rodgers", "David Coverdale"], correta: 0 },
  { id: 126, nivel: "medio", banda: "Iron Maiden", enunciado: "Qual é o nome do mascote que aparece nas capas do Iron Maiden?", alternativas: ["Eddie", "Vic", "Snaggletooth", "Murray"], correta: 0 },
  { id: 127, nivel: "medio", banda: "The Beatles", enunciado: "Em qual estúdio de Londres os Beatles gravaram a maior parte de seus discos?", alternativas: ["Abbey Road", "Sun Studio", "Electric Lady", "Motown"], correta: 0 },
  { id: 128, nivel: "medio", banda: "Guns N’ Roses", enunciado: "“Sweet Child O’ Mine” é de qual banda?", alternativas: ["Guns N’ Roses", "Aerosmith", "Bon Jovi", "Mötley Crüe"], correta: 0 },
  { id: 129, nivel: "medio", enunciado: "“Angie” e “Start Me Up” são de qual banda?", alternativas: ["The Rolling Stones", "The Faces", "Bad Company", "Aerosmith"], correta: 0 },

  // ---- Rock nacional ----
  { id: 130, nivel: "medio", banda: "Legião Urbana", tema: "nacional", enunciado: "Quem compôs “Eduardo e Mônica”, da Legião Urbana?", alternativas: ["Renato Russo", "Dado Villa-Lobos", "Marcelo Bonfá", "Renato Rocha"], correta: 0 },
  { id: 131, nivel: "medio", banda: "Paralamas do Sucesso", tema: "nacional", enunciado: "“Alagados” é de qual banda?", alternativas: ["Os Paralamas do Sucesso", "Legião Urbana", "Titãs", "Barão Vermelho"], correta: 0 },
  { id: 132, nivel: "medio", banda: "Titãs", enunciado: "“Comida” e “Flores” são de qual banda?", alternativas: ["Titãs", "Legião Urbana", "Ultraje a Rigor", "RPM"], correta: 0 },
  { id: 133, nivel: "medio", banda: "Titãs", enunciado: "“Sonífera Ilha” é de qual banda?", alternativas: ["Titãs", "Barão Vermelho", "Ira!", "Capital Inicial"], correta: 0 },
  { id: 134, nivel: "medio", enunciado: "“Lanterna dos Afogados” e “Meu Erro” são de qual banda?", alternativas: ["Os Paralamas do Sucesso", "Titãs", "Kid Abelha", "Blitz"], correta: 0 },
  { id: 135, nivel: "medio", banda: "Barão Vermelho", enunciado: "“Bete Balanço” marcou a estreia de qual banda?", alternativas: ["Barão Vermelho", "Legião Urbana", "Capital Inicial", "Ira!"], correta: 0 },
  { id: 136, nivel: "medio", banda: "Capital Inicial", enunciado: "“Primeiros Erros (Chove)” é de qual banda?", alternativas: ["Capital Inicial", "Kid Abelha", "RPM", "Legião Urbana"], correta: 0 },
  { id: 137, nivel: "medio", banda: "Raul Seixas", enunciado: "“Metamorfose Ambulante” é de qual artista?", alternativas: ["Raul Seixas", "Rita Lee", "Erasmo Carlos", "Roberto Carlos"], correta: 0 },
  { id: 138, nivel: "medio", banda: "Raul Seixas", enunciado: "“Sociedade Alternativa” e “Gita” são de qual artista?", alternativas: ["Raul Seixas", "Secos & Molhados", "Mutantes", "Novos Baianos"], correta: 0 },
  { id: 139, nivel: "medio", enunciado: "“Só os Loucos Sabem” é de qual banda?", alternativas: ["Charlie Brown Jr.", "O Rappa", "Natiruts", "Cidade Negra"], correta: 0 },
  { id: 140, nivel: "medio", enunciado: "Em qual cidade do litoral paulista surgiu o Charlie Brown Jr.?", alternativas: ["Santos", "São Vicente", "Guarujá", "Ubatuba"], correta: 0 },
  { id: 141, nivel: "medio", enunciado: "“Mulher de Fases” é de qual banda?", alternativas: ["Raimundos", "Charlie Brown Jr.", "CPM 22", "Matanza"], correta: 0 },
  { id: 142, nivel: "medio", enunciado: "Os Raimundos misturam punk/hardcore com qual ritmo nordestino?", alternativas: ["Forró/baião", "Samba", "Frevo", "Maracatu"], correta: 0 },
  { id: 143, nivel: "medio", banda: "Skank", tema: "nacional", enunciado: "“Garota Nacional” é de qual banda?", alternativas: ["Skank", "Jota Quest", "O Rappa", "Los Hermanos"], correta: 0 },
  { id: 144, nivel: "medio", enunciado: "“Admirável Chip Novo” é de qual artista?", alternativas: ["Pitty", "Marina Lima", "Fernanda Abreu", "Cássia Eller"], correta: 0 },
  { id: 145, nivel: "medio", enunciado: "A cantora Pitty nasceu em qual estado?", alternativas: ["Bahia", "São Paulo", "Rio de Janeiro", "Pernambuco"], correta: 0 },
  { id: 146, nivel: "medio", banda: "Engenheiros do Hawaii", enunciado: "“Toda Forma de Poder” é de qual banda gaúcha?", alternativas: ["Engenheiros do Hawaii", "Legião Urbana", "Titãs", "Capital Inicial"], correta: 0 },
  { id: 147, nivel: "medio", banda: "Legião Urbana", enunciado: "“Será” é de qual banda?", alternativas: ["Legião Urbana", "Titãs", "Capital Inicial", "Barão Vermelho"], correta: 0 },
  { id: 148, nivel: "medio", banda: "Legião Urbana", tema: "nacional", enunciado: "“Tempo Perdido” é de qual banda?", alternativas: ["Legião Urbana", "Titãs", "Capital Inicial", "Engenheiros do Hawaii"], correta: 0 },
  { id: 149, nivel: "medio", banda: "Legião Urbana", enunciado: "“Que País É Este” é de qual banda?", alternativas: ["Legião Urbana", "Titãs", "Ultraje a Rigor", "Engenheiros do Hawaii"], correta: 0 },
  { id: 150, nivel: "medio", banda: "Sepultura", enunciado: "A banda Sepultura surgiu em qual cidade brasileira?", alternativas: ["Belo Horizonte", "São Paulo", "Curitiba", "Porto Alegre"], correta: 0 },

  // ---- Curiosidades e casos inusitados do rock (nível médio, ids 151–190) ----
  { id: 151, nivel: "medio", tema: "curiosidade", enunciado: "No show de Ozzy Osbourne em 1982, o que ele mordeu no palco pensando ser de borracha?", alternativas: ["Um morcego", "Uma cobra", "Um rato", "Um sapo"], correta: 0 },
  { id: 152, nivel: "medio", banda: "Van Halen", tema: "curiosidade", enunciado: "O contrato de shows do Van Halen exigia uma tigela de M&M's sem as unidades de qual cor, como teste de atenção às regras?", alternativas: ["Marrom", "Verde", "Azul", "Vermelha"], correta: 0 },
  { id: 153, nivel: "medio", banda: "Michael Jackson", enunciado: "“Beat It” é de qual artista?", alternativas: ["Michael Jackson", "Prince", "Lionel Richie", "James Brown"], correta: 0 },
  { id: 154, nivel: "medio", banda: "Queen", enunciado: "“I Want to Break Free” é de qual banda?", alternativas: ["Queen", "David Bowie", "The Police", "Dire Straits"], correta: 0 },
  { id: 155, nivel: "medio", banda: "Queen", tema: "curiosidade", enunciado: "O guitarrista Brian May, do Queen, é doutor em qual ciência?", alternativas: ["Astrofísica", "Medicina", "Geologia", "Economia"], correta: 0 },
  { id: 156, nivel: "medio", banda: "Metallica", enunciado: "“Nothing Else Matters” é de qual banda?", alternativas: ["Metallica", "Megadeth", "Iron Maiden", "Slayer"], correta: 0 },
  { id: 157, nivel: "medio", banda: "Michael Jackson", enunciado: "“Billie Jean” é de qual artista?", alternativas: ["Michael Jackson", "Prince", "Lionel Richie", "Stevie Wonder"], correta: 0 },
  { id: 158, nivel: "medio", banda: "a-ha", enunciado: "“Take On Me” é de qual banda?", alternativas: ["a-ha", "Duran Duran", "Depeche Mode", "Tears for Fears"], correta: 0 },
  { id: 159, nivel: "medio", banda: "Queen", tema: "curiosidade", enunciado: "Qual banda fez no Live Aid de 1985 uma apresentação frequentemente eleita a melhor da história do rock ao vivo?", alternativas: ["Queen", "U2", "The Who", "Led Zeppelin"], correta: 0 },
  { id: 160, nivel: "medio", banda: "Guns N’ Roses", enunciado: "“Welcome to the Jungle” é de qual banda?", alternativas: ["Guns N’ Roses", "Mötley Crüe", "Skid Row", "Poison"], correta: 0 },
  { id: 161, nivel: "medio", banda: "AC/DC", enunciado: "“Thunderstruck” é de qual banda?", alternativas: ["AC/DC", "Guns N’ Roses", "Metallica", "Scorpions"], correta: 0 },
  { id: 162, nivel: "medio", banda: "AC/DC", tema: "curiosidade", enunciado: "O guitarrista Angus Young, do AC/DC, é famoso por se apresentar vestido de?", alternativas: ["Uniforme de colegial", "Terno de gala", "Super-herói", "Astronauta"], correta: 0 },
  { id: 163, nivel: "medio", banda: "Oasis", enunciado: "“Wonderwall” é de qual banda?", alternativas: ["Oasis", "Blur", "The Verve", "Coldplay"], correta: 0 },
  { id: 164, nivel: "medio", banda: "Bon Jovi", enunciado: "“Livin’ on a Prayer” é de qual banda?", alternativas: ["Bon Jovi", "Def Leppard", "Europe", "Journey"], correta: 0 },
  { id: 165, nivel: "medio", banda: "Joan Jett", enunciado: "“I Love Rock ’n’ Roll” é de qual artista?", alternativas: ["Joan Jett", "Pat Benatar", "Suzi Quatro", "Debbie Harry"], correta: 0 },
  { id: 166, nivel: "medio", banda: "ABBA", enunciado: "“Dancing Queen” e “Mamma Mia” são de qual grupo?", alternativas: ["ABBA", "Boney M.", "Bee Gees", "Village People"], correta: 0 },
  { id: 167, nivel: "medio", banda: "Metallica", enunciado: "“Enter Sandman” é de qual banda?", alternativas: ["Metallica", "Megadeth", "Slayer", "Anthrax"], correta: 0 },
  { id: 168, nivel: "medio", banda: "Pearl Jam", enunciado: "Qual banda de Seattle lançou o álbum de estreia “Ten” em 1991?", alternativas: ["Pearl Jam", "Soundgarden", "Alice in Chains", "Mudhoney"], correta: 0 },
  { id: 169, nivel: "medio", banda: "Queen", enunciado: "“Bohemian Rhapsody” é de qual banda?", alternativas: ["Queen", "David Bowie", "Elton John", "Electric Light Orchestra"], correta: 0 },
  { id: 170, nivel: "medio", tema: "curiosidade", banda: "The Beatles", enunciado: "Na capa de “Abbey Road”, os Beatles aparecem fazendo o quê?", alternativas: ["Atravessando uma faixa de pedestres", "Tocando num palco", "Sentados num bar", "Dentro de um estúdio"], correta: 0 },
  { id: 171, nivel: "medio", banda: "Nirvana", tema: "curiosidade", enunciado: "A capa do álbum “Nevermind”, do Nirvana, mostra um bebê nadando atrás de quê?", alternativas: ["Uma nota de dinheiro", "Um peixe", "Uma bola", "Um brinquedo"], correta: 0 },
  { id: 172, nivel: "medio", banda: "Pink Floyd", tema: "curiosidade", enunciado: "A capa de “The Dark Side of the Moon”, do Pink Floyd, mostra a luz atravessando o quê?", alternativas: ["Um prisma", "Uma janela", "Uma lua", "Uma nuvem"], correta: 0 },
  { id: 173, nivel: "medio", banda: "Eagles", enunciado: "“Hotel California” é de qual banda?", alternativas: ["Eagles", "Fleetwood Mac", "The Doobie Brothers", "America"], correta: 0 },
  { id: 174, nivel: "medio", tema: "nacional", banda: "Paralamas do Sucesso", enunciado: "Quem é o vocalista e guitarrista dos Paralamas do Sucesso?", alternativas: ["Herbert Vianna", "Bi Ribeiro", "João Barone", "Nando Reis"], correta: 0 },
  { id: 175, nivel: "medio", banda: "Black Sabbath", enunciado: "Qual banda é apontada como pioneira do heavy metal, com o álbum “Paranoid” (1970)?", alternativas: ["Black Sabbath", "Deep Purple", "Led Zeppelin", "Judas Priest"], correta: 0 },
  { id: 176, nivel: "medio", banda: "Madonna", enunciado: "“Like a Prayer” é de qual artista?", alternativas: ["Madonna", "Cyndi Lauper", "Whitney Houston", "Kylie Minogue"], correta: 0 },
  { id: 177, nivel: "medio", banda: "U2", enunciado: "“Beautiful Day” é de qual banda?", alternativas: ["U2", "Coldplay", "Snow Patrol", "Simple Minds"], correta: 0 },
  { id: 178, nivel: "medio", banda: "Legião Urbana", tema: "nacional", enunciado: "A Legião Urbana surgiu em qual cidade brasileira?", alternativas: ["Brasília", "Rio de Janeiro", "São Paulo", "Belo Horizonte"], correta: 0 },
  { id: 179, nivel: "medio", banda: "Cazuza", tema: "nacional", enunciado: "“Codinome Beija-Flor” é de qual artista?", alternativas: ["Cazuza", "Renato Russo", "Lobão", "Lulu Santos"], correta: 0 },
  { id: 180, nivel: "medio", banda: "Sepultura", tema: "nacional", enunciado: "No álbum “Roots” (1996), o Sepultura gravou com músicos de qual povo indígena brasileiro?", alternativas: ["Xavante", "Guarani", "Yanomami", "Pataxó"], correta: 0 },
  { id: 181, nivel: "medio", tema: "nacional", enunciado: "A primeira edição do Rock in Rio, em 1985, foi realizada em qual cidade?", alternativas: ["Rio de Janeiro", "São Paulo", "Brasília", "Belo Horizonte"], correta: 0 },
  { id: 182, nivel: "medio", banda: "Barão Vermelho", tema: "nacional", enunciado: "Cazuza iniciou a carreira como vocalista de qual banda brasileira?", alternativas: ["Barão Vermelho", "Legião Urbana", "Titãs", "Kid Abelha"], correta: 0 },
  { id: 183, nivel: "medio", tema: "nacional", enunciado: "O nome da banda Charlie Brown Jr. faz referência a um personagem de quais quadrinhos?", alternativas: ["Peanuts (Minduim)", "Calvin e Haroldo", "Garfield", "Recruta Zero"], correta: 0 },
  { id: 184, nivel: "medio", banda: "Dire Straits", enunciado: "“Sultans of Swing” é de qual banda?", alternativas: ["Dire Straits", "The Police", "Eric Clapton", "Fleetwood Mac"], correta: 0 },
  { id: 185, nivel: "medio", banda: "Kiss", tema: "curiosidade", enunciado: "A banda Kiss é reconhecida por se apresentar com personagens e o rosto coberto de?", alternativas: ["Maquiagem", "Máscaras de ferro", "Capacetes", "Tatuagens"], correta: 0 },
  { id: 186, nivel: "medio", banda: "Guns N’ Roses", tema: "curiosidade", enunciado: "O guitarrista Slash, do Guns N’ Roses, é facilmente reconhecido por qual acessório?", alternativas: ["Uma cartola", "Um quepe", "Uma coroa", "Um turbante"], correta: 0 },
  { id: 187, nivel: "medio", banda: "Scorpions", tema: "curiosidade", enunciado: "A banda Scorpions, de “Wind of Change”, é de qual país?", alternativas: ["Alemanha", "Áustria", "Holanda", "Suíça"], correta: 0 },
  { id: 188, nivel: "medio", banda: "Red Hot Chili Peppers", enunciado: "“Under the Bridge” é de qual banda?", alternativas: ["Red Hot Chili Peppers", "Jane’s Addiction", "Faith No More", "Incubus"], correta: 0 },
  { id: 189, nivel: "medio", banda: "Guns N’ Roses", enunciado: "“November Rain” é de qual banda?", alternativas: ["Guns N’ Roses", "Bon Jovi", "Aerosmith", "Scorpions"], correta: 0 },
  { id: 190, nivel: "medio", banda: "Titãs", tema: "nacional", enunciado: "A banda Titãs se formou em qual cidade brasileira?", alternativas: ["São Paulo", "Rio de Janeiro", "Salvador", "Curitiba"], correta: 0 },

  // ===================== NÍVEL DIFÍCIL (ids 201–280) =====================
  // -- Ano de lançamento (erradas a >= 4 anos da certa e em épocas diferentes) --
  { id: 201, ativa: false, nivel: "dificil", banda: "Pink Floyd", enunciado: "Em que ano foi lançado o álbum “The Dark Side of the Moon”, do Pink Floyd?", alternativas: ["1973", "1967", "1981", "1990"], correta: 0 },
  { id: 202, ativa: false, nivel: "dificil", enunciado: "Em que ano foi lançado o álbum “Thriller”, de Michael Jackson?", alternativas: ["1982", "1975", "1989", "1996"], correta: 0 },
  { id: 203, ativa: false, nivel: "dificil", banda: "AC/DC", enunciado: "Em que ano foi lançado o álbum “Back in Black”, do AC/DC?", alternativas: ["1980", "1973", "1987", "1994"], correta: 0 },
  { id: 204, ativa: false, nivel: "dificil", banda: "Nirvana", enunciado: "Em que ano foi lançado o álbum “Nevermind”, do Nirvana?", alternativas: ["1991", "1984", "1998", "2005"], correta: 0 },
  { id: 205, ativa: false, nivel: "dificil", banda: "Metallica", enunciado: "Em que ano foi lançado o álbum “Master of Puppets”, do Metallica?", alternativas: ["1986", "1979", "1993", "2000"], correta: 0 },
  { id: 206, ativa: false, nivel: "dificil", banda: "Guns N’ Roses", enunciado: "Em que ano foi lançado o álbum “Appetite for Destruction”, do Guns N’ Roses?", alternativas: ["1987", "1980", "1994", "2001"], correta: 0 },
  { id: 207, ativa: false, nivel: "dificil", banda: "Pink Floyd", enunciado: "Em que ano foi lançado o álbum “The Wall”, do Pink Floyd?", alternativas: ["1979", "1972", "1986", "1993"], correta: 0 },
  { id: 208, ativa: false, nivel: "dificil", banda: "Led Zeppelin", enunciado: "Em que ano foi lançado o álbum “Led Zeppelin IV” (o do “Stairway to Heaven”)?", alternativas: ["1971", "1964", "1978", "1985"], correta: 0 },
  { id: 209, ativa: false, nivel: "dificil", tema: "nacional", banda: "Sepultura", enunciado: "Em que ano o Sepultura lançou o álbum “Roots”?", alternativas: ["1996", "1989", "2003", "2010"], correta: 0 },
  { id: 210, ativa: false, nivel: "dificil", banda: "The Beatles", enunciado: "Em que ano os Beatles anunciaram oficialmente o fim da banda?", alternativas: ["1970", "1963", "1977", "1984"], correta: 0 },
  { id: 211, ativa: false, nivel: "dificil", enunciado: "Em que ano foi lançado o álbum “Hybrid Theory”, do Linkin Park?", alternativas: ["2000", "1993", "2007", "2014"], correta: 0 },
  { id: 212, ativa: false, nivel: "dificil", enunciado: "Em que ano foi lançado o álbum “Toxicity”, do System of a Down?", alternativas: ["2001", "1994", "2008", "2015"], correta: 0 },
  { id: 213, ativa: false, nivel: "dificil", banda: "Pearl Jam", enunciado: "Em que ano foi lançado o álbum “Ten”, do Pearl Jam?", alternativas: ["1991", "1984", "1998", "2005"], correta: 0 },
  { id: 214, ativa: false, nivel: "dificil", banda: "Red Hot Chili Peppers", enunciado: "Em que ano foi lançado o álbum “Californication”, do Red Hot Chili Peppers?", alternativas: ["1999", "1992", "2006", "2013"], correta: 0 },
  { id: 215, ativa: false, nivel: "dificil", banda: "Iron Maiden", enunciado: "Em que ano foi lançado o álbum “The Number of the Beast”, do Iron Maiden?", alternativas: ["1982", "1975", "1989", "1996"], correta: 0 },
  { id: 216, ativa: false, nivel: "dificil", banda: "Green Day", enunciado: "Em que ano foi lançado o álbum “Dookie”, do Green Day?", alternativas: ["1994", "1987", "2001", "2008"], correta: 0 },
  { id: 217, ativa: false, nivel: "dificil", banda: "Green Day", enunciado: "Em que ano foi lançado o álbum “American Idiot”, do Green Day?", alternativas: ["2004", "1997", "2011", "2018"], correta: 0 },
  { id: 218, ativa: false, nivel: "dificil", enunciado: "Em que ano foi lançado o álbum “OK Computer”, do Radiohead?", alternativas: ["1997", "1990", "2004", "2011"], correta: 0 },
  { id: 219, ativa: false, nivel: "dificil", banda: "Oasis", enunciado: "Em que ano foi lançado o álbum “(What’s the Story) Morning Glory?”, do Oasis?", alternativas: ["1995", "1988", "2002", "2009"], correta: 0 },
  { id: 220, ativa: false, nivel: "dificil", banda: "Queen", enunciado: "Em que ano foi lançado o single “Bohemian Rhapsody”, do Queen?", alternativas: ["1975", "1968", "1982", "1989"], correta: 0 },
  { id: 221, ativa: false, nivel: "dificil", enunciado: "Em que ano foi lançado o álbum “Hotel California”, dos Eagles?", alternativas: ["1976", "1969", "1983", "1990"], correta: 0 },
  { id: 222, ativa: false, nivel: "dificil", banda: "Legião Urbana", enunciado: "Em que ano foi lançado o álbum de estreia da Legião Urbana?", alternativas: ["1985", "1978", "1992", "1999"], correta: 0 },
  { id: 223, ativa: false, nivel: "dificil", banda: "U2", enunciado: "Em que ano foi lançado o álbum “The Joshua Tree”, do U2?", alternativas: ["1987", "1980", "1994", "2001"], correta: 0 },
  { id: 224, ativa: false, nivel: "dificil", enunciado: "Em que ano Freddie Mercury faleceu?", alternativas: ["1991", "1984", "1998", "2005"], correta: 0 },
  { id: 225, ativa: false, nivel: "dificil", enunciado: "Em que ano John Lennon foi assassinado?", alternativas: ["1980", "1973", "1987", "1994"], correta: 0 },
  { id: 226, ativa: false, nivel: "dificil", enunciado: "Em que ano aconteceu a primeira edição do Rock in Rio?", alternativas: ["1985", "1978", "1992", "1999"], correta: 0 },
  { id: 227, ativa: false, nivel: "dificil", enunciado: "Em que ano aconteceu o festival de Woodstock?", alternativas: ["1969", "1962", "1976", "1983"], correta: 0 },
  { id: 228, ativa: false, nivel: "dificil", enunciado: "Em que ano foi lançado o álbum de estreia “Slipknot”, da banda Slipknot?", alternativas: ["1999", "1992", "2006", "2013"], correta: 0 },
  { id: 229, ativa: false, nivel: "dificil", banda: "Metallica", enunciado: "Em que ano foi lançado o álbum “Ride the Lightning”, do Metallica?", alternativas: ["1984", "1977", "1991", "1998"], correta: 0 },
  { id: 230, ativa: false, nivel: "dificil", banda: "Metallica", enunciado: "Em que ano foi lançado o álbum “…And Justice for All”, do Metallica?", alternativas: ["1988", "1981", "1995", "2002"], correta: 0 },

  // -- De qual álbum é a música --
  { id: 231, nivel: "dificil", banda: "Iron Maiden", enunciado: "A música “Hallowed Be Thy Name” está em qual álbum do Iron Maiden?", alternativas: ["The Number of the Beast", "Powerslave", "Killers", "Piece of Mind"], correta: 0 },
  { id: 232, nivel: "dificil", banda: "Metallica", enunciado: "A música “Fade to Black” está em qual álbum do Metallica?", alternativas: ["Ride the Lightning", "Kill ’Em All", "Master of Puppets", "…And Justice for All"], correta: 0 },
  { id: 233, nivel: "dificil", banda: "Pink Floyd", enunciado: "A música “Money” está em qual álbum do Pink Floyd?", alternativas: ["The Dark Side of the Moon", "The Wall", "Animals", "Meddle"], correta: 0 },
  { id: 234, nivel: "dificil", banda: "Pink Floyd", enunciado: "A música “Hey You” está em qual álbum do Pink Floyd?", alternativas: ["The Wall", "The Dark Side of the Moon", "Wish You Were Here", "Animals"], correta: 0 },
  { id: 235, nivel: "dificil", banda: "Guns N’ Roses", enunciado: "A música “Welcome to the Jungle” está em qual álbum do Guns N’ Roses?", alternativas: ["Appetite for Destruction", "Use Your Illusion I", "G N’ R Lies", "Use Your Illusion II"], correta: 0 },
  { id: 236, nivel: "dificil", banda: "Guns N’ Roses", enunciado: "A música “November Rain” está em qual álbum do Guns N’ Roses?", alternativas: ["Use Your Illusion I", "Appetite for Destruction", "Use Your Illusion II", "G N’ R Lies"], correta: 0 },
  { id: 237, nivel: "dificil", banda: "Led Zeppelin", enunciado: "A música “Stairway to Heaven” está em qual álbum do Led Zeppelin?", alternativas: ["Led Zeppelin IV", "Led Zeppelin II", "Houses of the Holy", "Physical Graffiti"], correta: 0 },
  { id: 238, nivel: "dificil", banda: "Black Sabbath", enunciado: "A música “War Pigs” está em qual álbum do Black Sabbath?", alternativas: ["Paranoid", "Master of Reality", "Black Sabbath", "Vol. 4"], correta: 0 },
  { id: 239, nivel: "dificil", enunciado: "A música “Crazy Train” está em qual álbum de Ozzy Osbourne?", alternativas: ["Blizzard of Ozz", "Diary of a Madman", "Bark at the Moon", "No More Tears"], correta: 0 },
  { id: 240, nivel: "dificil", banda: "Metallica", enunciado: "A música “Enter Sandman” está em qual álbum do Metallica?", alternativas: ["Metallica (Black Album)", "…And Justice for All", "Master of Puppets", "Load"], correta: 0 },
  { id: 241, nivel: "dificil", banda: "Metallica", enunciado: "A música “Nothing Else Matters” está em qual álbum do Metallica?", alternativas: ["Metallica (Black Album)", "Ride the Lightning", "Reload", "Load"], correta: 0 },
  { id: 242, nivel: "dificil", banda: "Nirvana", enunciado: "A música “Heart-Shaped Box” está em qual álbum do Nirvana?", alternativas: ["In Utero", "Nevermind", "Bleach", "Incesticide"], correta: 0 },
  { id: 243, nivel: "dificil", banda: "Pearl Jam", enunciado: "A música “Black” está em qual álbum do Pearl Jam?", alternativas: ["Ten", "Vs.", "Vitalogy", "No Code"], correta: 0 },
  { id: 244, nivel: "dificil", banda: "Red Hot Chili Peppers", enunciado: "A música “Under the Bridge” está em qual álbum do Red Hot Chili Peppers?", alternativas: ["Blood Sugar Sex Magik", "Californication", "By the Way", "Mother’s Milk"], correta: 0 },
  { id: 245, nivel: "dificil", enunciado: "A música “Numb” está em qual álbum do Linkin Park?", alternativas: ["Meteora", "Hybrid Theory", "Minutes to Midnight", "A Thousand Suns"], correta: 0 },
  { id: 246, nivel: "dificil", enunciado: "A música “Chop Suey!” está em qual álbum do System of a Down?", alternativas: ["Toxicity", "System of a Down", "Mezmerize", "Hypnotize"], correta: 0 },
  { id: 247, nivel: "dificil", enunciado: "A música “Paranoid Android” está em qual álbum do Radiohead?", alternativas: ["OK Computer", "The Bends", "Kid A", "Pablo Honey"], correta: 0 },
  { id: 248, nivel: "dificil", enunciado: "A música “Creep” está em qual álbum do Radiohead?", alternativas: ["Pablo Honey", "The Bends", "OK Computer", "Kid A"], correta: 0 },
  { id: 249, nivel: "dificil", banda: "Pink Floyd", enunciado: "A música “Wish You Were Here” é a faixa-título de qual álbum do Pink Floyd?", alternativas: ["Wish You Were Here", "Animals", "The Wall", "Meddle"], correta: 0 },

  // -- Álbum de estreia --
  { id: 250, nivel: "dificil", banda: "Iron Maiden", enunciado: "Qual foi o álbum de estreia do Iron Maiden?", alternativas: ["Iron Maiden", "Killers", "The Number of the Beast", "Piece of Mind"], correta: 0 },
  { id: 251, nivel: "dificil", banda: "Metallica", enunciado: "Qual foi o álbum de estreia do Metallica?", alternativas: ["Kill ’Em All", "Ride the Lightning", "Master of Puppets", "Garage Inc."], correta: 0 },
  { id: 252, nivel: "dificil", banda: "The Beatles", enunciado: "Qual foi o álbum de estreia dos Beatles?", alternativas: ["Please Please Me", "With the Beatles", "A Hard Day’s Night", "Help!"], correta: 0 },
  { id: 253, nivel: "dificil", banda: "Pink Floyd", enunciado: "Qual foi o álbum de estreia do Pink Floyd?", alternativas: ["The Piper at the Gates of Dawn", "A Saucerful of Secrets", "Meddle", "Atom Heart Mother"], correta: 0 },
  { id: 254, nivel: "dificil", banda: "Black Sabbath", enunciado: "Qual foi o álbum de estreia do Black Sabbath?", alternativas: ["Black Sabbath", "Paranoid", "Master of Reality", "Vol. 4"], correta: 0 },
  { id: 255, nivel: "dificil", banda: "Guns N’ Roses", enunciado: "Qual foi o álbum de estúdio de estreia do Guns N’ Roses?", alternativas: ["Appetite for Destruction", "G N’ R Lies", "Use Your Illusion I", "Chinese Democracy"], correta: 0 },

  // -- Vocalista original / formação --
  { id: 256, nivel: "dificil", banda: "Iron Maiden", enunciado: "Quem foi o vocalista do Iron Maiden nos dois primeiros álbuns, antes de Bruce Dickinson?", alternativas: ["Paul Di’Anno", "Blaze Bayley", "Rob Halford", "Ronnie James Dio"], correta: 0 },
  { id: 257, nivel: "dificil", banda: "AC/DC", enunciado: "Quem cantava no AC/DC antes de Brian Johnson?", alternativas: ["Bon Scott", "Angus Young", "Axl Rose", "Lemmy"], correta: 0 },
  { id: 258, nivel: "dificil", banda: "Black Sabbath", enunciado: "Quem foi o vocalista original do Black Sabbath?", alternativas: ["Ozzy Osbourne", "Ronnie James Dio", "Ian Gillan", "Tony Martin"], correta: 0 },
  { id: 259, nivel: "dificil", enunciado: "Quem foi o primeiro vocalista do Genesis, antes de Phil Collins assumir os vocais?", alternativas: ["Peter Gabriel", "Phil Collins", "Ray Wilson", "Steve Hackett"], correta: 0 },
  { id: 260, nivel: "dificil", banda: "Van Halen", enunciado: "Quem foi o vocalista original do Van Halen, nos anos 70 e começo dos 80?", alternativas: ["David Lee Roth", "Sammy Hagar", "Gary Cherone", "Eddie Van Halen"], correta: 0 },

  // ---- Curiosidades e casos inusitados do rock (nível difícil, ids 261–280) ----
  { id: 261, nivel: "dificil", banda: "Metallica", tema: "curiosidade", enunciado: "No show do Metallica na Antártida, em 2013, como o público ouviu a banda para preservar o ambiente?", alternativas: ["Por fones de ouvido", "Sem som nenhum", "Por rádio AM", "Apenas à distância"], correta: 0 },
  { id: 262, nivel: "dificil", banda: "Van Halen", tema: "curiosidade", enunciado: "A exigência dos M&M's marrons no contrato do Van Halen servia, na prática, para?", alternativas: ["Verificar se leram as exigências técnicas de segurança", "Dar sorte antes do show", "Testar o bufê do local", "Irritar a imprensa"], correta: 0 },
  { id: 263, nivel: "dificil", banda: "Pink Floyd", tema: "curiosidade", enunciado: "Na capa do álbum “Animals”, do Pink Floyd, um porco inflável flutua sobre qual usina de Londres?", alternativas: ["Battersea", "Bankside", "Lots Road", "Greenwich"], correta: 0 },
  { id: 264, nivel: "dificil", banda: "David Bowie", tema: "curiosidade", enunciado: "Em 1973, David Bowie surpreendeu o público ao anunciar no palco a “aposentadoria” de qual de seus personagens?", alternativas: ["Ziggy Stardust", "Major Tom", "Thin White Duke", "Aladdin Sane"], correta: 0 },
  { id: 265, nivel: "dificil", banda: "Iron Maiden", tema: "curiosidade", enunciado: "O Iron Maiden viaja em turnês em um avião apelidado “Ed Force One”, pilotado por qual integrante?", alternativas: ["Bruce Dickinson", "Steve Harris", "Nicko McBrain", "Adrian Smith"], correta: 0 },
  { id: 266, nivel: "dificil", banda: "Black Sabbath", tema: "curiosidade", enunciado: "O guitarrista Tony Iommi, do Black Sabbath, criou seu estilo pesado após um acidente que afetou o quê?", alternativas: ["As pontas de dois dedos", "A audição", "O ombro", "A voz"], correta: 0 },
  { id: 267, nivel: "dificil", banda: "Queen", tema: "curiosidade", enunciado: "“Bohemian Rhapsody”, do Queen, ficou famosa por incluir no meio uma seção em estilo de?", alternativas: ["Ópera", "Reggae", "Jazz", "Samba"], correta: 0 },
  { id: 268, nivel: "dificil", banda: "The Clash", tema: "curiosidade", enunciado: "A capa de “London Calling”, do The Clash, imita o layout do disco de estreia de qual artista?", alternativas: ["Elvis Presley", "Chuck Berry", "Johnny Cash", "Buddy Holly"], correta: 0 },
  { id: 269, nivel: "dificil", tema: "curiosidade", enunciado: "No encerramento do festival de Woodstock (1969), Jimi Hendrix tocou uma versão marcante de qual música?", alternativas: ["O hino dos Estados Unidos", "God Save the Queen", "Imagine", "Hey Joe"], correta: 0 },
  { id: 270, nivel: "dificil", banda: "Judas Priest", tema: "curiosidade", enunciado: "O vocalista do Judas Priest, Rob Halford, costuma entrar no palco montado em?", alternativas: ["Uma motocicleta", "Um cavalo", "Um trono", "Um carro antigo"], correta: 0 },
  { id: 271, nivel: "dificil", banda: "Queen", tema: "curiosidade", enunciado: "Freddie Mercury, do Queen, nasceu em qual arquipélago africano?", alternativas: ["Zanzibar", "Cabo Verde", "Comores", "Seychelles"], correta: 0 },
  { id: 272, nivel: "dificil", tema: "curiosidade", enunciado: "O apelido “Sting” surgiu por causa de um suéter listrado que o fazia parecer qual inseto?", alternativas: ["Uma abelha", "Uma joaninha", "Uma borboleta", "Um besouro"], correta: 0 },
  { id: 273, nivel: "dificil", tema: "nacional", enunciado: "Considerado um dos maiores discos brasileiros, “Acabou Chorare” é de qual grupo?", alternativas: ["Novos Baianos", "Os Mutantes", "Secos & Molhados", "Casa das Máquinas"], correta: 0 },
  { id: 274, nivel: "dificil", tema: "nacional", enunciado: "Em 1968, Os Mutantes acompanharam Caetano Veloso em uma apresentação ligada a qual movimento musical?", alternativas: ["Tropicália", "Jovem Guarda", "Bossa Nova", "Clube da Esquina"], correta: 0 },
  { id: 275, nivel: "dificil", banda: "Pink Floyd", tema: "curiosidade", enunciado: "O coral que marca “Another Brick in the Wall, Part 2”, do Pink Floyd, foi cantado por?", alternativas: ["Alunos de uma escola", "Um coral de igreja", "A própria banda", "Um coro profissional"], correta: 0 },
  { id: 276, nivel: "dificil", tema: "curiosidade", enunciado: "Em 1990, Roger Waters apresentou o show “The Wall” nas ruínas de qual muro?", alternativas: ["Muro de Berlim", "Muralha da China", "Muro de Adriano", "Muro das Lamentações"], correta: 0 },
  { id: 277, nivel: "dificil", banda: "Rush", tema: "curiosidade", enunciado: "A banda de rock progressivo Rush, de “Tom Sawyer”, é natural de qual país?", alternativas: ["Canadá", "Estados Unidos", "Inglaterra", "Austrália"], correta: 0 },
  { id: 278, nivel: "dificil", banda: "Led Zeppelin", tema: "curiosidade", enunciado: "“Stairway to Heaven”, do Led Zeppelin, é conhecida por nunca ter sido lançada originalmente como?", alternativas: ["Single (compacto)", "Faixa de álbum", "Música de abertura de show", "Lado B"], correta: 0 },
  { id: 279, nivel: "dificil", banda: "Black Sabbath", tema: "curiosidade", enunciado: "O nome Black Sabbath veio de um filme de terror estrelado por qual ator clássico?", alternativas: ["Boris Karloff", "Bela Lugosi", "Vincent Price", "Christopher Lee"], correta: 0 },
  { id: 280, nivel: "dificil", banda: "Motörhead", tema: "curiosidade", enunciado: "Os amplificadores empilhados e o som altíssimo no palco são marca registrada de qual banda, liderada por Lemmy?", alternativas: ["Motörhead", "Deep Purple", "Manowar", "Saxon"], correta: 0 },

  // ===================== PEGADINHAS (ids 301–334) =====================
  // Humor leve: um artista de FORA do rock/metal + 3 bandas de rock/metal. A
  // resposta certa é SEMPRE "Nenhuma das alternativas" (fica por último, via
  // ultimaFixa). NUNCA entra a banda/grupo real do artista. Não afirma nada falso
  // como verdade — a graça é justamente a resposta ser "Nenhuma".
  { id: 301, nivel: "medio", tema: "pegadinha", ultimaFixa: true, enunciado: "O guitarrista Chimbinha ficou famoso em qual destas bandas?", alternativas: ["Metallica", "Sepultura", "Iron Maiden", "Nenhuma das alternativas"], correta: 3 },
  { id: 302, nivel: "medio", tema: "pegadinha", ultimaFixa: true, enunciado: "O sertanejo Zezé Di Camargo ficou famoso em qual destas bandas de metal?", alternativas: ["Angra", "Megadeth", "Slayer", "Nenhuma das alternativas"], correta: 3 },
  { id: 303, nivel: "medio", tema: "pegadinha", ultimaFixa: true, enunciado: "O cantor Wesley Safadão ficou famoso em qual destas bandas?", alternativas: ["Korn", "Slipknot", "Pantera", "Nenhuma das alternativas"], correta: 3 },
  { id: 304, nivel: "medio", tema: "pegadinha", ultimaFixa: true, enunciado: "O cantor Latino ficou famoso em qual destas bandas de rock?", alternativas: ["Rammstein", "Helloween", "Whitesnake", "Nenhuma das alternativas"], correta: 3 },
  { id: 305, nivel: "medio", tema: "pegadinha", ultimaFixa: true, enunciado: "O sertanejo Michel Teló, do “Ai Se Eu Te Pego”, ficou famoso em qual destas bandas?", alternativas: ["Linkin Park", "Limp Bizkit", "Deftones", "Nenhuma das alternativas"], correta: 3 },
  { id: 306, nivel: "medio", tema: "pegadinha", ultimaFixa: true, enunciado: "O sertanejo Gusttavo Lima ficou famoso em qual destas bandas de metal?", alternativas: ["Motörhead", "Saxon", "Accept", "Nenhuma das alternativas"], correta: 3 },
  { id: 307, nivel: "medio", tema: "pegadinha", ultimaFixa: true, enunciado: "O Padre Marcelo Rossi ficou famoso em qual destas bandas de rock?", alternativas: ["Black Sabbath", "Judas Priest", "Kiss", "Nenhuma das alternativas"], correta: 3 },
  { id: 308, nivel: "medio", tema: "pegadinha", ultimaFixa: true, enunciado: "A apresentadora Xuxa ficou famosa em qual destas bandas?", alternativas: ["Iron Maiden", "Guns N’ Roses", "AC/DC", "Nenhuma das alternativas"], correta: 3 },
  { id: 309, nivel: "medio", tema: "pegadinha", ultimaFixa: true, enunciado: "O apresentador Faustão ficou famoso em qual destas bandas?", alternativas: ["Queen", "The Who", "Nirvana", "Nenhuma das alternativas"], correta: 3 },
  { id: 310, nivel: "medio", tema: "pegadinha", ultimaFixa: true, enunciado: "O sambista Zeca Pagodinho ficou famoso em qual destas bandas de metal?", alternativas: ["Slayer", "Testament", "Exodus", "Nenhuma das alternativas"], correta: 3 },
  { id: 311, nivel: "medio", tema: "pegadinha", ultimaFixa: true, enunciado: "O sertanejo Leonardo ficou famoso em qual destas bandas de metal?", alternativas: ["Slayer", "Pantera", "Sepultura", "Nenhuma das alternativas"], correta: 3 },
  { id: 312, nivel: "medio", tema: "pegadinha", ultimaFixa: true, enunciado: "O cantor Luan Santana ficou famoso em qual destas bandas de metal?", alternativas: ["Iron Maiden", "Helloween", "Angra", "Nenhuma das alternativas"], correta: 3 },
  { id: 313, nivel: "medio", tema: "pegadinha", ultimaFixa: true, enunciado: "A cantora Anitta ficou famosa em qual destas bandas?", alternativas: ["Slipknot", "Korn", "System of a Down", "Nenhuma das alternativas"], correta: 3 },
  { id: 314, nivel: "medio", tema: "pegadinha", ultimaFixa: true, enunciado: "A cantora Alcione ficou famosa em qual destas bandas de metal?", alternativas: ["Metallica", "Megadeth", "Anthrax", "Nenhuma das alternativas"], correta: 3 },
  { id: 315, nivel: "medio", tema: "pegadinha", ultimaFixa: true, enunciado: "O cantor Roberto Carlos ficou famoso em qual destas bandas de rock?", alternativas: ["Black Sabbath", "Deep Purple", "Led Zeppelin", "Nenhuma das alternativas"], correta: 3 },
  { id: 316, nivel: "medio", tema: "pegadinha", ultimaFixa: true, enunciado: "O cantor Daniel ficou famoso em qual destas bandas de metal?", alternativas: ["Sepultura", "Angra", "Krisiun", "Nenhuma das alternativas"], correta: 3 },
  { id: 317, nivel: "medio", tema: "pegadinha", ultimaFixa: true, enunciado: "O pagodeiro Péricles ficou famoso em qual destas bandas de metal?", alternativas: ["Pantera", "Lamb of God", "Machine Head", "Nenhuma das alternativas"], correta: 3 },
  { id: 318, nivel: "medio", tema: "pegadinha", ultimaFixa: true, enunciado: "A cantora Claudia Leitte ficou famosa em qual destas bandas?", alternativas: ["Nightwish", "Epica", "Within Temptation", "Nenhuma das alternativas"], correta: 3 },
  { id: 319, nivel: "medio", tema: "pegadinha", ultimaFixa: true, enunciado: "O pagodeiro Mumuzinho ficou famoso em qual destas bandas de metal?", alternativas: ["Motörhead", "Venom", "Saxon", "Nenhuma das alternativas"], correta: 3 },
  { id: 320, nivel: "medio", tema: "pegadinha", ultimaFixa: true, enunciado: "O pagodeiro Dilsinho ficou famoso em qual destas bandas?", alternativas: ["Rammstein", "Korn", "Limp Bizkit", "Nenhuma das alternativas"], correta: 3 },
  { id: 321, nivel: "medio", tema: "pegadinha", ultimaFixa: true, enunciado: "A cantora Ivete Sangalo ficou famosa em qual destas bandas de metal?", alternativas: ["Judas Priest", "Accept", "Helloween", "Nenhuma das alternativas"], correta: 3 },
  { id: 322, nivel: "medio", tema: "pegadinha", ultimaFixa: true, enunciado: "O cantor Alexandre Pires ficou famoso em qual destas bandas de metal?", alternativas: ["Iron Maiden", "Slayer", "Pantera", "Nenhuma das alternativas"], correta: 3 },
  { id: 323, nivel: "medio", tema: "pegadinha", ultimaFixa: true, enunciado: "O pagodeiro Thiaguinho ficou famoso em qual destas bandas de metal?", alternativas: ["Gojira", "Mastodon", "Opeth", "Nenhuma das alternativas"], correta: 3 },
  { id: 324, nivel: "medio", tema: "pegadinha", ultimaFixa: true, enunciado: "O cantor Netinho ficou famoso em qual destas bandas de metal?", alternativas: ["Rammstein", "Sabaton", "Powerwolf", "Nenhuma das alternativas"], correta: 3 },
  { id: 325, nivel: "medio", tema: "pegadinha", ultimaFixa: true, enunciado: "O percussionista Carlinhos Brown ficou famoso em qual destas bandas de metal?", alternativas: ["Soulfly", "Sepultura", "Cavalera Conspiracy", "Nenhuma das alternativas"], correta: 3 },
  { id: 326, nivel: "medio", tema: "pegadinha", ultimaFixa: true, enunciado: "O cantor Amado Batista ficou famoso em qual destas bandas de metal?", alternativas: ["Dream Theater", "Symphony X", "Angra", "Nenhuma das alternativas"], correta: 3 },
  { id: 327, nivel: "medio", tema: "pegadinha", ultimaFixa: true, enunciado: "A cantora Daniela Mercury ficou famosa em qual destas bandas de metal?", alternativas: ["Arch Enemy", "In Flames", "Nightwish", "Nenhuma das alternativas"], correta: 3 },
  { id: 328, nivel: "medio", tema: "pegadinha", ultimaFixa: true, enunciado: "A cantora Ludmilla ficou famosa em qual destas bandas de metal?", alternativas: ["Trivium", "Avenged Sevenfold", "Disturbed", "Nenhuma das alternativas"], correta: 3 },
  { id: 329, nivel: "medio", tema: "pegadinha", ultimaFixa: true, enunciado: "O pagodeiro Belo ficou famoso em qual destas bandas de metal?", alternativas: ["Cannibal Corpse", "Obituary", "Kreator", "Nenhuma das alternativas"], correta: 3 },
  { id: 330, nivel: "medio", tema: "pegadinha", ultimaFixa: true, enunciado: "O cantor Xanddy ficou famoso em qual destas bandas de metal?", alternativas: ["Metallica", "Sepultura", "Korn", "Nenhuma das alternativas"], correta: 3 },
  // -- Baitaca (cantor gaúcho): humor leve, a certa é sempre "Nenhuma". --
  { id: 331, nivel: "medio", tema: "pegadinha", ultimaFixa: true, enunciado: "Baitaca, lenda da música gaúcha, já foi guitarrista de qual destas bandas de metal?", alternativas: ["Metallica", "Sepultura", "Slayer", "Nenhuma das alternativas"], correta: 3 },
  { id: 332, nivel: "medio", tema: "pegadinha", ultimaFixa: true, enunciado: "Qual destas bandas de thrash metal o Baitaca fundou?", alternativas: ["Sepultura", "Megadeth", "Kreator", "Nenhuma das alternativas"], correta: 3 },
  { id: 333, nivel: "medio", tema: "pegadinha", ultimaFixa: true, enunciado: "Em qual destas bandas de metal o Baitaca trocou a gaita pela guitarra?", alternativas: ["Iron Maiden", "Judas Priest", "Helloween", "Nenhuma das alternativas"], correta: 3 },
  { id: 334, nivel: "medio", tema: "pegadinha", ultimaFixa: true, enunciado: "Baitaca foi vocalista de qual destas bandas de rock?", alternativas: ["AC/DC", "Guns N’ Roses", "Aerosmith", "Nenhuma das alternativas"], correta: 3 },

  // ===================== NÍVEL FÁCIL (ids 335+) =====================
  // Perguntas fáceis de rock (bandas, vocalistas e músicas famosas), sem ano/data.
  { id: 335, nivel: "facil", banda: "Queen", enunciado: "Quem é o vocalista do Queen?", alternativas: ["Freddie Mercury", "Mick Jagger", "Robert Plant", "Bono"], correta: 0 },
  { id: 336, nivel: "facil", banda: "Deep Purple", enunciado: "Qual banda gravou “Smoke on the Water”?", alternativas: ["Deep Purple", "Led Zeppelin", "Black Sabbath", "Rainbow"], correta: 0 },
  { id: 337, nivel: "facil", banda: "AC/DC", enunciado: "Quem canta “Highway to Hell”?", alternativas: ["AC/DC", "Guns N' Roses", "Motörhead", "Kiss"], correta: 0 },
  { id: 338, nivel: "facil", banda: "Metallica", enunciado: "“Nothing Else Matters” é de qual banda?", alternativas: ["Metallica", "Megadeth", "Slayer", "Anthrax"], correta: 0 },
  { id: 339, nivel: "facil", banda: "U2", enunciado: "Quem é o vocalista do U2?", alternativas: ["Bono", "The Edge", "Sting", "Chris Martin"], correta: 0 },
  { id: 340, nivel: "facil", banda: "The Beatles", enunciado: "De qual país eram os Beatles?", alternativas: ["Inglaterra", "Estados Unidos", "Irlanda", "Austrália"], correta: 0 },
  { id: 341, nivel: "facil", banda: "Guns N’ Roses", enunciado: "“Sweet Child O' Mine” é de qual banda?", alternativas: ["Guns N' Roses", "Bon Jovi", "Aerosmith", "Def Leppard"], correta: 0 },
  { id: 342, nivel: "facil", banda: "Guns N’ Roses", enunciado: "O guitarrista Slash ficou famoso em qual banda?", alternativas: ["Guns N' Roses", "Metallica", "Nirvana", "Queen"], correta: 0 },
  { id: 343, nivel: "facil", banda: "The Beatles", enunciado: "Qual instrumento Paul McCartney toca principalmente nos Beatles?", alternativas: ["Baixo", "Bateria", "Teclado", "Saxofone"], correta: 0 },
  { id: 344, nivel: "facil", banda: "Queen", enunciado: "“Bohemian Rhapsody” é de qual banda?", alternativas: ["Queen", "The Who", "Pink Floyd", "Genesis"], correta: 0 },
  { id: 345, nivel: "facil", banda: "Iron Maiden", enunciado: "Quem é o vocalista do Iron Maiden?", alternativas: ["Bruce Dickinson", "Rob Halford", "Ozzy Osbourne", "Ronnie James Dio"], correta: 0 },
  { id: 346, nivel: "facil", banda: "Metallica", enunciado: "“Enter Sandman” é de qual banda?", alternativas: ["Metallica", "Pantera", "Sepultura", "Slipknot"], correta: 0 },
  { id: 347, nivel: "facil", banda: "Rolling Stones", enunciado: "Qual banda tem Mick Jagger como vocalista?", alternativas: ["Rolling Stones", "The Beatles", "The Kinks", "The Who"], correta: 0 },
  { id: 348, nivel: "facil", banda: "Pink Floyd", enunciado: "“Another Brick in the Wall” é de qual banda?", alternativas: ["Pink Floyd", "Genesis", "Yes", "King Crimson"], correta: 0 },
  { id: 349, nivel: "facil", banda: "Bob Dylan", enunciado: "Quem canta “Like a Rolling Stone”?", alternativas: ["Bob Dylan", "Neil Young", "Bruce Springsteen", "Tom Petty"], correta: 0 },
  { id: 350, nivel: "facil", banda: "Nirvana", enunciado: "Quem foi o vocalista do Nirvana?", alternativas: ["Kurt Cobain", "Dave Grohl", "Eddie Vedder", "Chris Cornell"], correta: 0 },
  { id: 351, nivel: "facil", banda: "Foo Fighters", enunciado: "Dave Grohl, do Nirvana, criou qual banda depois?", alternativas: ["Foo Fighters", "Pearl Jam", "Soundgarden", "Audioslave"], correta: 0 },
  { id: 352, nivel: "facil", banda: "AC/DC", enunciado: "“Back in Black” é de qual banda?", alternativas: ["AC/DC", "Whitesnake", "Scorpions", "Van Halen"], correta: 0 },
  { id: 353, nivel: "facil", banda: "Ramones", enunciado: "Qual destas é uma banda de rock?", alternativas: ["Ramones", "ABBA", "Bee Gees", "Village People"], correta: 0 },
  { id: 354, nivel: "facil", banda: "Led Zeppelin", enunciado: "“Stairway to Heaven” é de qual banda?", alternativas: ["Led Zeppelin", "Deep Purple", "Rush", "Journey"], correta: 0 },
  { id: 355, nivel: "facil", banda: "Queen", enunciado: "Quem é o guitarrista do Queen?", alternativas: ["Brian May", "Angus Young", "Eric Clapton", "Jimmy Page"], correta: 0 },
  { id: 356, nivel: "facil", banda: "Eagles", enunciado: "“Hotel California” é de qual banda?", alternativas: ["Eagles", "Fleetwood Mac", "Doobie Brothers", "America"], correta: 0 },
  { id: 357, nivel: "facil", banda: "AC/DC", enunciado: "De qual país é a banda AC/DC?", alternativas: ["Austrália", "Inglaterra", "Estados Unidos", "Canadá"], correta: 0 },
  { id: 358, nivel: "facil", banda: "Aerosmith", enunciado: "Quem é o vocalista do Aerosmith?", alternativas: ["Steven Tyler", "Jon Bon Jovi", "David Lee Roth", "Sammy Hagar"], correta: 0 },
  { id: 359, nivel: "facil", banda: "Black Sabbath", enunciado: "“Paranoid” é de qual banda?", alternativas: ["Black Sabbath", "Judas Priest", "Motörhead", "Dio"], correta: 0 },
  { id: 360, nivel: "facil", banda: "Black Sabbath", enunciado: "Ozzy Osbourne ficou famoso como vocalista de qual banda?", alternativas: ["Black Sabbath", "Deep Purple", "Led Zeppelin", "Rainbow"], correta: 0 },
  { id: 361, nivel: "facil", banda: "Bon Jovi", enunciado: "“Livin' on a Prayer” é de qual banda?", alternativas: ["Bon Jovi", "Europe", "Journey", "Toto"], correta: 0 },
  { id: 362, nivel: "facil", banda: "Queen", enunciado: "Qual banda canta “We Will Rock You”?", alternativas: ["Queen", "Kiss", "Sweet", "Slade"], correta: 0 },
  { id: 363, nivel: "facil", banda: "The Doors", enunciado: "Jim Morrison foi vocalista de qual banda?", alternativas: ["The Doors", "The Animals", "The Byrds", "The Kinks"], correta: 0 },
  { id: 364, nivel: "facil", banda: "Pink Floyd", enunciado: "“Wish You Were Here” é de qual banda?", alternativas: ["Pink Floyd", "The Doors", "Cream", "Yes"], correta: 0 },
  { id: 365, nivel: "facil", banda: "AC/DC", enunciado: "Qual banda tem a música “Thunderstruck”?", alternativas: ["AC/DC", "Metallica", "Kiss", "Scorpions"], correta: 0 },
  { id: 366, nivel: "facil", banda: "The Cranberries", enunciado: "“Zombie” é de qual banda?", alternativas: ["The Cranberries", "No Doubt", "Garbage", "Hole"], correta: 0 },
  { id: 367, nivel: "facil", banda: "Oasis", enunciado: "Qual banda gravou “Wonderwall”?", alternativas: ["Oasis", "Blur", "Pulp", "Suede"], correta: 0 },
  { id: 368, nivel: "facil", banda: "Scorpions", enunciado: "“Wind of Change”, com assovio no começo, é de qual banda?", alternativas: ["Scorpions", "Europe", "Whitesnake", "Journey"], correta: 0 },
  { id: 369, nivel: "facil", banda: "Kiss", enunciado: "Qual banda é famosa por tocar com os rostos pintados?", alternativas: ["Kiss", "Ramones", "Blondie", "The Police"], correta: 0 },
  { id: 370, nivel: "facil", banda: "Legião Urbana", tema: "nacional", enunciado: "“Faroeste Caboclo” é de qual banda?", alternativas: ["Legião Urbana", "Titãs", "Capital Inicial", "Os Paralamas do Sucesso"], correta: 0 },
  { id: 371, nivel: "facil", banda: "Legião Urbana", tema: "nacional", enunciado: "Quem foi o vocalista da Legião Urbana?", alternativas: ["Renato Russo", "Cazuza", "Herbert Vianna", "Dado Villa-Lobos"], correta: 0 },
  { id: 372, nivel: "facil", banda: "Titãs", tema: "nacional", enunciado: "De qual país é a banda Titãs?", alternativas: ["Brasil", "Portugal", "Argentina", "Estados Unidos"], correta: 0 },
  { id: 373, nivel: "facil", banda: "Legião Urbana", tema: "nacional", enunciado: "“Tempo Perdido” é de qual banda?", alternativas: ["Legião Urbana", "Capital Inicial", "Engenheiros do Hawaii", "Biquíni Cavadão"], correta: 0 },
  { id: 374, nivel: "facil", banda: "Cazuza", tema: "nacional", enunciado: "“Exagerado” é de qual cantor?", alternativas: ["Cazuza", "Ney Matogrosso", "Lulu Santos", "Lobão"], correta: 0 },
  { id: 375, nivel: "facil", banda: "Os Paralamas do Sucesso", tema: "nacional", enunciado: "Herbert Vianna é vocalista de qual banda?", alternativas: ["Os Paralamas do Sucesso", "Titãs", "Capital Inicial", "Skank"], correta: 0 },
  { id: 376, nivel: "facil", banda: "Sepultura", tema: "nacional", enunciado: "Qual banda brasileira gravou “Roots Bloody Roots”?", alternativas: ["Sepultura", "Angra", "Krisiun", "Ratos de Porão"], correta: 0 },
  { id: 377, nivel: "facil", banda: "Skank", tema: "nacional", enunciado: "Samuel Rosa é vocalista de qual banda?", alternativas: ["Skank", "Jota Quest", "Los Hermanos", "Charlie Brown Jr."], correta: 0 },
  { id: 378, nivel: "facil", banda: "Capital Inicial", tema: "nacional", enunciado: "“Primeiros Erros (Chove)” é de qual banda?", alternativas: ["Capital Inicial", "Legião Urbana", "Kid Abelha", "Titãs"], correta: 0 },
  { id: 379, nivel: "facil", banda: "Charlie Brown Jr.", tema: "nacional", enunciado: "Chorão foi vocalista de qual banda?", alternativas: ["Charlie Brown Jr.", "O Rappa", "Raimundos", "CPM 22"], correta: 0 },
];

/** Quantas perguntas o banco tem no total. */
export const TOTAL_PERGUNTAS = PERGUNTAS.length;

/** Quantas perguntas de nível médio. */
export const TOTAL_MEDIAS = PERGUNTAS.filter((p) => p.nivel === "medio").length;

/** Quantas perguntas de nível difícil. */
export const TOTAL_DIFICEIS = PERGUNTAS.filter((p) => p.nivel === "dificil").length;

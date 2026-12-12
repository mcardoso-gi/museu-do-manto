// js/camisas.js
// Base de dados do catálogo — Museu do Manto (Acervo & Curadoria Histórica)

const CATEGORIAS_3_NIVEIS = [
  // SELEÇÕES (8 categorias finais)
  { id: "sel-ams-bra", nivel1: "Seleções", nivel2: "América do Sul", nivel3: "Brasil", rotulo: "Seleções > América do Sul > Brasil" },
  { id: "sel-ams-arg", nivel1: "Seleções", nivel2: "América do Sul", nivel3: "Argentina", rotulo: "Seleções > América do Sul > Argentina" },
  { id: "sel-ams-uru", nivel1: "Seleções", nivel2: "América do Sul", nivel3: "Uruguai", rotulo: "Seleções > América do Sul > Uruguai" },
  { id: "sel-eur-ita", nivel1: "Seleções", nivel2: "Europa", nivel3: "Itália", rotulo: "Seleções > Europa > Itália" },
  { id: "sel-eur-ale", nivel1: "Seleções", nivel2: "Europa", nivel3: "Alemanha", rotulo: "Seleções > Europa > Alemanha" },
  { id: "sel-eur-fra", nivel1: "Seleções", nivel2: "Europa", nivel3: "França", rotulo: "Seleções > Europa > França" },
  { id: "sel-eur-hol", nivel1: "Seleções", nivel2: "Europa", nivel3: "Países Baixos", rotulo: "Seleções > Europa > Países Baixos" },
  { id: "sel-eur-ing", nivel1: "Seleções", nivel2: "Europa", nivel3: "Inglaterra", rotulo: "Seleções > Europa > Inglaterra" },

  // CLUBES (8 categorias finais — totalizando 16 categorias de 3 níveis)
  { id: "clu-ams-fla", nivel1: "Clubes", nivel2: "América do Sul", nivel3: "Flamengo", rotulo: "Clubes > América do Sul > Flamengo" },
  { id: "clu-ams-san", nivel1: "Clubes", nivel2: "América do Sul", nivel3: "Santos", rotulo: "Clubes > América do Sul > Santos" },
  { id: "clu-ams-boc", nivel1: "Clubes", nivel2: "América do Sul", nivel3: "Boca Juniors", rotulo: "Clubes > América do Sul > Boca Juniors" },
  { id: "clu-eur-rma", nivel1: "Clubes", nivel2: "Europa", nivel3: "Real Madrid", rotulo: "Clubes > Europa > Real Madrid" },
  { id: "clu-eur-mil", nivel1: "Clubes", nivel2: "Europa", nivel3: "Milan", rotulo: "Clubes > Europa > Milan" },
  { id: "clu-eur-aja", nivel1: "Clubes", nivel2: "Europa", nivel3: "Ajax", rotulo: "Clubes > Europa > Ajax" },
  { id: "clu-eur-liv", nivel1: "Clubes", nivel2: "Europa", nivel3: "Liverpool", rotulo: "Clubes > Europa > Liverpool" },
  { id: "clu-eur-bar", nivel1: "Clubes", nivel2: "Europa", nivel3: "Barcelona", rotulo: "Clubes > Europa > Barcelona" }
];

const FAIXAS_CRONOLOGICAS = [
  "Pré-1970",
  "Anos 1970",
  "Anos 1980",
  "Anos 1990",
  "Anos 2000+"
];

const CAMISAS_CATALOGO = [
  {
    id: "bra-1958-titular",
    titulo: "Brasil Copa do Mundo 1958 — O Manto do Primeiro Título",
    entidade: "Seleção Brasileira",
    ano: 1958,
    cronologia: "Pré-1970",
    comemorativa: false,
    motivoCriacao: "Uniforme oficial da Seleção Brasileira na Copa do Mundo de 1958, na Suécia, consolidando a identidade canarinho após o choque de 1950.",
    historia: "Após a dolorosa derrota na final de 1950, o Brasil buscou reinventar sua identidade visual e esportiva. O uniforme amarelo com detalhes verdes — adotado definitivamente nos anos 1950 — tornou-se o símbolo de uma geração histórica liderada por Pelé, Garrincha, Didi e Nilton Santos. Na Suécia, a camisa azul reserva também ganhou fama quando o Brasil precisou usá-la na final contra a anfitriã, mas é a icônica amarela de 1958 que cristalizou o futebol brasileiro no imaginário mundial como arte e improviso.",
    categoriaId: "sel-ams-bra",
    tags: ["Copa do Mundo", "Campeã", "Seleção", "Clássica", "Amarela"],
    relacionadas: ["bra-1970-titular", "uru-1950-celeste", "bra-1994-titular"],
    angulos360: [
      { angulo: "Frente (0°)", img: "/assets/camisas/bra-1958-frente.jpg" },
      { angulo: "Lateral Direita (90°)", img: "/assets/camisas/bra-1958-lat-dir.jpg" },
      { angulo: "Costas (180°)", img: "/assets/camisas/bra-1958-costas.jpg" },
      { angulo: "Detalhe Escudo/Gola (270°)", img: "/assets/camisas/bra-1958-detalhe.jpg" }
    ]
  },
  {
    id: "uru-1950-celeste",
    titulo: "Uruguai 1950 — A Celeste do Maracanazo",
    entidade: "Seleção Uruguaia",
    ano: 1950,
    cronologia: "Pré-1970",
    comemorativa: false,
    motivoCriacao: "Uniforme titular celeste utilizado pela Seleção Uruguaia na Copa do Mundo de 1950 no Brasil.",
    historia: "Poucas camisas carregam um peso dramático tão singular quanto a celeste uruguaia de 1950. Em pleno Maracanã lotado, diante de mais de 170 mil espectadores que esperavam a consagração brasileira, o Uruguai virou o placar para 2 a 1 com Ghiggia e conquistou seu segundo título mundial. O tom celeste, inspirado nas cores do céu e do Rio da Prata, simbolizou naquela tarde a resiliência competitiva do futebol charrua.",
    categoriaId: "sel-ams-uru",
    tags: ["Copa do Mundo", "Campeã", "Seleção", "Histórica", "Celeste"],
    relacionadas: ["bra-1958-titular", "arg-1986-titular"],
    angulos360: [
      { angulo: "Frente (0°)", img: "/assets/camisas/uru-1950-frente.jpg" },
      { angulo: "Lateral Direita (90°)", img: "/assets/camisas/uru-1950-lat-dir.jpg" },
      { angulo: "Costas (180°)", img: "/assets/camisas/uru-1950-costas.jpg" },
      { angulo: "Detalhe Gola (270°)", img: "/assets/camisas/uru-1950-detalhe.jpg" }
    ]
  },
  {
    id: "rma-1960-pentacampeao",
    titulo: "Real Madrid 1959/60 — A Era do Pentacampeonato Europeu",
    entidade: "Real Madrid",
    ano: 1960,
    cronologia: "Pré-1970",
    comemorativa: false,
    motivoCriacao: "Uniforme branco tradicional do Real Madrid na temporada que coroou o quinto título consecutivo da Copa dos Campeões da Europa.",
    historia: "Na final de 1960 em Hampden Park, o Real Madrid venceu o Eintracht Frankfurt por 7 a 3 em uma das partidas mais espetaculares da história do futebol europeu, com quatro gols de Puskás e três de Di Stéfano. A camisa inteiramente branca, sem excessos gráficos, tornou-se sinônimo de hegemonia continental e projeção global dos clubes europeus na televisão e na imprensa esportiva.",
    categoriaId: "clu-eur-rma",
    tags: ["Clube", "Campeã", "Europa", "Branca", "Clássica"],
    relacionadas: ["mil-1989-titular", "aja-1971-listrada"],
    angulos360: [
      { angulo: "Frente (0°)", img: "/assets/camisas/rma-1960-frente.jpg" },
      { angulo: "Lateral Direita (90°)", img: "/assets/camisas/rma-1960-lat-dir.jpg" },
      { angulo: "Costas (180°)", img: "/assets/camisas/rma-1960-costas.jpg" },
      { angulo: "Detalhe Escudo (270°)", img: "/assets/camisas/rma-1960-detalhe.jpg" }
    ]
  },
  {
    id: "bra-1970-titular",
    titulo: "Brasil Copa do Mundo 1970 — O Tricampeonato e o Futebol Arte",
    entidade: "Seleção Brasileira",
    ano: 1970,
    cronologia: "Anos 1970",
    comemorativa: false,
    motivoCriacao: "Camisa oficial da Seleção Brasileira na Copa do Mundo de 1970, no México, marcada pela primeira transmissão em cores para o mundo.",
    historia: "A camisa de 1970 é frequentemente apontada como a mais emblemática da história das Copas. Reunia Pelé, Jairzinho, Tostão, Rivelino e Carlos Alberto Torres em um time taticamente ousado e esteticamente deslumbrante. A transmissão televisiva em cores amplificou o impacto visual do amarelo e verde sob o sol mexicano, consagrando o tricampeonato e a posse definitiva da Taça Jules Rimet.",
    categoriaId: "sel-ams-bra",
    tags: ["Copa do Mundo", "Campeã", "Seleção", "Anos 70", "Amarela"],
    relacionadas: ["bra-1958-titular", "hol-1974-laranja", "san-1962-branca"],
    angulos360: [
      { angulo: "Frente (0°)", img: "/assets/camisas/bra-1970-frente.jpg" },
      { angulo: "Lateral Direita (90°)", img: "/assets/camisas/bra-1970-lat-dir.jpg" },
      { angulo: "Costas (180°)", img: "/assets/camisas/bra-1970-costas.jpg" },
      { angulo: "Detalhe Escudo/Tecido (270°)", img: "/assets/camisas/bra-1970-detalhe.jpg" }
    ]
  },
  {
    id: "hol-1974-laranja",
    titulo: "Países Baixos 1974 — A Laranja Mecânica do Carrossel",
    entidade: "Seleção dos Países Baixos",
    ano: 1974,
    cronologia: "Anos 1970",
    comemorativa: false,
    motivoCriacao: "Uniforme titular laranja da seleção neerlandesa na Copa do Mundo de 1974, na Alemanha Ocidental.",
    historia: "Mais do que um uniforme, a camisa laranja de 1974 virou conceito: a 'Laranja Mecânica'. Comandada em campo por Johan Cruyff e no banco por Rinus Michels, a seleção encantou o mundo com o futebol total, a troca constante de posições e a pressão alta. Mesmo com o vice-campeonato na final, a peça permaneceu como um ícone de vanguarda esportiva e estética.",
    categoriaId: "sel-eur-hol",
    tags: ["Copa do Mundo", "Seleção", "Anos 70", "Futebol Total", "Laranja"],
    relacionadas: ["bra-1970-titular", "aja-1971-listrada", "ale-1974-titular"],
    angulos360: [
      { angulo: "Frente (0°)", img: "/assets/camisas/hol-1974-frente.jpg" },
      { angulo: "Lateral Direita (90°)", img: "/assets/camisas/hol-1974-lat-dir.jpg" },
      { angulo: "Costas (180°)", img: "/assets/camisas/hol-1974-costas.jpg" },
      { angulo: "Detalhe Listras/Gola (270°)", img: "/assets/camisas/hol-1974-detalhe.jpg" }
    ]
  },
  {
    id: "ale-1974-titular",
    titulo: "Alemanha Ocidental 1974 — Campeã Mundial em Casa",
    entidade: "Seleção da Alemanha",
    ano: 1974,
    cronologia: "Anos 1970",
    comemorativa: false,
    motivoCriacao: "Uniforme oficial da seleção anfitriã na Copa do Mundo de 1974, conquistada em Munique contra os Países Baixos.",
    historia: "Sob o comando de Franz Beckenbauer e com a precisão finalizadora de Gerd Müller, a Alemanha Ocidental levantou a taça em casa em 1974. A camisa branca com detalhes em preto reforçava a sobriedade competitiva da equipe que superou a 'Laranja Mecânica' de virada na decisão, consolidando uma das seleções mais fortes da década.",
    categoriaId: "sel-eur-ale",
    tags: ["Copa do Mundo", "Campeã", "Seleção", "Anos 70", "Branca"],
    relacionadas: ["hol-1974-laranja", "ale-1990-titular"],
    angulos360: [
      { angulo: "Frente (0°)", img: "/assets/camisas/ale-1974-frente.jpg" },
      { angulo: "Lateral Direita (90°)", img: "/assets/camisas/ale-1974-lat-dir.jpg" },
      { angulo: "Costas (180°)", img: "/assets/camisas/ale-1974-costas.jpg" },
      { angulo: "Detalhe Escudo (270°)", img: "/assets/camisas/ale-1974-detalhe.jpg" }
    ]
  },
  {
    id: "aja-1971-listrada",
    titulo: "Ajax 1970/71 — A Faixa Central do Tricampeonato Europeu",
    entidade: "Ajax",
    ano: 1971,
    cronologia: "Anos 1970",
    comemorativa: false,
    motivoCriacao: "Uniforme clássico com a icônica faixa vermelha vertical central no peito, utilizado na conquista da Copa dos Campeões de 1971.",
    historia: "A faixa vertical vermelha sobre o fundo branco é uma das identidades visuais mais reconhecíveis do futebol de clubes. Em 1971, o Ajax de Cruyff, Neeskens e Krol iniciou uma sequência de três títulos europeus consecutivos, levando o estilo ofensivo e associativo de Amsterdã para o centro do futebol mundial.",
    categoriaId: "clu-eur-aja",
    tags: ["Clube", "Campeã", "Europa", "Anos 70", "Listrada"],
    relacionadas: ["hol-1974-laranja", "rma-1960-pentacampeao"],
    angulos360: [
      { angulo: "Frente (0°)", img: "/assets/camisas/aja-1971-frente.jpg" },
      { angulo: "Lateral Direita (90°)", img: "/assets/camisas/aja-1971-lat-dir.jpg" },
      { angulo: "Costas (180°)", img: "/assets/camisas/aja-1971-costas.jpg" },
      { angulo: "Detalhe Faixa Central (270°)", img: "/assets/camisas/aja-1971-detalhe.jpg" }
    ]
  },
  {
    id: "san-1962-branca",
    titulo: "Santos 1962 — O Manto do Bicampeonato Mundial",
    entidade: "Santos",
    ano: 1962,
    cronologia: "Pré-1970",
    comemorativa: false,
    motivoCriacao: "Uniforme branco clássico do Santos Futebol Clube na temporada do título da Libertadores e do Mundial Interclubes de 1962.",
    historia: "Em 1962, o Santos atravessou fronteiras e conquistou a América e o mundo, com atuações memoráveis de Pelé, Coutinho, Pepe, Mengálvio e Gilmar — incluindo o histórico 5 a 2 sobre o Benfica em Lisboa. A simplicidade do branco santista contrastava com o brilho ofensivo de um time que transformou excursões internacionais em espetáculos.",
    categoriaId: "clu-ams-san",
    tags: ["Clube", "Campeã", "Mundial", "Branca", "Clássica"],
    relacionadas: ["bra-1958-titular", "bra-1970-titular"],
    angulos360: [
      { angulo: "Frente (0°)", img: "/assets/camisas/san-1962-frente.jpg" },
      { angulo: "Lateral Direita (90°)", img: "/assets/camisas/san-1962-lat-dir.jpg" },
      { angulo: "Costas (180°)", img: "/assets/camisas/san-1962-costas.jpg" },
      { angulo: "Detalhe Escudo (270°)", img: "/assets/camisas/san-1962-detalhe.jpg" }
    ]
  },
  {
    id: "fla-1981-rubronegra",
    titulo: "Flamengo 1981 — A Rubro-Negra do Mundo em Tóquio",
    entidade: "Flamengo",
    ano: 1981,
    cronologia: "Anos 1980",
    comemorativa: false,
    motivoCriacao: "Camisa rubro-negra clássica do Flamengo na temporada da conquista da Copa Libertadores e da Copa Intercontinental de 1981.",
    historia: "Em dezembro de 1981, em Tóquio, o Flamengo venceu o Liverpool por 3 a 0 na decisão intercontinental, coroado por uma geração comandada por Zico, Júnior, Andrade, Adílio e Nunes. As listras horizontais rubro-negras tornaram-se símbolo de um momento de afirmação do futebol sul-americano no cenário mundial.",
    categoriaId: "clu-ams-fla",
    tags: ["Clube", "Campeã", "Mundial", "Anos 80", "Listrada"],
    relacionadas: ["liv-1977-vermelha", "boc-1981-azulouro"],
    angulos360: [
      { angulo: "Frente (0°)", img: "/assets/camisas/fla-1981-frente.jpg" },
      { angulo: "Lateral Direita (90°)", img: "/assets/camisas/fla-1981-lat-dir.jpg" },
      { angulo: "Costas (180°)", img: "/assets/camisas/fla-1981-costas.jpg" },
      { angulo: "Detalhe Listras/Escudo (270°)", img: "/assets/camisas/fla-1981-detalhe.jpg" }
    ]
  },
  {
    id: "arg-1986-titular",
    titulo: "Argentina 1986 — O Bicampeonato e a Consagração no México",
    entidade: "Seleção Argentina",
    ano: 1986,
    cronologia: "Anos 1980",
    comemorativa: false,
    motivoCriacao: "Uniforme titular albiceleste da Seleção Argentina na Copa do Mundo de 1986, conquistada no Estádio Azteca.",
    historia: "A camisa albiceleste de 1986 está indissociavelmente ligada à campanha do segundo título mundial da Argentina, protagonizada por Diego Armando Maradona. Do duelo carregado de tensão histórica contra a Inglaterra às jogadas decisivas na semifinal e na final contra a Alemanha Ocidental, o manto listrado em celeste e branco atravessou gerações.",
    categoriaId: "sel-ams-arg",
    tags: ["Copa do Mundo", "Campeã", "Seleção", "Anos 80", "Listrada"],
    relacionadas: ["uru-1950-celeste", "boc-1981-azulouro"],
    angulos360: [
      { angulo: "Frente (0°)", img: "/assets/camisas/arg-1986-frente.jpg" },
      { angulo: "Lateral Direita (90°)", img: "/assets/camisas/arg-1986-lat-dir.jpg" },
      { angulo: "Costas (180°)", img: "/assets/camisas/arg-1986-costas.jpg" },
      { angulo: "Detalhe Gola/Escudo (270°)", img: "/assets/camisas/arg-1986-detalhe.jpg" }
    ]
  },
  {
    id: "boc-1981-azulouro",
    titulo: "Boca Juniors 1981 — Azul e Ouro da Campanha Metropolitana",
    entidade: "Boca Juniors",
    ano: 1981,
    cronologia: "Anos 1980",
    comemorativa: false,
    motivoCriacao: "Camisa azul com faixa dourada horizontal utilizada pelo Boca Juniors na conquista do Campeonato Metropolitano de 1981.",
    historia: "A combinação de azul profundo com a faixa dourada no peito é uma das marcas mais fortes do futebol sul-americano. Em 1981, o elenco boquense — tendo Maradona como grande referência — conquistou o título metropolitano e reforçou a mística da Bombonera e da identidade popular do clube.",
    categoriaId: "clu-ams-boc",
    tags: ["Clube", "Campeã", "Anos 80", "América do Sul", "Clássica"],
    relacionadas: ["arg-1986-titular", "fla-1981-rubronegra"],
    angulos360: [
      { angulo: "Frente (0°)", img: "/assets/camisas/boc-1981-frente.jpg" },
      { angulo: "Lateral Direita (90°)", img: "/assets/camisas/boc-1981-lat-dir.jpg" },
      { angulo: "Costas (180°)", img: "/assets/camisas/boc-1981-costas.jpg" },
      { angulo: "Detalhe Faixa Dourada (270°)", img: "/assets/camisas/boc-1981-detalhe.jpg" }
    ]
  },
  {
    id: "liv-1977-vermelha",
    titulo: "Liverpool 1977 — O Primeiro Título Europeu em Roma",
    entidade: "Liverpool",
    ano: 1977,
    cronologia: "Anos 1970",
    comemorativa: false,
    motivoCriacao: "Uniforme vermelho tradicional do Liverpool na temporada em que o clube conquistou sua primeira Copa dos Campeões da Europa.",
    historia: "Sob o comando de Bob Paisley, o Liverpool viveu no fim dos anos 1970 uma fase dominante no futebol inglês e continental. Em maio de 1977, em Roma, a vitória por 3 a 1 sobre o Borussia Mönchengladbach inaugurou a galeria europeia dos Reds e consolidou o vermelho total como assinatura visual do clube.",
    categoriaId: "clu-eur-liv",
    tags: ["Clube", "Campeã", "Europa", "Anos 70", "Clássica"],
    relacionadas: ["fla-1981-rubronegra", "mil-1989-titular"],
    angulos360: [
      { angulo: "Frente (0°)", img: "/assets/camisas/liv-1977-frente.jpg" },
      { angulo: "Lateral Direita (90°)", img: "/assets/camisas/liv-1977-lat-dir.jpg" },
      { angulo: "Costas (180°)", img: "/assets/camisas/liv-1977-costas.jpg" },
      { angulo: "Detalhe Escudo Liverbird (270°)", img: "/assets/camisas/liv-1977-detalhe.jpg" }
    ]
  },
  {
    id: "mil-1989-titular",
    titulo: "Milan 1988/89 — O Trio Holandês e o Domínio Europeu",
    entidade: "Milan",
    ano: 1989,
    cronologia: "Anos 1980",
    comemorativa: false,
    motivoCriacao: "Camisa rubro-negra listrada do Milan na temporada do título da Copa dos Campeões de 1989, vencida por 4 a 0 sobre o Steaua Bucareste.",
    historia: "Com Arrigo Sacchi no comando e os neerlandeses Gullit, Van Basten e Rijkaard em grande fase ao lado de Baresi e Maldini, o Milan marcou época na transição entre os anos 1980 e 1990. A camisa rubro-negra listrada daquela campanha tornou-se referência de elegância e força tática no futebol europeu.",
    categoriaId: "clu-eur-mil",
    tags: ["Clube", "Campeã", "Europa", "Anos 80", "Listrada"],
    relacionadas: ["rma-1960-pentacampeao", "hol-1974-laranja"],
    angulos360: [
      { angulo: "Frente (0°)", img: "/assets/camisas/mil-1989-frente.jpg" },
      { angulo: "Lateral Direita (90°)", img: "/assets/camisas/mil-1989-lat-dir.jpg" },
      { angulo: "Costas (180°)", img: "/assets/camisas/mil-1989-costas.jpg" },
      { angulo: "Detalhe Listras/Gola (270°)", img: "/assets/camisas/mil-1989-detalhe.jpg" }
    ]
  },
  {
    id: "bra-1994-titular",
    titulo: "Brasil Copa do Mundo 1994 — O Caminho do Tetra nos EUA",
    entidade: "Seleção Brasileira",
    ano: 1994,
    cronologia: "Anos 1990",
    comemorativa: false,
    motivoCriacao: "Uniforme oficial da Seleção Brasileira na Copa do Mundo de 1994, nos Estados Unidos, que encerrou um jejum de 24 anos sem títulos mundiais.",
    historia: "Após cinco Copas sem levantar a taça, o Brasil chegou aos Estados Unidos em 1994 sob forte cobrança e conquistou o tetracampeonato nos pênaltis contra a Itália, em Pasadena. Impulsionada por Romário, Bebeto, Taffarel e Dunga, a camisa amarela daquela edição simbolizou a superação da longa espera pelo quarto título mundial.",
    categoriaId: "sel-ams-bra",
    tags: ["Copa do Mundo", "Campeã", "Seleção", "Anos 90", "Amarela"],
    relacionadas: ["bra-1958-titular", "bra-1970-titular", "fra-1998-titular"],
    angulos360: [
      { angulo: "Frente (0°)", img: "/assets/camisas/bra-1994-frente.jpg" },
      { angulo: "Lateral Direita (90°)", img: "/assets/camisas/bra-1994-lat-dir.jpg" },
      { angulo: "Costas (180°)", img: "/assets/camisas/bra-1994-costas.jpg" },
      { angulo: "Detalhe Escudo (270°)", img: "/assets/camisas/bra-1994-detalhe.jpg" }
    ]
  },
  {
    id: "fra-1998-titular",
    titulo: "França Copa do Mundo 1998 — A Conquista em Casa e a Estrela no Peito",
    entidade: "Seleção Francesa",
    ano: 1998,
    cronologia: "Anos 1990",
    comemorativa: false,
    motivoCriacao: "Uniforme titular azul da Seleção Francesa na Copa do Mundo de 1998, sediada na França e vencida pelos anfitriões no Stade de France.",
    historia: "Em julho de 1998, em Saint-Denis, a França derrotou o Brasil por 3 a 0 na final e conquistou seu primeiro título mundial em casa, com dois gols de cabeça de Zidane e um de Petit. A camisa azul de design limpo marcou uma geração campeã que projetou o país como potência mundial e inspirou debates sobre integração e identidade nacional.",
    categoriaId: "sel-eur-fra",
    tags: ["Copa do Mundo", "Campeã", "Seleção", "Anos 90", "Azul"],
    relacionadas: ["bra-1994-titular", "bar-2009-triplete"],
    angulos360: [
      { angulo: "Frente (0°)", img: "/assets/camisas/fra-1998-frente.jpg" },
      { angulo: "Lateral Direita (90°)", img: "/assets/camisas/fra-1998-lat-dir.jpg" },
      { angulo: "Costas (180°)", img: "/assets/camisas/fra-1998-costas.jpg" },
      { angulo: "Detalhe Gola/Estrela (270°)", img: "/assets/camisas/fra-1998-detalhe.jpg" }
    ]
  }
];

// Peças editoriais preservadas da primeira versão, para manter as exposições.
// O catálogo enviado acima permanece intacto. Todos os dados vêm deste arquivo.
window.ACERVO_BASE = {
 categorias: CATEGORIAS_3_NIVEIS,
 periodos: FAIXAS_CRONOLOGICAS,
 camisas: CAMISAS_CATALOGO,
 complementares: [
  {
    "id": "alemanha-1990",
    "titulo": "Geometria de um tricampeonato",
    "time": "Alemanha Ocidental",
    "ano": 1990,
    "categoria": [
      "Seleções",
      "Europa",
      "Alemanha"
    ],
    "fabricante": "Adidas",
    "cores": "Branco, preto, vermelho e amarelo",
    "edicao": "Uniforme principal",
    "descricao": "A Alemanha Ocidental conquistou a Copa de 1990 na Itália ao derrotar a Argentina na final. O uniforme branco com faixas geométricas nas cores da bandeira se tornou um marco do design esportivo.",
    "motivo": "Uniforme de competição do ciclo de 1990. A classificação histórica preserva o nome Alemanha Ocidental, anterior à reunificação.",
    "tags": [
      "Copa do Mundo",
      "Anos 90",
      "Design histórico"
    ],
    "preco": 650,
    "tamanho": "M",
    "estado": "Exemplar demonstrativo",
    "material": "Tecido esportivo; composição da peça a verificar",
    "procedencia": "Sem exemplar físico: ficha acadêmica de referência",
    "fontes": [
      {
        "titulo": "Referência histórica — FIFA",
        "url": "https://www.fifa.com/en/tournaments/mens/worldcup/articles/world-cup-champions-1982-2026-italy-argentina-germany-brazil-france-spain"
      }
    ],
    "imagens": {
      "frente": "assets/camisas/alemanha-1990-frente.svg",
      "costas": "assets/camisas/alemanha-1990-costas.svg",
      "detalhe": "assets/camisas/alemanha-1990-detalhe.svg",
      "gola": "assets/camisas/alemanha-1990-gola.svg"
    }
  },
  {
    "id": "barcelona-1999",
    "titulo": "Cem anos em duas cores",
    "time": "Barcelona",
    "ano": 1999,
    "categoria": [
      "Clubes",
      "Europa",
      "Espanha"
    ],
    "fabricante": "Nike",
    "cores": "Azul e grená",
    "edicao": "Centenário 1899–1999",
    "descricao": "O Barcelona celebrou seu centenário com um uniforme dividido em azul e grená, evocando suas origens. As datas 1899 e 1999 integram a linguagem comemorativa da peça.",
    "motivo": "Criada para celebrar os cem anos do clube, a edição do ciclo 1998–1999 retomou o desenho em metades. Esta ficha cataloga a temporada 1999/2000.",
    "tags": [
      "Comemorativa",
      "Anos 90",
      "Design histórico"
    ],
    "preco": 890,
    "tamanho": "M",
    "estado": "Exemplar demonstrativo",
    "material": "Tecido esportivo; composição da peça a verificar",
    "procedencia": "Sem exemplar físico: ficha acadêmica de referência",
    "fontes": [
      {
        "titulo": "Referência histórica — Barcelona",
        "url": "https://www.fcbarcelona.com/en/club/news/4058726/the-story-of-halved-fc-barcelona-jerseys"
      }
    ],
    "imagens": {
      "frente": "assets/camisas/barcelona-1999-frente.svg",
      "costas": "assets/camisas/barcelona-1999-costas.svg",
      "detalhe": "assets/camisas/barcelona-1999-detalhe.svg",
      "gola": "assets/camisas/barcelona-1999-gola.svg"
    }
  },
  {
    "id": "arsenal-2005",
    "titulo": "A despedida de Highbury",
    "time": "Arsenal",
    "ano": 2005,
    "categoria": [
      "Clubes",
      "Europa",
      "Inglaterra"
    ],
    "fabricante": "Nike",
    "cores": "Grená e dourado",
    "edicao": "Despedida de Highbury",
    "descricao": "Na temporada 2005/2006, o Arsenal vestiu grená em sua última campanha no estádio Highbury. A escolha de cor e os detalhes especiais construíram uma homenagem à história do clube e de sua casa.",
    "motivo": "Edição criada para marcar a despedida de Highbury antes da mudança para o novo estádio. A memória do lugar orienta a identidade do uniforme.",
    "tags": [
      "Comemorativa",
      "Anos 00",
      "Design histórico"
    ],
    "preco": 780,
    "tamanho": "M",
    "estado": "Exemplar demonstrativo",
    "material": "Tecido esportivo; composição da peça a verificar",
    "procedencia": "Sem exemplar físico: ficha acadêmica de referência",
    "fontes": [
      {
        "titulo": "Referência histórica — Arsenal",
        "url": "https://www.arsenal.com/media/93457/download"
      }
    ],
    "imagens": {
      "frente": "assets/camisas/arsenal-2005-frente.svg",
      "costas": "assets/camisas/arsenal-2005-costas.svg",
      "detalhe": "assets/camisas/arsenal-2005-detalhe.svg",
      "gola": "assets/camisas/arsenal-2005-gola.svg"
    }
  }
]
};


// Seleção de destaque da página inicial. Alterar esta lista atualiza os três cards.
window.ACERVO_BASE.destaques = [
 "bra-1970-titular", "fla-1981-rubronegra", "vil-1996-serie-c-invicto"
];
window.ACERVO_BASE.categorias.push({
 id: "clu-ams-vil", nivel1: "Clubes", nivel2: "América do Sul",
 nivel3: "Vila Nova", rotulo: "Clubes > América do Sul > Vila Nova"
});
window.ACERVO_BASE.camisas.push({
    id: "vil-1996-serie-c-invicto",
    titulo: "Vila Nova 1996 — O Manto do Título Nacional Invicto",
    entidade: "Vila Nova",
    ano: 1996,
    cronologia: "Anos 1990",
    destaque: true,
    comemorativa: false,
    motivoCriacao: "Uniforme tradicional vermelho do Vila Nova na conquista invicta do Campeonato Brasileiro da Série C de 1996, primeiro título nacional de um clube goiano.",
    historia: "Em 1996, o Vila Nova conquistou o Campeonato Brasileiro da Série C de forma invicta, superando o Botafogo-SP nos dois jogos da decisão. A camisa vermelha daquela campanha representa um marco da história do clube e do futebol goiano.",
    categoriaId: "clu-ams-vil",
    tags: ["Destaque", "Vila Nova", "Campeã", "Clube", "Anos 90", "Vermelha"],
    relacionadas: ["vil-2026-acesso-serie-a", "vil-2020-tricamp-serie-c"],
    angulos360: [
      { angulo: "Frente (0°)", img: "/assets/camisas/vil-1996-frente.jpg" },
      { angulo: "Lateral Direita (90°)", img: "/assets/camisas/vil-1996-lat-dir.jpg" },
      { angulo: "Costas (180°)", img: "/assets/camisas/vil-1996-costas.jpg" },
      { angulo: "Detalhe Gola/Escudo (270°)", img: "/assets/camisas/vil-1996-detalhe.jpg" }
    ]
  ,
    fontes: [{ titulo: "Vila Nova — Títulos oficiais", url: "https://www.vilanovafc.com.br/titulos" }]
});


// Núcleo curatorial Vila Nova: revisão documental de 08/12/2026.
// Fato, interpretação e descrição material pendente são separados nas fichas.
for (const ficha of [
  {
    "id": "vil-2026-acesso-serie-a",
    "titulo": "Vila Nova 2026 — O Manto do Acesso à Série A de 2027",
    "ano": 2026,
    "edicao": "Edição regular de temporada — campanha do acesso",
    "comemorativa": false,
    "cores": "Vermelho; elementos tonais documentados no lançamento",
    "fabricante": "A confirmar no exemplar da edição de 2026",
    "motivo": "Uniforme titular lançado para a temporada de 2026, e não uma camisa produzida depois para celebrar o acesso. Seu valor comemorativo é adquirido pela associação à campanha. A notícia de lançamento é de abril, anterior à classificação de novembro. Não atribuir a esta peça selo de acesso, campeão ou inscrição de 2027 sem evidência específica.",
    "relacionadas": [
      "vil-1996-serie-c-invicto",
      "vil-2018-75-anos",
      "vil-2020-tricamp-serie-c"
    ],
    "entidade": "Vila Nova",
    "cronologia": "Anos 2000+",
    "categoriaId": "clu-ams-vil",
    "tags": [
      "Vila Nova",
      "Clube",
      "Memória do futebol",
      "Anos 2000"
    ],
    "historia": "A temporada de 2026 liga a identidade colorada de Goiânia a uma mudança de patamar esportivo. O acesso foi conquistado nos playoffs da Série B, com a classificação assegurada no OBA em 27 de novembro. A vaga corresponde à Série A de 2027; o ano de 2026 identifica a campanha e a camisa catalogada. O estádio funciona, na leitura desta exposição, como lugar de encontro e memória coletiva.",
    "motivoCriacao": "Uniforme titular lançado para a temporada de 2026, e não uma camisa produzida depois para celebrar o acesso. Seu valor comemorativo é adquirido pela associação à campanha. A notícia de lançamento é de abril, anterior à classificação de novembro. Não atribuir a esta peça selo de acesso, campeão ou inscrição de 2027 sem evidência específica.",
    "material": "Composição das fibras e gramatura não verificadas; inspeção do exemplar pendente",
    "fontes": [
      {
        "titulo": "CONFEDERAÇÃO BRASILEIRA DE FUTEBOL. Fortaleza e Vila Nova garantem acesso à Série A de 2027",
        "data": "29 nov. 2026",
        "url": "https://www.cbf.com.br/futebol-brasileiro/noticias/campeonato-brasileiro/campeonato-brasileiro-serie-b/fortaleza-e-vila-nova-garantem-acesso-a-serie-a-de-2027",
        "tipo": "Registro oficial da competição"
      },
      {
        "titulo": "FEDERAÇÃO GOIANA DE FUTEBOL. Vila Nova supera Atlético no OBA e garante acesso a Série A",
        "data": "27 nov. 2026",
        "url": "https://www.fgf.esp.br/pt/noticias/view.php?q=25545",
        "tipo": "Registro federativo contemporâneo"
      },
      {
        "titulo": "REDAÇÃO DO GE. Vila Nova lança novo uniforme para a temporada; veja fotos",
        "data": "28 abr. 2026",
        "url": "https://ge.globo.com/go/futebol/times/vila-nova/noticia/2026/04/28/vila-nova-lanca-novo-uniforme-para-a-temporada-veja-fotos.ghtml",
        "tipo": "Notícia de lançamento com fotos creditadas ao clube"
      }
    ],
    "angulos360": [
      {
        "angulo": "Frente",
        "img": "/assets/camisas/vil-2026-frente.jpg"
      },
      {
        "angulo": "Lateral direita",
        "img": "/assets/camisas/vil-2026-lat-dir.jpg"
      },
      {
        "angulo": "Costas",
        "img": "/assets/camisas/vil-2026-costas.jpg"
      },
      {
        "angulo": "Detalhe",
        "img": "/assets/camisas/vil-2026-detalhe.jpg"
      }
    ],
    "curadoria": {
      "contexto": "A temporada de 2026 liga a identidade colorada de Goiânia a uma mudança de patamar esportivo. O acesso foi conquistado nos playoffs da Série B, com a classificação assegurada no OBA em 27 de novembro. A vaga corresponde à Série A de 2027; o ano de 2026 identifica a campanha e a camisa catalogada. O estádio funciona, na leitura desta exposição, como lugar de encontro e memória coletiva.",
      "culturaMaterial": "O lançamento foi descrito com escudo vermelho e marcas d’água que incluem o emblema, o nome do clube e o número 12, associado à torcida. Essa solução tonal aproxima identidade institucional e homenagem ao torcedor. Composição de fibras, gramatura, técnica de aplicação e formato exato da gola permanecem a confirmar por etiqueta e fotografias de alta resolução.",
      "nota": "Proposta curatorial: expor a peça como objeto de uma passagem histórica, confrontando a data de lançamento com a data da conquista. O uniforme permite investigar como o uso transforma um produto de temporada em suporte de memória. A centralidade na mostra é uma escolha deste museu fictício, não prova de raridade ou de uso por um atleta.",
      "imagens": {
        "obtencao": "Primeira opção: fotografar o mesmo exemplar, com autorização do proprietário e do fotógrafo. Segunda: consultar o clube e os veículos de lançamento para obter arquivos e condições de uso. Acervos abertos podem fornecer contexto urbano, mas não substituem prova visual da camisa específica.",
        "orientacao": "Priorizar as fotos do lançamento de abril de 2026 e fotografias do uniforme usado nos playoffs. Manter o escudo tonal e as marcas documentadas; não acrescentar selo de acesso ou estrelas. A versão de jogo e a versão de torcedor devem ser identificadas separadamente.",
        "promptBase": "Produza uma visualização museológica ilustrativa da MESMA camisa da referência autorizada anexada. Preserve rigorosamente desenho, corte, cores, escudo, gola e posicionamento de aplicações entre vistas. Fundo grafite uniforme #242726, luz difusa de estúdio, balanço de branco e escala constantes, câmera na altura do peito, perspectiva discreta, peça centralizada, sem pessoa, sem cenário, sem objetos extras. Não invente patrocinadores, números, estrelas, selos ou inscrições. Se um detalhe não estiver documentado, mantenha-o neutro e identifique a imagem como reconstrução interpretativa. Não crie aparência de fotografia de acervo autenticado.",
        "vistas": [
          {
            "nome": "Frente",
            "instrucao": "Vista frontal ortogonal, corpo inteiro da camisa, mangas e barra visíveis; preservar o enquadramento do arquivo mestre."
          },
          {
            "nome": "Lateral direita",
            "instrucao": "Rotação de 90° para a direita da mesma peça; manter volume, escala, posição vertical, luz e fundo do arquivo mestre."
          },
          {
            "nome": "Costas",
            "instrucao": "Vista posterior a 180°, mantendo a geometria da camisa. Só inserir numeração ou nome se estiverem comprovados na referência da versão catalogada."
          },
          {
            "nome": "Detalhe",
            "instrucao": "Recorte ampliado da área de gola e escudo da MESMA imagem mestre; manter textura, cores e proporções. Não regenerar emblemas ou letras livremente."
          }
        ],
        "legenda": "Vila Nova, uniforme titular de 2026, associado à campanha que garantiu acesso à Série A de 2027. Reconstrução visual interpretativa para o Museu do Manto; não é fotografia de um exemplar autenticado.",
        "credito": "Para foto: autor, título/objeto, data, acervo, URL e licença ou autorização. Para IA: responsável pela composição, ferramenta e versão, data de criação, referências autorizadas e aviso de reconstrução interpretativa. Preencher os dados reais; não declarar “acervo original” sem procedência."
      },
      "verificadoEm": "08/12/2026"
    }
  },
  {
    "id": "vil-1996-serie-c-invicto",
    "titulo": "Vila Nova 1996 — O Manto do Título Brasileiro Invicto",
    "ano": 1996,
    "edicao": "Edição regular de temporada — título nacional",
    "comemorativa": false,
    "cores": "Vermelho e branco; outras cores dependem da variante",
    "fabricante": "Rhumell — atribuição de base visual colaborativa",
    "motivo": "Camisa de competição da temporada, posteriormente associada ao título invicto. A conquista não transforma automaticamente o modelo usado em campo em edição comemorativa de fábrica. Reedições retrô lançadas depois devem receber registros separados, com seus próprios anos de fabricação.",
    "relacionadas": [
      "vil-2020-tricamp-serie-c",
      "vil-2018-75-anos",
      "vil-2026-acesso-serie-a"
    ],
    "entidade": "Vila Nova",
    "cronologia": "Anos 1990",
    "categoriaId": "clu-ams-vil",
    "tags": [
      "Vila Nova",
      "Clube",
      "Memória do futebol",
      "Anos 90"
    ],
    "historia": "Em 1996, a campanha invicta da Série C deu ao Vila Nova um título nacional e acesso à Série B. A decisão contra o Botafogo-SP teve duas partidas, vencidas por 2 a 1 e 1 a 0. A memória da conquista articula a presença da torcida em Goiânia e a circulação do clube além das fronteiras estaduais. O título não deve ser apresentado como decidido integralmente no Serra Dourada: houve jogo de volta em Ribeirão Preto.",
    "motivoCriacao": "Camisa de competição da temporada, posteriormente associada ao título invicto. A conquista não transforma automaticamente o modelo usado em campo em edição comemorativa de fábrica. Reedições retrô lançadas depois devem receber registros separados, com seus próprios anos de fabricação.",
    "material": "Composição das fibras e gramatura não verificadas; inspeção do exemplar pendente",
    "fontes": [
      {
        "titulo": "VILA NOVA FUTEBOL CLUBE. Títulos",
        "data": "s.d.",
        "url": "https://www.vilanovafc.com.br/titulos",
        "tipo": "Histórico oficial do clube"
      },
      {
        "titulo": "GONÇALVES, Guilherme. Grande demais para a Série C: veja raio-x dos três acessos do Vila Nova",
        "data": "15 out. 2015",
        "url": "https://ge.globo.com/go/futebol/brasileirao-serie-c/noticia/2015/10/grande-demais-para-serie-c-veja-raio-x-dos-tres-acessos-do-vila-nova.html",
        "tipo": "Retrospectiva jornalística"
      },
      {
        "titulo": "FOOTBALL KIT ARCHIVE. Camisa Titular Vila Nova 1996",
        "data": "registro colaborativo",
        "url": "https://www.footballkitarchive.com/pt/camisa-titular-vila-nova-1996-30636/",
        "tipo": "Base visual colaborativa; requer confronto com exemplar"
      }
    ],
    "angulos360": [
      {
        "angulo": "Frente",
        "img": "/assets/camisas/vil-1996-frente.jpg"
      },
      {
        "angulo": "Lateral direita",
        "img": "/assets/camisas/vil-1996-lat-dir.jpg"
      },
      {
        "angulo": "Costas",
        "img": "/assets/camisas/vil-1996-costas.jpg"
      },
      {
        "angulo": "Detalhe",
        "img": "/assets/camisas/vil-1996-detalhe.jpg"
      }
    ],
    "curadoria": {
      "contexto": "Em 1996, a campanha invicta da Série C deu ao Vila Nova um título nacional e acesso à Série B. A decisão contra o Botafogo-SP teve duas partidas, vencidas por 2 a 1 e 1 a 0. A memória da conquista articula a presença da torcida em Goiânia e a circulação do clube além das fronteiras estaduais. O título não deve ser apresentado como decidido integralmente no Serra Dourada: houve jogo de volta em Ribeirão Preto.",
      "culturaMaterial": "A referência colaborativa consultada atribui a camisa titular à Rhumell e registra um desenho gráfico, com vermelho, branco e laranja. Esses dados orientam a pesquisa, mas não autenticam um exemplar. Corte, gola, disposição de patrocinadores e técnica de impressão precisam ser comparados a fotografias de jogos de 1996; a composição do tecido só pode ser registrada com etiqueta ou documentação técnica.",
      "nota": "Proposta curatorial: tratar a invencibilidade como eixo narrativo, apresentando a camisa ao lado do percurso da competição. A peça ajuda a discutir memória de torcida e reconhecimento nacional fora dos grandes centros. A narrativa evita reduzir a história regional a um único resultado e distingue o modelo histórico de possíveis réplicas comerciais.",
      "imagens": {
        "obtencao": "Primeira opção: fotografar o mesmo exemplar, com autorização do proprietário e do fotógrafo. Segunda: consultar o clube e os veículos de lançamento para obter arquivos e condições de uso. Acervos abertos podem fornecer contexto urbano, mas não substituem prova visual da camisa específica.",
        "orientacao": "Usar fotografias datadas de 1996 e imagens de um exemplar com frente, verso e etiqueta. Uma estampa ou patrocinador presente em apenas parte da temporada não deve ser combinado com outra variante. O corte deve seguir a referência escolhida; não presumir que toda camisa dos anos 1990 tinha a mesma modelagem.",
        "promptBase": "Produza uma visualização museológica ilustrativa da MESMA camisa da referência autorizada anexada. Preserve rigorosamente desenho, corte, cores, escudo, gola e posicionamento de aplicações entre vistas. Fundo grafite uniforme #242726, luz difusa de estúdio, balanço de branco e escala constantes, câmera na altura do peito, perspectiva discreta, peça centralizada, sem pessoa, sem cenário, sem objetos extras. Não invente patrocinadores, números, estrelas, selos ou inscrições. Se um detalhe não estiver documentado, mantenha-o neutro e identifique a imagem como reconstrução interpretativa. Não crie aparência de fotografia de acervo autenticado.",
        "vistas": [
          {
            "nome": "Frente",
            "instrucao": "Vista frontal ortogonal, corpo inteiro da camisa, mangas e barra visíveis; preservar o enquadramento do arquivo mestre."
          },
          {
            "nome": "Lateral direita",
            "instrucao": "Rotação de 90° para a direita da mesma peça; manter volume, escala, posição vertical, luz e fundo do arquivo mestre."
          },
          {
            "nome": "Costas",
            "instrucao": "Vista posterior a 180°, mantendo a geometria da camisa. Só inserir numeração ou nome se estiverem comprovados na referência da versão catalogada."
          },
          {
            "nome": "Detalhe",
            "instrucao": "Recorte ampliado da área de gola e escudo da MESMA imagem mestre; manter textura, cores e proporções. Não regenerar emblemas ou letras livremente."
          }
        ],
        "legenda": "Vila Nova, modelo associado à campanha invicta da Série C de 1996. Reconstrução visual interpretativa baseada em referências identificadas; sem atribuição de uso em jogo ou autenticidade material.",
        "credito": "Para foto: autor, título/objeto, data, acervo, URL e licença ou autorização. Para IA: responsável pela composição, ferramenta e versão, data de criação, referências autorizadas e aviso de reconstrução interpretativa. Preencher os dados reais; não declarar “acervo original” sem procedência."
      },
      "verificadoEm": "08/12/2026"
    }
  },
  {
    "id": "vil-2018-75-anos",
    "titulo": "Vila Nova 2018 — A Camisa Dourada dos 75 Anos",
    "ano": 2018,
    "edicao": "Terceiro uniforme apresentado na celebração dos 75 anos",
    "comemorativa": true,
    "cores": "Dourado — cor documentada no lançamento",
    "fabricante": "A confirmar no exemplar comemorativo específico",
    "motivo": "A ficha adota o terceiro uniforme apresentado durante a festa dos 75 anos como recorte comemorativo. É necessário diferenciá-lo da camisa titular vermelha da mesma temporada. A relação com o aniversário é documentada pela ocasião do lançamento; a existência de um selo específico ou de uma tiragem limitada não deve ser presumida.",
    "relacionadas": [
      "vil-1996-serie-c-invicto",
      "vil-2020-tricamp-serie-c",
      "vil-2026-acesso-serie-a"
    ],
    "entidade": "Vila Nova",
    "cronologia": "Anos 2000+",
    "categoriaId": "clu-ams-vil",
    "tags": [
      "Vila Nova",
      "Clube",
      "Comemorativa",
      "Anos 2000"
    ],
    "historia": "Os 75 anos de uma instituição fundada em 29 de julho de 1943 foram celebrados em 2018. Na festa realizada em 30 de julho, o Vila Nova apresentou uma terceira camisa dourada. A notícia contemporânea situa o lançamento no encontro de dirigentes, convidados e torcedores: um momento em que vestuário esportivo e celebração institucional se aproximam.",
    "motivoCriacao": "A ficha adota o terceiro uniforme apresentado durante a festa dos 75 anos como recorte comemorativo. É necessário diferenciá-lo da camisa titular vermelha da mesma temporada. A relação com o aniversário é documentada pela ocasião do lançamento; a existência de um selo específico ou de uma tiragem limitada não deve ser presumida.",
    "material": "Composição das fibras e gramatura não verificadas; inspeção do exemplar pendente",
    "fontes": [
      {
        "titulo": "PEREIRA, Charlie. Vila Nova Futebol Clube apresenta uniforme dourado em festa dos 75 anos",
        "data": "31 jul. 2018",
        "url": "https://diariodegoias.com.br/vila-nova-futebol-clube-apresenta-uniforme-dourado-em-festa-dos-75-anos/112724/",
        "tipo": "Notícia contemporânea ao lançamento"
      },
      {
        "titulo": "ALVES, Matheus. 78 anos de raça e paixão",
        "data": "29 jul. 2021",
        "url": "https://www.vilanovafc.com.br/noticias/101-78-anos-de-raca-e-paixao",
        "tipo": "Memória institucional; fundação em 29/07/1943"
      }
    ],
    "angulos360": [
      {
        "angulo": "Frente",
        "img": "/assets/camisas/vil-2018-frente.jpg"
      },
      {
        "angulo": "Lateral direita",
        "img": "/assets/camisas/vil-2018-lat-dir.jpg"
      },
      {
        "angulo": "Costas",
        "img": "/assets/camisas/vil-2018-costas.jpg"
      },
      {
        "angulo": "Detalhe",
        "img": "/assets/camisas/vil-2018-detalhe.jpg"
      }
    ],
    "curadoria": {
      "contexto": "Os 75 anos de uma instituição fundada em 29 de julho de 1943 foram celebrados em 2018. Na festa realizada em 30 de julho, o Vila Nova apresentou uma terceira camisa dourada. A notícia contemporânea situa o lançamento no encontro de dirigentes, convidados e torcedores: um momento em que vestuário esportivo e celebração institucional se aproximam.",
      "culturaMaterial": "O dourado, confirmado na notícia de apresentação, substitui a predominância do vermelho neste recorte. Na interpretação curatorial, a cor sugere celebração e distinção. Gola, escudo, acabamentos, fabricante do exemplar e composição das fibras exigem referência visual e etiqueta: não serão descritos como retrô, bordados ou numerados sem documentação.",
      "nota": "Proposta curatorial: colocar esta peça ao lado de um uniforme regular para mostrar como o aniversário reorganiza a identidade visual de um clube. O contraste entre dourado e vermelho é um recurso expositivo para discutir celebração, pertencimento e consumo de memória. A leitura simbólica não comprova intenção declarada do designer.",
      "imagens": {
        "obtencao": "Primeira opção: fotografar o mesmo exemplar, com autorização do proprietário e do fotógrafo. Segunda: consultar o clube e os veículos de lançamento para obter arquivos e condições de uso. Acervos abertos podem fornecer contexto urbano, mas não substituem prova visual da camisa específica.",
        "orientacao": "Solicitar imagens da terceira camisa dourada apresentada na festa de 30/07/2018. Não gerar uma camisa vermelha genérica nem inserir um selo “75 anos” por conta própria. Detalhes não legíveis devem permanecer neutros e descritos como não confirmados.",
        "promptBase": "Produza uma visualização museológica ilustrativa da MESMA camisa da referência autorizada anexada. Preserve rigorosamente desenho, corte, cores, escudo, gola e posicionamento de aplicações entre vistas. Fundo grafite uniforme #242726, luz difusa de estúdio, balanço de branco e escala constantes, câmera na altura do peito, perspectiva discreta, peça centralizada, sem pessoa, sem cenário, sem objetos extras. Não invente patrocinadores, números, estrelas, selos ou inscrições. Se um detalhe não estiver documentado, mantenha-o neutro e identifique a imagem como reconstrução interpretativa. Não crie aparência de fotografia de acervo autenticado.",
        "vistas": [
          {
            "nome": "Frente",
            "instrucao": "Vista frontal ortogonal, corpo inteiro da camisa, mangas e barra visíveis; preservar o enquadramento do arquivo mestre."
          },
          {
            "nome": "Lateral direita",
            "instrucao": "Rotação de 90° para a direita da mesma peça; manter volume, escala, posição vertical, luz e fundo do arquivo mestre."
          },
          {
            "nome": "Costas",
            "instrucao": "Vista posterior a 180°, mantendo a geometria da camisa. Só inserir numeração ou nome se estiverem comprovados na referência da versão catalogada."
          },
          {
            "nome": "Detalhe",
            "instrucao": "Recorte ampliado da área de gola e escudo da MESMA imagem mestre; manter textura, cores e proporções. Não regenerar emblemas ou letras livremente."
          }
        ],
        "legenda": "Vila Nova, terceira camisa dourada apresentada na celebração dos 75 anos, em 2018. Reconstrução visual interpretativa; detalhes materiais e aplicações dependem de confirmação em exemplar ou registro autorizado.",
        "credito": "Para foto: autor, título/objeto, data, acervo, URL e licença ou autorização. Para IA: responsável pela composição, ferramenta e versão, data de criação, referências autorizadas e aviso de reconstrução interpretativa. Preencher os dados reais; não declarar “acervo original” sem procedência."
      },
      "verificadoEm": "08/12/2026"
    }
  },
  {
    "id": "vil-2020-tricamp-serie-c",
    "titulo": "Vila Nova 2020 — A Camisa do Tricampeonato da Série C",
    "ano": 2020,
    "edicao": "Edição regular de temporada — título de 2020 decidido em 2021",
    "comemorativa": false,
    "cores": "Vermelho e branco",
    "fabricante": "V43 — marca própria do clube",
    "motivo": "Uniforme regular de 2020, apresentado em janeiro daquele ano para as competições da temporada. O tricampeonato soma as conquistas de 1996, 2015 e 2020. Não se trata, por esse motivo, de camisa originalmente desenhada para celebrar uma taça que ainda seria conquistada. O catálogo mantém 2020 como temporada e 2021 como data da decisão.",
    "relacionadas": [
      "vil-1996-serie-c-invicto",
      "vil-2018-75-anos",
      "vil-2026-acesso-serie-a"
    ],
    "entidade": "Vila Nova",
    "cronologia": "Anos 2000+",
    "categoriaId": "clu-ams-vil",
    "tags": [
      "Vila Nova",
      "Clube",
      "Memória do futebol",
      "Anos 2000"
    ],
    "historia": "A edição de 2020 da Série C foi decidida em 30 de janeiro de 2021, durante a pandemia de Covid-19. O Vila Nova venceu o Remo por 5 a 1 na ida e 3 a 2 na volta, em Belém. A súmula reproduzida pela FGF registra portões fechados por causa da pandemia. O contraste entre conquista coletiva e ausência de público oferece um eixo para interpretar essa memória esportiva.",
    "motivoCriacao": "Uniforme regular de 2020, apresentado em janeiro daquele ano para as competições da temporada. O tricampeonato soma as conquistas de 1996, 2015 e 2020. Não se trata, por esse motivo, de camisa originalmente desenhada para celebrar uma taça que ainda seria conquistada. O catálogo mantém 2020 como temporada e 2021 como data da decisão.",
    "material": "Composição das fibras e gramatura não verificadas; inspeção do exemplar pendente",
    "fontes": [
      {
        "titulo": "FEDERAÇÃO GOIANA DE FUTEBOL. Vila Nova é campeão pela 3ª vez do Brasileiro da Série C",
        "data": "30 jan. 2021",
        "url": "https://www.fgf.esp.br/pt/noticias/view.php?q=22591",
        "tipo": "Registro federativo da decisão"
      },
      {
        "titulo": "BUZATO, Juliano. Camisas do Vila Nova FC 2020 V43",
        "data": "20 jan. 2020",
        "url": "https://mantosdofutebol.com.br/2020/01/camisas-vila-nova-fc-2020-v43/",
        "tipo": "Descrição especializada do lançamento"
      },
      {
        "titulo": "VILA NOVA FUTEBOL CLUBE. Títulos",
        "data": "s.d.",
        "url": "https://www.vilanovafc.com.br/titulos",
        "tipo": "Histórico oficial do clube"
      }
    ],
    "angulos360": [
      {
        "angulo": "Frente",
        "img": "/assets/camisas/vil-2020-frente.jpg"
      },
      {
        "angulo": "Lateral direita",
        "img": "/assets/camisas/vil-2020-lat-dir.jpg"
      },
      {
        "angulo": "Costas",
        "img": "/assets/camisas/vil-2020-costas.jpg"
      },
      {
        "angulo": "Detalhe",
        "img": "/assets/camisas/vil-2020-detalhe.jpg"
      }
    ],
    "curadoria": {
      "contexto": "A edição de 2020 da Série C foi decidida em 30 de janeiro de 2021, durante a pandemia de Covid-19. O Vila Nova venceu o Remo por 5 a 1 na ida e 3 a 2 na volta, em Belém. A súmula reproduzida pela FGF registra portões fechados por causa da pandemia. O contraste entre conquista coletiva e ausência de público oferece um eixo para interpretar essa memória esportiva.",
      "culturaMaterial": "O lançamento da V43 foi descrito com vermelho predominante, faixas diagonais texturizadas, gola redonda com segmentos brancos e punhos brancos. O uniforme também trazia um selo ligado a conquistas do basquete do clube, distinto da futura conquista da Série C. Fibra e gramatura não foram confirmadas por inspeção de um exemplar.",
      "nota": "Proposta curatorial: apresentar a camisa entre dois tempos — o calendário da competição e a data efetiva da final. A marca própria permite discutir produção de identidade; o contexto de portões fechados permite pensar formas de pertencimento mediadas à distância. A leitura mantém o título de 2020 independente de uma narrativa inevitável de acesso posterior.",
      "imagens": {
        "obtencao": "Primeira opção: fotografar o mesmo exemplar, com autorização do proprietário e do fotógrafo. Segunda: consultar o clube e os veículos de lançamento para obter arquivos e condições de uso. Acervos abertos podem fornecer contexto urbano, mas não substituem prova visual da camisa específica.",
        "orientacao": "Distinguir a camisa oficial da V43 de versões populares ou posteriores. Preservar apenas padrões confirmados na referência da variante escolhida. Se a referência permitir, ampliar a gola e o selo do basquete; não substituir esse selo por uma inscrição de tricampeão.",
        "promptBase": "Produza uma visualização museológica ilustrativa da MESMA camisa da referência autorizada anexada. Preserve rigorosamente desenho, corte, cores, escudo, gola e posicionamento de aplicações entre vistas. Fundo grafite uniforme #242726, luz difusa de estúdio, balanço de branco e escala constantes, câmera na altura do peito, perspectiva discreta, peça centralizada, sem pessoa, sem cenário, sem objetos extras. Não invente patrocinadores, números, estrelas, selos ou inscrições. Se um detalhe não estiver documentado, mantenha-o neutro e identifique a imagem como reconstrução interpretativa. Não crie aparência de fotografia de acervo autenticado.",
        "vistas": [
          {
            "nome": "Frente",
            "instrucao": "Vista frontal ortogonal, corpo inteiro da camisa, mangas e barra visíveis; preservar o enquadramento do arquivo mestre."
          },
          {
            "nome": "Lateral direita",
            "instrucao": "Rotação de 90° para a direita da mesma peça; manter volume, escala, posição vertical, luz e fundo do arquivo mestre."
          },
          {
            "nome": "Costas",
            "instrucao": "Vista posterior a 180°, mantendo a geometria da camisa. Só inserir numeração ou nome se estiverem comprovados na referência da versão catalogada."
          },
          {
            "nome": "Detalhe",
            "instrucao": "Recorte ampliado da área de gola e escudo da MESMA imagem mestre; manter textura, cores e proporções. Não regenerar emblemas ou letras livremente."
          }
        ],
        "legenda": "Vila Nova, uniforme da temporada 2020, associado ao terceiro título da Série C, decidido em janeiro de 2021. Reconstrução visual interpretativa para o acervo digital; não é fotografia de camisa usada em jogo.",
        "credito": "Para foto: autor, título/objeto, data, acervo, URL e licença ou autorização. Para IA: responsável pela composição, ferramenta e versão, data de criação, referências autorizadas e aviso de reconstrução interpretativa. Preencher os dados reais; não declarar “acervo original” sem procedência."
      },
      "verificadoEm": "08/12/2026"
    }
  }
]) {
 const i=window.ACERVO_BASE.camisas.findIndex(c=>c.id===ficha.id);
 if(i>=0)Object.assign(window.ACERVO_BASE.camisas[i],ficha);
 else window.ACERVO_BASE.camisas.push(ficha);
}

// Revisão editorial: títulos curtos e contextos históricos; motivo continua pesquisável.
const REVISAO_EDITORIAL = {
  "bra-1970-titular": {
    "entidade": "Brasil",
    "historia": "Em 1970, o Brasil conquistou seu terceiro título mundial no México. A seleção de Pelé e Jairzinho venceu a Itália por 4 a 1 na final. A camisa amarela com acabamentos verdes pertence ao repertório visual dessa campanha. Era um uniforme de competição; a associação ao tricampeonato se consolidou com os acontecimentos em campo.",
    "fontes": [
      {
        "titulo": "Folha de S.Paulo / Google Arts & Culture — Brasil tricampeão em 1970",
        "url": "https://artsandculture.google.com/story/1970-brazil-are-three-time-champions/TwVxrU8g2g1L0g?hl=en",
        "escopo": "Documenta a campanha, a recepção à seleção e a camisa de Pelé exposta no Museu do Futebol."
      }
    ]
  },
  "fla-1981-rubronegra": {
    "titulo": "Flamengo 1981 — A temporada da Libertadores",
    "historia": "Em 1981, o Flamengo conquistou a Libertadores e a Copa Intercontinental. Esta ficha trata do modelo titular rubro-negro da temporada, de listras horizontais. A vitória por 3 a 0 sobre o Liverpool, em Tóquio, foi disputada com o uniforme branco de mangas compridas. Os dois modelos não devem ser confundidos. O vermelho e o preto remetem à identidade do clube, mas não identificam sozinhos um exemplar usado em jogo.",
    "fontes": [
      {
        "titulo": "Museu Flamengo — Manto Sagrado",
        "url": "https://museuflamengo.com/manto-sagrado",
        "escopo": "Cronologia dos uniformes e das conquistas de 1981; distingue o manto de Tóquio dos demais modelos."
      },
      {
        "titulo": "Leo Burlá / UOL — A camisa do Flamengo na final de 1981",
        "url": "https://www.uol.com.br/esporte/futebol/ultimas-noticias/2019/12/13/camisa-mitica-do-fla-de-81-foi-feita-por-ex-mulher-de-presidente-do-clube.amp.htm",
        "escopo": "Documenta a final contra o Liverpool e o uso do uniforme branco de mangas compridas."
      }
    ]
  },
  "san-1962-branca": {
    "titulo": "Santos 1962 — O primeiro título intercontinental",
    "historia": "Em 1962, o Santos conquistou a Libertadores e seu primeiro título intercontinental. A decisão diante do Benfica teve dois jogos; em Lisboa, o clube brasileiro venceu por 5 a 2. O uniforme branco integra a memória dessa equipe. O segundo título intercontinental veio em 1963, e não em 1962.",
    "fontes": [
      {
        "titulo": "Santos FC — Santos, duas vezes campeão do mundo",
        "url": "https://www.santosfc.com.br/qr-code-12/",
        "escopo": "Distingue as conquistas de 1962, contra o Benfica, e de 1963, contra o Milan."
      }
    ]
  },
  "uru-1950-celeste": {
    "entidade": "Uruguai",
    "historia": "A camisa celeste do Uruguai é associada à conquista da Copa do Mundo de 1950, no Brasil. A vitória por 2 a 1 diante dos anfitriões, no Maracanã, tornou-se um marco da memória do futebol sul-americano. A origem específica da cor e os detalhes materiais do modelo ainda exigem documentação nesta ficha."
  },
  "arg-1986-titular": {
    "entidade": "Argentina",
    "historia": "A Argentina venceu a Copa de 1986, no México, liderada por Diego Maradona. Esta ficha descreve o uniforme titular de listras celestes e brancas. O modelo azul usado contra a Inglaterra pertence a outro registro. A importância histórica decorre da campanha; não há indicação de que o uniforme titular tenha sido lançado como edição comemorativa.",
    "fontes": [
      {
        "titulo": "FIFA — Campeões mundiais de 1982 a 2026",
        "url": "https://www.fifa.com/en/tournaments/mens/worldcup/articles/world-cup-champions-1982-2026-italy-argentina-germany-brazil-france-spain",
        "escopo": "Referência para as conquistas; não comprova fabricante, tecido ou autenticidade do uniforme."
      }
    ]
  },
  "fra-1998-titular": {
    "entidade": "França",
    "titulo": "França 1998 — O primeiro título, em casa",
    "historia": "A França sediou e venceu a Copa do Mundo de 1998, derrotando o Brasil por 3 a 0 na final. A camisa azul usada durante a campanha precede as versões com a estrela acrescentada após a conquista. O catálogo distingue o uniforme do torneio das reedições posteriores.",
    "fontes": [
      {
        "titulo": "FIFA — Campeões mundiais de 1982 a 2026",
        "url": "https://www.fifa.com/en/tournaments/mens/worldcup/articles/world-cup-champions-1982-2026-italy-argentina-germany-brazil-france-spain",
        "escopo": "Referência para as conquistas; não comprova fabricante, tecido ou autenticidade do uniforme."
      }
    ]
  },
  "bra-1994-titular": {
    "entidade": "Brasil",
    "historia": "O Brasil conquistou sua quarta Copa do Mundo em 1994, nos Estados Unidos. A camisa amarela desta ficha está associada à campanha que encerrou 24 anos sem títulos mundiais para a seleção. O ano identifica o modelo de competição, não uma reedição posterior.",
    "fontes": [
      {
        "titulo": "FIFA — Campeões mundiais de 1982 a 2026",
        "url": "https://www.fifa.com/en/tournaments/mens/worldcup/articles/world-cup-champions-1982-2026-italy-argentina-germany-brazil-france-spain",
        "escopo": "Referência para as conquistas; não comprova fabricante, tecido ou autenticidade do uniforme."
      }
    ]
  },
  "alemanha-1990": {
    "fontes": [
      {
        "titulo": "FIFA — Campeões mundiais de 1982 a 2026",
        "url": "https://www.fifa.com/en/tournaments/mens/worldcup/articles/world-cup-champions-1982-2026-italy-argentina-germany-brazil-france-spain",
        "escopo": "Referência para as conquistas; não comprova fabricante, tecido ou autenticidade do uniforme."
      }
    ],
    "procedencia": "Modelo histórico de referência; sem exemplar físico no projeto."
  },
  "barcelona-1999": {
    "temporada": "1999/2000",
    "descricao": "No ciclo do centenário, o Barcelona retomou a camisa dividida em azul e grená, evocando seus primeiros uniformes. Esta ficha adota a temporada 1999/2000. A memória anual do clube registra a peça com as datas 1899 e 1999. A retomada do desenho já aparecia na preparação da celebração, em 1998.",
    "fontes": [
      {
        "titulo": "FC Barcelona — The story of halved FC Barcelona jerseys",
        "url": "https://www.fcbarcelona.com/en/club/news/4058726/the-story-of-halved-fc-barcelona-jerseys",
        "escopo": "Explica a origem do desenho em metades e sua retomada em novembro de 1998."
      },
      {
        "titulo": "FC Barcelona — Memória 1999/2000, La samarreta del Centenari",
        "url": "https://www.fcbarcelona.com/fcbarcelona/document/2025/05/21/e10d4263-8b14-4ca3-b831-b71a8eeb3940/MEM_CLUB_1999_00_CAT.pdf#page=55",
        "escopo": "Registro institucional da camisa do centenário e de suas datas bordadas."
      }
    ]
  },
  "arsenal-2005": {
    "temporada": "2005/2006",
    "descricao": "O Arsenal adotou o grená na temporada 2005/2006 para marcar sua despedida de Highbury. O uniforme fez referência à memória do estádio antes da mudança de sede. A ficha o classifica como edição ligada a essa despedida; preço e condição comercial são apenas demonstrativos.",
    "fontes": [
      {
        "titulo": "Irish Examiner — Gunners mark Highbury farewell",
        "url": "https://www.irishexaminer.com/sport/soccer/arid-30200944.html",
        "escopo": "Notícia contemporânea sobre a camisa grená de 2005/2006 e a despedida de Highbury."
      }
    ]
  }
};
for (const c of [...window.ACERVO_BASE.camisas,...window.ACERVO_BASE.complementares]) {
 Object.assign(c,REVISAO_EDITORIAL[c.id]||{});
 c.subtitulo=({"bra-1958-titular": "O primeiro título mundial", "uru-1950-celeste": "A memória do Maracanazo", "rma-1960-pentacampeao": "Cinco conquistas europeias", "bra-1970-titular": "O tricampeonato no México", "hol-1974-laranja": "A linguagem do futebol total", "ale-1974-titular": "Campeã mundial em casa", "aja-1971-listrada": "O início de um ciclo europeu", "san-1962-branca": "O primeiro título intercontinental", "fla-1981-rubronegra": "A temporada da Libertadores", "arg-1986-titular": "As listras do bicampeonato", "boc-1981-azulouro": "A conquista do Metropolitano", "liv-1977-vermelha": "A primeira Copa dos Campeões", "mil-1989-titular": "O título europeu de Sacchi", "bra-1994-titular": "A campanha do tetra", "fra-1998-titular": "O primeiro título, em casa", "vil-1996-serie-c-invicto": "A campanha nacional invicta", "vil-2026-acesso-serie-a": "O acesso para a Série A de 2027", "vil-2018-75-anos": "O dourado dos 75 anos", "vil-2020-tricamp-serie-c": "O terceiro título da Série C", "alemanha-1990": "A geometria do tricampeonato", "barcelona-1999": "O centenário em duas cores", "arsenal-2005": "A despedida de Highbury"})[c.id]||c.titulo;
 const nome=({"bra-1958-titular": "Brasil", "hol-1974-laranja": "Países Baixos", "ale-1974-titular": "Alemanha Ocidental"})[c.id];
 if(nome){c.termosBusca=[c.entidade];c.entidade=nome;}
 c.temporada=c.temporada||({"rma-1960-pentacampeao": "1959/1960", "aja-1971-listrada": "1970/1971", "mil-1989-titular": "1988/1989", "liv-1977-vermelha": "1976/1977"})[c.id]||String(c.ano);
 c.lacunaFontes=(c.fontes||[]).length?'A documentação do modelo e a composição do tecido não substituem exame do exemplar.':'Referências históricas ainda não documentadas; descrição sujeita a revisão.';
}
// Informações relevantes passam ao contexto, sem novo bloco de motivo.
const CONTEXTOS_VILA = {
 'vil-1996-serie-c-invicto':'Em 1996, o Vila Nova foi campeão invicto da Série C e conquistou acesso à Série B. A decisão contra o Botafogo-SP teve dois jogos, vencidos por 2 a 1 e 1 a 0; a volta ocorreu em Ribeirão Preto. A camisa era um uniforme de competição, posteriormente associado ao título. Reedições retrô devem ser identificadas pelo próprio ano de fabricação.',
 'vil-2026-acesso-serie-a':'O Vila Nova conquistou em 2026 o acesso à Série A de 2027. A classificação foi assegurada nos playoffs da Série B, no OBA, em 27 de novembro. O modelo titular havia sido lançado em abril, antes da conquista. O ano de 2026 identifica a temporada; a associação ao acesso foi construída com o uso da camisa durante a campanha.',
 'vil-2018-75-anos':'O Vila Nova completou 75 anos em 2018, considerando sua fundação em 29 de julho de 1943. Na festa de 30 de julho, apresentou uma terceira camisa dourada. Esse é o recorte comemorativo adotado aqui, distinto do uniforme titular vermelho da temporada. O lançamento na celebração está documentado; selos e tiragens especiais dependem de confirmação.',
 'vil-2020-tricamp-serie-c':'O terceiro título da Série C do Vila Nova corresponde à temporada 2020, decidida em 30 de janeiro de 2021. O time venceu o Remo por 5 a 1 na ida e 3 a 2 na volta, em Belém. A decisão ocorreu com portões fechados por causa da pandemia. O uniforme regular foi apresentado antes do campeonato; seu selo ligado ao basquete não deve ser confundido com uma homenagem posterior ao tricampeonato.'
};
for(const c of window.ACERVO_BASE.camisas){if(c.curadoria){c.historia=CONTEXTOS_VILA[c.id];c.curadoria.contexto=c.historia;}}

// Referências contextuais verificadas na revisão editorial.
for(const [id,patch] of Object.entries({
  "bra-1958-titular": {
    "historia": "O Brasil conquistou sua primeira Copa do Mundo em 1958, na Suécia. Esta ficha trata do uniforme titular amarelo. A final vencida por 5 a 2 contra os anfitriões foi disputada com o modelo azul; por isso, uma foto da camisa da final não substitui a fotografia do modelo aqui cadastrado.",
    "fontes": [
      {
        "titulo": "FIFA — Brasil x Suécia, final de 1958",
        "url": "https://www.fifa.com/pt/tournaments/mens/worldcup/articles/brasil-suecia-final-copa-1958",
        "escopo": "Contexto do primeiro título e da decisão; não comprova a autenticidade de um exemplar amarelo."
      }
    ]
  },
  "uru-1950-celeste": {
    "fontes": [
      {
        "titulo": "FIFA — Uruguay’s stunning upset of Brazil",
        "url": "https://www.fifa.com/en/articles/uruguay-brazil-1950-maracanazo",
        "escopo": "Resultado e contexto do jogo decisivo do quadrangular de 1950."
      }
    ]
  },
  "rma-1960-pentacampeao": {
    "historia": "Na temporada 1959/1960, o Real Madrid conquistou sua quinta Copa dos Campeões da Europa consecutiva. A final em Glasgow terminou com vitória por 7 a 3 sobre o Eintracht Frankfurt. O uniforme branco integra a identidade do clube; detalhes de fabricação e variantes precisam ser confrontados com documentação do modelo.",
    "fontes": [
      {
        "titulo": "Real Madrid — Se cumplen 64 años de la quinta Copa de Europa",
        "url": "https://www.realmadrid.com/es-ES/noticias/club/actualidad/se-cumplen-64-anos-de-la-quinta-copa-de-europa-18-05-2024",
        "escopo": "Documenta a quinta conquista e a final de 18/05/1960."
      }
    ]
  },
  "aja-1971-listrada": {
    "historia": "Em 1971, o Ajax conquistou sua primeira Copa dos Campeões da Europa ao enfrentar o Panathinaikos na final. A faixa vermelha central sobre o branco é uma referência da identidade visual do clube. Esta ficha adota a temporada 1970/1971; a documentação de um exemplar e de suas variantes ainda precisa ser aprofundada.",
    "fontes": [
      {
        "titulo": "Ajax — Ajax 1971: the first European Cup",
        "url": "https://english.ajax.nl/articles/ajax-doc-ajax-1971-the-first-european-cup",
        "escopo": "Documentário oficial sobre a primeira conquista europeia."
      }
    ]
  },
  "boc-1981-azulouro": {
    "historia": "O Boca Juniors conquistou o Campeonato Metropolitano de 1981 com Diego Maradona no elenco. O azul com faixa amarela horizontal integra a identidade do clube e a memória dessa campanha. A descrição do uniforme não certifica data de fabricação, condição ou uso em jogo de um exemplar.",
    "fontes": [
      {
        "titulo": "Boca Juniors — Diego campeón",
        "url": "https://www.bocajuniors.com.ar/noticias/diego-campeon",
        "escopo": "Retrospectiva oficial sobre o título metropolitano de 1981."
      }
    ]
  },
  "liv-1977-vermelha": {
    "historia": "O Liverpool conquistou sua primeira Copa dos Campeões da Europa em 1977, em Roma, contra o Borussia Mönchengladbach. A camisa vermelha desta ficha remete à temporada 1976/1977. Camisas de outras competições do mesmo ano podem trazer bordados diferentes e não devem ser tratadas como exemplares idênticos.",
    "fontes": [
      {
        "titulo": "Liverpool FC — LFC buy Smith’s memorabilia",
        "url": "https://www.liverpoolfc.com/news/first-team/116465-lfc-buy-smith-s-memorabilia",
        "escopo": "Documenta a final de 1977 e a incorporação de objetos ao museu; não é licença de reprodução das fotos."
      }
    ]
  },
  "mil-1989-titular": {
    "historia": "Na temporada 1988/1989, o Milan venceu o Steaua Bucareste por 4 a 0 na final da Copa dos Campeões da Europa. O modelo rubro-negro listrado é aqui apresentado no contexto dessa campanha. A camisa de 1989/1990 deve ser diferenciada por seus detalhes e emblemas, mesmo quando a aparência geral é semelhante.",
    "fontes": [
      {
        "titulo": "UEFA — 1988/89: Stylish Milan return to the top",
        "url": "https://www.uefa.com/uefachampionsleague/news/0252-0cda61ca82aa-10643d9167f1-1000--1988-89-stylish-milan-return-to-the-top/",
        "escopo": "Documenta a conquista europeia de 1988/1989 e o resultado da final."
      }
    ]
  },
  "bra-1994-titular": {
    "fontes": [
      {
        "titulo": "Museu do Futebol — Deu Branco em 1994",
        "url": "https://museudofutebol.org.br/objeto/deu-branco-1994-branco/",
        "escopo": "Documenta um modelo de 1994 atribuído a Branco, com frente, verso e descrição material. As fotografias e os respectivos direitos são identificados junto ao visualizador."
      }
    ]
  }
})){const c=window.ACERVO_BASE.camisas.find(c=>c.id===id);if(c)Object.assign(c,patch);}

for(const [id,patch] of Object.entries({
  "hol-1974-laranja": {
    "historia": "Os Países Baixos chegaram à final da Copa de 1974 com uma equipe associada ao futebol total e à liderança de Johan Cruyff. O laranja tornou-se uma referência visual dessa seleção. A derrota por 2 a 1 para a Alemanha Ocidental na final não impediu que o uniforme permanecesse ligado à memória daquela campanha. Variantes individuais exigem identificação própria.",
    "fontes": [
      {
        "titulo": "FIFA — Cruyff, Neeskens e a final de 1974",
        "url": "https://www.fifa.com/en/tournaments/mens/worldcup/articles/johan-cruyff-neeskens-netherlands-penalty-goal-record-1974",
        "escopo": "Contextualiza o futebol total e a participação neerlandesa na final."
      }
    ]
  },
  "ale-1974-titular": {
    "historia": "A Alemanha Ocidental conquistou a Copa do Mundo de 1974 como anfitriã, vencendo os Países Baixos por 2 a 1 na final. A camisa branca com acabamentos pretos integra a memória da seleção daquele período. O registro mantém o nome histórico da equipe, anterior à reunificação alemã.",
    "fontes": [
      {
        "titulo": "DFB — Países Baixos 1 x 2 Alemanha Ocidental, final de 1974",
        "url": "https://datencenter.dfb.de/datencenter/weltmeisterschaft/1974-in-deutschland/finale/niederlande-deutschland-137046",
        "escopo": "Data, adversários e resultado da final. Não documenta composição têxtil."
      }
    ]
  }
})){Object.assign(window.ACERVO_BASE.camisas.find(c=>c.id===id),patch);}

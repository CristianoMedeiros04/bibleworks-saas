// Dados dos Períodos Bíblicos

export interface Topico {
  id: string;
  nome: string;
  descricao?: string;
}

export interface Periodo {
  id: string;
  nome: string;
  topicos: Topico[];
}

export const periodosBiblicos: Periodo[] = [
  {
    id: "pre-patriarcal",
    nome: "Período Pré-Patriarcal",
    topicos: [
      { id: "mundo-pre-patriarcal", nome: "Mundo bíblico pré-patriarcal" },
      { id: "dias-criacao", nome: "Dias da Criação (Gn 1:3-31; 2:1-3)" },
      { id: "geografia-cosmica", nome: "Geografia Cósmica Suméria" },
      { id: "narrativas-diluvianas", nome: "Comparativo das Narrativas Diluvianas" },
      { id: "tabua-nacoes", nome: "Tábua das Nações (Gn 10)" },
      { id: "torre-babel", nome: "Torre de Babel (Gn 11:1-9)" },
    ]
  },
  {
    id: "patriarcal",
    nome: "Período Patriarcal",
    topicos: [
      { id: "mesopotamia", nome: "Mesopotâmia" },
      { id: "epopeia-gilgamesh", nome: "Epopeia de Gilgamesh" },
      { id: "deuses-mesopotamia", nome: "Deuses da Mesopotâmia" },
      { id: "zigurates", nome: "Zigurates" },
      { id: "peregrinacao-patriarcas", nome: "Peregrinação dos Patriarcas" },
      { id: "altares-patriarcas", nome: "Altares dos Patriarcas" },
    ]
  },
  {
    id: "exodo",
    nome: "Êxodo do Egito",
    topicos: [
      { id: "imperio-egipcio-exodo", nome: "Império Egípcio" },
      { id: "deuses-egito", nome: "Deuses do Egito" },
      { id: "dez-pragas", nome: "Dez Pragas" },
      { id: "tribos-tabernaculo", nome: "Tribos ao Redor do Tabernáculo" },
      { id: "rota-exodo", nome: "Rota do Êxodo" },
      { id: "tabernaculo", nome: "Tabernáculo" },
      { id: "sacerdotes", nome: "Sacerdotes" },
      { id: "dez-mandamentos", nome: "Dez Mandamentos" },
      { id: "sacrificios-voluntarios", nome: "Sacrifícios Voluntários" },
      { id: "festas-antigas-recentes", nome: "Festas Antigas e Recentes" },
    ]
  },
  {
    id: "conquista",
    nome: "A Conquista",
    topicos: [
      { id: "canaa", nome: "Canaã" },
      { id: "rotas-comerciais", nome: "Rotas Comerciais de Canaã" },
      { id: "deuses-canaa", nome: "Deuses de Canaã" },
      { id: "entrada-canaa", nome: "Entrada em Canaã" },
      { id: "divisao-terra", nome: "Divisão da Terra Prometida" },
      { id: "carro-guerra", nome: "Carro de Guerra Cananeu" },
      { id: "ocupacao-tribos", nome: "Ocupação das Tribos" },
    ]
  },
  {
    id: "juizes",
    nome: "Juízes",
    topicos: [
      { id: "ciclo-conversao", nome: "Ciclo da Conversão" },
      { id: "atuacao-juizes", nome: "Atuação dos Juízes" },
      { id: "mudancas-seculos", nome: "Mudanças dos Séculos 13 e 12 a.C." },
      { id: "filisteus", nome: "Filisteus" },
      { id: "rotas-invasoes", nome: "Rotas das Invasões" },
      { id: "santuarios-tribos", nome: "Santuários das Tribos" },
      { id: "casa-israelita", nome: "Casa Israelita da Idade do Ferro" },
      { id: "estrato-berseba", nome: "Estrato Arqueológico Berseba VII" },
    ]
  },
  {
    id: "reino-unido",
    nome: "Reino Unido",
    topicos: [
      { id: "reino-saul", nome: "Reino de Saul" },
      { id: "monarquia-dualista", nome: "Monarquia Dualista" },
      { id: "reino-davi", nome: "Reino de Davi" },
      { id: "jerusalem-monarquica", nome: "Jerusalém na Era Monárquica" },
      { id: "instrumentos-musicais", nome: "Instrumentos Musicais" },
      { id: "templo-salomao", nome: "Templo de Salomão" },
    ]
  },
  {
    id: "reino-dividido",
    nome: "Reino Dividido",
    topicos: [
      { id: "capitais-israel-juda", nome: "Capitais de Israel e Judá" },
      { id: "armamentos-canaa", nome: "Armamentos de Canaã" },
      { id: "fortalezas-israel-juda", nome: "Fortalezas de Israel e Judá" },
      { id: "comparativo-reis", nome: "Comparativo dos Reis de Israel" },
      { id: "templos-israel-juda", nome: "Templos em Israel e Judá" },
      { id: "profetas-israel-juda", nome: "Profetas de Israel e Judá" },
      { id: "cronologia-reis-profetas", nome: "Cronologia dos Reis e Profetas" },
    ]
  },
  {
    id: "exilio-assirio",
    nome: "Exílio Assírio",
    topicos: [
      { id: "imperio-assiria", nome: "Império da Assíria" },
      { id: "lamassu", nome: "Lamassu" },
      { id: "juda-vassalagem", nome: "Judá sob Vassalagem Assíria" },
    ]
  },
  {
    id: "cativeiro-babilonico",
    nome: "Cativeiro Babilônico",
    topicos: [
      { id: "imperio-babilonia", nome: "Império da Babilônia" },
      { id: "porta-ishtar", nome: "Porta de Ishtar" },
    ]
  },
  {
    id: "diaspora",
    nome: "Diáspora dos Judaítas",
    topicos: [
      { id: "diaspora-judaitas", nome: "Diáspora dos Judaítas" },
      { id: "sistema-monetario", nome: "Surgimento do Sistema Monetário" },
      { id: "imperios-transicao", nome: "Impérios em Transição" },
      { id: "imperio-persia", nome: "Império da Pérsia" },
      { id: "tumulo-ciro", nome: "Túmulo de Ciro II" },
      { id: "capitel-susa", nome: "Capitel encontrado em Susã" },
      { id: "bracelete-oxo", nome: "Bracelete de Ouro encontrado em Oxo" },
      { id: "faravahar", nome: "Faravahar Insculpido em Persépolis" },
      { id: "exercito-persa", nome: "Exército Persa" },
      { id: "religiosidade-persa", nome: "Religiosidade Persa" },
      { id: "shaoshyant", nome: "Shaoshyant (salvador escatológico dos Zoroastristas)" },
    ]
  },
  {
    id: "retorno-exilio",
    nome: "Retorno do Exílio",
    topicos: [
      { id: "retornos-exilio", nome: "Os retornos registrados do Exílio" },
      { id: "moeda-prata", nome: "Moeda de Prata da Judeia (águia Imperial)" },
      { id: "segundo-templo", nome: "Segundo Templo de Jerusalém" },
      { id: "judeia-provincia", nome: "Judeia como Província Persa" },
    ]
  },
  {
    id: "helenistico",
    nome: "Período Helenístico",
    topicos: [
      { id: "grecia-classica", nome: "Grécia na Era Clássica" },
      { id: "fases-grecia", nome: "Fases Históricas da Grécia" },
      { id: "pantenon", nome: "Pantenon do séc. VI a.C." },
      { id: "busto-socrates", nome: "Busto de Sócrates" },
      { id: "deuses-grecia", nome: "Deuses da Grécia" },
      { id: "conquistas-alexandre", nome: "Conquistas de Alexandre" },
      { id: "moeda-tracia", nome: "Moeda da Trácia, cunhada por Lisímaco" },
      { id: "farol-alexandria", nome: "Farol de Alexandria" },
      { id: "busto-serapis", nome: "Busto de Serápis" },
      { id: "imperios-helenistas", nome: "Impérios dos Helenistas" },
    ]
  },
  {
    id: "macabeus",
    nome: "Período dos Macabeus",
    topicos: [
      { id: "reino-asmoneus", nome: "Reino dos Asmoneus" },
      { id: "lideres-macabeus", nome: "Líderes Macabeus e Reis Asmoneus" },
      { id: "judaismo-emergente", nome: "Elementos do Judaísmo Emergente" },
      { id: "grupos-asmoneus", nome: "Grupos Político-Religiosos no Tempo dos Asmoneus" },
    ]
  },
  {
    id: "vida-jesus",
    nome: "Vida de Jesus",
    topicos: [
      { id: "imperio-romano-fases", nome: "Império Romano 290 a.C x 201 a.C. x 44 a.C x 117 d.C." },
      { id: "busto-julio-cesar", nome: "Busto de Júlio César" },
      { id: "estatua-vestal", nome: "Estátua da Vestal Máxima (séc. II d.C.)" },
      { id: "denario", nome: "Denário" },
      { id: "estatua-augusto", nome: "Estátua de Augusto de Prima Porta (séc. I a.C.)" },
      { id: "roma-tempo-jesus", nome: "Roma no Tempo de Jesus" },
      { id: "panteao", nome: "Panteão" },
      { id: "estandarte-aguia", nome: "Estandarte da Águia" },
      { id: "genealogia-herodes", nome: "Genealogia de Herodes" },
      { id: "reino-herodes", nome: "Reino de Herodes" },
      { id: "procuradores-judeia", nome: "Procuradores da Judeia até 66 d.C." },
      { id: "divisao-romana", nome: "Divisão Romana da Judeia" },
      { id: "grupos-era-romana", nome: "Grupos Político-Religiosos na Era Romana" },
      { id: "jerusalem-dominio-romano", nome: "Jerusalém sob Domínio Romano" },
      { id: "templo-herodes", nome: "Templo de Herodes" },
      { id: "infancia-jesus", nome: "Infância de Jesus" },
      { id: "doze-discipulos", nome: "Doze Discípulos" },
      { id: "barcos-galileia", nome: "Barcos Típicos do Mar da Galileia" },
      { id: "casa-judaica", nome: "Casa Judaica do Séc. I" },
      { id: "candeia", nome: "Candeia (Lâmpada de Barro)" },
      { id: "cafarnaum-vida-jesus", nome: "Cafarnaum" },
      { id: "oliveira", nome: "Oliveira" },
      { id: "primeiro-ano-ministerio", nome: "1º Ano de Ministério" },
      { id: "segundo-ano-ministerio", nome: "2º Ano de Ministério" },
      { id: "terceiro-ano-ministerio", nome: "3º Ano de Ministério" },
      { id: "getsemani-vida-jesus", nome: "Getsêmani" },
      { id: "crucificacao-romana", nome: "Crucificação Romana" },
      { id: "julgamentos-jesus", nome: "Julgamentos de Jesus" },
      { id: "ultima-semana-jesus", nome: "Última Semana de Jesus" },
      { id: "aparicoes-jesus", nome: "Aparições de Jesus" },
      { id: "harmonia-evangelhos", nome: "Harmonia dos Evangelhos" },
    ]
  },
  {
    id: "igreja-primitiva",
    nome: "Igreja Primitiva",
    topicos: [
      { id: "cronologia-nt", nome: "Cronologia do Novo Testamento" },
      { id: "domus-romana", nome: "Domus Romana (Casa Horizontal)" },
      { id: "insula-romana", nome: "Insula Romana (Casa Vertical)" },
      { id: "navio-mercante", nome: "Navio Mercante do Tempo de Paulo" },
      { id: "busto-nero", nome: "Busto de Nero" },
      { id: "menora-arco-tito", nome: "Menorá Insculpido no Arco de Tito (82 d.C.)" },
      { id: "primeira-viagem-paulo", nome: "1ª Viagem de Paulo" },
      { id: "segunda-viagem-paulo", nome: "2ª Viagem de Paulo" },
      { id: "terceira-viagem-paulo", nome: "3ª Viagem de Paulo" },
      { id: "viagem-paulo-roma", nome: "Viagem de Paulo a Roma" },
      { id: "prisoes-romanas", nome: "Prisões Romanas" },
      { id: "guerras-judeus-roma", nome: "Guerras dos Judeus com Roma" },
      { id: "igrejas-apocalipse", nome: "Igrejas do Apocalipse" },
      { id: "expansao-igrejas", nome: "Expansão das Igrejas" },
      { id: "atuacao-apostolos", nome: "Atuação dos Apóstolos" },
      { id: "producao-literaria", nome: "Produção Literária Cristã" },
    ]
  },
];

export const getTotalTopicos = (): number => {
  return periodosBiblicos.reduce((total, periodo) => total + periodo.topicos.length, 0);
};

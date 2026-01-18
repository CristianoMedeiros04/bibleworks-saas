// Rotas Comerciais do Antigo Oriente Próximo
// Principais rotas de comércio que passavam por Canaã

export interface TradeRoute {
  id: string;
  name: string;
  nameHebrew?: string;
  nameEnglish: string;
  description: string;
  historicalNotes: string;
  color: string;
  dashArray?: string;
  coordinates: [number, number][]; // Array de pontos [lat, lng]
  biblicalReferences: BibleReference[];
  keyLocations: string[];
  goods: string[]; // Mercadorias transportadas
}

export interface BibleReference {
  reference: string;
  text: string;
}

// Rotas comerciais principais
export const tradeRoutes: TradeRoute[] = [
  // VIA MARIS - Rota Costeira
  {
    id: 'via-maris',
    name: 'Via Maris',
    nameHebrew: 'דֶּרֶךְ הַיָּם (Derekh HaYam)',
    nameEnglish: 'Way of the Sea',
    description: 'A principal rota comercial do mundo antigo, conectando o Egito à Mesopotâmia através da costa mediterrânea de Canaã.',
    historicalNotes: 'Usada desde o terceiro milênio a.C., esta rota era vital para o comércio internacional. Exércitos egípcios, assírios e babilônios marcharam por ela em suas campanhas militares.',
    color: '#1E90FF', // Azul Dodger
    coordinates: [
      // Egito (Delta do Nilo)
      [31.05, 32.30],
      // Pelusium
      [31.05, 32.55],
      // El-Arish
      [31.08, 33.80],
      // Gaza
      [31.50, 34.45],
      // Ashkelon
      [31.67, 34.55],
      // Ashdod
      [31.80, 34.62],
      // Jope (Jaffa)
      [32.05, 34.75],
      // Afeque
      [32.10, 34.92],
      // Megido
      [32.58, 35.18],
      // Vale de Jezreel
      [32.62, 35.30],
      // Hazor
      [33.02, 35.55],
      // Dan
      [33.25, 35.65],
      // Damasco
      [33.52, 36.30],
    ],
    biblicalReferences: [
      { reference: 'Isaías 9:1', text: 'Mas para a terra que estava angustiada não haverá escuridão... o caminho do mar, além do Jordão, Galileia dos gentios' },
      { reference: 'Mateus 4:15', text: 'Terra de Zebulom e terra de Naftali, caminho do mar, além do Jordão, Galileia dos gentios' },
      { reference: 'Êxodo 13:17', text: 'Deus não os levou pelo caminho da terra dos filisteus, que estava mais perto' },
    ],
    keyLocations: ['Gaza', 'Ashkelon', 'Jope', 'Megido', 'Hazor', 'Damasco'],
    goods: ['Especiarias', 'Tecidos', 'Metais', 'Cerâmica', 'Papiro', 'Incenso'],
  },
  
  // ESTRADA DO REI - Rota da Transjordânia
  {
    id: 'estrada-rei',
    name: 'Estrada do Rei',
    nameHebrew: 'דֶּרֶךְ הַמֶּלֶךְ (Derekh HaMelekh)',
    nameEnglish: "King's Highway",
    description: 'Antiga rota comercial que atravessava o planalto da Transjordânia, conectando o Golfo de Ácaba à Síria.',
    historicalNotes: 'Uma das rotas mais antigas do mundo, mencionada em Números 20:17. Os israelitas pediram permissão para usá-la durante o Êxodo.',
    color: '#8B4513', // Marrom Sela
    coordinates: [
      // Elate (Golfo de Ácaba)
      [29.55, 34.95],
      // Petra
      [30.33, 35.45],
      // Bozra
      [30.75, 35.60],
      // Queir-Haresete (Kir-Haresete)
      [31.18, 35.78],
      // Aroer
      [31.45, 35.82],
      // Hesbom
      [31.80, 35.80],
      // Rabá-Amom (Amã)
      [31.95, 35.93],
      // Ramote-Gileade
      [32.35, 35.95],
      // Astarote
      [32.75, 36.05],
      // Damasco
      [33.52, 36.30],
    ],
    biblicalReferences: [
      { reference: 'Números 20:17', text: 'Deixa-nos passar pela tua terra; não passaremos pelos campos nem pelas vinhas, nem beberemos água dos poços; iremos pela estrada real' },
      { reference: 'Números 21:22', text: 'Deixa-me passar pela tua terra; não nos desviaremos pelos campos nem pelas vinhas; não beberemos água dos poços; iremos pela estrada real' },
      { reference: 'Deuteronômio 2:27', text: 'Deixa-me passar pela tua terra; irei somente pelo caminho, sem me desviar nem para a direita nem para a esquerda' },
    ],
    keyLocations: ['Elate', 'Petra', 'Hesbom', 'Rabá-Amom', 'Damasco'],
    goods: ['Incenso', 'Mirra', 'Ouro', 'Especiarias da Arábia', 'Cobre'],
  },
  
  // ROTA DO INCENSO
  {
    id: 'rota-incenso',
    name: 'Rota do Incenso',
    nameHebrew: 'דֶּרֶךְ הַקְּטֹרֶת',
    nameEnglish: 'Incense Route',
    description: 'Rota comercial que transportava incenso e especiarias da Arábia do Sul através do Neguebe até o Mediterrâneo.',
    historicalNotes: 'Os nabateus controlavam esta rota lucrativa. Cidades como Petra e Avdat floresceram como entrepostos comerciais.',
    color: '#FFD700', // Dourado
    dashArray: '10, 5',
    coordinates: [
      // Arábia do Sul (Iêmen)
      [15.35, 44.20],
      // Marib
      [15.42, 45.35],
      // Najran
      [17.50, 44.13],
      // Medina
      [24.47, 39.60],
      // Hegra (Mada'in Saleh)
      [26.80, 37.95],
      // Petra
      [30.33, 35.45],
      // Avdat
      [30.80, 34.78],
      // Beersheba
      [31.25, 34.80],
      // Gaza
      [31.50, 34.45],
    ],
    biblicalReferences: [
      { reference: '1 Reis 10:2', text: 'E veio a Jerusalém com um grande séquito, com camelos carregados de especiarias, e muitíssimo ouro, e pedras preciosas' },
      { reference: 'Isaías 60:6', text: 'Todos virão de Sabá; trarão ouro e incenso, e publicarão os louvores do SENHOR' },
      { reference: 'Mateus 2:11', text: 'E, entrando na casa, acharam o menino com Maria sua mãe e, prostrando-se, o adoraram; e abrindo os seus tesouros, ofertaram-lhe dádivas: ouro, incenso e mirra' },
    ],
    keyLocations: ['Sabá', 'Petra', 'Avdat', 'Gaza'],
    goods: ['Incenso', 'Mirra', 'Especiarias', 'Pedras preciosas'],
  },
  
  // ROTA DE DAMASCO A JOPE
  {
    id: 'damasco-jope',
    name: 'Rota de Damasco a Jope',
    nameEnglish: 'Damascus to Joppa Route',
    description: 'Rota comercial que conectava Damasco ao porto de Jope, atravessando o Vale de Jezreel.',
    historicalNotes: 'Importante para o comércio marítimo, permitindo que mercadorias de Damasco fossem exportadas pelo Mediterrâneo.',
    color: '#32CD32', // Verde Lima
    dashArray: '5, 5',
    coordinates: [
      // Damasco
      [33.52, 36.30],
      // Lago Hulé
      [33.08, 35.60],
      // Cafarnaum
      [32.88, 35.58],
      // Nazaré
      [32.70, 35.30],
      // Vale de Jezreel
      [32.58, 35.18],
      // Cesareia
      [32.50, 34.90],
      // Jope (Jaffa)
      [32.05, 34.75],
    ],
    biblicalReferences: [
      { reference: 'Atos 9:3', text: 'E, indo no caminho, aconteceu que, chegando perto de Damasco, subitamente o cercou um resplendor de luz do céu' },
      { reference: 'Jonas 1:3', text: 'E Jonas se levantou para fugir de diante da face do SENHOR para Társis; e descendo a Jope, achou um navio' },
    ],
    keyLocations: ['Damasco', 'Cafarnaum', 'Nazaré', 'Cesareia', 'Jope'],
    goods: ['Tecidos de Damasco', 'Frutas secas', 'Vinho', 'Azeite'],
  },
  
  // ROTA DO EGITO A HEBROM
  {
    id: 'egito-hebrom',
    name: 'Rota do Egito a Hebrom',
    nameEnglish: 'Egypt to Hebron Route',
    description: 'Rota que conectava o Egito às cidades das montanhas de Judá, passando pelo Neguebe.',
    historicalNotes: 'Usada pelos patriarcas Abraão, Isaque e Jacó em suas viagens entre Canaã e o Egito.',
    color: '#FF6347', // Tomate
    dashArray: '8, 4',
    coordinates: [
      // Egito (Gósen)
      [30.85, 31.95],
      // Sucote
      [30.55, 32.30],
      // Cades-Barneia
      [30.65, 34.40],
      // Beersheba
      [31.25, 34.80],
      // Hebrom
      [31.53, 35.10],
      // Belém
      [31.70, 35.20],
      // Jerusalém
      [31.78, 35.23],
    ],
    biblicalReferences: [
      { reference: 'Gênesis 12:10', text: 'E havia fome naquela terra; e desceu Abrão ao Egito, para peregrinar ali' },
      { reference: 'Gênesis 46:1', text: 'E partiu Israel com tudo quanto tinha, e veio a Berseba, e ofereceu sacrifícios ao Deus de seu pai Isaque' },
      { reference: 'Mateus 2:14', text: 'E, levantando-se ele, tomou o menino e sua mãe, de noite, e foi para o Egito' },
    ],
    keyLocations: ['Gósen', 'Cades-Barneia', 'Beersheba', 'Hebrom', 'Jerusalém'],
    goods: ['Grãos', 'Linho', 'Papiro', 'Cerâmica egípcia'],
  },
];

// Função auxiliar para obter rota por ID
export function getRouteById(routeId: string): TradeRoute | undefined {
  return tradeRoutes.find(r => r.id === routeId);
}

// Cores das rotas para legenda
export const routeColors = {
  'via-maris': { name: 'Via Maris', color: '#1E90FF' },
  'estrada-rei': { name: 'Estrada do Rei', color: '#8B4513' },
  'rota-incenso': { name: 'Rota do Incenso', color: '#FFD700' },
  'damasco-jope': { name: 'Damasco-Jope', color: '#32CD32' },
  'egito-hebrom': { name: 'Egito-Hebrom', color: '#FF6347' },
};

// Rotas Bíblicas - Dados do UBS MARBLE Project (CC-BY-SA 4.0)
// Fonte: https://github.com/ubsicap/ubs-open-license/tree/main/ubs-bible-routes

export interface RotaBiblica {
  id: string;
  nome: string;
  nomeEn: string;
  categoria: string;
  cor: string;
  descricao: string;
  referencia: string;
  periodo: string;
  coordenadas: [number, number][]; // [lng, lat]
}

export interface CategoriaRota {
  id: string;
  nome: string;
  cor: string;
  rotas: RotaBiblica[];
}

// Rotas do Êxodo
const rotaExodo1: [number, number][] = [
  [31.92745679, 30.824373589], [31.95492261, 30.790167723], [31.981015139, 30.757129818],
  [32.011227542, 30.706370957], [32.04967969, 30.659129422], [32.074398929, 30.618955953],
  [32.108731204, 30.574036458], [32.132077151, 30.549203595], [32.151303225, 30.571671697],
  [32.18426221, 30.603591101], [32.207608157, 30.62959173], [32.226834231, 30.653222606],
  [32.243313723, 30.631955078], [32.268032962, 30.605955083], [32.280392581, 30.620137764],
  [32.311978274, 30.659129422], [32.2927522, 30.686296129], [32.254300052, 30.699286201],
  [32.202114993, 30.71581649], [32.171902591, 30.729983055], [32.148556643, 30.768930372],
  [32.14443677, 30.803143795], [32.15816968, 30.850314742], [32.1705293, 30.890391819],
  [32.199368411, 30.904532667], [32.229580813, 30.910424071], [32.277645999, 30.906889272],
  [32.30648511, 30.902176004], [32.353177005, 30.883320611], [32.354550296, 30.853851629],
  [32.358670169, 30.820835616], [32.364163333, 30.778369773], [32.372403082, 30.75358937],
  [32.38338941, 30.721719479], [32.377896246, 30.672123148], [32.372403082, 30.609500948],
  [32.379269537, 30.56339458], [32.380642828, 30.517266292], [32.362790045, 30.475850463],
  [32.387509283, 30.436785109], [32.413601812, 30.392965944], [32.431454596, 30.353867395],
  [32.471280035, 30.333719617], [32.51797193, 30.31001104], [32.566037115, 30.287482578],
  [32.585263189, 30.257831982], [32.604489264, 30.226985864], [32.601742682, 30.205625189],
  [32.600369388, 30.165264598], [32.604489261, 30.099940412], [32.615475589, 30.07142177],
  [32.6292085, 30.052404775], [32.626461918, 30.025061445], [32.618222172, 29.989384896],
  [32.614102298, 29.933465854], [32.623715336, 29.896565871], [32.659420902, 29.85965222],
  [32.673153812, 29.82272491], [32.688260013, 29.771480565], [32.703366214, 29.721402626],
  [32.71023267, 29.692775435], [32.708859377, 29.670106455], [32.708859377, 29.612814695],
  [32.717099123, 29.590127705], [32.744564943, 29.567435612], [32.7665376, 29.539959413],
  [32.769284182, 29.498133476], [32.776150637, 29.45629026], [32.803616457, 29.42519555],
  [32.836575441, 29.394091318], [32.843441896, 29.354599169], [32.853054934, 29.319881303],
  [32.876400881, 29.287547148], [32.897000246, 29.263589321], [32.936825685, 29.230038931],
  [32.958798342, 29.243220753], [32.968411379, 29.246815501], [32.999997072, 29.240824184],
  [33.006863527, 29.220451085], [33.034329348, 29.186886558], [33.061795168, 29.170100174],
  [33.082394533, 29.159307477], [33.108487062, 29.160506721], [33.120846682, 29.136519169],
  [33.130459706, 29.119724552], [33.146939198, 29.095727483], [33.177151601, 29.04891711],
  [33.211483876, 28.996079895], [33.222470204, 28.95883745], [33.233456532, 28.916773423],
  [33.252682606, 28.881907443], [33.285641591, 28.841015178], [33.321347157, 28.818156615],
  [33.354306142, 28.804920415], [33.403744618, 28.801310251], [33.443570058, 28.808530455],
  [33.476529042, 28.803717041], [33.512234608, 28.786868343], [33.538327138, 28.770016922],
  [33.556179921, 28.745938743], [33.569912831, 28.725467925], [33.601498524, 28.721855011],
  [33.612484853, 28.711015522], [33.638577382, 28.706197611], [33.682522694, 28.701379477],
  [33.714108388, 28.685719012], [33.723721425, 28.668851276], [33.742947499, 28.65921135],
  [33.784146229, 28.65680123], [33.834957997, 28.65680123], [33.858303944, 28.653185946],
  [33.887143056, 28.639928839], [33.911862294, 28.606175917], [33.932461659, 28.571206098],
  [33.944821278, 28.548288532]
];

// 2ª Viagem Missionária de Paulo (parcial - início)
const rotaPaulo2: [number, number][] = [
  [36.16, 36.20], // Antioquia da Síria
  [35.50, 36.90], // Tarso
  [32.86, 37.87], // Derbe
  [32.35, 37.83], // Listra
  [31.20, 38.27], // Icônio
  [30.39, 38.92], // Antioquia da Pisídia
  [29.98, 39.46], // Trôade
  [24.94, 40.94], // Filipos
  [22.95, 40.64], // Tessalônica
  [22.35, 40.07], // Bereia
  [23.73, 37.98], // Atenas
  [22.94, 37.94], // Corinto
  [26.91, 37.95], // Éfeso
  [34.77, 32.07], // Cesareia
  [35.21, 31.78], // Jerusalém
  [36.16, 36.20], // Antioquia da Síria (retorno)
];

// 3ª Viagem Missionária de Paulo (parcial)
const rotaPaulo3: [number, number][] = [
  [36.16, 36.20], // Antioquia da Síria
  [35.50, 36.90], // Tarso
  [32.86, 37.87], // Derbe
  [32.35, 37.83], // Listra
  [31.20, 38.27], // Icônio
  [30.39, 38.92], // Antioquia da Pisídia
  [26.91, 37.95], // Éfeso (3 anos)
  [29.98, 39.46], // Trôade
  [24.94, 40.94], // Filipos
  [22.95, 40.64], // Tessalônica
  [22.94, 37.94], // Corinto
  [26.91, 37.95], // Éfeso
  [36.80, 36.50], // Mileto
  [27.85, 36.90], // Cos
  [28.22, 36.44], // Rodes
  [32.42, 34.67], // Pátara
  [33.04, 34.68], // Tiro
  [35.06, 32.82], // Ptolemaida
  [34.77, 32.07], // Cesareia
  [35.21, 31.78], // Jerusalém
];

// Viagem de Paulo a Roma
const rotaPauloRoma: [number, number][] = [
  [34.77, 32.07], // Cesareia
  [33.37, 35.19], // Sidom
  [34.56, 35.85], // Mirra
  [24.08, 34.92], // Bons Portos (Creta)
  [14.51, 35.90], // Malta
  [15.29, 37.07], // Siracusa
  [15.65, 38.11], // Régio
  [14.25, 40.82], // Putéoli
  [12.49, 41.90], // Roma
];

// Viagem de Abraão (Ur → Harã → Canaã)
const rotaAbraao: [number, number][] = [
  [46.10, 30.96], // Ur dos Caldeus
  [44.42, 31.99], // Babilônia
  [43.15, 33.31], // Bagdá (região)
  [39.01, 36.35], // Harã
  [35.88, 33.51], // Damasco
  [35.27, 32.70], // Siquém
  [35.21, 31.78], // Jerusalém
  [34.84, 31.25], // Hebrom
  [34.45, 31.25], // Berseba
];

// Fuga para o Egito (José, Maria e Jesus)
const rotaFugaEgito: [number, number][] = [
  [35.20, 31.70], // Belém
  [34.45, 31.25], // Berseba
  [34.08, 30.85], // Deserto do Neguebe
  [32.55, 30.06], // Deserto do Sinai
  [31.23, 30.04], // Cairo/Heliópolis
];

// Conquista de Canaã (Josué)
const rotaConquistaCanaaa: [number, number][] = [
  [35.55, 31.87], // Gilgal (acampamento base)
  [35.45, 31.87], // Jericó
  [35.25, 31.92], // Ai
  [35.18, 31.85], // Gibeão
  [35.21, 31.78], // Jerusalém (região)
  [34.90, 31.55], // Laquis
  [34.58, 31.62], // Eglom
  [34.84, 31.25], // Hebrom
  [34.85, 31.42], // Debir
  [35.50, 32.93], // Hazor (norte)
];

// Deportação para Babilônia
const rotaDeportacao: [number, number][] = [
  [35.21, 31.78], // Jerusalém
  [35.50, 32.70], // Siquém
  [35.88, 33.51], // Damasco
  [36.16, 36.20], // Alepo (região)
  [39.01, 36.35], // Harã
  [43.15, 33.31], // Região do Eufrates
  [44.42, 32.54], // Babilônia
];

// Retorno do Exílio (Esdras/Neemias)
const rotaRetornoExilio: [number, number][] = [
  [44.42, 32.54], // Babilônia
  [43.15, 33.31], // Região do Eufrates
  [39.01, 36.35], // Harã
  [36.16, 36.20], // Alepo (região)
  [35.88, 33.51], // Damasco
  [35.50, 32.70], // Siquém
  [35.21, 31.78], // Jerusalém
];

// Viagem de Jacó (Canaã → Harã → Canaã → Egito)
const rotaJaco: [number, number][] = [
  [34.45, 31.25], // Berseba
  [35.27, 32.70], // Siquém
  [35.88, 33.51], // Damasco
  [39.01, 36.35], // Harã (20 anos com Labão)
  [35.88, 33.51], // Damasco (retorno)
  [35.56, 32.28], // Peniel
  [35.27, 32.70], // Siquém
  [35.20, 31.70], // Belém
  [34.84, 31.25], // Hebrom
  [31.23, 30.04], // Egito (Gósen)
];

// Ministério de Jesus na Galileia
const rotaMinisterioGalileia: [number, number][] = [
  [35.30, 32.70], // Nazaré
  [35.51, 32.88], // Caná
  [35.53, 32.88], // Cafarnaum
  [35.57, 32.83], // Betsaida
  [35.64, 32.79], // Corazim
  [35.53, 32.88], // Cafarnaum
  [35.51, 32.71], // Tibérias
  [35.38, 32.63], // Monte Tabor
  [35.49, 32.46], // Naim
  [35.30, 32.70], // Nazaré
];

export const rotasBiblicas: CategoriaRota[] = [
  {
    id: 'exodo',
    nome: 'Êxodo e Conquista',
    cor: '#dc2626', // vermelho
    rotas: [
      {
        id: 'exodo-rota1',
        nome: 'Rota do Êxodo (Parte 1)',
        nomeEn: 'Exodus Route Part 1',
        categoria: 'exodo',
        cor: '#dc2626',
        descricao: 'A saída do Egito, partindo de Ramsés, passando pelo Mar Vermelho até o Monte Sinai. Esta rota representa a libertação do povo de Israel da escravidão no Egito.',
        referencia: 'Êxodo 12-19',
        periodo: '1446 a.C. (ou 1290 a.C.)',
        coordenadas: rotaExodo1
      }
    ]
  },
  {
    id: 'patriarcas',
    nome: 'Patriarcas',
    cor: '#ca8a04', // amarelo escuro
    rotas: [
      {
        id: 'abraao-ur-canaa',
        nome: 'Viagem de Abraão',
        nomeEn: "Abraham's Journey",
        categoria: 'patriarcas',
        cor: '#ca8a04',
        descricao: 'A jornada de Abraão desde Ur dos Caldeus, passando por Harã, até a Terra Prometida em Canaã. Uma viagem de aproximadamente 1.500 km que marcou o início da história do povo de Israel.',
        referencia: 'Gênesis 11:31-12:9',
        periodo: '2091 a.C.',
        coordenadas: rotaAbraao
      },
      {
        id: 'jaco-viagem',
        nome: 'Viagem de Jacó',
        nomeEn: "Jacob's Journey",
        categoria: 'patriarcas',
        cor: '#d97706', // laranja
        descricao: 'A jornada de Jacó de Canaã para Harã (fugindo de Esaú), onde viveu 20 anos com Labão. Depois retornou a Canaã e finalmente desceu ao Egito para encontrar José.',
        referencia: 'Gênesis 28-46',
        periodo: '1929-1859 a.C.',
        coordenadas: rotaJaco
      }
    ]
  },
  {
    id: 'viagens-paulo',
    nome: 'Viagens Missionárias de Paulo',
    cor: '#2563eb', // azul
    rotas: [
      {
        id: 'paulo-2a-viagem',
        nome: '2ª Viagem Missionária',
        nomeEn: "Paul's Second Missionary Journey",
        categoria: 'viagens-paulo',
        cor: '#2563eb',
        descricao: 'Segunda viagem missionária de Paulo (49-52 d.C.), partindo de Antioquia, passando pela Ásia Menor, Macedônia e Grécia. Nesta viagem Paulo fundou as igrejas de Filipos, Tessalônica e Corinto.',
        referencia: 'Atos 15:36-18:22',
        periodo: '49-52 d.C.',
        coordenadas: rotaPaulo2
      },
      {
        id: 'paulo-3a-viagem',
        nome: '3ª Viagem Missionária',
        nomeEn: "Paul's Third Missionary Journey",
        categoria: 'viagens-paulo',
        cor: '#7c3aed', // roxo
        descricao: 'Terceira viagem missionária de Paulo (53-57 d.C.), com foco em Éfeso onde permaneceu por 3 anos. Visitou as igrejas da Macedônia e Grécia antes de retornar a Jerusalém.',
        referencia: 'Atos 18:23-21:17',
        periodo: '53-57 d.C.',
        coordenadas: rotaPaulo3
      },
      {
        id: 'paulo-roma',
        nome: 'Viagem a Roma',
        nomeEn: "Paul's Voyage to Rome",
        categoria: 'viagens-paulo',
        cor: '#059669', // verde
        descricao: 'A viagem de Paulo como prisioneiro de Cesareia até Roma (59-60 d.C.). Incluiu um naufrágio em Malta antes de chegar à capital do Império Romano.',
        referencia: 'Atos 27-28',
        periodo: '59-60 d.C.',
        coordenadas: rotaPauloRoma
      }
    ]
  },
  {
    id: 'vida-jesus',
    nome: 'Vida de Jesus',
    cor: '#0891b2', // ciano
    rotas: [
      {
        id: 'fuga-egito',
        nome: 'Fuga para o Egito',
        nomeEn: 'Flight to Egypt',
        categoria: 'vida-jesus',
        cor: '#0891b2',
        descricao: 'A fuga de José, Maria e o menino Jesus para o Egito, escapando da perseguição de Herodes. Permaneceram no Egito até a morte de Herodes.',
        referencia: 'Mateus 2:13-23',
        periodo: '4 a.C.',
        coordenadas: rotaFugaEgito
      },
      {
        id: 'ministerio-galileia',
        nome: 'Ministério na Galileia',
        nomeEn: 'Ministry in Galilee',
        categoria: 'vida-jesus',
        cor: '#06b6d4', // ciano claro
        descricao: 'O ministério de Jesus na região da Galileia, incluindo Cafarnaum (sua base), Caná, Betsaida, Corazim, Tibérias e Nazaré. A maior parte de seus milagres e ensinamentos ocorreu nesta região.',
        referencia: 'Mateus 4:12-18:35; Marcos 1-9; Lucas 4-9',
        periodo: '27-30 d.C.',
        coordenadas: rotaMinisterioGalileia
      }
    ]
  },
  {
    id: 'conquista',
    nome: 'Conquista de Canaã',
    cor: '#dc2626', // vermelho
    rotas: [
      {
        id: 'conquista-josue',
        nome: 'Conquista de Josué',
        nomeEn: "Joshua's Conquest",
        categoria: 'conquista',
        cor: '#b91c1c',
        descricao: 'A conquista da Terra Prometida sob a liderança de Josué. Começou com a travessia do Jordão, a queda de Jericó, e continuou com campanhas no sul e norte de Canaã.',
        referencia: 'Josué 1-12',
        periodo: '1406-1399 a.C.',
        coordenadas: rotaConquistaCanaaa
      }
    ]
  },
  {
    id: 'exilio',
    nome: 'Exílio e Retorno',
    cor: '#7c3aed', // roxo
    rotas: [
      {
        id: 'deportacao-babilonia',
        nome: 'Deportação para Babilônia',
        nomeEn: 'Deportation to Babylon',
        categoria: 'exilio',
        cor: '#7c3aed',
        descricao: 'A deportação do povo de Judá para a Babilônia após a destruição de Jerusalém por Nabucodonosor. O exílio durou 70 anos conforme profetizado por Jeremias.',
        referencia: '2 Reis 24-25; Jeremias 52',
        periodo: '586 a.C.',
        coordenadas: rotaDeportacao
      },
      {
        id: 'retorno-exilio',
        nome: 'Retorno do Exílio',
        nomeEn: 'Return from Exile',
        categoria: 'exilio',
        cor: '#a855f7', // roxo claro
        descricao: 'O retorno dos judeus da Babilônia para Jerusalém após o decreto de Ciro, rei da Pérsia. Liderado por Zorobabel, Esdras e Neemias em diferentes ondas.',
        referencia: 'Esdras 1-10; Neemias 1-13',
        periodo: '538-432 a.C.',
        coordenadas: rotaRetornoExilio
      }
    ]
  }
];

// Função para obter todas as rotas em formato plano
export function getTodasRotas(): RotaBiblica[] {
  return rotasBiblicas.flatMap(cat => cat.rotas);
}

// Função para obter rota por ID
export function getRotaPorId(id: string): RotaBiblica | undefined {
  return getTodasRotas().find(r => r.id === id);
}

// Função para obter categoria por ID
export function getCategoriaPorId(id: string): CategoriaRota | undefined {
  return rotasBiblicas.find(c => c.id === id);
}

// Total de rotas
export const totalRotas = getTodasRotas().length;

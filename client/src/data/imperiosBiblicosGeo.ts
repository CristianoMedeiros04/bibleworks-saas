// Polígonos dos Impérios Bíblicos para o Mapa Interativo
// Coordenadas refinadas baseadas em mapas históricos e arqueológicos

export interface ImperioGeo {
  id: string;
  nome: string;
  nomeEn: string;
  cor: string;
  corFill: string;
  periodo: string;
  anoInicio: number; // Ano negativo = a.C., positivo = d.C.
  anoFim: number;
  descricao: string;
  referencia: string;
  coordenadas: [number, number][]; // [lng, lat] - polígono fechado
}

export interface CategoriaImperio {
  id: string;
  nome: string;
  cor: string;
  imperios: ImperioGeo[];
}

// ============================================
// REINOS DE ISRAEL
// ============================================

// Reino Unido de Israel (Saul, Davi, Salomão) - Coordenadas refinadas
const reinoIsraelUnido: [number, number][] = [
  [34.92, 29.55], // Eilat/Ezion-Geber
  [35.05, 30.00], // Neguebe oriental
  [34.85, 30.60], // Cades-Barneia
  [34.45, 31.25], // Berseba
  [34.55, 31.50], // Gerar
  [34.45, 31.75], // Gaza (fronteira)
  [34.75, 32.05], // Jope
  [34.90, 32.45], // Apolônia
  [35.05, 32.70], // Dor
  [35.18, 32.85], // Megido
  [35.30, 33.05], // Hazor
  [35.57, 33.25], // Dan
  [35.85, 33.50], // Monte Hermom
  [36.30, 33.30], // Damasco (região de influência)
  [36.10, 32.80], // Basã
  [35.95, 32.30], // Ramote-Gileade
  [35.85, 31.90], // Rabá dos Amonitas
  [35.75, 31.50], // Hesbom
  [35.55, 31.10], // Aroer
  [35.45, 30.70], // Moabe (norte)
  [35.25, 30.30], // Edom (norte)
  [34.92, 29.55], // Fechando polígono
];

// Reino de Israel (Norte) - após divisão - Coordenadas refinadas
const reinoIsraelNorte: [number, number][] = [
  [34.85, 32.10], // Jope (norte)
  [34.95, 32.40], // Apolônia
  [35.05, 32.70], // Dor
  [35.18, 32.85], // Megido
  [35.30, 33.05], // Hazor
  [35.57, 33.25], // Dan
  [35.75, 33.10], // Fronteira nordeste
  [35.85, 32.60], // Golan
  [35.80, 32.30], // Ramote-Gileade
  [35.65, 32.00], // Jaboque (rio)
  [35.45, 32.05], // Siquém
  [35.25, 32.00], // Betel (fronteira sul)
  [35.05, 32.00], // Fronteira sudoeste
  [34.85, 32.10], // Fechando polígono
];

// Reino de Judá (Sul) - após divisão - Coordenadas refinadas
const reinoJuda: [number, number][] = [
  [34.55, 31.50], // Gerar
  [34.45, 31.25], // Berseba
  [34.70, 30.95], // Arade
  [35.05, 31.00], // Mar Morto (sul)
  [35.40, 31.30], // Ein-Gedi
  [35.50, 31.75], // Jerusalém (leste)
  [35.25, 32.00], // Betel (fronteira norte)
  [35.05, 32.00], // Gibeom
  [34.85, 31.85], // Emaús
  [34.65, 31.65], // Azeca
  [34.55, 31.50], // Fechando polígono
];

// ============================================
// REINOS VIZINHOS DE ISRAEL
// ============================================

// Reino de Moabe - Coordenadas precisas
const reinoMoabe: [number, number][] = [
  [35.50, 31.75], // Fronteira norte (Arnon)
  [35.75, 31.60], // Dibom
  [35.85, 31.30], // Aroer
  [35.80, 31.00], // Kir-Haresete
  [35.55, 30.70], // Fronteira sul
  [35.45, 30.90], // Mar Morto (leste)
  [35.50, 31.30], // Mar Morto (nordeste)
  [35.50, 31.75], // Fechando polígono
];

// Reino de Edom - Coordenadas precisas
const reinoEdom: [number, number][] = [
  [35.00, 30.70], // Fronteira norte
  [35.55, 30.70], // Moabe (fronteira)
  [35.45, 30.30], // Bozra
  [35.30, 30.00], // Sela/Petra
  [35.00, 29.70], // Fronteira sul
  [34.92, 29.55], // Eilat
  [34.75, 29.80], // Fronteira oeste
  [34.85, 30.30], // Neguebe
  [35.00, 30.70], // Fechando polígono
];

// Reino de Amon - Coordenadas precisas
const reinoAmon: [number, number][] = [
  [35.65, 32.00], // Fronteira norte (Jaboque)
  [36.00, 32.00], // Fronteira nordeste
  [36.10, 31.70], // Deserto oriental
  [35.95, 31.40], // Fronteira sul
  [35.75, 31.50], // Hesbom (fronteira)
  [35.85, 31.90], // Rabá (Amã)
  [35.65, 32.00], // Fechando polígono
];

// Território dos Filisteus - Coordenadas precisas
const territorioFilisteus: [number, number][] = [
  [34.25, 31.70], // Fronteira norte
  [34.55, 31.75], // Ecrom
  [34.60, 31.60], // Gate
  [34.55, 31.50], // Gerar
  [34.45, 31.25], // Fronteira sul
  [34.25, 31.30], // Gaza
  [34.20, 31.45], // Asquelom
  [34.18, 31.60], // Asdode
  [34.25, 31.70], // Fechando polígono
];

// Reino de Aram-Damasco (Síria) - Coordenadas precisas
const reinoAramDamasco: [number, number][] = [
  [35.85, 33.50], // Monte Hermom
  [36.30, 33.50], // Damasco
  [36.80, 33.80], // Fronteira nordeste
  [37.00, 33.30], // Deserto sírio
  [36.50, 32.80], // Fronteira sul
  [36.10, 32.80], // Basã (fronteira)
  [35.85, 33.00], // Golan
  [35.85, 33.50], // Fechando polígono
];

// Reino de Tiro e Sidom (Fenícia) - Coordenadas precisas
const reinoFenicia: [number, number][] = [
  [35.20, 34.45], // Fronteira norte (Arvade)
  [36.00, 34.50], // Montanhas do Líbano
  [36.10, 33.90], // Vale do Líbano
  [35.85, 33.50], // Fronteira sul (Hermom)
  [35.50, 33.30], // Fronteira sudeste
  [35.20, 33.25], // Tiro
  [35.05, 33.55], // Sidom
  [35.15, 34.10], // Biblos
  [35.20, 34.45], // Fechando polígono
];

// Território dos Midianitas - Coordenadas aproximadas
const territorioMidianitas: [number, number][] = [
  [34.92, 29.55], // Golfo de Aqaba (norte)
  [35.00, 28.50], // Fronteira norte
  [36.00, 28.00], // Interior
  [37.00, 27.00], // Deserto
  [36.50, 26.00], // Fronteira sul
  [35.00, 27.00], // Costa
  [34.70, 28.50], // Golfo de Aqaba (oeste)
  [34.92, 29.55], // Fechando polígono
];

// Reino dos Hititas - Coordenadas aproximadas
const reinoHititas: [number, number][] = [
  [32.00, 40.00], // Fronteira oeste
  [35.00, 41.00], // Hattusa (capital)
  [38.00, 40.50], // Fronteira nordeste
  [39.00, 38.00], // Fronteira leste
  [37.00, 36.50], // Carquemis
  [35.00, 36.00], // Fronteira sul
  [33.00, 37.00], // Fronteira sudoeste
  [32.00, 40.00], // Fechando polígono
];

// ============================================
// GRANDES IMPÉRIOS
// ============================================

// Império Egípcio (Novo Império - época de Moisés) - Coordenadas refinadas
const imperioEgipcio: [number, number][] = [
  [25.00, 31.50], // Alexandria (região)
  [30.05, 31.25], // Delta do Nilo (centro)
  [32.30, 31.25], // Delta do Nilo (leste)
  [34.00, 31.00], // Fronteira com Canaã
  [34.50, 29.50], // Sinai norte
  [34.92, 29.55], // Golfo de Aqaba
  [34.00, 27.50], // Sinai sul
  [33.50, 24.00], // Tebas
  [32.50, 22.00], // Primeira catarata
  [31.00, 20.00], // Núbia
  [29.00, 22.00], // Deserto ocidental
  [27.00, 25.00], // Oásis
  [25.00, 31.50], // Fechando polígono
];

// Império Assírio (apogeu - 700 a.C.) - Coordenadas refinadas
const imperioAssirio: [number, number][] = [
  [34.50, 37.00], // Anatólia sul
  [37.00, 37.50], // Fronteira norte
  [43.00, 37.50], // Nínive
  [45.00, 35.50], // Média (fronteira)
  [48.00, 31.00], // Golfo Pérsico
  [47.00, 29.00], // Arábia
  [40.00, 28.00], // Deserto
  [35.00, 29.00], // Sinai
  [32.00, 31.50], // Egito (fronteira)
  [34.00, 32.50], // Levante
  [34.50, 35.00], // Síria
  [34.50, 37.00], // Fechando polígono
];

// Império Babilônico (apogeu - 600 a.C.) - Coordenadas refinadas
const imperioBabilonico: [number, number][] = [
  [34.50, 36.50], // Síria norte
  [38.00, 37.50], // Fronteira norte
  [44.50, 36.00], // Babilônia
  [48.00, 31.00], // Golfo Pérsico
  [47.00, 28.00], // Arábia
  [40.00, 27.00], // Deserto
  [35.00, 28.50], // Sinai
  [32.00, 31.50], // Egito (fronteira)
  [34.00, 32.50], // Levante
  [34.50, 36.50], // Fechando polígono
];

// Império Persa (apogeu - 500 a.C.) - Coordenadas refinadas
const imperioPersa: [number, number][] = [
  [26.00, 41.50], // Trácia
  [32.00, 42.00], // Mar Negro (sul)
  [42.00, 43.00], // Cáucaso
  [55.00, 42.00], // Ásia Central
  [70.00, 37.00], // Báctria
  [72.00, 30.00], // Índia (fronteira)
  [68.00, 25.00], // Golfo Pérsico (leste)
  [55.00, 24.00], // Arábia
  [40.00, 22.00], // Egito sul
  [25.00, 31.50], // Egito norte
  [26.00, 36.00], // Grécia (fronteira)
  [26.00, 41.50], // Fechando polígono
];

// Império Grego/Macedônico (Alexandre - 323 a.C.) - Coordenadas refinadas
const imperioGrego: [number, number][] = [
  [20.00, 42.00], // Macedônia
  [28.00, 42.00], // Trácia
  [42.00, 43.00], // Cáucaso
  [65.00, 40.00], // Báctria
  [72.00, 35.00], // Índia (Punjab)
  [70.00, 28.00], // Índia (sul)
  [65.00, 24.00], // Golfo Pérsico
  [55.00, 22.00], // Arábia
  [35.00, 20.00], // Egito sul
  [25.00, 31.50], // Alexandria
  [21.00, 35.00], // Grécia
  [20.00, 42.00], // Fechando polígono
];

// Império Romano (época de Jesus - 1 d.C.) - Coordenadas refinadas
const imperioRomano: [number, number][] = [
  [-9.50, 43.00], // Hispânia (oeste)
  [-5.00, 48.00], // Gália (oeste)
  [8.00, 50.00], // Gália (norte)
  [15.00, 48.00], // Germânia (fronteira)
  [25.00, 47.00], // Dácia
  [35.00, 45.00], // Mar Negro
  [42.00, 42.00], // Anatólia (leste)
  [36.00, 35.00], // Síria
  [35.00, 29.50], // Judeia
  [32.00, 22.00], // Egito sul
  [25.00, 31.50], // Alexandria
  [10.00, 33.00], // Norte da África
  [-5.00, 36.00], // Mauritânia
  [-9.50, 43.00], // Fechando polígono
];

// ============================================
// EXPORTAÇÃO DOS DADOS
// ============================================

export const imperiosBiblicosGeo: CategoriaImperio[] = [
  {
    id: 'israel',
    nome: 'Reinos de Israel',
    cor: '#2563eb',
    imperios: [
      {
        id: 'israel-unido',
        nome: 'Reino Unido de Israel',
        nomeEn: 'United Kingdom of Israel',
        cor: '#2563eb',
        corFill: 'rgba(37, 99, 235, 0.25)',
        periodo: '1050-930 a.C.',
        anoInicio: -1050,
        anoFim: -930,
        descricao: 'O reino unificado sob Saul, Davi e Salomão. Sua maior extensão foi durante o reinado de Salomão, quando Israel controlava rotas comerciais importantes e tinha relações diplomáticas com nações vizinhas.',
        referencia: '1 Samuel 8 - 1 Reis 11',
        coordenadas: reinoIsraelUnido
      },
      {
        id: 'israel-norte',
        nome: 'Reino de Israel (Norte)',
        nomeEn: 'Kingdom of Israel (North)',
        cor: '#3b82f6',
        corFill: 'rgba(59, 130, 246, 0.25)',
        periodo: '930-722 a.C.',
        anoInicio: -930,
        anoFim: -722,
        descricao: 'O reino do norte após a divisão, com capital em Samaria. Foi conquistado pela Assíria em 722 a.C., e suas dez tribos foram deportadas.',
        referencia: '1 Reis 12 - 2 Reis 17',
        coordenadas: reinoIsraelNorte
      },
      {
        id: 'juda',
        nome: 'Reino de Judá (Sul)',
        nomeEn: 'Kingdom of Judah (South)',
        cor: '#1d4ed8',
        corFill: 'rgba(29, 78, 216, 0.25)',
        periodo: '930-586 a.C.',
        anoInicio: -930,
        anoFim: -586,
        descricao: 'O reino do sul após a divisão, com capital em Jerusalém. Manteve a linhagem davídica até a conquista babilônica em 586 a.C.',
        referencia: '1 Reis 12 - 2 Reis 25',
        coordenadas: reinoJuda
      }
    ]
  },
  {
    id: 'vizinhos',
    nome: 'Reinos Vizinhos',
    cor: '#f59e0b',
    imperios: [
      {
        id: 'moabe',
        nome: 'Reino de Moabe',
        nomeEn: 'Kingdom of Moab',
        cor: '#d97706',
        corFill: 'rgba(217, 119, 6, 0.25)',
        periodo: '1300-582 a.C.',
        anoInicio: -1300,
        anoFim: -582,
        descricao: 'Reino a leste do Mar Morto, descendentes de Ló. Frequentemente em conflito com Israel. Rute era moabita.',
        referencia: 'Números 22-25; Juízes 3; Rute; 2 Reis 3',
        coordenadas: reinoMoabe
      },
      {
        id: 'edom',
        nome: 'Reino de Edom',
        nomeEn: 'Kingdom of Edom',
        cor: '#ea580c',
        corFill: 'rgba(234, 88, 12, 0.25)',
        periodo: '1300-125 a.C.',
        anoInicio: -1300,
        anoFim: -125,
        descricao: 'Reino ao sul do Mar Morto, descendentes de Esaú. Sua capital era Sela (Petra). Os herodes eram de origem edomita (idumeia).',
        referencia: 'Gênesis 36; Números 20; Obadias',
        coordenadas: reinoEdom
      },
      {
        id: 'amon',
        nome: 'Reino de Amon',
        nomeEn: 'Kingdom of Ammon',
        cor: '#f97316',
        corFill: 'rgba(249, 115, 22, 0.25)',
        periodo: '1300-582 a.C.',
        anoInicio: -1300,
        anoFim: -582,
        descricao: 'Reino a nordeste do Mar Morto, descendentes de Ló. Sua capital era Rabá (atual Amã). Frequentemente em conflito com Israel.',
        referencia: 'Juízes 10-11; 1 Samuel 11; 2 Samuel 10',
        coordenadas: reinoAmon
      },
      {
        id: 'filisteus',
        nome: 'Território dos Filisteus',
        nomeEn: 'Philistine Territory',
        cor: '#84cc16',
        corFill: 'rgba(132, 204, 22, 0.25)',
        periodo: '1175-604 a.C.',
        anoInicio: -1175,
        anoFim: -604,
        descricao: 'Povo do mar que se estabeleceu na costa sul de Canaã. Cinco cidades principais: Gaza, Asquelom, Asdode, Ecrom e Gate. Inimigos frequentes de Israel.',
        referencia: 'Juízes 13-16; 1 Samuel 4-6, 17, 31',
        coordenadas: territorioFilisteus
      },
      {
        id: 'aram',
        nome: 'Reino de Aram-Damasco',
        nomeEn: 'Kingdom of Aram-Damascus',
        cor: '#22c55e',
        corFill: 'rgba(34, 197, 94, 0.25)',
        periodo: '1100-732 a.C.',
        anoInicio: -1100,
        anoFim: -732,
        descricao: 'Reino arameu com capital em Damasco. Frequentemente em guerra com Israel. Ben-Hadade e Hazael foram reis notáveis.',
        referencia: '1 Reis 15, 20; 2 Reis 5-8, 13',
        coordenadas: reinoAramDamasco
      },
      {
        id: 'fenicia',
        nome: 'Reino de Tiro e Sidom',
        nomeEn: 'Kingdom of Tyre and Sidon',
        cor: '#06b6d4',
        corFill: 'rgba(6, 182, 212, 0.25)',
        periodo: '1200-332 a.C.',
        anoInicio: -1200,
        anoFim: -332,
        descricao: 'Cidades-estado fenícias famosas pelo comércio marítimo e produção de púrpura. Hirão de Tiro ajudou Salomão a construir o templo.',
        referencia: '1 Reis 5, 9; Ezequiel 27-28',
        coordenadas: reinoFenicia
      },
      {
        id: 'hititas',
        nome: 'Reino dos Hititas',
        nomeEn: 'Hittite Kingdom',
        cor: '#8b5cf6',
        corFill: 'rgba(139, 92, 246, 0.25)',
        periodo: '1600-1178 a.C.',
        anoInicio: -1600,
        anoFim: -1178,
        descricao: 'Grande império da Anatólia que rivalizou com o Egito. Abraão comprou a caverna de Macpela de hititas. Urias era hitita.',
        referencia: 'Gênesis 23; 2 Samuel 11',
        coordenadas: reinoHititas
      },
      {
        id: 'midianitas',
        nome: 'Território dos Midianitas',
        nomeEn: 'Midianite Territory',
        cor: '#ec4899',
        corFill: 'rgba(236, 72, 153, 0.25)',
        periodo: '1500-1100 a.C.',
        anoInicio: -1500,
        anoFim: -1100,
        descricao: 'Povo nômade do deserto, descendentes de Abraão por Quetura. Moisés viveu entre eles. Gideão os derrotou.',
        referencia: 'Êxodo 2-3; Números 22, 25, 31; Juízes 6-8',
        coordenadas: territorioMidianitas
      }
    ]
  },
  {
    id: 'mesopotamia',
    nome: 'Impérios da Mesopotâmia',
    cor: '#dc2626',
    imperios: [
      {
        id: 'assiria',
        nome: 'Império Assírio',
        nomeEn: 'Assyrian Empire',
        cor: '#dc2626',
        corFill: 'rgba(220, 38, 38, 0.18)',
        periodo: '900-612 a.C.',
        anoInicio: -900,
        anoFim: -612,
        descricao: 'Um dos impérios mais poderosos da antiguidade, conhecido por sua brutalidade militar. Conquistou o Reino de Israel em 722 a.C. e ameaçou Judá durante o reinado de Ezequias.',
        referencia: '2 Reis 15-19; Isaías 36-37; Naum',
        coordenadas: imperioAssirio
      },
      {
        id: 'babilonia',
        nome: 'Império Babilônico',
        nomeEn: 'Babylonian Empire',
        cor: '#b91c1c',
        corFill: 'rgba(185, 28, 28, 0.18)',
        periodo: '626-539 a.C.',
        anoInicio: -626,
        anoFim: -539,
        descricao: 'O Império Neo-Babilônico sob Nabucodonosor destruiu Jerusalém em 586 a.C. e levou o povo de Judá para o exílio. Daniel e seus amigos serviram na corte babilônica.',
        referencia: '2 Reis 24-25; Jeremias; Daniel 1-5',
        coordenadas: imperioBabilonico
      }
    ]
  },
  {
    id: 'outros',
    nome: 'Grandes Impérios',
    cor: '#7c3aed',
    imperios: [
      {
        id: 'egito',
        nome: 'Império Egípcio',
        nomeEn: 'Egyptian Empire',
        cor: '#ca8a04',
        corFill: 'rgba(202, 138, 4, 0.18)',
        periodo: '1550-1070 a.C.',
        anoInicio: -1550,
        anoFim: -1070,
        descricao: 'O Novo Império Egípcio durante a época do Êxodo. Os israelitas foram escravos no Egito antes de serem libertados por Moisés.',
        referencia: 'Êxodo 1-15; Gênesis 37-50',
        coordenadas: imperioEgipcio
      },
      {
        id: 'persia',
        nome: 'Império Persa',
        nomeEn: 'Persian Empire',
        cor: '#7c3aed',
        corFill: 'rgba(124, 58, 237, 0.18)',
        periodo: '550-330 a.C.',
        anoInicio: -550,
        anoFim: -330,
        descricao: 'O maior império da antiguidade até então. Ciro permitiu o retorno dos judeus do exílio. Ester e Neemias serviram na corte persa.',
        referencia: 'Esdras; Neemias; Ester; Daniel 5-6',
        coordenadas: imperioPersa
      },
      {
        id: 'grecia',
        nome: 'Império Grego',
        nomeEn: 'Greek Empire',
        cor: '#0891b2',
        corFill: 'rgba(8, 145, 178, 0.18)',
        periodo: '336-323 a.C.',
        anoInicio: -336,
        anoFim: -323,
        descricao: 'O império de Alexandre, o Grande, que conquistou rapidamente o mundo conhecido. Após sua morte, foi dividido entre seus generais. A cultura helenística influenciou profundamente o mundo bíblico.',
        referencia: 'Daniel 8, 11; 1-2 Macabeus',
        coordenadas: imperioGrego
      },
      {
        id: 'roma',
        nome: 'Império Romano',
        nomeEn: 'Roman Empire',
        cor: '#059669',
        corFill: 'rgba(5, 150, 105, 0.18)',
        periodo: '27 a.C. - 476 d.C.',
        anoInicio: -27,
        anoFim: 476,
        descricao: 'O império que dominou o mundo mediterrâneo durante o tempo de Jesus e da igreja primitiva. A Pax Romana facilitou a expansão do cristianismo.',
        referencia: 'Lucas 2:1; Atos; Romanos',
        coordenadas: imperioRomano
      }
    ]
  }
];

// Função para obter todos os impérios em formato plano
export function getTodosImperios(): ImperioGeo[] {
  return imperiosBiblicosGeo.flatMap(cat => cat.imperios);
}

// Função para obter império por ID
export function getImperioPorId(id: string): ImperioGeo | undefined {
  return getTodosImperios().find(i => i.id === id);
}

// Função para filtrar impérios por período
export function getImperiosPorPeriodo(ano: number): ImperioGeo[] {
  return getTodosImperios().filter(i => ano >= i.anoInicio && ano <= i.anoFim);
}

// Obter range de anos para timeline
export function getTimelineRange(): { min: number; max: number } {
  const imperios = getTodosImperios();
  const anos = imperios.flatMap(i => [i.anoInicio, i.anoFim]);
  return {
    min: Math.min(...anos),
    max: Math.max(...anos)
  };
}

// Total de impérios
export const totalImperios = getTodosImperios().length;

// Total por categoria
export const totalPorCategoria = imperiosBiblicosGeo.map(cat => ({
  id: cat.id,
  nome: cat.nome,
  total: cat.imperios.length
}));


// ============================================
// EVENTOS HISTÓRICOS BÍBLICOS
// ============================================

export interface EventoHistorico {
  id: string;
  nome: string;
  nomeEn: string;
  tipo: 'batalha' | 'conquista' | 'tratado' | 'exilio' | 'migracao' | 'construcao' | 'destruicao' | 'religioso';
  ano: number; // Ano negativo = a.C., positivo = d.C.
  descricao: string;
  referencia: string;
  imperioRelacionado?: string; // ID do império relacionado
  coordenadas: [number, number]; // [lng, lat]
  cor: string;
  icone: string;
}

export interface CategoriaEvento {
  id: string;
  nome: string;
  cor: string;
  icone: string;
  eventos: EventoHistorico[];
}

// Cores por tipo de evento
export const coresEventos: Record<string, string> = {
  batalha: '#ef4444',      // vermelho
  conquista: '#f97316',    // laranja
  tratado: '#22c55e',      // verde
  exilio: '#8b5cf6',       // roxo
  migracao: '#3b82f6',     // azul
  construcao: '#eab308',   // amarelo
  destruicao: '#dc2626',   // vermelho escuro
  religioso: '#14b8a6',    // teal
};

// Ícones por tipo de evento
export const iconesEventos: Record<string, string> = {
  batalha: 'swords',
  conquista: 'flag',
  tratado: 'scroll',
  exilio: 'users',
  migracao: 'footprints',
  construcao: 'building',
  destruicao: 'flame',
  religioso: 'book-open',
};

export const eventosHistoricos: EventoHistorico[] = [
  // Período Patriarcal
  {
    id: 'chamado-abraao',
    nome: 'Chamado de Abraão',
    nomeEn: 'Call of Abraham',
    tipo: 'migracao',
    ano: -2091,
    descricao: 'Deus chama Abrão para deixar Ur dos Caldeus e ir para a terra prometida. Início da história do povo de Israel.',
    referencia: 'Gênesis 12:1-4',
    coordenadas: [44.42, 30.96], // Ur dos Caldeus
    cor: coresEventos.migracao,
    icone: iconesEventos.migracao
  },
  {
    id: 'jose-egito',
    nome: 'José vendido ao Egito',
    nomeEn: 'Joseph sold to Egypt',
    tipo: 'migracao',
    ano: -1898,
    descricao: 'José é vendido por seus irmãos e levado ao Egito, onde se tornará governador.',
    referencia: 'Gênesis 37:28',
    imperioRelacionado: 'egito',
    coordenadas: [35.30, 32.22], // Dotã
    cor: coresEventos.migracao,
    icone: iconesEventos.migracao
  },
  
  // Êxodo e Conquista
  {
    id: 'exodo-egito',
    nome: 'Êxodo do Egito',
    nomeEn: 'Exodus from Egypt',
    tipo: 'migracao',
    ano: -1446,
    descricao: 'Moisés lidera os israelitas para fora do Egito após as dez pragas. Travessia do Mar Vermelho.',
    referencia: 'Êxodo 12-14',
    imperioRelacionado: 'egito',
    coordenadas: [32.55, 29.95], // Região do Mar Vermelho
    cor: coresEventos.migracao,
    icone: iconesEventos.migracao
  },
  {
    id: 'monte-sinai',
    nome: 'Lei no Monte Sinai',
    nomeEn: 'Law at Mount Sinai',
    tipo: 'religioso',
    ano: -1446,
    descricao: 'Moisés recebe os Dez Mandamentos e a Lei no Monte Sinai. Estabelecimento da aliança com Israel.',
    referencia: 'Êxodo 19-20',
    coordenadas: [33.97, 28.54], // Monte Sinai
    cor: coresEventos.religioso,
    icone: iconesEventos.religioso
  },
  {
    id: 'queda-jerico',
    nome: 'Queda de Jericó',
    nomeEn: 'Fall of Jericho',
    tipo: 'conquista',
    ano: -1406,
    descricao: 'Josué conquista Jericó, a primeira cidade tomada na conquista de Canaã. Os muros caíram após sete dias.',
    referencia: 'Josué 6',
    coordenadas: [35.44, 31.87], // Jericó
    cor: coresEventos.conquista,
    icone: iconesEventos.conquista
  },
  {
    id: 'batalha-ai',
    nome: 'Batalha de Ai',
    nomeEn: 'Battle of Ai',
    tipo: 'batalha',
    ano: -1406,
    descricao: 'Após a derrota inicial por causa do pecado de Acã, Israel conquista a cidade de Ai.',
    referencia: 'Josué 7-8',
    coordenadas: [35.26, 31.92], // Ai
    cor: coresEventos.batalha,
    icone: iconesEventos.batalha
  },
  
  // Reino Unido
  {
    id: 'saul-rei',
    nome: 'Saul ungido rei',
    nomeEn: 'Saul anointed king',
    tipo: 'religioso',
    ano: -1050,
    descricao: 'Samuel unge Saul como o primeiro rei de Israel, atendendo ao pedido do povo.',
    referencia: '1 Samuel 10:1',
    imperioRelacionado: 'israel-unido',
    coordenadas: [35.22, 31.92], // Ramá
    cor: coresEventos.religioso,
    icone: iconesEventos.religioso
  },
  {
    id: 'davi-golias',
    nome: 'Davi derrota Golias',
    nomeEn: 'David defeats Goliath',
    tipo: 'batalha',
    ano: -1024,
    descricao: 'O jovem Davi derrota o gigante filisteu Golias no Vale de Elá com uma funda e uma pedra.',
    referencia: '1 Samuel 17',
    coordenadas: [34.95, 31.68], // Vale de Elá
    cor: coresEventos.batalha,
    icone: iconesEventos.batalha
  },
  {
    id: 'jerusalen-capital',
    nome: 'Jerusalém capital de Israel',
    nomeEn: 'Jerusalem becomes capital',
    tipo: 'conquista',
    ano: -1004,
    descricao: 'Davi conquista Jerusalém dos jebuseus e a estabelece como capital do reino unido de Israel.',
    referencia: '2 Samuel 5:6-10',
    imperioRelacionado: 'israel-unido',
    coordenadas: [35.23, 31.78], // Jerusalém
    cor: coresEventos.conquista,
    icone: iconesEventos.conquista
  },
  {
    id: 'templo-salomao',
    nome: 'Construção do Templo de Salomão',
    nomeEn: 'Solomon\'s Temple built',
    tipo: 'construcao',
    ano: -966,
    descricao: 'Salomão constrói o primeiro Templo em Jerusalém, cumprindo o desejo de seu pai Davi.',
    referencia: '1 Reis 6-8',
    imperioRelacionado: 'israel-unido',
    coordenadas: [35.24, 31.78], // Monte do Templo
    cor: coresEventos.construcao,
    icone: iconesEventos.construcao
  },
  
  // Reino Dividido
  {
    id: 'divisao-reino',
    nome: 'Divisão do Reino',
    nomeEn: 'Division of the Kingdom',
    tipo: 'religioso',
    ano: -930,
    descricao: 'Após a morte de Salomão, o reino se divide em Israel (norte) e Judá (sul) sob Roboão e Jeroboão.',
    referencia: '1 Reis 12',
    imperioRelacionado: 'israel-norte',
    coordenadas: [35.28, 32.21], // Siquém
    cor: coresEventos.religioso,
    icone: iconesEventos.religioso
  },
  {
    id: 'elias-carmelo',
    nome: 'Elias no Monte Carmelo',
    nomeEn: 'Elijah on Mount Carmel',
    tipo: 'religioso',
    ano: -869,
    descricao: 'O profeta Elias desafia os profetas de Baal no Monte Carmelo e Deus responde com fogo do céu.',
    referencia: '1 Reis 18',
    imperioRelacionado: 'israel-norte',
    coordenadas: [35.03, 32.74], // Monte Carmelo
    cor: coresEventos.religioso,
    icone: iconesEventos.religioso
  },
  
  // Impérios Estrangeiros
  {
    id: 'queda-samaria',
    nome: 'Queda de Samaria',
    nomeEn: 'Fall of Samaria',
    tipo: 'conquista',
    ano: -722,
    descricao: 'Os assírios conquistam Samaria e deportam o Reino de Israel (norte). Fim das dez tribos do norte.',
    referencia: '2 Reis 17',
    imperioRelacionado: 'assiria',
    coordenadas: [35.19, 32.28], // Samaria
    cor: coresEventos.conquista,
    icone: iconesEventos.conquista
  },
  {
    id: 'cerco-jerusalen-senaqueribe',
    nome: 'Cerco de Jerusalém por Senaqueribe',
    nomeEn: 'Sennacherib\'s siege of Jerusalem',
    tipo: 'batalha',
    ano: -701,
    descricao: 'O rei assírio Senaqueribe cerca Jerusalém, mas um anjo do Senhor destrói seu exército.',
    referencia: '2 Reis 18-19; Isaías 36-37',
    imperioRelacionado: 'assiria',
    coordenadas: [35.23, 31.78], // Jerusalém
    cor: coresEventos.batalha,
    icone: iconesEventos.batalha
  },
  {
    id: 'batalha-carquemis',
    nome: 'Batalha de Carquemis',
    nomeEn: 'Battle of Carchemish',
    tipo: 'batalha',
    ano: -605,
    descricao: 'Nabucodonosor derrota o Egito em Carquemis, estabelecendo o domínio babilônico sobre o Oriente Médio.',
    referencia: 'Jeremias 46:2',
    imperioRelacionado: 'babilonia',
    coordenadas: [38.00, 36.83], // Carquemis
    cor: coresEventos.batalha,
    icone: iconesEventos.batalha
  },
  {
    id: 'primeira-deportacao',
    nome: 'Primeira Deportação para Babilônia',
    nomeEn: 'First Deportation to Babylon',
    tipo: 'exilio',
    ano: -605,
    descricao: 'Nabucodonosor leva os primeiros cativos de Judá para Babilônia, incluindo Daniel e seus amigos.',
    referencia: 'Daniel 1:1-6',
    imperioRelacionado: 'babilonia',
    coordenadas: [35.23, 31.78], // Jerusalém
    cor: coresEventos.exilio,
    icone: iconesEventos.exilio
  },
  {
    id: 'destruicao-templo',
    nome: 'Destruição do Primeiro Templo',
    nomeEn: 'Destruction of First Temple',
    tipo: 'destruicao',
    ano: -586,
    descricao: 'Nabucodonosor destrói Jerusalém e o Templo de Salomão. O povo de Judá é levado para o exílio babilônico.',
    referencia: '2 Reis 25; Jeremias 52',
    imperioRelacionado: 'babilonia',
    coordenadas: [35.24, 31.78], // Monte do Templo
    cor: coresEventos.destruicao,
    icone: iconesEventos.destruicao
  },
  {
    id: 'decreto-ciro',
    nome: 'Decreto de Ciro',
    nomeEn: 'Decree of Cyrus',
    tipo: 'tratado',
    ano: -538,
    descricao: 'O rei persa Ciro permite que os judeus retornem a Jerusalém e reconstruam o Templo.',
    referencia: 'Esdras 1:1-4',
    imperioRelacionado: 'persia',
    coordenadas: [52.43, 29.93], // Persépolis
    cor: coresEventos.tratado,
    icone: iconesEventos.tratado
  },
  {
    id: 'segundo-templo',
    nome: 'Dedicação do Segundo Templo',
    nomeEn: 'Dedication of Second Temple',
    tipo: 'construcao',
    ano: -516,
    descricao: 'O Segundo Templo é completado e dedicado em Jerusalém, sob a liderança de Zorobabel.',
    referencia: 'Esdras 6:15-18',
    imperioRelacionado: 'persia',
    coordenadas: [35.24, 31.78], // Monte do Templo
    cor: coresEventos.construcao,
    icone: iconesEventos.construcao
  },
  {
    id: 'ester-rainha',
    nome: 'Ester se torna rainha',
    nomeEn: 'Esther becomes queen',
    tipo: 'religioso',
    ano: -478,
    descricao: 'A judia Ester se torna rainha da Pérsia e salva seu povo do extermínio planejado por Hamã.',
    referencia: 'Ester 2:17',
    imperioRelacionado: 'persia',
    coordenadas: [48.52, 32.65], // Susã
    cor: coresEventos.religioso,
    icone: iconesEventos.religioso
  },
  {
    id: 'neemias-muros',
    nome: 'Reconstrução dos Muros de Jerusalém',
    nomeEn: 'Rebuilding of Jerusalem\'s Walls',
    tipo: 'construcao',
    ano: -445,
    descricao: 'Neemias lidera a reconstrução dos muros de Jerusalém em apenas 52 dias.',
    referencia: 'Neemias 6:15',
    imperioRelacionado: 'persia',
    coordenadas: [35.23, 31.78], // Jerusalém
    cor: coresEventos.construcao,
    icone: iconesEventos.construcao
  },
  {
    id: 'alexandre-conquista',
    nome: 'Conquista de Alexandre',
    nomeEn: 'Alexander\'s Conquest',
    tipo: 'conquista',
    ano: -332,
    descricao: 'Alexandre, o Grande, conquista a Palestina sem resistência. Início do período helenístico.',
    referencia: 'Daniel 8:5-8',
    imperioRelacionado: 'grecia',
    coordenadas: [35.23, 31.78], // Jerusalém
    cor: coresEventos.conquista,
    icone: iconesEventos.conquista
  },
  {
    id: 'revolta-macabeus',
    nome: 'Revolta dos Macabeus',
    nomeEn: 'Maccabean Revolt',
    tipo: 'batalha',
    ano: -167,
    descricao: 'Matatias e seus filhos iniciam a revolta contra Antíoco IV Epifânio e a helenização forçada.',
    referencia: '1 Macabeus 2',
    coordenadas: [35.00, 31.85], // Modiin
    cor: coresEventos.batalha,
    icone: iconesEventos.batalha
  },
  {
    id: 'hanukkah',
    nome: 'Rededicação do Templo (Hanukkah)',
    nomeEn: 'Rededication of Temple (Hanukkah)',
    tipo: 'religioso',
    ano: -164,
    descricao: 'Judas Macabeu purifica e rededicar o Templo após a profanação por Antíoco IV. Origem do Hanukkah.',
    referencia: '1 Macabeus 4:52-59',
    coordenadas: [35.24, 31.78], // Monte do Templo
    cor: coresEventos.religioso,
    icone: iconesEventos.religioso
  },
  {
    id: 'pompeu-jerusalen',
    nome: 'Pompeu conquista Jerusalém',
    nomeEn: 'Pompey conquers Jerusalem',
    tipo: 'conquista',
    ano: -63,
    descricao: 'O general romano Pompeu conquista Jerusalém e entra no Santo dos Santos. Início do domínio romano.',
    referencia: 'Josefo, Antiguidades 14.4',
    imperioRelacionado: 'roma',
    coordenadas: [35.23, 31.78], // Jerusalém
    cor: coresEventos.conquista,
    icone: iconesEventos.conquista
  },
  
  // Novo Testamento
  {
    id: 'nascimento-jesus',
    nome: 'Nascimento de Jesus',
    nomeEn: 'Birth of Jesus',
    tipo: 'religioso',
    ano: -4,
    descricao: 'Jesus nasce em Belém durante o reinado de Herodes, o Grande. O evento central da história cristã.',
    referencia: 'Mateus 2:1; Lucas 2:1-7',
    imperioRelacionado: 'roma',
    coordenadas: [35.21, 31.70], // Belém
    cor: coresEventos.religioso,
    icone: iconesEventos.religioso
  },
  {
    id: 'crucificacao',
    nome: 'Crucificação de Jesus',
    nomeEn: 'Crucifixion of Jesus',
    tipo: 'religioso',
    ano: 30,
    descricao: 'Jesus é crucificado no Gólgota em Jerusalém durante a Páscoa. Sua morte e ressurreição são o centro da fé cristã.',
    referencia: 'Mateus 27; Marcos 15; Lucas 23; João 19',
    imperioRelacionado: 'roma',
    coordenadas: [35.23, 31.78], // Jerusalém (Gólgota)
    cor: coresEventos.religioso,
    icone: iconesEventos.religioso
  },
  {
    id: 'pentecostes',
    nome: 'Pentecostes',
    nomeEn: 'Pentecost',
    tipo: 'religioso',
    ano: 30,
    descricao: 'O Espírito Santo desce sobre os discípulos em Jerusalém. Nascimento da Igreja cristã.',
    referencia: 'Atos 2',
    imperioRelacionado: 'roma',
    coordenadas: [35.23, 31.78], // Jerusalém
    cor: coresEventos.religioso,
    icone: iconesEventos.religioso
  },
  {
    id: 'conversao-paulo',
    nome: 'Conversão de Paulo',
    nomeEn: 'Conversion of Paul',
    tipo: 'religioso',
    ano: 34,
    descricao: 'Saulo de Tarso encontra o Cristo ressuscitado na estrada de Damasco e se converte ao cristianismo.',
    referencia: 'Atos 9:1-19',
    imperioRelacionado: 'roma',
    coordenadas: [36.30, 33.51], // Damasco
    cor: coresEventos.religioso,
    icone: iconesEventos.religioso
  },
  {
    id: 'concilio-jerusalem',
    nome: 'Concílio de Jerusalém',
    nomeEn: 'Council of Jerusalem',
    tipo: 'religioso',
    ano: 49,
    descricao: 'Os apóstolos se reúnem para decidir sobre a inclusão dos gentios na igreja sem a circuncisão.',
    referencia: 'Atos 15',
    imperioRelacionado: 'roma',
    coordenadas: [35.23, 31.78], // Jerusalém
    cor: coresEventos.religioso,
    icone: iconesEventos.religioso
  },
  {
    id: 'destruicao-templo-70',
    nome: 'Destruição do Segundo Templo',
    nomeEn: 'Destruction of Second Temple',
    tipo: 'destruicao',
    ano: 70,
    descricao: 'O general romano Tito destrói Jerusalém e o Segundo Templo. Fim do sistema sacrificial judaico.',
    referencia: 'Mateus 24:2; Josefo, Guerra dos Judeus',
    imperioRelacionado: 'roma',
    coordenadas: [35.24, 31.78], // Monte do Templo
    cor: coresEventos.destruicao,
    icone: iconesEventos.destruicao
  },
  {
    id: 'masada',
    nome: 'Queda de Masada',
    nomeEn: 'Fall of Masada',
    tipo: 'batalha',
    ano: 73,
    descricao: 'Os últimos rebeldes judeus em Masada escolhem a morte em vez da rendição aos romanos.',
    referencia: 'Josefo, Guerra dos Judeus 7',
    imperioRelacionado: 'roma',
    coordenadas: [35.35, 31.32], // Masada
    cor: coresEventos.batalha,
    icone: iconesEventos.batalha
  }
];

// Categorias de eventos
export const categoriasEventos: CategoriaEvento[] = [
  {
    id: 'patriarcas',
    nome: 'Período Patriarcal',
    cor: '#3b82f6',
    icone: 'users',
    eventos: eventosHistoricos.filter(e => e.ano <= -1500)
  },
  {
    id: 'exodo-conquista',
    nome: 'Êxodo e Conquista',
    cor: '#f97316',
    icone: 'footprints',
    eventos: eventosHistoricos.filter(e => e.ano > -1500 && e.ano <= -1050)
  },
  {
    id: 'monarquia',
    nome: 'Monarquia Unida e Dividida',
    cor: '#eab308',
    icone: 'crown',
    eventos: eventosHistoricos.filter(e => e.ano > -1050 && e.ano <= -586)
  },
  {
    id: 'exilio-retorno',
    nome: 'Exílio e Retorno',
    cor: '#8b5cf6',
    icone: 'home',
    eventos: eventosHistoricos.filter(e => e.ano > -586 && e.ano <= -167)
  },
  {
    id: 'intertestamentario',
    nome: 'Período Intertestamentário',
    cor: '#6366f1',
    icone: 'book',
    eventos: eventosHistoricos.filter(e => e.ano > -167 && e.ano < -4)
  },
  {
    id: 'novo-testamento',
    nome: 'Novo Testamento',
    cor: '#14b8a6',
    icone: 'cross',
    eventos: eventosHistoricos.filter(e => e.ano >= -4)
  }
];

// Função para obter eventos por período
export function getEventosPorPeriodo(ano: number, margem: number = 50): EventoHistorico[] {
  return eventosHistoricos.filter(e => Math.abs(e.ano - ano) <= margem);
}

// Função para obter eventos por império
export function getEventosPorImperio(imperioId: string): EventoHistorico[] {
  return eventosHistoricos.filter(e => e.imperioRelacionado === imperioId);
}

// Total de eventos
export const totalEventos = eventosHistoricos.length;

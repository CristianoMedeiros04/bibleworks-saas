// Estrutura de dados para a Cronologia Bíblica
// Baseada em grid de 10 em 10 anos (2700 a.C. até 200 d.C.)
// Sistema de colunas concomitantes para impérios e períodos lado a lado

// Tipos
export interface Empire {
  id: string;
  label: string;
  year_start: number; // negativo para a.C.
  year_end: number;
  color: string;
  column: 0 | 1 | null; // 0 = esquerda, 1 = direita, null = toda largura
  events: EmpireEvent[];
}

export interface EmpireEvent {
  label: string;
  year: number; // ano exato (negativo para a.C.)
  year_end?: number; // para eventos com intervalo
  description?: string;
  approximate?: boolean;
}

export interface BiblicalPeriod {
  id: string;
  label: string;
  year_start: number;
  year_end: number;
  color: string;
  column: 0 | 1 | null; // 0 = esquerda, 1 = direita, null = toda largura
  events: BiblicalEvent[];
}

export interface BiblicalEvent {
  label: string;
  year: number;
  year_end?: number;
  approximate?: boolean;
  description?: string;
}

// PALETA DE CORES EXATA - IMPÉRIOS (conforme especificação)
export const EMPIRE_COLORS: Record<string, string> = {
  egipcio: '#1F3A5F',
  babilonico: '#2E5E8C',
  assirio: '#3F78A8',
  neobabilonico: '#5A93C2',
  persa: '#78ACD6',
  macedonico: '#9BBFE3',
  romano: '#C6DCF0'
};

// PALETA DE CORES EXATA - PERÍODOS BÍBLICOS (conforme especificação)
export const PERIOD_COLORS: Record<string, string> = {
  sem_evento: '#FFFFFF',
  patriarcas: '#1F4D3A',
  exodo: '#2E6B4F',
  juizes: '#3F7F66',
  reino_unificado: '#5FA58B',
  reino_sul: '#5FA58B',
  reino_norte: '#4E8F78',
  exilio: '#7FBFA6',
  pos_exilico: '#9FD4BD',
  interbiblico: '#B7E1CC',
  vida_jesus: '#C9E8D8',
  igreja_primitiva: '#DCF2E7',
  joanino: '#EAF7F1'
};

// Dados dos Impérios - COM SISTEMA DE COLUNAS CONCOMITANTES
export const empires: Empire[] = [
  // Império Egípcio - 2700 a.C. até 700 a.C.
  {
    id: 'egipcio',
    label: 'Império Egípcio',
    year_start: -2700,
    year_end: -700,
    color: EMPIRE_COLORS.egipcio,
    column: 1, // direita quando concomitante
    events: [
      { label: 'Construção das Pirâmides de Mênfis', year: -2610, description: 'As grandes pirâmides de Gizé foram construídas durante a IV dinastia.' },
      { label: 'Hicsos governam o Egito', year: -1720, description: 'Povo semita que dominou o Egito durante o Segundo Período Intermediário.' },
      { label: 'Expulsão dos hicsos do Egito', year: -1850, description: 'Início do Novo Império egípcio com a expulsão dos hicsos.' },
      { label: 'Akhenaton', year: -1374, year_end: -1347, description: 'Faraó que introduziu o monoteísmo temporário no Egito (culto a Aton).' },
      { label: 'Tutancâmon', year: -1347, year_end: -1338, description: 'Jovem faraó cuja tumba foi descoberta intacta em 1922.' },
      { label: 'Ramsés II', year: -1290, year_end: -1224, description: 'Um dos mais poderosos faraós, conhecido por suas construções monumentais.' },
      { label: 'Confrontos com os hititas', year: -1274, description: 'Batalha de Kadesh, um dos maiores confrontos da antiguidade.' },
      { label: 'Povos do mar / Filisteus no Levante', year: -1180, description: 'Povos do mar não conseguem invadir o Egito; Filisteus fixam no Levante.' },
      { label: 'Egito dominado pelos assírios', year: -663, description: 'Fim da independência egípcia sob domínio assírio.' },
    ],
  },
  // Antigo Império Babilônico - 1894 a.C. até 1595 a.C.
  {
    id: 'babilonico_antigo',
    label: 'Antigo Império Babilônico',
    year_start: -1894,
    year_end: -1595,
    color: EMPIRE_COLORS.babilonico,
    column: 0, // esquerda quando concomitante
    events: [
      { label: 'Código de Hamurabi', year: -1750, description: 'Primeiro código de leis escrito da história.' },
    ],
  },
  // Império Assírio - 911 a.C. até 612 a.C.
  {
    id: 'assirio',
    label: 'Império Assírio',
    year_start: -911,
    year_end: -612,
    color: EMPIRE_COLORS.assirio,
    column: 1, // direita quando concomitante
    events: [
      { label: 'Salmanasar III', year: -859, year_end: -824, description: 'Expandiu o império assírio para o oeste.' },
      { label: 'Tiglate-Pilser III', year: -745, year_end: -727, description: 'Reformou o exército e expandiu o império.' },
      { label: 'Sargão II', year: -721, year_end: -705, description: 'Conquistou o Reino do Norte (Israel) em 722 a.C.' },
      { label: 'Destruição de Nínive', year: -612, description: 'Queda da capital assíria para os babilônios e medos.' },
    ],
  },
  // Império Neobabilônico - 626 a.C. até 539 a.C.
  {
    id: 'neobabilonico',
    label: 'Império Neobabilônico',
    year_start: -626,
    year_end: -539,
    color: EMPIRE_COLORS.neobabilonico,
    column: 0, // esquerda
    events: [
      { label: 'Nabucodonosor', year: -605, year_end: -562, description: 'Maior rei do Império Neobabilônico, destruiu Jerusalém.' },
      { label: 'Fim do Império Babilônico', year: -539, description: 'Ciro da Pérsia conquista a Babilônia.' },
    ],
  },
  // Império Persa - 550 a.C. até 330 a.C.
  {
    id: 'persa',
    label: 'Império Persa',
    year_start: -550,
    year_end: -330,
    color: EMPIRE_COLORS.persa,
    column: null, // toda largura
    events: [
      { label: 'Ciro', year: -559, year_end: -530, description: 'Fundador do Império Persa, libertou os judeus do exílio.' },
      { label: 'Gregos vencem as Guerras Médicas', year: -490, description: 'Vitória grega na Batalha de Maratona.' },
      { label: 'Construção do Partenon', year: -432, description: 'Os gregos constroem o Partenon em Atenas.' },
      { label: 'Alexandre domina a Pérsia', year: -331, description: 'Alexandre, o Grande, conquista o Império Persa.' },
    ],
  },
  // Império Macedônico (Helenista) - 323 a.C. até 148 a.C.
  {
    id: 'macedonico',
    label: 'Império Macedônico (Helenista)',
    year_start: -323,
    year_end: -148,
    color: EMPIRE_COLORS.macedonico,
    column: null, // toda largura
    events: [
      { label: 'Morre Alexandre e o Império se divide', year: -323, description: 'Morte de Alexandre e divisão do império entre seus generais.' },
      { label: 'Construção do Farol de Alexandria', year: -280, description: 'Construção de uma das sete maravilhas do mundo antigo.' },
      { label: 'Romanos vencem os gregos na Batalha de Corinto', year: -148, description: 'Batalha de Corinto marca o fim da independência grega.' },
    ],
  },
  // Império Romano - 150 a.C. até 200 d.C.
  {
    id: 'romano',
    label: 'Império Romano',
    year_start: -150,
    year_end: 200,
    color: EMPIRE_COLORS.romano,
    column: null, // toda largura
    events: [
      { label: 'Romanos destroem Cartago', year: -150, description: 'Roma destrói Cartago nas Guerras Púnicas.' },
      { label: 'Assassinato de Júlio César', year: -44, description: 'César é assassinado no Senado Romano.' },
      { label: 'Augusto', year: -27, year_end: 14, description: 'Primeiro imperador romano, período de paz (Pax Romana).' },
      { label: 'Tibério', year: 14, year_end: 37, description: 'Imperador durante o ministério de Jesus.' },
      { label: 'Nero', year: 54, year_end: 68, description: 'Perseguiu os cristãos após o incêndio de Roma.' },
      { label: 'Construção do Coliseu', year: 80, description: 'Inauguração do anfiteatro Flaviano.' },
      { label: 'Domiciano', year: 81, year_end: 96, description: 'Perseguiu cristãos; período do Apocalipse.' },
      { label: 'Adriano', year: 117, year_end: 138, description: 'Construiu o muro de Adriano na Britânia.' },
    ],
  },
];

// Dados dos Períodos Bíblicos - COM SISTEMA DE COLUNAS CONCOMITANTES
export const biblicalPeriods: BiblicalPeriod[] = [
  // Patriarcas - 2000 até 1700 a.C.
  {
    id: 'patriarcas',
    label: 'Patriarcas',
    year_start: -2000,
    year_end: -1700,
    color: PERIOD_COLORS.patriarcas,
    column: null, // toda largura
    events: [
      { label: 'Abraão', year: -2000, approximate: true, description: 'Pai da fé, chamado por Deus para deixar Ur.' },
      { label: 'Isaque', year: -1900, approximate: true, description: 'Filho da promessa, pai de Jacó e Esaú.' },
      { label: 'Jacó', year: -1850, approximate: true, description: 'Renomeado Israel, pai das 12 tribos.' },
      { label: 'Família de Jacó vai para o Egito', year: -1876, approximate: true, description: 'José leva sua família para o Egito durante a fome.' },
    ],
  },
  // Êxodo do Egito - 1700 até 1300 a.C.
  {
    id: 'exodo',
    label: 'Êxodo do Egito',
    year_start: -1700,
    year_end: -1300,
    color: PERIOD_COLORS.exodo,
    column: null, // toda largura
    events: [
      { label: 'Moisés', year: -1550, approximate: true, description: 'Líder que tirou Israel do Egito.' },
      { label: 'Êxodo do Egito | Construção do Tabernáculo', year: -1446, approximate: true, description: 'Saída do Egito (1446? 1250?).' },
      { label: 'Israelitas entram em Canaã', year: -1230, approximate: true, description: 'Conquista de Canaã sob Josué.' },
    ],
  },
  // Juízes - 1300 a.C. até 1050 a.C.
  {
    id: 'juizes',
    label: 'Juízes',
    year_start: -1300,
    year_end: -1050,
    color: PERIOD_COLORS.juizes,
    column: null, // toda largura
    events: [
      { label: 'Débora', year: -1200, approximate: true, description: 'Juíza e profetisa de Israel.' },
      { label: 'Gideão', year: -1150, approximate: true, description: 'Juiz que derrotou os midianitas.' },
      { label: 'Rute', year: -1120, approximate: true, description: 'Moabita, bisavó do rei Davi.' },
      { label: 'Sansão', year: -1100, approximate: true, description: 'Juiz de força extraordinária.' },
      { label: 'Samuel', year: -1070, approximate: true, description: 'Último juiz e profeta, ungiu Saul e Davi.' },
    ],
  },
  // Reino Unificado - 1050 a.C. até 930 a.C.
  {
    id: 'reino_unificado',
    label: 'Reino Unificado',
    year_start: -1050,
    year_end: -930,
    color: PERIOD_COLORS.reino_unificado,
    column: null, // toda largura
    events: [
      { label: 'Saul', year: -1050, year_end: -1010, description: 'Primeiro rei de Israel.' },
      { label: 'Davi', year: -1010, year_end: -970, description: 'Rei segundo o coração de Deus, conquistou Jerusalém.' },
      { label: 'Salomão', year: -970, year_end: -930, description: 'Rei sábio, construiu o Primeiro Templo.' },
      { label: 'Divisão do Reino', year: -930, description: 'O reino se divide em Norte (Israel) e Sul (Judá).' },
    ],
  },
  // Reino do Norte (Israel) - 930 até 722 a.C.
  {
    id: 'reino_norte',
    label: 'Reino do Norte (Israel)',
    year_start: -930,
    year_end: -722,
    color: PERIOD_COLORS.reino_norte,
    column: 0, // esquerda (concomitante com Reino do Sul)
    events: [
      { label: 'Jeroboão I', year: -930, year_end: -909, description: 'Primeiro rei do Reino do Norte.' },
      { label: 'Acabe', year: -874, year_end: -853, description: 'Rei ímpio, casado com Jezabel.' },
      { label: 'Jeroboão II', year: -793, year_end: -753, description: 'Período de prosperidade no Reino do Norte.' },
      { label: 'Queda de Samaria', year: -722, description: 'Assírios conquistam o Reino do Norte.' },
    ],
  },
  // Reino do Sul (Judá) - 930 até 586 a.C.
  {
    id: 'reino_sul',
    label: 'Reino do Sul (Judá)',
    year_start: -930,
    year_end: -586,
    color: PERIOD_COLORS.reino_sul,
    column: 1, // direita (concomitante com Reino do Norte)
    events: [
      { label: 'Roboão', year: -930, year_end: -913, description: 'Primeiro rei de Judá após a divisão.' },
      { label: 'Josafá', year: -872, year_end: -848, description: 'Rei piedoso que reformou Judá.' },
      { label: 'Profeta Isaías', year: -740, year_end: -681, description: 'Grande profeta messiânico.' },
      { label: 'Ezequias', year: -715, year_end: -686, description: 'Rei que resistiu aos assírios.' },
      { label: 'Josias', year: -640, year_end: -609, description: 'Rei reformador, encontrou o Livro da Lei.' },
      { label: 'Profeta Jeremias', year: -626, year_end: -585, description: 'Profeta durante a queda de Jerusalém.' },
    ],
  },
  // Exílio Babilônico - 605 a.C. até 538 a.C.
  {
    id: 'exilio',
    label: 'Exílio Babilônico',
    year_start: -605,
    year_end: -538,
    color: PERIOD_COLORS.exilio,
    column: null, // toda largura
    events: [
      { label: 'Início do Exílio Babilônico', year: -605, description: 'Primeira deportação para a Babilônia.' },
      { label: 'Queda de Jerusalém', year: -586, description: 'Destruição do Templo por Nabucodonosor.' },
      { label: 'Profeta Ezequiel na Babilônia', year: -593, year_end: -571, description: 'Profeta entre os exilados na Babilônia.' },
    ],
  },
  // Período Pós-Exílico - 538 a.C. até 331 a.C.
  {
    id: 'pos_exilico',
    label: 'Período Pós-Exílico',
    year_start: -538,
    year_end: -331,
    color: PERIOD_COLORS.pos_exilico,
    column: null, // toda largura
    events: [
      { label: 'Judeus são repatriados', year: -538, description: 'Decreto de Ciro; retorno dos judeus; Judeia torna-se província persa.' },
      { label: 'Reconstrução do Templo', year: -520, year_end: -516, description: 'Segundo Templo é construído.' },
      { label: 'Ester na Pérsia', year: -478, description: 'Rainha Ester salva os judeus.' },
      { label: 'Esdras retorna a Jerusalém', year: -458, description: 'Esdras lidera reforma religiosa.' },
      { label: 'Neemias reconstrói os muros', year: -445, description: 'Muros de Jerusalém são reconstruídos.' },
    ],
  },
  // Período Interbíblico - 430 a.C. até 6 a.C.
  {
    id: 'interbiblico',
    label: 'Período Interbíblico',
    year_start: -430,
    year_end: -6,
    color: PERIOD_COLORS.interbiblico,
    column: null, // toda largura
    events: [
      { label: 'Judá é província helenística sob os Ptolomeus', year: -323, description: 'Judá passa para domínio dos Ptolomeus.' },
      { label: 'Judá é província helenística sob os Selêucidas', year: -198, description: 'Judá passa para o domínio selêucida.' },
      { label: 'Macabeus conquistam Jerusalém e purificam o templo', year: -165, description: 'Purificação do Templo (Hanuká).' },
      { label: 'João Hircano rei da Judéia (Início da Monarquia Asmoneia)', year: -134, year_end: -104, description: 'Rei da Judeia, expandiu o território.' },
      { label: 'Romanos anexam a Judeia ao Império (Fim da Monarquia Asmoneia)', year: -63, description: 'Pompeu conquista Jerusalém.' },
      { label: 'Herodes, o Grande, rei da Judéia sob o Império Romano', year: -37, year_end: -4, description: 'Rei da Judeia sob o Império Romano.' },
    ],
  },
  // Vida de Jesus - 6 a.C. até 30 d.C.
  {
    id: 'vida_jesus',
    label: 'Vida de Jesus',
    year_start: -6,
    year_end: 30,
    color: PERIOD_COLORS.vida_jesus,
    column: null, // toda largura
    events: [
      { label: 'Nascimento de Jesus', year: -4, approximate: true, description: 'Jesus nasce em Belém (4? 6?).' },
      { label: 'Aos 12 anos, entre os doutores no templo', year: 8, approximate: true, description: 'Jesus aos 12 anos no Templo (6? 12?).' },
      { label: 'Início do Ministério Público', year: 27, approximate: true, description: 'Jesus inicia seu ministério público.' },
      { label: 'Crucificação e Ressurreição', year: 30, approximate: true, description: 'Morte e ressurreição de Jesus Cristo.' },
    ],
  },
  // Igreja Primitiva / Era Apostólica - 30 d.C. até 70 d.C.
  {
    id: 'igreja_primitiva',
    label: 'Igreja Primitiva / Era Apostólica',
    year_start: 30,
    year_end: 70,
    color: PERIOD_COLORS.igreja_primitiva,
    column: null, // toda largura
    events: [
      { label: 'Pentecostes', year: 30, approximate: true, description: 'Descida do Espírito Santo.' },
      { label: 'Martírio de Estevão', year: 33, approximate: true, description: 'Primeiro mártir cristão.' },
      { label: 'Pedro e Cornélio', year: 39, description: 'Pedro batiza o primeiro gentio.' },
      { label: 'Martírio de Tiago, irmão de João', year: 44, approximate: true, description: 'Tiago é martirizado por Herodes Agripa.' },
      { label: '1ª Viagem Missionária de Paulo', year: 47, year_end: 48, approximate: true, description: 'Primeira viagem missionária de Paulo.' },
      { label: 'Judeus Expulsos de Roma', year: 48, approximate: true, description: 'Cláudio expulsa os judeus de Roma.' },
      { label: 'Concílio de Jerusalém | Carta aos Gálatas | Segunda Viagem', year: 49, year_end: 51, approximate: true, description: 'Concílio de Jerusalém e segunda viagem missionária.' },
      { label: '1ª e 2ª Tessalonicenses', year: 51, approximate: true, description: 'Paulo escreve aos tessalonicenses.' },
      { label: 'Terceira Viagem Missionária de Paulo', year: 52, year_end: 57, approximate: true, description: 'Terceira viagem missionária de Paulo.' },
      { label: 'Carta aos Filipenses', year: 53, approximate: true, description: 'Paulo escreve aos filipenses.' },
      { label: '1ª e 2ª Coríntios', year: 55, approximate: true, description: 'Paulo escreve aos coríntios.' },
      { label: 'Evangelho de Marcos', year: 56, approximate: true, description: 'Marcos escreve seu evangelho.' },
      { label: 'Carta aos Romanos', year: 57, approximate: true, description: 'Paulo escreve aos romanos.' },
      { label: 'Evangelho de Mateus | Paulo preso em Cesaréia | Colossenses | Filemon', year: 58, year_end: 60, approximate: true, description: 'Mateus escreve seu evangelho; Paulo preso.' },
      { label: 'Paulo em Roma | Efésios | Lucas | Atos | Martírio de Tiago, irmão do Senhor', year: 61, year_end: 63, approximate: true, description: 'Paulo sob custódia em Roma; Lucas escreve.' },
      { label: '1ª Timóteo | Carta a Tito', year: 65, approximate: true, description: 'Paulo escreve cartas pastorais.' },
      { label: 'Revolta em Jerusalém. Início da guerra dos judeus', year: 66, description: 'Início da revolta judaica contra Roma.' },
      { label: 'Martírio de Pedro e Paulo | 1ª e 2ª Pedro | 2ª Timóteo | Hebreus', year: 67, approximate: true, description: 'Martírio dos apóstolos em Roma.' },
      { label: 'Destruição do Templo', year: 70, description: 'Romanos destroem o Templo de Jerusalém.' },
    ],
  },
  // Período Joanino / Apocalíptico - 90 d.C. até 100 d.C.
  {
    id: 'joanino',
    label: 'Período Joanino / Apocalíptico',
    year_start: 90,
    year_end: 100,
    color: PERIOD_COLORS.joanino,
    column: null, // toda largura
    events: [
      { label: 'Escrita do Apocalipse', year: 95, year_end: 96, description: 'João escreve o Apocalipse durante perseguição de Domiciano.' },
      { label: 'Perseguição sob Domiciano', year: 95, description: 'Domiciano persegue os cristãos.' },
    ],
  },
];

// Configuração da timeline
export const timelineConfig = {
  yearStart: -2700,
  yearEnd: 200,
  yearStep: 10, // intervalo de 10 anos
};

// Metadados
export const chronologyMeta = {
  title: 'Cronologia da Bíblia',
  subtitle: 'Tabela Cronológica Geral do Antigo e Novo Testamento',
  notes: 'Datas aproximadas; alguns eventos possuem faixas alternativas (ex.: Êxodo 1446 ou 1250 a.C.).',
};

// Funções auxiliares
export const yearToRowIndex = (year: number): number => {
  return Math.floor((year - timelineConfig.yearStart) / timelineConfig.yearStep);
};

export const rowIndexToYear = (index: number): number => {
  return timelineConfig.yearStart + (index * timelineConfig.yearStep);
};

export const formatYear = (year: number): string => {
  if (year < 0) {
    return `${Math.abs(year)} a.C.`;
  } else if (year === 0) {
    return '0';
  } else {
    return `${year} d.C.`;
  }
};

export const formatYearRange = (start: number, end: number): string => {
  return `${formatYear(start)} - ${formatYear(end)}`;
};

export const roundToYearStep = (year: number): number => {
  return Math.round(year / timelineConfig.yearStep) * timelineConfig.yearStep;
};

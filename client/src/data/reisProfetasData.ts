/**
 * Dados para a Timeline "Reis x Profetas"
 * 
 * Estrutura:
 * - Reis de Judá (Sul) - coluna esquerda
 * - Profetas divididos em 3 subcolunas:
 *   - Mensagem para Judá (Sul)
 *   - Mensagem para Outras Nações
 *   - Mensagem para Israel (Norte)
 * - Reis de Israel (Norte) - coluna direita
 * 
 * Fontes: Documento "Reis e Profetas - Linha do Tempo" de Cristiano Medeiros
 *         Imagens de referência cronológica
 */

// Tipos de avaliação moral dos reis
export type MoralEvaluation = 'bom' | 'mau' | 'arrependido' | 'assassinado';

// Interface para Reis
export interface King {
  id: string;
  name: string;
  alternateNames?: string[];
  kingdom: 'judah' | 'israel' | 'unified';
  yearStart: number; // Anos negativos = a.C.
  yearEnd: number;
  reignYears?: number;
  evaluation?: MoralEvaluation;
  references: string[];
  events?: KingEvent[];
  notes?: string;
}

export interface KingEvent {
  year: number;
  label: string;
  description?: string;
}

// Interface para Profetas
export interface Prophet {
  id: string;
  name: string;
  ministry: 'judah' | 'israel' | 'other_nations';
  targetNation?: string; // Para profetas de outras nações
  yearStart: number;
  yearEnd: number;
  references: string[];
  contemporaryKings?: string[];
  events?: ProphetEvent[];
  notes?: string;
}

export interface ProphetEvent {
  year: number;
  label: string;
  description?: string;
}

// Interface para eventos históricos importantes
export interface HistoricalEvent {
  id: string;
  year: number;
  label: string;
  description?: string;
  type: 'political' | 'religious' | 'military' | 'exile';
}

// Configuração da timeline
export const kingsTimelineConfig = {
  yearStart: -1050, // Início do Reino Unificado (Saul)
  yearEnd: -400,    // Pós-exílio (Malaquias)
  yearStep: 10,
};

// ============================================
// EVENTOS HISTÓRICOS IMPORTANTES
// ============================================
export const historicalEvents: HistoricalEvent[] = [
  {
    id: 'unified-kingdom',
    year: -1050,
    label: 'Reino Unificado',
    description: 'Início do Reino Unificado sob Saul',
    type: 'political',
  },
  {
    id: 'schism',
    year: -931,
    label: 'Cisma Hebraico',
    description: 'Divisão do Reino em Israel (Norte) e Judá (Sul)',
    type: 'political',
  },
  {
    id: 'fall-samaria',
    year: -722,
    label: 'Queda de Samaria',
    description: 'Cativeiro Assírio - Fim do Reino do Norte (Israel)',
    type: 'exile',
  },
  {
    id: 'babylonian-exile-start',
    year: -605,
    label: 'Início do Exílio Babilônico',
    description: 'Primeira deportação de judeus para Babilônia',
    type: 'exile',
  },
  {
    id: 'fall-jerusalem',
    year: -586,
    label: 'Queda de Jerusalém',
    description: 'Destruição do Templo e fim do Reino de Judá',
    type: 'exile',
  },
  {
    id: 'return-exile',
    year: -538,
    label: 'Repatriação dos Judeus',
    description: 'Decreto de Ciro permitindo retorno a Jerusalém',
    type: 'political',
  },
  {
    id: 'temple-rebuilt',
    year: -516,
    label: 'Reconstrução do Templo',
    description: 'Segundo Templo concluído',
    type: 'religious',
  },
];

// ============================================
// REIS DO REINO UNIFICADO
// ============================================
export const unifiedKings: King[] = [
  {
    id: 'saul',
    name: 'Saul',
    kingdom: 'unified',
    yearStart: -1050,
    yearEnd: -1010,
    reignYears: 40,
    evaluation: 'mau',
    references: ['1Sm 9-31'],
    notes: 'Primeiro rei de Israel, sob orientação de Samuel',
  },
  {
    id: 'david',
    name: 'Davi',
    kingdom: 'unified',
    yearStart: -1010,
    yearEnd: -970,
    reignYears: 40,
    evaluation: 'bom',
    references: ['1Sm 16 - 1Rs 2', '1Cr 11-29'],
    notes: 'Sob orientação de Samuel e Natã',
  },
  {
    id: 'solomon',
    name: 'Salomão',
    kingdom: 'unified',
    yearStart: -970,
    yearEnd: -931,
    reignYears: 40,
    evaluation: 'arrependido',
    references: ['1Rs 1-11', '2Cr 1-9'],
    notes: 'Sob orientação de Aías (1Rs 11:29-43)',
  },
];

// ============================================
// REIS DE JUDÁ (SUL)
// ============================================
export const kingsOfJudah: King[] = [
  {
    id: 'rehoboam',
    name: 'Roboão',
    kingdom: 'judah',
    yearStart: -931,
    yearEnd: -913,
    reignYears: 17,
    evaluation: 'mau',
    references: ['1Rs 12-14', '2Cr 10-12'],
  },
  {
    id: 'abijah',
    name: 'Abias',
    alternateNames: ['Abião'],
    kingdom: 'judah',
    yearStart: -913,
    yearEnd: -911,
    reignYears: 3,
    evaluation: 'mau',
    references: ['1Rs 15:1-8', '2Cr 13:1-22'],
  },
  {
    id: 'asa',
    name: 'Asa',
    kingdom: 'judah',
    yearStart: -911,
    yearEnd: -870,
    reignYears: 41,
    evaluation: 'bom',
    references: ['1Rs 15:9-24', '2Cr 14:1-16:14'],
  },
  {
    id: 'jehoshaphat',
    name: 'Josafá',
    kingdom: 'judah',
    yearStart: -870,
    yearEnd: -848,
    reignYears: 25,
    evaluation: 'bom',
    references: ['1Rs 22:41-50', '2Cr 17:1-20:37'],
  },
  {
    id: 'jehoram-judah',
    name: 'Jorão',
    alternateNames: ['Jeorão'],
    kingdom: 'judah',
    yearStart: -848,
    yearEnd: -841,
    reignYears: 8,
    evaluation: 'mau',
    references: ['2Rs 8:16-24', '2Cr 21:1-20'],
  },
  {
    id: 'ahaziah-judah',
    name: 'Acazias',
    kingdom: 'judah',
    yearStart: -841,
    yearEnd: -841,
    reignYears: 1,
    evaluation: 'mau',
    references: ['2Rs 8:25-29', '2Cr 22:1-9'],
  },
  {
    id: 'athaliah',
    name: 'Atalia',
    kingdom: 'judah',
    yearStart: -841,
    yearEnd: -835,
    reignYears: 6,
    evaluation: 'mau',
    references: ['2Rs 11:1-16', '2Cr 22-23'],
    notes: 'Rainha usurpadora',
  },
  {
    id: 'joash-judah',
    name: 'Jeoás',
    alternateNames: ['Joás'],
    kingdom: 'judah',
    yearStart: -835,
    yearEnd: -796,
    reignYears: 40,
    evaluation: 'bom',
    references: ['2Rs 11:17-12:21', '2Cr 23:16-24:27'],
  },
  {
    id: 'amaziah',
    name: 'Amazias',
    kingdom: 'judah',
    yearStart: -796,
    yearEnd: -767,
    reignYears: 29,
    evaluation: 'bom',
    references: ['2Rs 14:1-22', '2Cr 25:1-28'],
  },
  {
    id: 'uzziah',
    name: 'Uzias',
    alternateNames: ['Azarias'],
    kingdom: 'judah',
    yearStart: -767,
    yearEnd: -740,
    reignYears: 52,
    evaluation: 'bom',
    references: ['2Rs 15:1-7', '2Cr 26:1-23'],
  },
  {
    id: 'jotham',
    name: 'Jotão',
    kingdom: 'judah',
    yearStart: -740,
    yearEnd: -732,
    reignYears: 16,
    evaluation: 'bom',
    references: ['2Rs 15:32-38', '2Cr 27:1-9'],
  },
  {
    id: 'ahaz',
    name: 'Acaz',
    kingdom: 'judah',
    yearStart: -732,
    yearEnd: -716,
    reignYears: 16,
    evaluation: 'mau',
    references: ['2Rs 16:1-20', '2Cr 28:1-27'],
  },
  {
    id: 'hezekiah',
    name: 'Ezequias',
    kingdom: 'judah',
    yearStart: -716,
    yearEnd: -687,
    reignYears: 29,
    evaluation: 'bom',
    references: ['2Rs 18-20', '2Cr 29-32'],
  },
  {
    id: 'manasseh',
    name: 'Manassés',
    kingdom: 'judah',
    yearStart: -687,
    yearEnd: -642,
    reignYears: 55,
    evaluation: 'arrependido',
    references: ['2Rs 21:1-18', '2Cr 33:1-20'],
  },
  {
    id: 'amon',
    name: 'Amom',
    kingdom: 'judah',
    yearStart: -642,
    yearEnd: -640,
    reignYears: 2,
    evaluation: 'assassinado',
    references: ['2Rs 21:19-26', '2Cr 33:21-25'],
  },
  {
    id: 'josiah',
    name: 'Josias',
    kingdom: 'judah',
    yearStart: -640,
    yearEnd: -609,
    reignYears: 31,
    evaluation: 'bom',
    references: ['2Rs 22:1-23:30', '2Cr 34-35'],
  },
  {
    id: 'jehoahaz-judah',
    name: 'Jeoacaz',
    alternateNames: ['Salum'],
    kingdom: 'judah',
    yearStart: -609,
    yearEnd: -609,
    reignYears: 0.25, // 3 meses
    evaluation: 'mau',
    references: ['2Rs 23:31-33', '2Cr 36:1-4'],
  },
  {
    id: 'jehoiakim',
    name: 'Jeoiaquim',
    alternateNames: ['Eliaquim'],
    kingdom: 'judah',
    yearStart: -609,
    yearEnd: -598,
    reignYears: 11,
    evaluation: 'mau',
    references: ['2Rs 23:35-24:7', '2Cr 36:5-8'],
  },
  {
    id: 'jehoiachin',
    name: 'Joaquim',
    alternateNames: ['Jeconias'],
    kingdom: 'judah',
    yearStart: -598,
    yearEnd: -597,
    reignYears: 0.25, // 3 meses
    evaluation: 'mau',
    references: ['2Rs 24:8-17', '2Cr 36:9-10'],
  },
  {
    id: 'zedekiah',
    name: 'Zedequias',
    kingdom: 'judah',
    yearStart: -597,
    yearEnd: -586,
    reignYears: 11,
    evaluation: 'mau',
    references: ['2Rs 24:17-25:21', '2Cr 36:11-21'],
    notes: 'Último rei de Judá',
  },
];

// ============================================
// REIS DE ISRAEL (NORTE)
// ============================================
export const kingsOfIsrael: King[] = [
  {
    id: 'jeroboam-i',
    name: 'Jeroboão I',
    kingdom: 'israel',
    yearStart: -931,
    yearEnd: -910,
    reignYears: 22,
    evaluation: 'mau',
    references: ['1Rs 12:25-14:14'],
  },
  {
    id: 'nadab',
    name: 'Nadabe',
    kingdom: 'israel',
    yearStart: -910,
    yearEnd: -909,
    reignYears: 2,
    evaluation: 'assassinado',
    references: ['1Rs 15:25-31'],
  },
  {
    id: 'baasha',
    name: 'Baasa',
    kingdom: 'israel',
    yearStart: -909,
    yearEnd: -886,
    reignYears: 24,
    evaluation: 'mau',
    references: ['1Rs 15-16'],
  },
  {
    id: 'elah',
    name: 'Elá',
    kingdom: 'israel',
    yearStart: -886,
    yearEnd: -885,
    reignYears: 2,
    evaluation: 'assassinado',
    references: ['1Rs 16:8-14'],
  },
  {
    id: 'zimri',
    name: 'Zinri',
    kingdom: 'israel',
    yearStart: -885,
    yearEnd: -885,
    reignYears: 0.02, // 7 dias
    evaluation: 'mau',
    references: ['1Rs 16:15-20'],
  },
  {
    id: 'tibni',
    name: 'Tibni',
    kingdom: 'israel',
    yearStart: -885,
    yearEnd: -880,
    reignYears: 5,
    evaluation: 'mau',
    references: ['1Rs 16:21-22'],
    notes: 'Rival de Onri',
  },
  {
    id: 'omri',
    name: 'Onri',
    kingdom: 'israel',
    yearStart: -885,
    yearEnd: -874,
    reignYears: 12,
    evaluation: 'mau',
    references: ['1Rs 16:21-28'],
  },
  {
    id: 'ahab',
    name: 'Acabe',
    kingdom: 'israel',
    yearStart: -874,
    yearEnd: -853,
    reignYears: 22,
    evaluation: 'mau',
    references: ['1Rs 16:29-22:40'],
  },
  {
    id: 'ahaziah-israel',
    name: 'Acazias',
    kingdom: 'israel',
    yearStart: -853,
    yearEnd: -852,
    reignYears: 2,
    evaluation: 'mau',
    references: ['1Rs 22:51-53', '2Rs 1:1-18'],
  },
  {
    id: 'jehoram-israel',
    name: 'Jeorão',
    alternateNames: ['Jorão'],
    kingdom: 'israel',
    yearStart: -852,
    yearEnd: -841,
    reignYears: 12,
    evaluation: 'mau',
    references: ['2Rs 2:1-8:15'],
  },
  {
    id: 'jehu',
    name: 'Jeú',
    kingdom: 'israel',
    yearStart: -841,
    yearEnd: -814,
    reignYears: 28,
    evaluation: 'mau',
    references: ['2Rs 9:1-10:36'],
  },
  {
    id: 'jehoahaz-israel',
    name: 'Jeoacaz',
    kingdom: 'israel',
    yearStart: -814,
    yearEnd: -798,
    reignYears: 17,
    evaluation: 'mau',
    references: ['2Rs 13:1-9'],
  },
  {
    id: 'jehoash-israel',
    name: 'Joás',
    alternateNames: ['Jeoás'],
    kingdom: 'israel',
    yearStart: -798,
    yearEnd: -782,
    reignYears: 16,
    evaluation: 'mau',
    references: ['2Rs 13:10-25'],
  },
  {
    id: 'jeroboam-ii',
    name: 'Jeroboão II',
    kingdom: 'israel',
    yearStart: -782,
    yearEnd: -753,
    reignYears: 41,
    evaluation: 'mau',
    references: ['2Rs 14:23-29'],
  },
  {
    id: 'zechariah-israel',
    name: 'Zacarias',
    kingdom: 'israel',
    yearStart: -753,
    yearEnd: -752,
    reignYears: 0.5, // 6 meses
    evaluation: 'assassinado',
    references: ['2Rs 15:8-12'],
  },
  {
    id: 'shallum',
    name: 'Salum',
    kingdom: 'israel',
    yearStart: -752,
    yearEnd: -752,
    reignYears: 0.08, // 1 mês
    evaluation: 'assassinado',
    references: ['2Rs 15:13-15'],
  },
  {
    id: 'menahem',
    name: 'Menaém',
    kingdom: 'israel',
    yearStart: -752,
    yearEnd: -742,
    reignYears: 10,
    evaluation: 'mau',
    references: ['2Rs 15:16-22'],
  },
  {
    id: 'pekahiah',
    name: 'Pecaías',
    kingdom: 'israel',
    yearStart: -742,
    yearEnd: -740,
    reignYears: 2,
    evaluation: 'assassinado',
    references: ['2Rs 15:23-26'],
  },
  {
    id: 'pekah',
    name: 'Peca',
    kingdom: 'israel',
    yearStart: -740,
    yearEnd: -732,
    reignYears: 20,
    evaluation: 'mau',
    references: ['2Rs 15:27-31'],
  },
  {
    id: 'hoshea',
    name: 'Oséias',
    kingdom: 'israel',
    yearStart: -732,
    yearEnd: -722,
    reignYears: 9,
    evaluation: 'mau',
    references: ['2Rs 17:1-41'],
    notes: 'Último rei de Israel (Norte)',
  },
];

// ============================================
// PROFETAS PARA JUDÁ (SUL)
// ============================================
export const prophetsToJudah: Prophet[] = [
  {
    id: 'joel',
    name: 'Joel',
    ministry: 'judah',
    yearStart: -835,
    yearEnd: -796,
    references: ['Joel 1-3'],
    contemporaryKings: ['joash-judah'],
    notes: 'Data incerta, possivelmente durante o reinado de Joás',
  },
  {
    id: 'isaiah',
    name: 'Isaías',
    ministry: 'judah',
    yearStart: -740,
    yearEnd: -681,
    references: ['Isaías 1-66', '2Rs 19-20', '2Cr 26:22', '2Cr 32:20-32'],
    contemporaryKings: ['uzziah', 'jotham', 'ahaz', 'hezekiah', 'manasseh'],
  },
  {
    id: 'micah',
    name: 'Miqueias',
    ministry: 'judah',
    yearStart: -735,
    yearEnd: -700,
    references: ['Miqueias 1-7'],
    contemporaryKings: ['jotham', 'ahaz', 'hezekiah'],
  },
  {
    id: 'zephaniah',
    name: 'Sofonias',
    ministry: 'judah',
    yearStart: -640,
    yearEnd: -610,
    references: ['Sofonias 1-3'],
    contemporaryKings: ['josiah'],
  },
  {
    id: 'jeremiah',
    name: 'Jeremias',
    ministry: 'judah',
    yearStart: -626,
    yearEnd: -585,
    references: ['Jeremias 1-52', 'Lamentações'],
    contemporaryKings: ['josiah', 'jehoahaz-judah', 'jehoiakim', 'jehoiachin', 'zedekiah'],
  },
  {
    id: 'habakkuk',
    name: 'Habacuque',
    ministry: 'judah',
    yearStart: -610,
    yearEnd: -598,
    references: ['Habacuque 1-3'],
    contemporaryKings: ['jehoiakim', 'jehoiachin'],
  },
  {
    id: 'ezekiel',
    name: 'Ezequiel',
    ministry: 'judah',
    yearStart: -593,
    yearEnd: -571,
    references: ['Ezequiel 1-48'],
    notes: 'Profetizou durante o exílio babilônico',
  },
  {
    id: 'daniel',
    name: 'Daniel',
    ministry: 'judah',
    yearStart: -605,
    yearEnd: -536,
    references: ['Daniel 1-12'],
    notes: 'Profetizou durante o exílio babilônico',
  },
  {
    id: 'haggai',
    name: 'Ageu',
    ministry: 'judah',
    yearStart: -520,
    yearEnd: -520,
    references: ['Ageu 1-2'],
    notes: 'Pós-exílio',
  },
  {
    id: 'zechariah',
    name: 'Zacarias',
    ministry: 'judah',
    yearStart: -520,
    yearEnd: -480,
    references: ['Zacarias 1-14'],
    notes: 'Pós-exílio',
  },
  {
    id: 'malachi',
    name: 'Malaquias',
    ministry: 'judah',
    yearStart: -450,
    yearEnd: -430,
    references: ['Malaquias 1-4'],
    notes: 'Último profeta do AT',
  },
];

// ============================================
// PROFETAS PARA OUTRAS NAÇÕES
// ============================================
export const prophetsToOtherNations: Prophet[] = [
  {
    id: 'jonah',
    name: 'Jonas',
    ministry: 'other_nations',
    targetNation: 'Nínive (Assíria)',
    yearStart: -780,
    yearEnd: -760,
    references: ['Jonas 1-4', '2Rs 14:25'],
    contemporaryKings: ['jeroboam-ii'],
  },
  {
    id: 'nahum',
    name: 'Naum',
    ministry: 'other_nations',
    targetNation: 'Nínive (Assíria)',
    yearStart: -660,
    yearEnd: -612,
    references: ['Naum 1-3'],
    contemporaryKings: ['josiah'],
    notes: 'Profetizou a destruição de Nínive',
  },
  {
    id: 'obadiah',
    name: 'Obadias',
    ministry: 'other_nations',
    targetNation: 'Edom',
    yearStart: -586,
    yearEnd: -583,
    references: ['Obadias 1'],
    notes: 'Profetizou contra Edom após a queda de Jerusalém',
  },
];

// ============================================
// PROFETAS PARA ISRAEL (NORTE)
// ============================================
export const prophetsToIsrael: Prophet[] = [
  {
    id: 'elijah',
    name: 'Elias',
    ministry: 'israel',
    yearStart: -875,
    yearEnd: -848,
    references: ['1Rs 17-19', '1Rs 21', '2Rs 1-2'],
    contemporaryKings: ['ahab', 'ahaziah-israel', 'jehoram-israel'],
  },
  {
    id: 'elisha',
    name: 'Eliseu',
    ministry: 'israel',
    yearStart: -848,
    yearEnd: -798,
    references: ['2Rs 2:1-8:15', '2Rs 13:14-21'],
    contemporaryKings: ['jehoram-israel', 'jehu', 'jehoahaz-israel', 'jehoash-israel'],
  },
  {
    id: 'amos',
    name: 'Amós',
    ministry: 'israel',
    yearStart: -760,
    yearEnd: -750,
    references: ['Amós 1-9'],
    contemporaryKings: ['jeroboam-ii'],
    notes: 'Era de Judá mas profetizou para Israel',
  },
  {
    id: 'hosea',
    name: 'Oséias',
    ministry: 'israel',
    yearStart: -755,
    yearEnd: -715,
    references: ['Oséias 1-14'],
    contemporaryKings: ['jeroboam-ii', 'zechariah-israel', 'shallum', 'menahem', 'pekahiah', 'pekah', 'hoshea'],
  },
];

// ============================================
// LÍDERES PÓS-EXÍLIO
// ============================================
export const postExileLeaders = [
  {
    id: 'zerubbabel',
    name: 'Zorobabel',
    yearStart: -538,
    yearEnd: -516,
    role: 'Governador',
    references: ['Esdras 2-6', 'Ageu', 'Zacarias'],
  },
  {
    id: 'ezra',
    name: 'Esdras',
    yearStart: -458,
    yearEnd: -430,
    role: 'Sacerdote/Escriba',
    references: ['Esdras 7-10', 'Neemias 8'],
  },
  {
    id: 'nehemiah',
    name: 'Neemias',
    yearStart: -445,
    yearEnd: -430,
    role: 'Governador',
    references: ['Neemias 1-13'],
  },
];

// ============================================
// GOVERNANTES ESTRANGEIROS
// ============================================
export const foreignRulers = [
  {
    id: 'nebuchadnezzar',
    name: 'Nabucodonosor',
    empire: 'Babilônia',
    yearStart: -605,
    yearEnd: -562,
    references: ['2Rs 24-25', 'Daniel 1-4'],
  },
  {
    id: 'cyrus',
    name: 'Ciro',
    empire: 'Pérsia',
    yearStart: -559,
    yearEnd: -530,
    references: ['Esdras 1', 'Isaías 44:28-45:1'],
  },
  {
    id: 'darius-i',
    name: 'Dario I',
    empire: 'Pérsia',
    yearStart: -522,
    yearEnd: -486,
    references: ['Esdras 5-6', 'Ageu', 'Zacarias'],
  },
  {
    id: 'xerxes',
    name: 'Assuero',
    alternateNames: ['Xerxes'],
    empire: 'Pérsia',
    yearStart: -486,
    yearEnd: -465,
    references: ['Ester 1-10'],
  },
];

// ============================================
// CORES PARA VISUALIZAÇÃO
// ============================================
export const KINGS_COLORS = {
  judah: {
    good: '#1E40AF', // Azul escuro
    bad: '#7C3AED', // Roxo
    repented: '#059669', // Verde
    assassinated: '#DC2626', // Vermelho
  },
  israel: {
    good: '#1E40AF',
    bad: '#7C3AED',
    repented: '#059669',
    assassinated: '#DC2626',
  },
  unified: {
    good: '#1E40AF',
    bad: '#7C3AED',
    repented: '#059669',
    assassinated: '#DC2626',
  },
};

export const PROPHET_COLORS = {
  judah: '#166534', // Verde escuro
  other_nations: '#84CC16', // Verde limão
  israel: '#22C55E', // Verde médio
};

// ============================================
// FUNÇÕES AUXILIARES
// ============================================
export function formatYear(year: number): string {
  if (year < 0) {
    return `${Math.abs(year)} a.C.`;
  }
  return `${year} d.C.`;
}

export function getKingColor(king: King): string {
  const colors = KINGS_COLORS[king.kingdom];
  switch (king.evaluation) {
    case 'bom':
      return colors.good;
    case 'arrependido':
      return colors.repented;
    case 'assassinado':
      return colors.assassinated;
    default:
      return colors.bad;
  }
}

export function getProphetColor(prophet: Prophet): string {
  return PROPHET_COLORS[prophet.ministry];
}

// Combinar todos os reis em ordem cronológica
export function getAllKingsChronologically(): King[] {
  const allKings = [...unifiedKings, ...kingsOfJudah, ...kingsOfIsrael];
  return allKings.sort((a, b) => a.yearStart - b.yearStart);
}

// Obter reis ativos em um determinado ano
export function getActiveKings(year: number): { judah: King[], israel: King[], unified: King[] } {
  const result = {
    judah: [] as King[],
    israel: [] as King[],
    unified: [] as King[],
  };
  
  unifiedKings.forEach(king => {
    if (year >= king.yearStart && year <= king.yearEnd) {
      result.unified.push(king);
    }
  });
  
  kingsOfJudah.forEach(king => {
    if (year >= king.yearStart && year <= king.yearEnd) {
      result.judah.push(king);
    }
  });
  
  kingsOfIsrael.forEach(king => {
    if (year >= king.yearStart && year <= king.yearEnd) {
      result.israel.push(king);
    }
  });
  
  return result;
}

// Obter profetas ativos em um determinado ano
export function getActiveProphets(year: number): { judah: Prophet[], otherNations: Prophet[], israel: Prophet[] } {
  const result = {
    judah: [] as Prophet[],
    otherNations: [] as Prophet[],
    israel: [] as Prophet[],
  };
  
  prophetsToJudah.forEach(prophet => {
    if (year >= prophet.yearStart && year <= prophet.yearEnd) {
      result.judah.push(prophet);
    }
  });
  
  prophetsToOtherNations.forEach(prophet => {
    if (year >= prophet.yearStart && year <= prophet.yearEnd) {
      result.otherNations.push(prophet);
    }
  });
  
  prophetsToIsrael.forEach(prophet => {
    if (year >= prophet.yearStart && year <= prophet.yearEnd) {
      result.israel.push(prophet);
    }
  });
  
  return result;
}

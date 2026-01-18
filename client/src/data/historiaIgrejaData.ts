/**
 * Dados para a Timeline "História da Igreja"
 * 
 * Estrutura de 4 Colunas:
 * - Pessoas (Hereges, Apologetas, Avivalistas, Evangelistas, Grandes Teólogos, Grandes Pregadores)
 * - Instituições (Igreja Católica Romana, Igrejas Ortodoxas, Universidades, Ordens religiosas, Sociedades missionárias)
 * - Acontecimentos (Concílios, Sínodos, Debates teológicos, Movimentos, Avivamentos, Perseguições, Missões)
 * - Documentos (Credos, Confissões, Catecismos, Manifestos, Livros, Manuscritos, Traduções)
 * 
 * Fontes: 
 * - HISTORIA_IGREJA.ERA
 * - A Igreja Cristã na História - Franklin Ferreira
 * - História da Teologia Cristã - Roger E. Olson
 * - Uma História do Pensamento Cristão - Justo González (3 volumes)
 * - História da Teologia Cristã - Valter Brunelli
 */

// ============================================
// TIPOS E INTERFACES
// ============================================

// Tipos de Pessoas
export type PersonType = 
  | 'herege'           // Hereges
  | 'apologeta'        // Apologetas
  | 'avivalista'       // Avivalistas
  | 'evangelista'      // Evangelistas
  | 'teologo'          // Grandes Teólogos
  | 'pregador';        // Grandes Pregadores

// Tipos de Instituições
export type InstitutionType = 
  | 'igreja_catolica'      // Igreja Católica Romana
  | 'igreja_ortodoxa'      // Igrejas Ortodoxas
  | 'universidade'         // Universidades
  | 'ordem_religiosa'      // Ordens religiosas
  | 'sociedade_missionaria' // Sociedades missionárias
  | 'denominacao';         // Denominações protestantes

// Tipos de Acontecimentos
export type EventType = 
  | 'concilio'         // Concílios
  | 'sinodo'           // Sínodos
  | 'debate'           // Debates teológicos
  | 'movimento'        // Movimentos
  | 'avivamento'       // Avivamentos
  | 'perseguicao'      // Perseguições
  | 'missao';          // Missões

// Tipos de Documentos
export type DocumentType = 
  | 'credo'            // Credos
  | 'confissao'        // Confissões
  | 'catecismo'        // Catecismos
  | 'manifesto'        // Manifestos
  | 'livro'            // Livros
  | 'manuscrito'       // Manuscritos
  | 'traducao';        // Traduções

// Tipo de coluna
export type ColumnType = 'pessoas' | 'instituicoes' | 'acontecimentos' | 'documentos';

// Interface base para itens da timeline
interface TimelineItemBase {
  id: string;
  name: string;
  yearStart: number;  // Anos positivos = d.C.
  yearEnd?: number;
  description?: string;
  column: ColumnType;
}

// Interface para Pessoas
export interface ChurchPerson extends TimelineItemBase {
  column: 'pessoas';
  personType: PersonType;
  alternateNames?: string[];
  birthPlace?: string;
  deathPlace?: string;
  isMartyr?: boolean;
  keyWorks?: string[];
  notes?: string;
}

// Interface para Instituições
export interface ChurchInstitution extends TimelineItemBase {
  column: 'instituicoes';
  institutionType: InstitutionType;
  location?: string;
  founder?: string;
  notes?: string;
}

// Interface para Acontecimentos
export interface ChurchEvent extends TimelineItemBase {
  column: 'acontecimentos';
  eventType: EventType;
  location?: string;
  participants?: string[];
  outcome?: string;
  notes?: string;
}

// Interface para Documentos
export interface ChurchDocument extends TimelineItemBase {
  column: 'documentos';
  documentType: DocumentType;
  author?: string;
  language?: string;
  significance?: string;
  notes?: string;
}

// União de todos os tipos
export type ChurchHistoryItem = ChurchPerson | ChurchInstitution | ChurchEvent | ChurchDocument;

// ============================================
// CONFIGURAÇÃO DOS TIPOS COM CORES E ÍCONES
// ============================================

export const personTypeConfig: Record<PersonType, { label: string; color: string; bgColor: string; icon: string }> = {
  herege: { label: 'Herege', color: '#DC2626', bgColor: 'bg-red-600', icon: '⚠️' },
  apologeta: { label: 'Apologeta', color: '#2563EB', bgColor: 'bg-blue-600', icon: '🛡️' },
  avivalista: { label: 'Avivalista', color: '#EA580C', bgColor: 'bg-orange-600', icon: '🔥' },
  evangelista: { label: 'Evangelista', color: '#16A34A', bgColor: 'bg-green-600', icon: '📢' },
  teologo: { label: 'Grande Teólogo', color: '#7C3AED', bgColor: 'bg-violet-600', icon: '📚' },
  pregador: { label: 'Grande Pregador', color: '#0891B2', bgColor: 'bg-cyan-600', icon: '🎤' },
};

export const institutionTypeConfig: Record<InstitutionType, { label: string; color: string; bgColor: string; icon: string }> = {
  igreja_catolica: { label: 'Igreja Católica Romana', color: '#B8860B', bgColor: 'bg-amber-600', icon: '⛪' },
  igreja_ortodoxa: { label: 'Igreja Ortodoxa', color: '#7C3AED', bgColor: 'bg-violet-600', icon: '☦️' },
  universidade: { label: 'Universidade', color: '#1F2937', bgColor: 'bg-gray-800', icon: '🎓' },
  ordem_religiosa: { label: 'Ordem Religiosa', color: '#8B4513', bgColor: 'bg-amber-800', icon: '✝️' },
  sociedade_missionaria: { label: 'Sociedade Missionária', color: '#16A34A', bgColor: 'bg-green-600', icon: '🌍' },
  denominacao: { label: 'Denominação', color: '#2563EB', bgColor: 'bg-blue-600', icon: '🏛️' },
};

export const eventTypeConfig: Record<EventType, { label: string; color: string; bgColor: string; icon: string }> = {
  concilio: { label: 'Concílio', color: '#B8860B', bgColor: 'bg-amber-600', icon: '⚖️' },
  sinodo: { label: 'Sínodo', color: '#7C3AED', bgColor: 'bg-violet-600', icon: '📋' },
  debate: { label: 'Debate Teológico', color: '#0891B2', bgColor: 'bg-cyan-600', icon: '💬' },
  movimento: { label: 'Movimento', color: '#16A34A', bgColor: 'bg-green-600', icon: '🌊' },
  avivamento: { label: 'Avivamento', color: '#EA580C', bgColor: 'bg-orange-600', icon: '🔥' },
  perseguicao: { label: 'Perseguição', color: '#DC2626', bgColor: 'bg-red-600', icon: '⚔️' },
  missao: { label: 'Missão', color: '#2563EB', bgColor: 'bg-blue-600', icon: '🌍' },
};

export const documentTypeConfig: Record<DocumentType, { label: string; color: string; bgColor: string; icon: string }> = {
  credo: { label: 'Credo', color: '#B8860B', bgColor: 'bg-amber-600', icon: '📜' },
  confissao: { label: 'Confissão', color: '#7C3AED', bgColor: 'bg-violet-600', icon: '📖' },
  catecismo: { label: 'Catecismo', color: '#16A34A', bgColor: 'bg-green-600', icon: '📕' },
  manifesto: { label: 'Manifesto', color: '#DC2626', bgColor: 'bg-red-600', icon: '📣' },
  livro: { label: 'Livro', color: '#2563EB', bgColor: 'bg-blue-600', icon: '📚' },
  manuscrito: { label: 'Manuscrito', color: '#8B4513', bgColor: 'bg-amber-800', icon: '📝' },
  traducao: { label: 'Tradução', color: '#0891B2', bgColor: 'bg-cyan-600', icon: '🌐' },
};

// ============================================
// CONFIGURAÇÃO DA TIMELINE
// ============================================

export const churchHistoryTimelineConfig = {
  yearStart: 30,      // Pentecostes
  yearEnd: 2000,      // Dias atuais
  yearStep: 10,
};

// Formatar ano para exibição
export function formatYear(year: number): string {
  return `${year} d.C.`;
}

// ============================================
// DADOS: PESSOAS
// ============================================

export const churchPersons: ChurchPerson[] = [
  // ==========================================
  // PAIS APOSTÓLICOS (30-150 d.C.)
  // ==========================================
  {
    id: 'hermas-roma',
    name: 'Hermas de Roma',
    yearStart: 58,
    yearEnd: 100,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Autor de "O Pastor", obra apocalíptica popular na Igreja primitiva',
    keyWorks: ['O Pastor'],
  },
  {
    id: 'clemente-roma',
    name: 'Clemente de Roma',
    yearStart: 92,
    yearEnd: 101,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Bispo de Roma, autor da Primeira Epístola de Clemente',
    keyWorks: ['Primeira Epístola de Clemente'],
  },
  {
    id: 'inacio-antioquia',
    name: 'Inácio de Antioquia',
    yearStart: 67,
    yearEnd: 110,
    column: 'pessoas',
    personType: 'teologo',
    isMartyr: true,
    description: 'Bispo de Antioquia, martirizado em Roma, escreveu 7 epístolas',
    keyWorks: ['Epístolas aos Efésios, Magnésios, Tralianos, Romanos, Filadélfios, Esmirnenses e a Policarpo'],
  },
  {
    id: 'policarpo-esmirna',
    name: 'Policarpo de Esmirna',
    yearStart: 69,
    yearEnd: 155,
    column: 'pessoas',
    personType: 'teologo',
    isMartyr: true,
    description: 'Discípulo do apóstolo João, bispo de Esmirna, martirizado aos 86 anos',
    keyWorks: ['Epístola aos Filipenses'],
  },

  // ==========================================
  // APOLOGETAS E PAIS DA IGREJA (100-300 d.C.)
  // ==========================================
  {
    id: 'justino-martir',
    name: 'Justino Mártir',
    yearStart: 100,
    yearEnd: 166,
    column: 'pessoas',
    personType: 'apologeta',
    isMartyr: true,
    description: 'Primeiro grande apologeta cristão, defendeu a fé perante imperadores romanos',
    keyWorks: ['Primeira Apologia', 'Segunda Apologia', 'Diálogo com Trifão'],
  },
  {
    id: 'irineu-lyon',
    name: 'Irineu de Lyon',
    yearStart: 115,
    yearEnd: 200,
    column: 'pessoas',
    personType: 'teologo',
    isMartyr: true,
    description: 'Bispo de Lyon, combateu o gnosticismo, discípulo de Policarpo',
    keyWorks: ['Contra as Heresias', 'Demonstração da Pregação Apostólica'],
  },
  {
    id: 'tertuliano',
    name: 'Tertuliano',
    yearStart: 150,
    yearEnd: 240,
    column: 'pessoas',
    personType: 'apologeta',
    description: 'Pai da teologia latina, primeiro a usar o termo "Trindade"',
    birthPlace: 'Cartago',
    keyWorks: ['Apologético', 'Contra Marcião', 'Sobre a Prescrição dos Hereges'],
  },
  {
    id: 'clemente-alexandria',
    name: 'Clemente de Alexandria',
    yearStart: 150,
    yearEnd: 220,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Líder da Escola Catequética de Alexandria, harmonizou fé e filosofia',
    keyWorks: ['Protréptico', 'Pedagogo', 'Stromata'],
  },
  {
    id: 'origenes',
    name: 'Orígenes',
    yearStart: 185,
    yearEnd: 254,
    column: 'pessoas',
    personType: 'teologo',
    isMartyr: true,
    description: 'Grande erudito de Alexandria, pai da exegese bíblica, algumas doutrinas controversas',
    keyWorks: ['Hexapla', 'De Principiis', 'Contra Celso'],
    notes: 'Algumas de suas doutrinas foram posteriormente condenadas',
  },
  {
    id: 'hipolito-roma',
    name: 'Hipólito de Roma',
    yearStart: 198,
    yearEnd: 236,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Teólogo romano, autor de Refutação de Todas as Heresias',
    keyWorks: ['Refutação de Todas as Heresias', 'Tradição Apostólica'],
  },
  {
    id: 'cipriano-cartago',
    name: 'Cipriano de Cartago',
    yearStart: 200,
    yearEnd: 258,
    column: 'pessoas',
    personType: 'teologo',
    isMartyr: true,
    description: 'Bispo de Cartago, desenvolveu eclesiologia, martirizado na perseguição de Valeriano',
    keyWorks: ['Sobre a Unidade da Igreja', 'Sobre os Lapsos'],
  },

  // ==========================================
  // PAIS NICENOS E PÓS-NICENOS (300-600 d.C.)
  // ==========================================
  {
    id: 'eusebio-cesareia',
    name: 'Eusébio de Cesareia',
    yearStart: 260,
    yearEnd: 340,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Pai da história eclesiástica, conselheiro de Constantino',
    keyWorks: ['História Eclesiástica', 'Vida de Constantino', 'Preparação Evangélica'],
  },
  {
    id: 'atanasio',
    name: 'Atanásio de Alexandria',
    yearStart: 296,
    yearEnd: 373,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Defensor da divindade de Cristo contra o arianismo, exilado 5 vezes',
    keyWorks: ['Sobre a Encarnação', 'Discursos contra os Arianos', 'Vida de Antônio'],
  },
  {
    id: 'basilio-grande',
    name: 'Basílio, o Grande',
    yearStart: 329,
    yearEnd: 379,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Pai Capadócio, bispo de Cesareia, desenvolveu doutrina do Espírito Santo',
    keyWorks: ['Sobre o Espírito Santo', 'Hexameron', 'Regras Monásticas'],
  },
  {
    id: 'gregorio-nazianzeno',
    name: 'Gregório de Nazianzo',
    yearStart: 330,
    yearEnd: 390,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Pai Capadócio, "O Teólogo", eloquente defensor da Trindade',
    keyWorks: ['Cinco Discursos Teológicos', 'Orações'],
  },
  {
    id: 'gregorio-nissa',
    name: 'Gregório de Nissa',
    yearStart: 335,
    yearEnd: 395,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Pai Capadócio, irmão de Basílio, filósofo e místico',
    keyWorks: ['Vida de Moisés', 'Grande Catequese'],
  },
  {
    id: 'ambrosio-milao',
    name: 'Ambrósio de Milão',
    yearStart: 340,
    yearEnd: 397,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Bispo de Milão, mentor de Agostinho, enfrentou imperadores',
    keyWorks: ['Sobre os Deveres dos Ministros', 'Sobre o Espírito Santo'],
  },
  {
    id: 'jeronimo',
    name: 'Jerônimo',
    yearStart: 340,
    yearEnd: 419,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Tradutor da Vulgata Latina, grande erudito bíblico',
    keyWorks: ['Vulgata Latina', 'Comentários Bíblicos', 'Sobre Homens Ilustres'],
  },
  {
    id: 'joao-crisostomo',
    name: 'João Crisóstomo',
    yearStart: 347,
    yearEnd: 407,
    column: 'pessoas',
    personType: 'pregador',
    description: '"Boca de Ouro", maior pregador da Igreja antiga, patriarca de Constantinopla',
    keyWorks: ['Homilias sobre Mateus', 'Homilias sobre Romanos', 'Sobre o Sacerdócio'],
  },
  {
    id: 'agostinho',
    name: 'Agostinho de Hipona',
    yearStart: 354,
    yearEnd: 430,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Maior teólogo da Igreja antiga, bispo de Hipona, influenciou toda a teologia ocidental',
    keyWorks: ['Confissões', 'A Cidade de Deus', 'Sobre a Trindade', 'Sobre a Graça e o Livre Arbítrio'],
  },

  // ==========================================
  // HEREGES ANTIGOS
  // ==========================================
  {
    id: 'marciao',
    name: 'Marcião',
    yearStart: 85,
    yearEnd: 160,
    column: 'pessoas',
    personType: 'herege',
    description: 'Rejeitou o Antigo Testamento, criou seu próprio cânon',
    notes: 'Excomungado em 144 d.C.',
  },
  {
    id: 'ario',
    name: 'Ário',
    yearStart: 256,
    yearEnd: 336,
    column: 'pessoas',
    personType: 'herege',
    description: 'Negou a divindade plena de Cristo, causou a controvérsia ariana',
    notes: 'Condenado no Concílio de Niceia (325)',
  },
  {
    id: 'pelagio',
    name: 'Pelágio',
    yearStart: 354,
    yearEnd: 418,
    column: 'pessoas',
    personType: 'herege',
    description: 'Negou o pecado original e a necessidade da graça',
    notes: 'Condenado no Concílio de Éfeso (431)',
  },
  {
    id: 'nestorio',
    name: 'Nestório',
    yearStart: 386,
    yearEnd: 450,
    column: 'pessoas',
    personType: 'herege',
    description: 'Patriarca de Constantinopla, separou as naturezas de Cristo',
    notes: 'Condenado no Concílio de Éfeso (431)',
  },
  {
    id: 'eutiques',
    name: 'Eutiques',
    yearStart: 378,
    yearEnd: 454,
    column: 'pessoas',
    personType: 'herege',
    description: 'Monofisita, fundiu as naturezas de Cristo',
    notes: 'Condenado no Concílio de Calcedônia (451)',
  },

  // ==========================================
  // IDADE MÉDIA (600-1500 d.C.)
  // ==========================================
  {
    id: 'gregorio-grande',
    name: 'Gregório I (o Grande)',
    yearStart: 540,
    yearEnd: 604,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Primeiro papa medieval, reformador, missionário, autor',
    keyWorks: ['Regra Pastoral', 'Moralia em Jó', 'Diálogos'],
  },
  {
    id: 'bonifacio',
    name: 'Bonifácio',
    yearStart: 675,
    yearEnd: 754,
    column: 'pessoas',
    personType: 'evangelista',
    isMartyr: true,
    description: 'Apóstolo da Germânia, evangelizou os povos germânicos',
  },
  {
    id: 'anselmo-cantuaria',
    name: 'Anselmo de Cantuária',
    yearStart: 1033,
    yearEnd: 1109,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Pai da escolástica, desenvolveu argumento ontológico e teoria da satisfação',
    keyWorks: ['Proslogion', 'Cur Deus Homo', 'Monologion'],
  },
  {
    id: 'abelardo',
    name: 'Pedro Abelardo',
    yearStart: 1079,
    yearEnd: 1142,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Filósofo e teólogo, desenvolveu teoria da influência moral da expiação',
    keyWorks: ['Sic et Non', 'Theologia'],
  },
  {
    id: 'bernardo-claraval',
    name: 'Bernardo de Claraval',
    yearStart: 1090,
    yearEnd: 1153,
    column: 'pessoas',
    personType: 'pregador',
    description: 'Místico cisterciense, pregador das Cruzadas, reformador',
    keyWorks: ['Sermões sobre Cânticos', 'Sobre o Amor de Deus'],
  },
  {
    id: 'francisco-assis',
    name: 'Francisco de Assis',
    yearStart: 1182,
    yearEnd: 1226,
    column: 'pessoas',
    personType: 'evangelista',
    description: 'Fundador dos Franciscanos, pregador da pobreza e simplicidade',
  },
  {
    id: 'tomas-aquino',
    name: 'Tomás de Aquino',
    yearStart: 1225,
    yearEnd: 1274,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Maior teólogo escolástico, sintetizou fé e razão aristotélica',
    keyWorks: ['Suma Teológica', 'Suma Contra os Gentios'],
  },
  {
    id: 'duns-scotus',
    name: 'Duns Scotus',
    yearStart: 1265,
    yearEnd: 1308,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Teólogo franciscano, "Doutor Sutil"',
    keyWorks: ['Ordinatio', 'Quodlibeta'],
  },
  {
    id: 'wycliffe',
    name: 'John Wycliffe',
    yearStart: 1320,
    yearEnd: 1384,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Precursor da Reforma, traduziu a Bíblia para o inglês, criticou o papado',
    keyWorks: ['Bíblia de Wycliffe', 'De Civili Dominio'],
  },
  {
    id: 'jan-hus',
    name: 'Jan Hus',
    yearStart: 1369,
    yearEnd: 1415,
    column: 'pessoas',
    personType: 'teologo',
    isMartyr: true,
    description: 'Precursor da Reforma na Boêmia, queimado como herege',
    keyWorks: ['De Ecclesia'],
  },
  {
    id: 'tomas-kempis',
    name: 'Tomás de Kempis',
    yearStart: 1379,
    yearEnd: 1471,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Autor de "Imitação de Cristo", membro dos Irmãos da Vida Comum',
    keyWorks: ['Imitação de Cristo'],
  },
  {
    id: 'savonarola',
    name: 'Girolamo Savonarola',
    yearStart: 1452,
    yearEnd: 1498,
    column: 'pessoas',
    personType: 'pregador',
    isMartyr: true,
    description: 'Pregador dominicano de Florença, reformador moral, executado',
  },

  // ==========================================
  // REFORMA PROTESTANTE (1500-1600 d.C.)
  // ==========================================
  {
    id: 'erasmo',
    name: 'Erasmo de Roterdã',
    yearStart: 1466,
    yearEnd: 1536,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Humanista, preparou edição crítica do NT grego, criticou abusos da Igreja',
    keyWorks: ['Novum Instrumentum', 'Elogio da Loucura'],
  },
  {
    id: 'lutero',
    name: 'Martinho Lutero',
    yearStart: 1483,
    yearEnd: 1546,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Pai da Reforma Protestante, redescobriu a justificação pela fé',
    keyWorks: ['95 Teses', 'Catecismo Maior', 'Catecismo Menor', 'Comentário de Romanos', 'Comentário de Gálatas'],
  },
  {
    id: 'zwinglio',
    name: 'Ulrico Zuínglio',
    yearStart: 1484,
    yearEnd: 1531,
    column: 'pessoas',
    personType: 'teologo',
    isMartyr: true,
    description: 'Reformador de Zurique, morto em batalha',
    keyWorks: ['67 Artigos', 'Comentário sobre a Verdadeira e Falsa Religião'],
  },
  {
    id: 'farel',
    name: 'Guilherme Farel',
    yearStart: 1489,
    yearEnd: 1565,
    column: 'pessoas',
    personType: 'evangelista',
    description: 'Reformador francês, convenceu Calvino a ficar em Genebra',
  },
  {
    id: 'cranmer',
    name: 'Thomas Cranmer',
    yearStart: 1489,
    yearEnd: 1556,
    column: 'pessoas',
    personType: 'teologo',
    isMartyr: true,
    description: 'Arcebispo de Cantuária, autor do Livro de Oração Comum',
    keyWorks: ['Livro de Oração Comum', '42 Artigos'],
  },
  {
    id: 'tyndale',
    name: 'William Tyndale',
    yearStart: 1494,
    yearEnd: 1536,
    column: 'pessoas',
    personType: 'teologo',
    isMartyr: true,
    description: 'Tradutor da Bíblia para o inglês, martirizado',
    keyWorks: ['Bíblia de Tyndale'],
  },
  {
    id: 'melanchthon',
    name: 'Filipe Melâncton',
    yearStart: 1497,
    yearEnd: 1560,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Braço direito de Lutero, sistematizador da teologia luterana',
    keyWorks: ['Loci Communes', 'Confissão de Augsburgo'],
  },
  {
    id: 'calvino',
    name: 'João Calvino',
    yearStart: 1509,
    yearEnd: 1564,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Reformador de Genebra, maior sistematizador da teologia reformada',
    keyWorks: ['Institutas da Religião Cristã', 'Comentários Bíblicos'],
  },
  {
    id: 'knox',
    name: 'John Knox',
    yearStart: 1510,
    yearEnd: 1572,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Reformador da Escócia, fundador do presbiterianismo escocês',
    keyWorks: ['História da Reforma na Escócia'],
  },
  {
    id: 'beza',
    name: 'Teodoro Beza',
    yearStart: 1519,
    yearEnd: 1605,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Sucessor de Calvino em Genebra, desenvolveu a teologia reformada',
    keyWorks: ['Codex Bezae', 'Tabula Praedestinationis'],
  },

  // ==========================================
  // PÓS-REFORMA E PURITANISMO (1600-1700 d.C.)
  // ==========================================
  {
    id: 'arminius',
    name: 'Jacó Armínio',
    yearStart: 1560,
    yearEnd: 1609,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Teólogo holandês, questionou a predestinação calvinista',
    keyWorks: ['Declaração de Sentimentos'],
  },
  {
    id: 'john-owen',
    name: 'John Owen',
    yearStart: 1616,
    yearEnd: 1683,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Maior teólogo puritano, vice-chanceler de Oxford',
    keyWorks: ['A Morte da Morte na Morte de Cristo', 'Comunhão com Deus'],
  },
  {
    id: 'bunyan',
    name: 'John Bunyan',
    yearStart: 1628,
    yearEnd: 1688,
    column: 'pessoas',
    personType: 'pregador',
    description: 'Pregador batista, autor de O Peregrino',
    keyWorks: ['O Peregrino', 'Graça Abundante'],
  },
  {
    id: 'spener',
    name: 'Filipe Jacó Spener',
    yearStart: 1635,
    yearEnd: 1705,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Pai do Pietismo alemão',
    keyWorks: ['Pia Desideria'],
  },
  {
    id: 'francke',
    name: 'August Hermann Francke',
    yearStart: 1663,
    yearEnd: 1727,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Líder pietista, fundou orfanatos e escolas em Halle',
  },

  // ==========================================
  // AVIVAMENTOS E MISSÕES (1700-1900 d.C.)
  // ==========================================
  {
    id: 'zinzendorf',
    name: 'Nicolau von Zinzendorf',
    yearStart: 1700,
    yearEnd: 1760,
    column: 'pessoas',
    personType: 'avivalista',
    description: 'Líder dos Morávios, pioneiro das missões modernas',
  },
  {
    id: 'jonathan-edwards',
    name: 'Jonathan Edwards',
    yearStart: 1703,
    yearEnd: 1758,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Maior teólogo americano, líder do Grande Despertar',
    keyWorks: ['Pecadores nas Mãos de um Deus Irado', 'Liberdade da Vontade', 'Afeições Religiosas'],
  },
  {
    id: 'john-wesley',
    name: 'John Wesley',
    yearStart: 1703,
    yearEnd: 1791,
    column: 'pessoas',
    personType: 'avivalista',
    description: 'Fundador do Metodismo, pregador itinerante',
    keyWorks: ['Sermões', 'Notas sobre o Novo Testamento'],
  },
  {
    id: 'charles-wesley',
    name: 'Charles Wesley',
    yearStart: 1707,
    yearEnd: 1788,
    column: 'pessoas',
    personType: 'avivalista',
    description: 'Hinólogo metodista, escreveu mais de 6.000 hinos',
    keyWorks: ['Hinos e Poemas Sagrados'],
  },
  {
    id: 'whitefield',
    name: 'George Whitefield',
    yearStart: 1714,
    yearEnd: 1770,
    column: 'pessoas',
    personType: 'pregador',
    description: 'Maior pregador do Grande Despertar, pregou para milhões',
  },
  {
    id: 'william-carey',
    name: 'William Carey',
    yearStart: 1761,
    yearEnd: 1834,
    column: 'pessoas',
    personType: 'evangelista',
    description: 'Pai das missões modernas, missionário na Índia',
    keyWorks: ['Investigação sobre a Obrigação dos Cristãos'],
  },
  {
    id: 'charles-finney',
    name: 'Charles Finney',
    yearStart: 1792,
    yearEnd: 1875,
    column: 'pessoas',
    personType: 'avivalista',
    description: 'Líder do Segundo Grande Despertar, evangelista',
    keyWorks: ['Palestras sobre Avivamentos'],
  },
  {
    id: 'charles-hodge',
    name: 'Charles Hodge',
    yearStart: 1797,
    yearEnd: 1878,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Teólogo de Princeton, defensor da ortodoxia reformada',
    keyWorks: ['Teologia Sistemática'],
  },
  {
    id: 'spurgeon',
    name: 'Charles H. Spurgeon',
    yearStart: 1834,
    yearEnd: 1892,
    column: 'pessoas',
    personType: 'pregador',
    description: '"Príncipe dos Pregadores", pastor do Tabernáculo Metropolitano',
    keyWorks: ['Tesouro de Davi', 'Sermões'],
  },
  {
    id: 'moody',
    name: 'Dwight L. Moody',
    yearStart: 1837,
    yearEnd: 1899,
    column: 'pessoas',
    personType: 'evangelista',
    description: 'Grande evangelista americano, fundou escolas e conferências',
  },
  {
    id: 'hudson-taylor',
    name: 'Hudson Taylor',
    yearStart: 1832,
    yearEnd: 1905,
    column: 'pessoas',
    personType: 'evangelista',
    description: 'Missionário na China, fundou a Missão para o Interior da China',
  },
  {
    id: 'bb-warfield',
    name: 'B. B. Warfield',
    yearStart: 1851,
    yearEnd: 1921,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Teólogo de Princeton, defensor da inerrância bíblica',
    keyWorks: ['Inspiração e Autoridade da Bíblia'],
  },
  {
    id: 'abraham-kuyper',
    name: 'Abraham Kuyper',
    yearStart: 1837,
    yearEnd: 1920,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Teólogo, jornalista e primeiro-ministro holandês, desenvolveu neocalvinismo',
    keyWorks: ['Palestras sobre o Calvinismo'],
  },

  // ==========================================
  // SÉCULO XX (1900-2000 d.C.)
  // ==========================================
  {
    id: 'machen',
    name: 'J. Gresham Machen',
    yearStart: 1881,
    yearEnd: 1937,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Defensor do cristianismo histórico contra o liberalismo',
    keyWorks: ['Cristianismo e Liberalismo', 'A Origem da Religião de Paulo'],
  },
  {
    id: 'karl-barth',
    name: 'Karl Barth',
    yearStart: 1886,
    yearEnd: 1968,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Maior teólogo do século XX, fundador da neo-ortodoxia',
    keyWorks: ['Carta aos Romanos', 'Dogmática Eclesiástica'],
  },
  {
    id: 'cornelius-vantil',
    name: 'Cornelius Van Til',
    yearStart: 1895,
    yearEnd: 1987,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Desenvolveu a apologética pressuposicional',
    keyWorks: ['Defesa da Fé', 'Introdução à Teologia Sistemática'],
  },
  {
    id: 'cs-lewis',
    name: 'C. S. Lewis',
    yearStart: 1898,
    yearEnd: 1963,
    column: 'pessoas',
    personType: 'apologeta',
    description: 'Apologeta anglicano, autor de Crônicas de Nárnia',
    keyWorks: ['Cristianismo Puro e Simples', 'Cartas de um Diabo a seu Aprendiz', 'O Problema do Sofrimento'],
  },
  {
    id: 'martyn-lloyd-jones',
    name: 'Martyn Lloyd-Jones',
    yearStart: 1899,
    yearEnd: 1981,
    column: 'pessoas',
    personType: 'pregador',
    description: 'Grande pregador galês, pastor da Capela de Westminster',
    keyWorks: ['Estudos no Sermão do Monte', 'Romanos'],
  },
  {
    id: 'billy-graham',
    name: 'Billy Graham',
    yearStart: 1918,
    yearEnd: 2018,
    column: 'pessoas',
    personType: 'evangelista',
    description: 'Maior evangelista do século XX, pregou para bilhões',
  },
  {
    id: 'john-stott',
    name: 'John Stott',
    yearStart: 1921,
    yearEnd: 2011,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Líder evangélico anglicano, autor prolífico',
    keyWorks: ['A Cruz de Cristo', 'Cristianismo Básico'],
  },
  {
    id: 'francis-schaeffer',
    name: 'Francis Schaeffer',
    yearStart: 1912,
    yearEnd: 1984,
    column: 'pessoas',
    personType: 'apologeta',
    description: 'Apologeta e filósofo, fundou L\'Abri',
    keyWorks: ['O Deus que Intervém', 'Como Viveremos?'],
  },
  {
    id: 'rc-sproul',
    name: 'R. C. Sproul',
    yearStart: 1939,
    yearEnd: 2017,
    column: 'pessoas',
    personType: 'teologo',
    description: 'Teólogo reformado, fundou Ligonier Ministries',
    keyWorks: ['A Santidade de Deus', 'Eleitos de Deus'],
  },
  {
    id: 'john-piper',
    name: 'John Piper',
    yearStart: 1946,
    column: 'pessoas',
    personType: 'pregador',
    description: 'Pastor e teólogo, fundou Desiring God',
    keyWorks: ['Desejando Deus', 'Não Desperdice sua Vida'],
  },
];

// ============================================
// DADOS: INSTITUIÇÕES
// ============================================

export const churchInstitutions: ChurchInstitution[] = [
  // Igrejas e Denominações
  {
    id: 'igreja-jerusalem',
    name: 'Igreja de Jerusalém',
    yearStart: 30,
    column: 'instituicoes',
    institutionType: 'denominacao',
    description: 'Primeira comunidade cristã, fundada no Pentecostes',
    location: 'Jerusalém',
  },
  {
    id: 'igreja-antioquia',
    name: 'Igreja de Antioquia',
    yearStart: 40,
    column: 'instituicoes',
    institutionType: 'denominacao',
    description: 'Primeira igreja gentílica significativa, base missionária de Paulo',
    location: 'Antioquia',
  },
  {
    id: 'escola-alexandria',
    name: 'Escola Catequética de Alexandria',
    yearStart: 180,
    yearEnd: 400,
    column: 'instituicoes',
    institutionType: 'universidade',
    description: 'Centro de ensino teológico, liderada por Clemente e Orígenes',
    location: 'Alexandria',
  },
  {
    id: 'monasticismo',
    name: 'Início do Monasticismo',
    yearStart: 270,
    column: 'instituicoes',
    institutionType: 'ordem_religiosa',
    description: 'Antônio de Tebas desenvolve o monasticismo no deserto',
    founder: 'Antônio de Tebas',
    location: 'Egito',
  },
  {
    id: 'movimento-cluny',
    name: 'Movimento de Cluny',
    yearStart: 910,
    column: 'instituicoes',
    institutionType: 'ordem_religiosa',
    description: 'Reforma monástica que influenciou toda a Europa',
    location: 'Cluny, França',
  },
  {
    id: 'cisma-oriente-ocidente',
    name: 'Cisma Oriente-Ocidente',
    yearStart: 1054,
    column: 'instituicoes',
    institutionType: 'igreja_ortodoxa',
    description: 'Divisão entre Igreja Católica Romana e Igrejas Ortodoxas',
  },
  {
    id: 'ordem-franciscanos',
    name: 'Ordem dos Franciscanos',
    yearStart: 1209,
    column: 'instituicoes',
    institutionType: 'ordem_religiosa',
    description: 'Ordem mendicante fundada por Francisco de Assis',
    founder: 'Francisco de Assis',
    location: 'Assis, Itália',
  },
  {
    id: 'ordem-dominicanos',
    name: 'Ordem dos Dominicanos',
    yearStart: 1215,
    column: 'instituicoes',
    institutionType: 'ordem_religiosa',
    description: 'Ordem dos Pregadores, fundada por Domingos de Gusmão',
    founder: 'Domingos de Gusmão',
    location: 'Toulouse, França',
  },
  {
    id: 'universidade-paris',
    name: 'Universidade de Paris',
    yearStart: 1150,
    column: 'instituicoes',
    institutionType: 'universidade',
    description: 'Centro de teologia escolástica medieval',
    location: 'Paris, França',
  },
  {
    id: 'universidade-oxford',
    name: 'Universidade de Oxford',
    yearStart: 1167,
    column: 'instituicoes',
    institutionType: 'universidade',
    location: 'Oxford, Inglaterra',
  },
  {
    id: 'irmaos-vida-comum',
    name: 'Irmãos da Vida Comum',
    yearStart: 1380,
    column: 'instituicoes',
    institutionType: 'ordem_religiosa',
    description: 'Movimento de devoção moderna, influenciou a Reforma',
    founder: 'Gerhard Groote',
    location: 'Países Baixos',
  },
  {
    id: 'igreja-luterana',
    name: 'Igreja Luterana',
    yearStart: 1517,
    column: 'instituicoes',
    institutionType: 'denominacao',
    description: 'Primeira denominação protestante',
    founder: 'Martinho Lutero',
    location: 'Alemanha',
  },
  {
    id: 'anabatistas',
    name: 'Movimento Anabatista',
    yearStart: 1525,
    column: 'instituicoes',
    institutionType: 'denominacao',
    description: 'Reforma Radical, batismo de adultos',
    location: 'Zurique, Suíça',
  },
  {
    id: 'igreja-anglicana',
    name: 'Igreja da Inglaterra (Anglicana)',
    yearStart: 1534,
    column: 'instituicoes',
    institutionType: 'denominacao',
    description: 'Separação de Roma sob Henrique VIII',
    location: 'Inglaterra',
  },
  {
    id: 'ordem-jesuitas',
    name: 'Companhia de Jesus (Jesuítas)',
    yearStart: 1540,
    column: 'instituicoes',
    institutionType: 'ordem_religiosa',
    description: 'Ordem da Contrarreforma, fundada por Inácio de Loyola',
    founder: 'Inácio de Loyola',
    location: 'Roma',
  },
  {
    id: 'igreja-presbiteriana-escocia',
    name: 'Igreja da Escócia (Presbiteriana)',
    yearStart: 1560,
    column: 'instituicoes',
    institutionType: 'denominacao',
    description: 'Igreja reformada da Escócia',
    founder: 'John Knox',
    location: 'Escócia',
  },
  {
    id: 'igreja-batista',
    name: 'Igreja Batista',
    yearStart: 1609,
    column: 'instituicoes',
    institutionType: 'denominacao',
    description: 'Primeira igreja batista fundada por John Smyth',
    founder: 'John Smyth',
    location: 'Amsterdã',
  },
  {
    id: 'quakers',
    name: 'Sociedade dos Amigos (Quakers)',
    yearStart: 1647,
    column: 'instituicoes',
    institutionType: 'denominacao',
    description: 'Movimento de George Fox, ênfase na luz interior',
    founder: 'George Fox',
    location: 'Inglaterra',
  },
  {
    id: 'moravios',
    name: 'Igreja Morávia',
    yearStart: 1727,
    column: 'instituicoes',
    institutionType: 'denominacao',
    description: 'Renovação em Herrnhut, pioneiros das missões',
    founder: 'Zinzendorf',
    location: 'Herrnhut, Alemanha',
  },
  {
    id: 'igreja-metodista',
    name: 'Igreja Metodista',
    yearStart: 1739,
    column: 'instituicoes',
    institutionType: 'denominacao',
    description: 'Movimento de avivamento de John Wesley',
    founder: 'John Wesley',
    location: 'Inglaterra',
  },
  {
    id: 'seminario-princeton',
    name: 'Seminário de Princeton',
    yearStart: 1812,
    column: 'instituicoes',
    institutionType: 'universidade',
    description: 'Centro de teologia reformada americana',
    location: 'Princeton, EUA',
  },
  {
    id: 'exercito-salvacao',
    name: 'Exército da Salvação',
    yearStart: 1865,
    column: 'instituicoes',
    institutionType: 'denominacao',
    description: 'Movimento de evangelismo e ação social',
    founder: 'William Booth',
    location: 'Londres',
  },
  {
    id: 'igreja-presbiteriana-ortodoxa',
    name: 'Igreja Presbiteriana Ortodoxa',
    yearStart: 1936,
    column: 'instituicoes',
    institutionType: 'denominacao',
    description: 'Fundada por Machen após deixar a PCUSA',
    founder: 'J. Gresham Machen',
    location: 'EUA',
  },
];

// ============================================
// DADOS: ACONTECIMENTOS
// ============================================

export const churchEvents: ChurchEvent[] = [
  // Perseguições
  {
    id: 'perseguicao-nero',
    name: 'Perseguição sob Nero',
    yearStart: 64,
    yearEnd: 68,
    column: 'acontecimentos',
    eventType: 'perseguicao',
    description: 'Primeira perseguição imperial, Pedro e Paulo martirizados',
    location: 'Roma',
  },
  {
    id: 'perseguicao-trajano',
    name: 'Perseguição sob Trajano',
    yearStart: 98,
    yearEnd: 117,
    column: 'acontecimentos',
    eventType: 'perseguicao',
    description: 'Cristãos perseguidos por não adorarem o imperador',
  },
  {
    id: 'perseguicao-marco-aurelio',
    name: 'Perseguição sob Marco Aurélio',
    yearStart: 161,
    yearEnd: 180,
    column: 'acontecimentos',
    eventType: 'perseguicao',
    description: 'Perseguição filosófica ao cristianismo',
  },
  {
    id: 'perseguicao-septimio-severo',
    name: 'Perseguição sob Septímio Severo',
    yearStart: 200,
    yearEnd: 211,
    column: 'acontecimentos',
    eventType: 'perseguicao',
    description: 'Proibição de conversões ao cristianismo',
  },
  {
    id: 'perseguicao-decio',
    name: 'Perseguição sob Décio',
    yearStart: 249,
    yearEnd: 251,
    column: 'acontecimentos',
    eventType: 'perseguicao',
    description: 'Primeira perseguição sistemática em todo o império',
  },
  {
    id: 'perseguicao-valeriano',
    name: 'Perseguição sob Valeriano',
    yearStart: 258,
    yearEnd: 260,
    column: 'acontecimentos',
    eventType: 'perseguicao',
    description: 'Cipriano martirizado',
  },
  {
    id: 'perseguicao-diocleciano',
    name: 'Grande Perseguição (Diocleciano)',
    yearStart: 303,
    yearEnd: 311,
    column: 'acontecimentos',
    eventType: 'perseguicao',
    description: 'Última e mais severa perseguição romana',
  },

  // Concílios
  {
    id: 'concilio-jerusalem',
    name: 'Concílio de Jerusalém',
    yearStart: 49,
    column: 'acontecimentos',
    eventType: 'concilio',
    description: 'Primeiro concílio da Igreja, sobre gentios e a Lei',
    location: 'Jerusalém',
    outcome: 'Gentios não precisam guardar a Lei mosaica',
  },
  {
    id: 'concilio-niceia',
    name: 'Concílio de Niceia',
    yearStart: 325,
    column: 'acontecimentos',
    eventType: 'concilio',
    description: 'Primeiro concílio ecumênico, condenou o arianismo',
    location: 'Niceia',
    outcome: 'Credo Niceno, Cristo é homoousios com o Pai',
  },
  {
    id: 'concilio-constantinopla-1',
    name: 'Concílio de Constantinopla I',
    yearStart: 381,
    column: 'acontecimentos',
    eventType: 'concilio',
    description: 'Segundo concílio ecumênico, afirmou divindade do Espírito Santo',
    location: 'Constantinopla',
    outcome: 'Credo Niceno-Constantinopolitano',
  },
  {
    id: 'concilio-efeso',
    name: 'Concílio de Éfeso',
    yearStart: 431,
    column: 'acontecimentos',
    eventType: 'concilio',
    description: 'Terceiro concílio ecumênico, condenou nestorianismo',
    location: 'Éfeso',
    outcome: 'Maria é Theotokos, condenação de Nestório e Pelágio',
  },
  {
    id: 'concilio-calcedonia',
    name: 'Concílio de Calcedônia',
    yearStart: 451,
    column: 'acontecimentos',
    eventType: 'concilio',
    description: 'Quarto concílio ecumênico, definiu as duas naturezas de Cristo',
    location: 'Calcedônia',
    outcome: 'Definição Calcedônia: duas naturezas, uma pessoa',
  },
  {
    id: 'concilio-constantinopla-2',
    name: 'Concílio de Constantinopla II',
    yearStart: 553,
    column: 'acontecimentos',
    eventType: 'concilio',
    description: 'Quinto concílio ecumênico',
    location: 'Constantinopla',
  },
  {
    id: 'concilio-constantinopla-3',
    name: 'Concílio de Constantinopla III',
    yearStart: 680,
    yearEnd: 681,
    column: 'acontecimentos',
    eventType: 'concilio',
    description: 'Sexto concílio ecumênico, condenou monotelismo',
    location: 'Constantinopla',
  },
  {
    id: 'concilio-niceia-2',
    name: 'Concílio de Niceia II',
    yearStart: 787,
    column: 'acontecimentos',
    eventType: 'concilio',
    description: 'Sétimo concílio ecumênico, sobre iconoclasmo',
    location: 'Niceia',
  },
  {
    id: 'concilio-latrao-4',
    name: 'Concílio de Latrão IV',
    yearStart: 1215,
    column: 'acontecimentos',
    eventType: 'concilio',
    description: 'Definiu transubstanciação, estabeleceu Inquisição',
    location: 'Roma',
  },
  {
    id: 'concilio-constanca',
    name: 'Concílio de Constança',
    yearStart: 1414,
    yearEnd: 1418,
    column: 'acontecimentos',
    eventType: 'concilio',
    description: 'Encerrou o Grande Cisma, condenou Hus',
    location: 'Constança',
    outcome: 'Jan Hus executado, cisma papal resolvido',
  },
  {
    id: 'concilio-trento',
    name: 'Concílio de Trento',
    yearStart: 1545,
    yearEnd: 1563,
    column: 'acontecimentos',
    eventType: 'concilio',
    description: 'Contrarreforma católica',
    location: 'Trento',
    outcome: 'Definição de doutrina católica contra protestantismo',
  },
  {
    id: 'concilio-vaticano-1',
    name: 'Concílio Vaticano I',
    yearStart: 1869,
    yearEnd: 1870,
    column: 'acontecimentos',
    eventType: 'concilio',
    description: 'Declarou infalibilidade papal',
    location: 'Roma',
  },
  {
    id: 'concilio-vaticano-2',
    name: 'Concílio Vaticano II',
    yearStart: 1962,
    yearEnd: 1965,
    column: 'acontecimentos',
    eventType: 'concilio',
    description: 'Modernização da Igreja Católica',
    location: 'Roma',
  },

  // Sínodos
  {
    id: 'sinodo-hipona',
    name: 'Sínodo de Hipona',
    yearStart: 393,
    column: 'acontecimentos',
    eventType: 'sinodo',
    description: 'Reconheceu o cânon do Novo Testamento',
    location: 'Hipona',
  },
  {
    id: 'sinodo-cartago',
    name: 'Sínodo de Cartago',
    yearStart: 397,
    column: 'acontecimentos',
    eventType: 'sinodo',
    description: 'Confirmou o cânon bíblico',
    location: 'Cartago',
  },
  {
    id: 'sinodo-dort',
    name: 'Sínodo de Dort',
    yearStart: 1618,
    yearEnd: 1619,
    column: 'acontecimentos',
    eventType: 'sinodo',
    description: 'Condenou o arminianismo, definiu os Cinco Pontos do Calvinismo',
    location: 'Dordrecht, Holanda',
    outcome: 'Cânones de Dort (TULIP)',
  },
  {
    id: 'assembleia-westminster',
    name: 'Assembleia de Westminster',
    yearStart: 1643,
    yearEnd: 1649,
    column: 'acontecimentos',
    eventType: 'sinodo',
    description: 'Produziu os Padrões de Westminster',
    location: 'Londres',
    outcome: 'Confissão de Fé de Westminster, Catecismos',
  },

  // Debates Teológicos
  {
    id: 'controversia-ariana',
    name: 'Controvérsia Ariana',
    yearStart: 318,
    yearEnd: 381,
    column: 'acontecimentos',
    eventType: 'debate',
    description: 'Debate sobre a divindade de Cristo',
  },
  {
    id: 'controversia-pelagiana',
    name: 'Controvérsia Pelagiana',
    yearStart: 411,
    yearEnd: 431,
    column: 'acontecimentos',
    eventType: 'debate',
    description: 'Debate sobre pecado original e graça',
  },
  {
    id: 'controversia-nestoriana',
    name: 'Controvérsia Nestoriana',
    yearStart: 428,
    yearEnd: 431,
    column: 'acontecimentos',
    eventType: 'debate',
    description: 'Debate sobre a união das naturezas de Cristo',
  },
  {
    id: 'controversia-monofisita',
    name: 'Controvérsia Monofisita',
    yearStart: 451,
    yearEnd: 518,
    column: 'acontecimentos',
    eventType: 'debate',
    description: 'Debate sobre as duas naturezas de Cristo',
  },
  {
    id: 'debate-leipzig',
    name: 'Debate de Leipzig',
    yearStart: 1519,
    column: 'acontecimentos',
    eventType: 'debate',
    description: 'Lutero debate com Johann Eck sobre autoridade papal',
    location: 'Leipzig',
  },
  {
    id: 'coloquio-marburgo',
    name: 'Colóquio de Marburgo',
    yearStart: 1529,
    column: 'acontecimentos',
    eventType: 'debate',
    description: 'Lutero e Zuínglio debatem sobre a Ceia do Senhor',
    location: 'Marburgo',
  },

  // Movimentos
  {
    id: 'gnosticismo',
    name: 'Surgimento do Gnosticismo',
    yearStart: 150,
    column: 'acontecimentos',
    eventType: 'movimento',
    description: 'Heresia sincretista que ameaçou a Igreja primitiva',
  },
  {
    id: 'montanismo',
    name: 'Surgimento do Montanismo',
    yearStart: 150,
    column: 'acontecimentos',
    eventType: 'movimento',
    description: 'Movimento profético rigorista',
  },
  {
    id: 'albigenses',
    name: 'Movimento Albigense',
    yearStart: 1100,
    yearEnd: 1229,
    column: 'acontecimentos',
    eventType: 'movimento',
    description: 'Movimento herético no sul da França',
    location: 'Albi, França',
  },
  {
    id: 'valdenses',
    name: 'Movimento Valdense',
    yearStart: 1176,
    column: 'acontecimentos',
    eventType: 'movimento',
    description: 'Movimento de pobreza apostólica, precursor da Reforma',
    founder: 'Pedro Valdo',
    location: 'Lyon, França',
  },
  {
    id: 'lolardos',
    name: 'Movimento Lolardo',
    yearStart: 1382,
    column: 'acontecimentos',
    eventType: 'movimento',
    description: 'Seguidores de Wycliffe na Inglaterra',
    location: 'Inglaterra',
  },
  {
    id: 'puritanismo',
    name: 'Início do Puritanismo',
    yearStart: 1560,
    column: 'acontecimentos',
    eventType: 'movimento',
    description: 'Movimento de purificação da Igreja da Inglaterra',
    location: 'Inglaterra',
  },
  {
    id: 'pietismo',
    name: 'Movimento Pietista',
    yearStart: 1670,
    column: 'acontecimentos',
    eventType: 'movimento',
    description: 'Renovação espiritual no luteranismo alemão',
    location: 'Alemanha',
  },
  {
    id: 'fundamentalismo',
    name: 'Movimento Fundamentalista',
    yearStart: 1910,
    column: 'acontecimentos',
    eventType: 'movimento',
    description: 'Defesa dos fundamentos da fé cristã',
    location: 'EUA',
  },

  // Avivamentos
  {
    id: 'grande-despertar',
    name: 'Primeiro Grande Despertar',
    yearStart: 1735,
    yearEnd: 1744,
    column: 'acontecimentos',
    eventType: 'avivamento',
    description: 'Avivamento nas colônias americanas e Inglaterra',
    location: 'América do Norte, Inglaterra',
  },
  {
    id: 'avivamento-gales',
    name: 'Avivamento Evangélico na Inglaterra',
    yearStart: 1739,
    column: 'acontecimentos',
    eventType: 'avivamento',
    description: 'Avivamento metodista sob Wesley e Whitefield',
    location: 'Inglaterra',
  },
  {
    id: 'segundo-grande-despertar',
    name: 'Segundo Grande Despertar',
    yearStart: 1800,
    yearEnd: 1835,
    column: 'acontecimentos',
    eventType: 'avivamento',
    description: 'Avivamento nos EUA sob Finney e outros',
    location: 'EUA',
  },
  {
    id: 'avivamento-1859',
    name: 'Avivamento de 1859',
    yearStart: 1859,
    column: 'acontecimentos',
    eventType: 'avivamento',
    description: 'Avivamento global que começou na Irlanda',
    location: 'Irlanda, EUA, Reino Unido',
  },
  {
    id: 'avivamento-gales-1904',
    name: 'Avivamento do País de Gales',
    yearStart: 1904,
    yearEnd: 1905,
    column: 'acontecimentos',
    eventType: 'avivamento',
    description: 'Grande avivamento sob Evan Roberts',
    location: 'País de Gales',
  },
  {
    id: 'avivamento-azusa',
    name: 'Avivamento da Rua Azusa',
    yearStart: 1906,
    yearEnd: 1909,
    column: 'acontecimentos',
    eventType: 'avivamento',
    description: 'Início do movimento pentecostal moderno',
    location: 'Los Angeles, EUA',
  },

  // Missões
  {
    id: 'missao-irlanda',
    name: 'Missão de Patrício na Irlanda',
    yearStart: 432,
    column: 'acontecimentos',
    eventType: 'missao',
    description: 'Evangelização da Irlanda',
    location: 'Irlanda',
  },
  {
    id: 'missao-germania',
    name: 'Missão de Bonifácio na Germânia',
    yearStart: 716,
    yearEnd: 754,
    column: 'acontecimentos',
    eventType: 'missao',
    description: 'Evangelização dos povos germânicos',
    location: 'Germânia',
  },
  {
    id: 'missao-moravia',
    name: 'Missões Morávias',
    yearStart: 1732,
    column: 'acontecimentos',
    eventType: 'missao',
    description: 'Início das missões protestantes modernas',
    location: 'Caribe, Groenlândia, África',
  },
  {
    id: 'missao-india-carey',
    name: 'Missão de Carey na Índia',
    yearStart: 1793,
    column: 'acontecimentos',
    eventType: 'missao',
    description: 'William Carey inicia missões na Índia',
    location: 'Índia',
  },
  {
    id: 'missao-china-taylor',
    name: 'Missão para o Interior da China',
    yearStart: 1865,
    column: 'acontecimentos',
    eventType: 'missao',
    description: 'Hudson Taylor funda a CIM',
    location: 'China',
  },

  // Eventos Políticos/Eclesiásticos
  {
    id: 'edito-milao',
    name: 'Édito de Milão',
    yearStart: 313,
    column: 'acontecimentos',
    eventType: 'movimento',
    description: 'Constantino legaliza o cristianismo',
    location: 'Milão',
  },
  {
    id: 'cristianismo-oficial',
    name: 'Cristianismo Religião Oficial',
    yearStart: 380,
    column: 'acontecimentos',
    eventType: 'movimento',
    description: 'Teodósio torna o cristianismo religião oficial do Império',
  },
  {
    id: 'queda-roma',
    name: 'Queda de Roma',
    yearStart: 476,
    column: 'acontecimentos',
    eventType: 'movimento',
    description: 'Fim do Império Romano do Ocidente',
    location: 'Roma',
  },
  {
    id: 'batalha-tours',
    name: 'Batalha de Tours',
    yearStart: 732,
    column: 'acontecimentos',
    eventType: 'movimento',
    description: 'Carlos Martel detém avanço islâmico na Europa',
    location: 'Tours, França',
  },
  {
    id: 'cativeiro-babilonico',
    name: 'Cativeiro Babilônico do Papado',
    yearStart: 1309,
    yearEnd: 1377,
    column: 'acontecimentos',
    eventType: 'movimento',
    description: 'Papas residem em Avignon sob influência francesa',
    location: 'Avignon',
  },
  {
    id: 'grande-cisma-ocidental',
    name: 'Grande Cisma do Ocidente',
    yearStart: 1378,
    yearEnd: 1417,
    column: 'acontecimentos',
    eventType: 'movimento',
    description: 'Dois ou três papas simultaneamente',
  },
  {
    id: 'queda-constantinopla',
    name: 'Queda de Constantinopla',
    yearStart: 1453,
    column: 'acontecimentos',
    eventType: 'movimento',
    description: 'Turcos otomanos conquistam Constantinopla',
    location: 'Constantinopla',
  },
  {
    id: '95-teses',
    name: '95 Teses de Lutero',
    yearStart: 1517,
    column: 'acontecimentos',
    eventType: 'movimento',
    description: 'Início da Reforma Protestante',
    location: 'Wittenberg',
  },
  {
    id: 'dieta-worms',
    name: 'Dieta de Worms',
    yearStart: 1521,
    column: 'acontecimentos',
    eventType: 'debate',
    description: 'Lutero recusa retratar-se perante o imperador',
    location: 'Worms',
  },
  {
    id: 'paz-augsburgo',
    name: 'Paz de Augsburgo',
    yearStart: 1555,
    column: 'acontecimentos',
    eventType: 'movimento',
    description: 'Reconhecimento legal do luteranismo',
    location: 'Augsburgo',
  },
  {
    id: 'massacre-sao-bartolomeu',
    name: 'Massacre da Noite de São Bartolomeu',
    yearStart: 1572,
    column: 'acontecimentos',
    eventType: 'perseguicao',
    description: 'Massacre de huguenotes na França',
    location: 'Paris',
  },
  {
    id: 'edito-nantes',
    name: 'Édito de Nantes',
    yearStart: 1598,
    column: 'acontecimentos',
    eventType: 'movimento',
    description: 'Tolerância aos huguenotes na França',
    location: 'Nantes',
  },
  {
    id: 'guerra-30-anos',
    name: 'Guerra dos Trinta Anos',
    yearStart: 1618,
    yearEnd: 1648,
    column: 'acontecimentos',
    eventType: 'movimento',
    description: 'Conflito religioso na Europa',
    location: 'Europa Central',
  },
  {
    id: 'paz-vestfalia',
    name: 'Paz de Vestfália',
    yearStart: 1648,
    column: 'acontecimentos',
    eventType: 'movimento',
    description: 'Fim da Guerra dos Trinta Anos, tolerância religiosa',
  },
  {
    id: 'revogacao-nantes',
    name: 'Revogação do Édito de Nantes',
    yearStart: 1685,
    column: 'acontecimentos',
    eventType: 'perseguicao',
    description: 'Fim da tolerância aos huguenotes',
    location: 'França',
  },
];

// ============================================
// DADOS: DOCUMENTOS
// ============================================

export const churchDocuments: ChurchDocument[] = [
  // Credos
  {
    id: 'credo-apostolos',
    name: 'Credo dos Apóstolos',
    yearStart: 150,
    column: 'documentos',
    documentType: 'credo',
    description: 'Sumário da fé apostólica, forma final no século VIII',
    significance: 'Base da catequese cristã ocidental',
  },
  {
    id: 'credo-niceno',
    name: 'Credo Niceno',
    yearStart: 325,
    column: 'documentos',
    documentType: 'credo',
    description: 'Afirmação da divindade de Cristo contra o arianismo',
    significance: 'Primeiro credo ecumênico',
  },
  {
    id: 'credo-niceno-constantinopolitano',
    name: 'Credo Niceno-Constantinopolitano',
    yearStart: 381,
    column: 'documentos',
    documentType: 'credo',
    description: 'Expansão do Credo Niceno, inclui Espírito Santo',
    significance: 'Credo usado na liturgia até hoje',
  },
  {
    id: 'definicao-calcedonia',
    name: 'Definição de Calcedônia',
    yearStart: 451,
    column: 'documentos',
    documentType: 'credo',
    description: 'Definição das duas naturezas de Cristo',
    significance: 'Base da cristologia ortodoxa',
  },
  {
    id: 'credo-atanasiano',
    name: 'Credo Atanasiano',
    yearStart: 500,
    column: 'documentos',
    documentType: 'credo',
    description: 'Exposição detalhada da Trindade e Encarnação',
    significance: 'Terceiro credo ecumênico',
  },

  // Confissões
  {
    id: 'confissao-augsburgo',
    name: 'Confissão de Augsburgo',
    yearStart: 1530,
    column: 'documentos',
    documentType: 'confissao',
    author: 'Filipe Melâncton',
    description: 'Primeira confissão luterana',
    significance: 'Base do luteranismo',
  },
  {
    id: 'confissao-galica',
    name: 'Confissão Gálica',
    yearStart: 1559,
    column: 'documentos',
    documentType: 'confissao',
    description: 'Confissão dos huguenotes franceses',
    significance: 'Base do calvinismo francês',
  },
  {
    id: 'confissao-escocesa',
    name: 'Confissão Escocesa',
    yearStart: 1560,
    column: 'documentos',
    documentType: 'confissao',
    author: 'John Knox',
    description: 'Primeira confissão da Igreja da Escócia',
  },
  {
    id: 'confissao-belga',
    name: 'Confissão Belga',
    yearStart: 1561,
    column: 'documentos',
    documentType: 'confissao',
    author: 'Guido de Brès',
    description: 'Confissão reformada dos Países Baixos',
    significance: 'Um dos Três Formulários de Unidade',
  },
  {
    id: '39-artigos',
    name: 'Trinta e Nove Artigos',
    yearStart: 1563,
    column: 'documentos',
    documentType: 'confissao',
    description: 'Confissão da Igreja da Inglaterra',
    significance: 'Base do anglicanismo',
  },
  {
    id: 'formula-concordia',
    name: 'Fórmula de Concórdia',
    yearStart: 1577,
    column: 'documentos',
    documentType: 'confissao',
    description: 'Resolução de controvérsias luteranas',
    significance: 'Parte do Livro de Concórdia',
  },
  {
    id: 'canones-dort',
    name: 'Cânones de Dort',
    yearStart: 1619,
    column: 'documentos',
    documentType: 'confissao',
    description: 'Resposta ao arminianismo (TULIP)',
    significance: 'Um dos Três Formulários de Unidade',
  },
  {
    id: 'confissao-westminster',
    name: 'Confissão de Fé de Westminster',
    yearStart: 1646,
    column: 'documentos',
    documentType: 'confissao',
    description: 'Maior confissão reformada',
    significance: 'Base do presbiterianismo mundial',
  },
  {
    id: 'declaracao-savoy',
    name: 'Declaração de Savoy',
    yearStart: 1658,
    column: 'documentos',
    documentType: 'confissao',
    description: 'Confissão congregacionalista',
    significance: 'Adaptação de Westminster para congregacionalistas',
  },
  {
    id: 'confissao-batista-1689',
    name: 'Confissão Batista de 1689',
    yearStart: 1689,
    column: 'documentos',
    documentType: 'confissao',
    description: 'Confissão dos batistas particulares',
    significance: 'Base do batismo reformado',
  },

  // Catecismos
  {
    id: 'catecismo-heidelberg',
    name: 'Catecismo de Heidelberg',
    yearStart: 1563,
    column: 'documentos',
    documentType: 'catecismo',
    description: 'Catecismo reformado alemão',
    significance: 'Um dos Três Formulários de Unidade',
  },
  {
    id: 'catecismo-menor-lutero',
    name: 'Catecismo Menor de Lutero',
    yearStart: 1529,
    column: 'documentos',
    documentType: 'catecismo',
    author: 'Martinho Lutero',
    description: 'Catecismo para instrução básica',
    significance: 'Base da educação luterana',
  },
  {
    id: 'catecismo-maior-lutero',
    name: 'Catecismo Maior de Lutero',
    yearStart: 1529,
    column: 'documentos',
    documentType: 'catecismo',
    author: 'Martinho Lutero',
    description: 'Catecismo para pastores e mestres',
  },
  {
    id: 'catecismo-maior-westminster',
    name: 'Catecismo Maior de Westminster',
    yearStart: 1647,
    column: 'documentos',
    documentType: 'catecismo',
    description: 'Catecismo detalhado da Assembleia de Westminster',
  },
  {
    id: 'catecismo-menor-westminster',
    name: 'Catecismo Menor de Westminster',
    yearStart: 1647,
    column: 'documentos',
    documentType: 'catecismo',
    description: 'Catecismo breve para instrução',
    significance: '"Qual é o fim principal do homem?"',
  },

  // Livros Importantes
  {
    id: 'epistola-barnabe',
    name: 'Epístola de Barnabé',
    yearStart: 100,
    column: 'documentos',
    documentType: 'manuscrito',
    description: 'Escrito cristão primitivo sobre tipologia do AT',
  },
  {
    id: 'didaque',
    name: 'Didaquê',
    yearStart: 100,
    column: 'documentos',
    documentType: 'manuscrito',
    description: 'Manual de instrução cristã primitiva',
    significance: 'Documento mais antigo sobre prática cristã',
  },
  {
    id: 'pastor-hermas',
    name: 'O Pastor de Hermas',
    yearStart: 100,
    column: 'documentos',
    documentType: 'livro',
    author: 'Hermas',
    description: 'Obra apocalíptica popular na Igreja primitiva',
  },
  {
    id: 'apologia-justino',
    name: 'Primeira Apologia de Justino',
    yearStart: 155,
    column: 'documentos',
    documentType: 'livro',
    author: 'Justino Mártir',
    description: 'Defesa do cristianismo ao imperador',
  },
  {
    id: 'contra-heresias',
    name: 'Contra as Heresias',
    yearStart: 180,
    column: 'documentos',
    documentType: 'livro',
    author: 'Irineu de Lyon',
    description: 'Refutação do gnosticismo',
  },
  {
    id: 'contra-celso',
    name: 'Contra Celso',
    yearStart: 248,
    column: 'documentos',
    documentType: 'livro',
    author: 'Orígenes',
    description: 'Resposta às críticas pagãs ao cristianismo',
  },
  {
    id: 'historia-eclesiastica',
    name: 'História Eclesiástica',
    yearStart: 324,
    column: 'documentos',
    documentType: 'livro',
    author: 'Eusébio de Cesareia',
    description: 'Primeira história da Igreja',
    significance: 'Fonte primária para história cristã primitiva',
  },
  {
    id: 'confissoes-agostinho',
    name: 'Confissões',
    yearStart: 397,
    column: 'documentos',
    documentType: 'livro',
    author: 'Agostinho',
    description: 'Autobiografia espiritual',
    significance: 'Primeira autobiografia ocidental',
  },
  {
    id: 'cidade-deus',
    name: 'A Cidade de Deus',
    yearStart: 413,
    yearEnd: 426,
    column: 'documentos',
    documentType: 'livro',
    author: 'Agostinho',
    description: 'Filosofia da história cristã',
    significance: 'Obra fundamental da teologia política',
  },
  {
    id: 'imitacao-cristo',
    name: 'Imitação de Cristo',
    yearStart: 1418,
    column: 'documentos',
    documentType: 'livro',
    author: 'Tomás de Kempis',
    description: 'Clássico da devoção cristã',
    significance: 'Segundo livro mais lido depois da Bíblia',
  },
  {
    id: 'institutas',
    name: 'Institutas da Religião Cristã',
    yearStart: 1536,
    column: 'documentos',
    documentType: 'livro',
    author: 'João Calvino',
    description: 'Maior obra sistemática da Reforma',
    significance: 'Base da teologia reformada',
  },
  {
    id: 'peregrino',
    name: 'O Peregrino',
    yearStart: 1678,
    column: 'documentos',
    documentType: 'livro',
    author: 'John Bunyan',
    description: 'Alegoria da vida cristã',
    significance: 'Clássico da literatura cristã',
  },
  {
    id: 'paraiso-perdido',
    name: 'Paraíso Perdido',
    yearStart: 1667,
    column: 'documentos',
    documentType: 'livro',
    author: 'John Milton',
    description: 'Épico sobre a queda do homem',
  },

  // Traduções da Bíblia
  {
    id: 'hexapla',
    name: 'Hexapla',
    yearStart: 240,
    column: 'documentos',
    documentType: 'traducao',
    author: 'Orígenes',
    description: 'Edição crítica do AT em seis colunas',
    language: 'Hebraico, Grego',
  },
  {
    id: 'vulgata',
    name: 'Vulgata Latina',
    yearStart: 382,
    yearEnd: 405,
    column: 'documentos',
    documentType: 'traducao',
    author: 'Jerônimo',
    description: 'Tradução latina da Bíblia',
    language: 'Latim',
    significance: 'Bíblia oficial da Igreja por mil anos',
  },
  {
    id: 'biblia-wycliffe',
    name: 'Bíblia de Wycliffe',
    yearStart: 1382,
    column: 'documentos',
    documentType: 'traducao',
    author: 'John Wycliffe',
    description: 'Primeira Bíblia completa em inglês',
    language: 'Inglês',
  },
  {
    id: 'biblia-tyndale',
    name: 'Bíblia de Tyndale',
    yearStart: 1525,
    column: 'documentos',
    documentType: 'traducao',
    author: 'William Tyndale',
    description: 'Primeira Bíblia inglesa impressa',
    language: 'Inglês',
  },
  {
    id: 'biblia-lutero',
    name: 'Bíblia de Lutero',
    yearStart: 1534,
    column: 'documentos',
    documentType: 'traducao',
    author: 'Martinho Lutero',
    description: 'Tradução alemã que padronizou o idioma',
    language: 'Alemão',
  },
  {
    id: 'biblia-coverdale',
    name: 'Bíblia de Coverdale',
    yearStart: 1535,
    column: 'documentos',
    documentType: 'traducao',
    author: 'Miles Coverdale',
    description: 'Primeira Bíblia inglesa completa impressa',
    language: 'Inglês',
  },
  {
    id: 'biblia-genebra',
    name: 'Bíblia de Genebra',
    yearStart: 1560,
    column: 'documentos',
    documentType: 'traducao',
    description: 'Bíblia dos puritanos com notas de estudo',
    language: 'Inglês',
  },
  {
    id: 'king-james',
    name: 'Bíblia King James',
    yearStart: 1611,
    column: 'documentos',
    documentType: 'traducao',
    description: 'Versão Autorizada inglesa',
    language: 'Inglês',
    significance: 'Bíblia mais influente em inglês',
  },

  // Manuscritos Importantes
  {
    id: 'codex-sinaiticus',
    name: 'Códice Sinaítico',
    yearStart: 350,
    column: 'documentos',
    documentType: 'manuscrito',
    description: 'Manuscrito grego completo mais antigo do NT',
    language: 'Grego',
  },
  {
    id: 'codex-vaticanus',
    name: 'Códice Vaticano',
    yearStart: 325,
    column: 'documentos',
    documentType: 'manuscrito',
    description: 'Um dos manuscritos mais antigos da Bíblia',
    language: 'Grego',
  },
  {
    id: 'codex-alexandrinus',
    name: 'Códice Alexandrino',
    yearStart: 400,
    column: 'documentos',
    documentType: 'manuscrito',
    description: 'Manuscrito grego importante',
    language: 'Grego',
  },
];

// ============================================
// FUNÇÕES AUXILIARES
// ============================================

// Obter todos os itens da timeline
export function getAllChurchHistoryItems(): ChurchHistoryItem[] {
  return [
    ...churchPersons,
    ...churchInstitutions,
    ...churchEvents,
    ...churchDocuments,
  ];
}

// Filtrar por coluna
export function getItemsByColumn(column: ColumnType): ChurchHistoryItem[] {
  return getAllChurchHistoryItems().filter(item => item.column === column);
}

// Filtrar por tipo de pessoa
export function getPersonsByType(type: PersonType): ChurchPerson[] {
  return churchPersons.filter(person => person.personType === type);
}

// Filtrar por tipo de instituição
export function getInstitutionsByType(type: InstitutionType): ChurchInstitution[] {
  return churchInstitutions.filter(inst => inst.institutionType === type);
}

// Filtrar por tipo de evento
export function getEventsByType(type: EventType): ChurchEvent[] {
  return churchEvents.filter(event => event.eventType === type);
}

// Filtrar por tipo de documento
export function getDocumentsByType(type: DocumentType): ChurchDocument[] {
  return churchDocuments.filter(doc => doc.documentType === type);
}

// Obter itens por período de anos
export function getItemsByYearRange(startYear: number, endYear: number): ChurchHistoryItem[] {
  return getAllChurchHistoryItems().filter(item => {
    const itemEnd = item.yearEnd || item.yearStart;
    return item.yearStart <= endYear && itemEnd >= startYear;
  });
}

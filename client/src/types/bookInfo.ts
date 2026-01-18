// Tipos para informações detalhadas dos livros bíblicos

// A. Identidade do livro
export interface BookIdentity {
  namePT: string;
  nameEN: string;
  nameOriginal: string; // hebraico/aramaico/grego
  abbreviation: string; // Gn, Ex, Mt, Rm
  testament: "AT" | "NT";
  canonicalCategory: string; // Pentateuco, Históricos, etc.
  primaryGenre: string;
  secondaryGenres: string[];
  dominantForm: string; // narrativa, poesia, discurso, etc.
}

// B. Autoria e origem
export interface BookAuthorship {
  authorTradition: string;
  authorAcademic: string;
  internalEvidence: string[];
  externalEvidence: string[];
  placeOfComposition: string;
  dateRange: string;
  dateTradition: string;
  authorSituation: string;
  originalLanguage: string;
  targetAudience: string;
  purpose: string;
}

// C. Contexto histórico e cultural
export interface BookContext {
  historicalSetting: string;
  timelineApprox: string;
  politicalContext: string;
  socialContext: string;
  religiousContext: string;
  culturalPractices: string[];
  keyGeography: string[];
  archaeologyNotes: string;
}

// D. Estrutura do livro
export interface BookStructure {
  macroStructure: StructureSection[];
  turningPoints: TurningPoint[];
  argumentProgression?: string; // para epístolas
  literaryUnits: string[];
  repetitivePatterns: string[];
  literaryDevices: string[]; // inclusios, quiasmos, paralelismos
  keyWords: KeyWord[];
  themesBySection: ThemeSection[];
}

export interface StructureSection {
  title: string;
  reference: string;
  description?: string;
  subsections?: StructureSection[];
}

export interface TurningPoint {
  reference: string;
  description: string;
}

export interface KeyWord {
  word: string;
  hebrewGreek?: string;
  occurrences: number;
  significance: string;
}

export interface ThemeSection {
  theme: string;
  reference: string;
}

// E. Teologia e temas
export interface BookTheology {
  centralThemes: string[];
  secondaryThemes: string[];
  emphasizedDoctrines: string[];
  portraitOfGod: string[];
  christology: string;
  pneumatology?: string;
  ecclesiology?: string;
  ethicsEmphases: string[];
  sinCovenantRedemption: string;
  kingdomOfGod?: string;
  mission?: string;
  worshipLiturgy?: string;
}

// F. Personagens e grupos
export interface BookCharacters {
  mainCharacters: Character[];
  secondaryCharacters: Character[];
  socialReligiousGroups: string[];
  nationsInvolved: string[];
  characterRelationships: Relationship[];
}

export interface Character {
  name: string;
  role: string;
  description: string;
  references: string[];
}

export interface Relationship {
  character1: string;
  character2: string;
  relationship: string;
}

// G. Geografia e lugares
export interface BookGeography {
  placesmentioned: Place[];
  mainPlaces: string[];
  routes: Route[];
  environments: string[];
  theologicalPlaces: TheologicalPlace[];
}

export interface Place {
  name: string;
  references: string[];
  significance?: string;
}

export interface Route {
  name: string;
  description: string;
  references: string[];
}

export interface TheologicalPlace {
  name: string;
  theologicalMeaning: string;
  references: string[];
}

// H. Intertextualidade e conexões
export interface BookIntertextuality {
  explicitQuotations: Quotation[];
  probableAllusions: Allusion[];
  synopticParallels?: string[]; // para evangelhos
  typology: Typology[];
  propheticFulfillments: PropheticFulfillment[];
  covenantEchoes: string[];
  mirrorPassages: MirrorPassage[];
}

export interface Quotation {
  reference: string;
  sourceReference: string;
  sourceBook: string;
}

export interface Allusion {
  reference: string;
  alludedText: string;
  description: string;
}

export interface Typology {
  type: string;
  antitype: string;
  description: string;
}

export interface PropheticFulfillment {
  prophecy: string;
  prophecyReference: string;
  fulfillment: string;
  fulfillmentReference: string;
}

export interface MirrorPassage {
  passage1: string;
  passage2: string;
  connection: string;
}

// I. Crítica textual e transmissão
export interface BookTextualCriticism {
  mainManuscripts: string[];
  relevantVariants: TextualVariant[];
  disputedPassages: string[];
  translationNotes: TranslationNote[];
}

export interface TextualVariant {
  reference: string;
  description: string;
  significance: "alta" | "média" | "baixa";
}

export interface TranslationNote {
  word: string;
  originalWord: string;
  difficulty: string;
}

// J. Passagens difíceis e debates
export interface BookDifficulties {
  difficultTexts: DifficultText[];
  theologicalControversies: Controversy[];
  historicalDebates: string[];
  linguisticDifficulties: LinguisticDifficulty[];
  literaryDifficulties: string[];
}

export interface DifficultText {
  reference: string;
  issue: string;
  interpretations: Interpretation[];
}

export interface Interpretation {
  view: string;
  description: string;
  proponents?: string[];
}

export interface Controversy {
  topic: string;
  description: string;
  positions: string[];
}

export interface LinguisticDifficulty {
  word: string;
  reference: string;
  issue: string;
}

// K. Aplicações e síntese
export interface BookApplications {
  centralMessageShort: string;
  centralMessageLong: string;
  mainApplications: string[];
  misreadingWarnings: string[];
  comfortEncouragement: string;
  ethicalCalls: string[];
}

// Interface principal que agrupa todas as seções
export interface BookInfo {
  bookCode: string;
  identity: BookIdentity;
  authorship: BookAuthorship;
  context: BookContext;
  structure: BookStructure;
  theology: BookTheology;
  characters: BookCharacters;
  geography: BookGeography;
  intertextuality: BookIntertextuality;
  textualCriticism: BookTextualCriticism;
  difficulties: BookDifficulties;
  applications: BookApplications;
}

// Tipo para o arquivo JSON com todos os livros
export type BibleBooksInfo = Record<string, BookInfo>;

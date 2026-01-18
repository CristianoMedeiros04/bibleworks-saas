// Cronologia Bíblica Expandida - VERSÃO 4.0
// Range: 3901 a.C. até 180 d.C. (conforme arquivos .ERA)
// Sistema de colunas concomitantes para impérios e períodos lado a lado
// Duas cores principais: Azul (impérios/seculares) e Verde (bíblicos)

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

// PALETA DE CORES - AZUL DEGRADÊ (Impérios/Seculares)
export const EMPIRE_COLORS = {
  primary: '#1E40AF',      // Azul forte - cor principal
  secondary: '#3B82F6',    // Azul médio
  gradient_start: '#1E3A8A', // Azul escuro para degradê
  gradient_end: '#60A5FA',   // Azul claro para degradê
};

// PALETA DE CORES - VERDE DEGRADÊ (Períodos Bíblicos)
export const PERIOD_COLORS = {
  primary: '#166534',      // Verde forte - cor principal
  secondary: '#22C55E',    // Verde médio
  gradient_start: '#14532D', // Verde escuro para degradê
  gradient_end: '#86EFAC',   // Verde claro para degradê
};

// =====================================================
// MAPEAMENTO DE SOBREPOSIÇÕES DE IMPÉRIOS
// =====================================================
// Egípcio (3000-30 a.C.) + Assírio (1200-612 a.C.) → Sobreposição: 1200-612 a.C.
// Egípcio (3000-30 a.C.) + Neobabilônico (626-538 a.C.) → Sobreposição: 626-538 a.C.
// Egípcio (3000-30 a.C.) + Persa (538-331 a.C.) → Sobreposição: 538-331 a.C.
// Egípcio (3000-30 a.C.) + Grego (331-63 a.C.) → Sobreposição: 331-30 a.C.
// Egípcio (3000-30 a.C.) + Romano (63 a.C.-180 d.C.) → Sobreposição: 63-30 a.C.

// Dados dos Impérios - Conforme IMPERIOS_BIBLICOS.ERA e arquivos específicos
export const empires: Empire[] = [
  // Império Egípcio - 3000 a.C. até 30 a.C.
  // Coluna: ESQUERDA (0) quando há outro império concomitante
  {
    id: 'egipcio',
    label: 'Império Egípcio',
    year_start: -3000,
    year_end: -30,
    color: EMPIRE_COLORS.primary,
    column: 0, // SEMPRE esquerda quando há sobreposição
    events: [
      // Eventos específicos do Egito
      { label: 'Civilização Suméria', year: -3500, description: 'Civilização Suméria na Mesopotâmia' },
      { label: 'Menes une o Alto e o Baixo Egito', year: -2900, description: 'Unificação do Egito' },
      { label: 'Egito: O Antigo Reino', year: -2800, description: 'Período das pirâmides' },
      { label: 'Egito: O Reino do Meio', year: -2000, description: 'Período de estabilidade' },
      { label: 'Hicsos invadem e governam o Egito', year: -1730, description: 'Domínio dos hicsos' },
      { label: 'Hicsos expulsos', year: -1580, description: 'Libertação do Egito' },
      { label: 'Império egípcio', year: -1550, description: 'Período do Novo Reino' },
      { label: 'Amenófis I', year: -1546, description: 'Faraó do Novo Reino' },
      { label: 'Tutmosis I', year: -1525, description: 'Expansão do império' },
      { label: 'Tutmosis II', year: -1508, description: 'Faraó do Novo Reino' },
      { label: 'Hatshepsut', year: -1504, description: 'Rainha faraó' },
      { label: 'Tutmosis III', year: -1483, description: 'Grande conquistador' },
      { label: 'Amenófis II', year: -1450, description: 'Faraó do Novo Reino' },
      { label: 'Tutmosis IV', year: -1422, description: 'Faraó do Novo Reino' },
      { label: 'Amenófis III, declínio do império', year: -1413, description: 'Início do declínio' },
      { label: 'Amenófis IV, ascensão do deus sol', year: -1377, description: 'Akhenaton e o monoteísmo' },
      { label: 'Tutancaton', year: -1358, description: 'Tutancâmon' },
      { label: 'Haremhab', year: -1345, description: 'Restaurador do Egito' },
      { label: 'Seti I', year: -1317, description: 'Faraó guerreiro' },
      { label: 'Ramsés II', year: -1290, description: 'Grande construtor' },
      { label: 'Fim da Idade do Bronze', year: -1200, description: 'Colapso da Idade do Bronze' },
      { label: 'Dinastia Etíope no Egito', year: -720, description: 'Domínio etíope' },
      { label: 'Sabako ou So, Rei do Egito', year: -715, description: 'Rei etíope do Egito' },
      { label: 'Tirhaka', year: -701, description: 'Faraó etíope' },
      { label: 'Faraó Necó II', year: -610, description: 'Faraó do Egito' },
      // Período Intertestamentário - Ptolomeus (Egito)
      { label: 'Egito sob os Ptolomeus', year: -323, description: 'Reis do Sul' },
      { label: 'Ptolomeu I, Lagi', year: -323, description: 'Primeiro Ptolomeu' },
      { label: 'Ptolomeu II, Filadelfo', year: -283, description: 'Rei do Egito' },
      { label: 'Ptolomeu incentiva os LXX', year: -250, description: 'Tradução da Septuaginta' },
      { label: 'Ptolomeu III, Euergetes', year: -247, description: 'Rei do Egito' },
      { label: 'Ptolomeu IV, Filopátor', year: -222, description: 'Rei do Egito' },
      { label: 'Ptolomeu V, Epifânio', year: -205, description: 'Rei do Egito' },
      { label: 'Ptolomeu VI, Eupátor', year: -182, description: 'Rei do Egito' },
      { label: 'Ptolomeu VII, Filômetor', year: -181, description: 'Rei do Egito' },
      { label: 'Ptolomeu VIII, Filopátor Neos', year: -146, description: 'Rei do Egito' },
      { label: 'Ptolomeu IX, Physcon', year: -145, description: 'Rei do Egito' },
      { label: 'Ptolomeu X, Látirus', year: -117, description: 'Rei do Egito' },
      { label: 'Ptolomeu XI e XII, reclamantes', year: -81, description: 'Reis do Egito' },
      { label: 'Ptolomeu XIII, Auletes', year: -80, description: 'Rei do Egito' },
      { label: 'Cleópatra', year: -51, description: 'Rainha do Egito' },
      { label: 'Egito transformado em província romana', year: -30, description: 'Fim do Egito independente' },
    ],
  },
  // Antigo Império Babilônico - 2000 a.C. até 1531 a.C.
  {
    id: 'babilonico_antigo',
    label: 'Antigo Império Babilônico',
    year_start: -2000,
    year_end: -1531,
    color: EMPIRE_COLORS.secondary,
    column: 1, // DIREITA quando há sobreposição com Egípcio
    events: [
      { label: 'Hititas na Ásia Menor', year: -2000, description: 'Império Hitita' },
      { label: 'Império Babilônico na Mesopotâmia', year: -2000, description: 'Primeiro Império Babilônico' },
      { label: 'Hamurabi', year: -1792, description: 'Código de Hamurabi' },
    ],
  },
  // Império Assírio - 1200 a.C. até 612 a.C.
  // Coluna: DIREITA (1) - concomitante com Egípcio
  {
    id: 'assirio',
    label: 'Império Assírio',
    year_start: -1200,
    year_end: -612,
    color: EMPIRE_COLORS.primary,
    column: 1, // DIREITA - concomitante com Egípcio
    events: [
      // IMPERIO_ASSIRIO.ERA - Eventos específicos do Império Assírio
      { label: 'Reis Assírios', year: -727, description: 'Período dos grandes reis assírios' },
      { label: 'Salmaneser IV sucede Tiglate-Pileser III', year: -727, description: 'Rei assírio' },
      { label: 'Revolta de Oséias, início do cerco de Samaria', year: -724, description: 'Cerco de Samaria' },
      { label: 'Sargão', year: -722, description: 'Conquistou Israel' },
      { label: 'Queda de Samaria; Fim do Reino do Norte', year: -721, description: 'Fim de Israel' },
      { label: 'Sargão invade a Palestina; Asdode tomada', year: -720, description: 'Invasão assíria' },
      { label: 'Nínive', year: -705, description: 'Capital assíria' },
      { label: 'Senaqueribe', year: -705, description: 'Rei assírio' },
      { label: 'Assírios destroem Babilônia', year: -700, description: 'Destruição da Babilônia' },
      { label: 'Primeira invasão da Palestina por Senaqueribe', year: -701, description: 'Invasão de Judá' },
      { label: 'Sen. luta contra o Egito, cerco de Jerusalém', year: -701, description: 'Cerco de Jerusalém' },
      { label: 'Esar-Hadom', year: -681, description: 'Rei assírio' },
      { label: 'Assentamento de estrangeiros em Samaria', year: -672, description: 'Colonização assíria' },
      { label: 'Essênios invadem o Egito', year: -670, description: 'Invasão do Egito' },
      { label: 'Assurbanípal', year: -668, description: 'Último grande rei assírio' },
      { label: 'Invasão citas da Ásia Ocidental', year: -630, description: 'Invasão dos citas' },
      { label: 'Morte de Assurbanípal', year: -626, description: 'Fim do poder assírio' },
      { label: 'Nínive cai para Nab.', year: -612, description: 'Queda de Nínive' },
    ],
  },
  // Império Neobabilônico - 626 a.C. até 538 a.C.
  // Coluna: DIREITA (1) - concomitante com Egípcio
  {
    id: 'neobabilonico',
    label: 'Império Neobabilônico',
    year_start: -626,
    year_end: -538,
    color: EMPIRE_COLORS.secondary,
    column: 1, // DIREITA - concomitante com Egípcio
    events: [
      // IMPERIO_BABILONICO.ERA
      { label: 'Nabopolassar', year: -626, description: 'Fundador do Império Neobabilônico' },
      { label: 'Necó invade a Palestina, Josias morto em Megido', year: -609, description: 'Morte de Josias' },
      { label: 'Necó é repelido por Nab.', year: -607, description: 'Derrota egípcia' },
      { label: 'Nabucodonosor invade a Palestina', year: -606, description: 'Primeiro exílio incl. Daniel' },
      { label: 'Nabucodonosor', year: -604, description: 'Grande rei da Babilônia' },
      { label: 'Jeoaquim revolta-se, Segunda deportação', year: -597, description: 'Segunda deportação' },
      { label: 'Queda de Jerusalém, Exílio Babilônico', year: -586, description: 'Destruição do Templo' },
      { label: 'Gedalias assassinado, judeus fogem para o Egito', year: -585, description: 'Fuga para o Egito' },
      { label: 'Evil-Merodaque', year: -561, description: 'Rei da Babilônia' },
      { label: 'Jeoaquim libertado da prisão', year: -561, description: 'Libertação de Jeoaquim' },
      { label: 'Nabonido', year: -555, description: 'Último rei da Babilônia' },
      { label: 'Belsazar reina com Nabonido', year: -542, description: 'Co-regente' },
      { label: 'Babilônia capturada pelos persas', year: -538, description: 'Fim do Império Neobabilônico' },
    ],
  },
  // Império Persa - 538 a.C. até 331 a.C.
  // Coluna: DIREITA (1) - concomitante com Egípcio
  {
    id: 'persa',
    label: 'Império Persa',
    year_start: -538,
    year_end: -331,
    color: EMPIRE_COLORS.primary,
    column: 1, // DIREITA - concomitante com Egípcio
    events: [
      // IMPERIO_PERSA.ERA
      { label: 'Ciro', year: -600, description: 'Fundador do Império Persa' },
      { label: 'Ciro reina sobre Elão e Pérsia', year: -556, description: 'Início do reinado' },
      { label: 'Pérsia e Média unidas', year: -550, description: 'União dos impérios' },
      { label: 'Creso da Lídia derrotado por Ciro', year: -545, description: 'Conquista da Lídia' },
      { label: 'Cambises', year: -527, description: 'Rei persa' },
      { label: 'Dario Histaspes', year: -521, description: 'Grande rei persa' },
      { label: 'Dario derrotado em Maratona', year: -490, description: 'Batalha de Maratona' },
      { label: 'Xerxes (Assuero)', year: -486, description: 'Rei persa de Ester' },
      { label: 'Artaxerxes Longímano', year: -465, description: 'Rei persa' },
      // INTERTESTAMENTARIO.ERA
      { label: 'Xerxes II e Sogdiano', year: -424, description: 'Reis persas' },
      { label: 'Dario Noto', year: -423, description: 'Rei persa' },
      { label: 'Artaxerxes Mnemon', year: -404, description: 'Rei persa' },
      { label: 'Oco', year: -358, description: 'Rei persa' },
      { label: 'Arso, ou Arogo', year: -338, description: 'Rei persa' },
      { label: 'Dario III', year: -336, description: 'Último rei persa' },
    ],
  },
  // Império Grego-Macedônio - 331 a.C. até 63 a.C.
  // Coluna: DIREITA (1) - concomitante com Egípcio
  {
    id: 'greco_macedonio',
    label: 'Império Grego-Macedônio',
    year_start: -331,
    year_end: -63,
    color: EMPIRE_COLORS.secondary,
    column: 1, // DIREITA - concomitante com Egípcio
    events: [
      // INTERTESTAMENTARIO.ERA
      { label: 'Supremacia Grega ou Macedônia', year: -337, description: 'Período helenístico' },
      { label: 'Alexandre, o Grande, coroado Rei da Macedônia', year: -336, description: 'Alexandre, o Grande' },
      { label: 'Alexandre visita Jerusalém', year: -332, description: 'Visita a Jerusalém' },
      { label: 'Alexandre morre, império é dividido', year: -323, description: 'Morte de Alexandre' },
      { label: 'Judeia anexada ao Egito por Ptolomeu Sóter', year: -320, description: 'Domínio ptolomaico' },
      // Selêucidas (Síria) - "Reis do Norte"
      { label: 'Síria sob os Selêucidas', year: -312, description: 'Reis do Norte' },
      { label: 'Selêuco Nicátor', year: -312, description: 'Fundador selêucida' },
      { label: 'Antíoco Sóter', year: -280, description: 'Rei selêucida' },
      { label: 'Antíoco Teu', year: -260, description: 'Rei selêucida' },
      { label: 'Seleuco Calinico', year: -246, description: 'Contesta pela Palestina' },
      { label: 'Seleuco Cerauno', year: -225, description: 'Rei selêucida' },
      { label: 'Antíoco, o Grande', year: -223, description: 'Rei selêucida' },
      { label: 'Antíoco toma Jerusalém', year: -203, description: 'Conquista de Jerusalém' },
      { label: 'Antíoco anexa a Judeia à Síria', year: -198, description: 'Judeia sob Selêucidas' },
      { label: 'Selêuco Filopátor', year: -187, description: 'Rei selêucida' },
      { label: 'Antíoco Epifânio', year: -175, description: 'Perseguidor dos judeus' },
      { label: 'Antíoco profana o Templo de Jerusalém', year: -168, description: 'Profanação do Templo' },
      { label: 'Período Macabeu', year: -168, description: 'Revolta dos Macabeus' },
      { label: 'Judas Macabeu, "Príncipe dos Judeus"', year: -166, description: 'Líder macabeu' },
      { label: 'Antíoco V, Eufátor', year: -164, description: 'Rei selêucida' },
      { label: 'Demétrio I, Sóter', year: -162, description: 'Rei selêucida' },
      { label: 'Jonathan Macabeu, irmão de Judas', year: -160, description: 'Líder macabeu' },
      { label: 'Alexandre Balas', year: -151, description: 'Rei selêucida' },
      { label: 'Demétrio II, Nicátor', year: -146, description: 'Rei selêucida' },
      { label: 'Simão Macabeu, irmão de Judas', year: -143, description: 'Líder macabeu' },
      { label: 'Simão torna-se sumo sacerdote', year: -142, description: 'Sumo sacerdote' },
      { label: 'Antíoco VII, Sidetes', year: -137, description: 'Rei selêucida' },
      { label: 'João Hircano, filho de Simão', year: -135, description: 'Rei e sumo sacerdote' },
      { label: 'Demétrio II, novamente', year: -129, description: 'Rei selêucida' },
      { label: 'Antíoco VIII, Gripo', year: -125, description: 'Rei selêucida' },
      { label: 'Primeira menção dos Fariseus e Saduceus', year: -109, description: 'Surgimento das seitas' },
      { label: 'Aristóbulo, filho de Hircano', year: -106, description: 'Rei asmoneu' },
      { label: 'Alexandre Jannaeus, irmão de Aristóbulo', year: -105, description: 'Rei asmoneu' },
      { label: 'Selêuco Epifanes, e outros', year: -96, description: 'Reis selêucidas' },
      { label: 'Guerra civil entre as facções fariseia e saduceia', year: -95, description: 'Guerra civil' },
      { label: 'Tigranes, o Armênio', year: -83, description: 'Rei da Armênia' },
      { label: 'Guerra civil entre Hyr. II e Aristóbulo II', year: -69, description: 'Guerra civil' },
      { label: 'Síria como província romana', year: -66, description: 'Fim da Síria selêucida' },
    ],
  },
  // Império Romano - 63 a.C. até 180 d.C.
  // Coluna: DIREITA (1) até 30 a.C. (concomitante com Egípcio), depois NULL (sozinho)
  {
    id: 'romano',
    label: 'Império Romano',
    year_start: -63,
    year_end: 180,
    color: EMPIRE_COLORS.primary,
    column: null, // Após 30 a.C. fica sozinho
    events: [
      // IMPERIO_ROMANO.ERA
      { label: 'Pompeu conquista Palestina e Jerusalém', year: -63, description: 'Início do domínio romano' },
      { label: 'Primeiro Triunvirato', year: -60, description: 'César, Pompeu, Crasso' },
      { label: 'Crasso saqueia o Templo', year: -54, description: 'Saque do Templo' },
      { label: 'Antípatro procurador da Judeia', year: -47, description: 'Procurador romano' },
      { label: 'Segundo Triunvirato', year: -43, description: 'Otávio, Antônio, Lépido' },
      { label: 'Antípatro assassinado', year: -43, description: 'Morte de Antípatro' },
      { label: 'Antígono Macabeu', year: -40, description: 'Último asmoneu' },
      { label: 'Herodes, o Grande, governa a Judéia', year: -37, description: 'Rei da Judeia' },
      { label: 'Hilel e Shamai, mestres em Jerusalém', year: -34, description: 'Grandes rabinos' },
      { label: 'Hircano executado por Herodes', year: -31, description: 'Morte de Hircano' },
      { label: 'Augusto feito imperador romano', year: -27, description: 'Primeiro imperador' },
      { label: 'Início da restauração do Templo', year: -19, description: 'Templo de Herodes' },
      { label: 'Copínio, procurador da Judeia', year: 6, description: 'Procurador romano' },
      { label: 'Cirênio realiza censo', year: 6, description: 'Censo de Quirino' },
      { label: 'Herodes Antipas continua rei vassalo na Galileia e Pereia', year: 6, description: 'Tetrarca' },
      { label: 'Judeia transformada em Província Romana', year: 6, description: 'Província romana' },
      { label: 'Deposição de Arquelau', year: 6, description: 'Deposição' },
      { label: 'Marcus Ambivius, proc.', year: 9, description: 'Procurador' },
      { label: 'Annius Rufus, proc.', year: 13, description: 'Procurador' },
      { label: 'Tibério', year: 14, description: 'Imperador romano' },
      { label: 'Imperadores Julianos', year: 14, description: 'Dinastia Júlio-Claudiana' },
      { label: 'Valério Grato, proc.', year: 14, description: 'Procurador' },
      { label: 'M. Calpurnius Piso, legado da Síria', year: 17, description: 'Legado' },
      { label: 'Pôncio Pilatos, proc.', year: 26, description: 'Procurador da Judeia' },
      { label: 'Calígula', year: 37, description: 'Imperador romano' },
      { label: 'Cláudio', year: 41, description: 'Imperador romano' },
      { label: 'Herodes Agripa I, Rei de Judéia e Samaria', year: 41, description: 'Rei da Judeia' },
      { label: 'Fome sob Cláudio', year: 44, description: 'Fome' },
      { label: 'Cuspis Fadus, proc.', year: 44, description: 'Procurador' },
      { label: 'Tibério Alexandre, procônsul', year: 46, description: 'Procônsul' },
      { label: 'Ventídio Cumano e Félix, proc.', year: 48, description: 'Procuradores' },
      { label: 'Cláudio expulsa os judeus de Roma', year: 49, description: 'Expulsão dos judeus' },
      { label: 'Félix, único proc.', year: 51, description: 'Procurador' },
      { label: 'Nero', year: 54, description: 'Imperador romano' },
      { label: 'Festo nomeado procurador', year: 60, description: 'Procurador' },
      { label: 'Albino, proc.', year: 62, description: 'Procurador' },
      { label: 'Gessius Florus, proc.', year: 64, description: 'Procurador' },
      { label: 'Início da perseguição sob Nero', year: 64, description: 'Perseguição cristã' },
      { label: 'Imperadores Militares', year: 68, description: 'Ano dos quatro imperadores' },
      { label: 'Os "Bons Imperadores"', year: 96, description: 'Nerva a Marco Aurélio' },
      { label: 'Nerva', year: 96, description: 'Imperador romano' },
      { label: 'Trajano', year: 98, description: 'Imperador romano' },
      { label: 'Apogeu do Império Romano', year: 117, description: 'Maior extensão' },
      { label: 'Adriano', year: 117, description: 'Imperador romano' },
      { label: 'Antonino Pio', year: 138, description: 'Imperador romano' },
      { label: 'Marco Aurélio', year: 161, description: 'Imperador filósofo' },
      { label: 'Fim da Pax Romana', year: 180, description: 'Fim da paz romana' },
    ],
  },
];

// =====================================================
// MAPEAMENTO SISTEMÁTICO DE REIS E PROFETAS
// =====================================================
// REINO DO NORTE (ISRAEL) - 931 a.C. até 722 a.C. - COLUNA ESQUERDA (0)
// Reis: Jeroboão I, Nadabe, Baasa, Elá, Omri, Zimri, Tibni, Acabe, Acazias, Jorão, 
//       Jeú, Jeoacaz, Jeoás, Jeroboão II, Zacarias, Menaém, Salum, Pecáias, Pecá, Oseias
// Profetas: Jonas, Amós, Oseias (profeta)
//
// REINO DO SUL (JUDÁ) - 931 a.C. até 586 a.C. - COLUNA DIREITA (1)
// Reis: Roboão, Abias, Asa, Josafá, Jorão, Acazias, Atalia, Joás, Amazias, 
//       Azarias/Uzias, Jotão, Acaz, Ezequias, Manassés, Amon, Josias, Jeoacaz, Jeoaquim, Zedequias
// Profetas: Obadias, Isaías, Miquéias, Naum, Sofonias, Habacuque, Jeremias, Ezequiel, Daniel

// Dados dos Períodos Bíblicos - Conforme PERIODOS_BIBLICOS.ERA e arquivos de eventos
export const biblicalPeriods: BiblicalPeriod[] = [
  // Período Pré-Patriarcal - 3901 a.C. até 1955 a.C.
  {
    id: 'pre_patriarcal',
    label: 'Período Pré-Patriarcal',
    year_start: -3901,
    year_end: -1955,
    color: PERIOD_COLORS.primary,
    column: null,
    events: [
      // CRIACAO.ERA
      { label: 'A Criação', year: -3901, description: 'Criação do mundo' },
      { label: 'Adão', year: -3901, description: 'Primeiro homem' },
      { label: 'Set', year: -3770, description: 'Filho de Adão' },
      { label: 'Enos', year: -3666, description: 'Filho de Set' },
      { label: 'Cenã', year: -3576, description: 'Filho de Enos' },
      { label: 'Maalaleel', year: -3506, description: 'Filho de Cenã' },
      { label: 'Jared', year: -3441, description: 'Filho de Maalaleel' },
      { label: 'Enoque', year: -3274, description: 'Andou com Deus' },
      { label: 'Matusalém', year: -3214, description: 'Homem mais velho' },
      { label: 'Lameque', year: -3027, description: 'Pai de Noé' },
      { label: 'Noé', year: -2845, description: 'Construtor da arca' },
      { label: 'Sem', year: -2345, description: 'Filho de Noé' },
      { label: 'O Dilúvio', year: -2245, description: 'Grande dilúvio' },
      // POS_DILUVIO.ERA
      { label: 'Arfaxade', year: -2245, description: 'Filho de Sem' },
      { label: 'Salá', year: -2210, description: 'Filho de Arfaxade' },
      { label: 'Eber', year: -2180, description: 'Pai dos hebreus' },
      { label: 'Pelegue', year: -2146, description: 'Divisão das terras' },
      { label: 'Reu', year: -2116, description: 'Filho de Pelegue' },
      { label: 'Serug', year: -2084, description: 'Filho de Reu' },
      { label: 'Naor', year: -2054, description: 'Filho de Serug' },
      { label: 'Tera', year: -2025, description: 'Pai de Abraão' },
    ],
  },
  // Período Patriarcal - 1955 a.C. até 1448 a.C.
  {
    id: 'patriarcal',
    label: 'Período Patriarcal',
    year_start: -1955,
    year_end: -1448,
    color: PERIOD_COLORS.secondary,
    column: null,
    events: [
      { label: 'Abraão', year: -1955, description: 'Pai da fé' },
      { label: 'Jó', year: -1950, description: 'Livro de Jó' },
      { label: 'Isaac', year: -1855, description: 'Filho da promessa' },
      { label: 'Jacó', year: -1795, description: 'Israel' },
      { label: 'José', year: -1704, description: 'Governador do Egito' },
      { label: 'Cativeiro no Egito', year: -1664, description: 'Escravidão no Egito' },
      { label: 'Moisés', year: -1528, description: 'Libertador de Israel' },
    ],
  },
  // Período do Êxodo - 1448 a.C. até 1408 a.C.
  {
    id: 'exodo',
    label: 'Período do Êxodo',
    year_start: -1448,
    year_end: -1408,
    color: PERIOD_COLORS.primary,
    column: null,
    events: [
      { label: 'Êxodo', year: -1480, description: 'Livro do Êxodo' },
      { label: 'Lev., Num., Deut.', year: -1446, description: 'Livros da Lei' },
      { label: 'Salmo 90', year: -1420, description: 'Salmo de Moisés' },
    ],
  },
  // Período da Terra Prometida - 1408 a.C. até 1050 a.C.
  {
    id: 'terra_prometida',
    label: 'Período da Terra Prometida',
    year_start: -1408,
    year_end: -1050,
    color: PERIOD_COLORS.secondary,
    column: null,
    events: [
      { label: 'Josué', year: -1408, description: 'Livro de Josué' },
      { label: 'Entrada na Terra Prometida', year: -1408, description: 'Conquista de Canaã' },
      { label: 'Conquista concluída', year: -1401, description: 'Fim da conquista' },
      { label: 'Juízes, Rute', year: -1368, description: 'Período dos juízes' },
      { label: 'Os Juízes', year: -1368, description: 'Líderes de Israel' },
      { label: 'Otniel e o restante de Israel', year: -1368, description: 'Primeiro juiz' },
      { label: 'Ehud, e descanso', year: -1329, description: 'Juiz de Israel' },
      { label: 'Débora e Baraque, e descanso', year: -1250, description: 'Juíza e profetisa' },
      { label: 'Gideão, e demais', year: -1211, description: 'Juiz de Israel' },
      { label: 'Tola e Jair', year: -1172, description: 'Juízes de Israel' },
      { label: 'Jefté', year: -1129, description: 'Juiz de Israel' },
      { label: 'Ibson, Elon e Abdon', year: -1124, description: 'Juízes de Israel' },
      { label: 'Sansão', year: -1108, description: 'Juiz de força' },
      { label: 'Administração de Samuel', year: -1069, description: 'Último juiz' },
    ],
  },
  // Período do Reino Unido - 1050 a.C. até 931 a.C.
  {
    id: 'reino_unido',
    label: 'Período do Reino Unido',
    year_start: -1050,
    year_end: -931,
    color: PERIOD_COLORS.primary,
    column: null,
    events: [
      { label: 'Saul reina', year: -1050, description: 'Primeiro rei de Israel' },
      { label: 'Vida de Davi', year: -1041, description: 'Rei segundo o coração de Deus' },
      { label: 'Alguns Salmos', year: -1020, description: 'Salmos de Davi' },
      { label: 'Asafe, Filhos de Corá', year: -980, description: 'Salmistas' },
      { label: 'Provérbios, Eclesiastes, Cântico dos Cânticos', year: -972, description: 'Livros de Salomão' },
      { label: 'Salomão', year: -972, description: 'Rei sábio' },
      { label: 'Início da construção do Templo', year: -967, description: 'Templo de Salomão' },
    ],
  },
  // =====================================================
  // REINO DIVIDIDO - ISRAEL (NORTE) - COLUNA ESQUERDA (0)
  // =====================================================
  {
    id: 'reino_norte',
    label: 'Reino Dividido - Israel (Norte)',
    year_start: -931,
    year_end: -722,
    color: PERIOD_COLORS.secondary,
    column: 0, // ESQUERDA
    events: [
      // REIS DO NORTE (Israel) - Todos na coluna ESQUERDA
      { label: 'Jeroboão I', year: -931, description: 'Primeiro rei do Norte' },
      { label: 'Nadabe', year: -910, description: 'Rei de Israel' },
      { label: 'Baasa', year: -909, description: 'Rei de Israel' },
      { label: 'Elá', year: -886, description: 'Rei de Israel' },
      { label: 'Omri', year: -885, description: 'Rei de Israel' },
      { label: 'Zimri, Tibni', year: -884, description: 'Reis de Israel' },
      { label: 'Acabe', year: -874, description: 'Rei ímpio' },
      { label: 'Acazias', year: -853, description: 'Rei de Israel' },
      { label: 'Jorão', year: -854, description: 'Rei de Israel' },
      { label: 'Jeú', year: -841, description: 'Rei de Israel' },
      { label: 'Jeoacaz', year: -814, description: 'Rei de Israel' },
      { label: 'Jeoás', year: -798, description: 'Rei de Israel' },
      { label: 'Jeroboão II', year: -793, description: 'Rei de Israel' },
      { label: 'Zacarias', year: -753, description: 'Rei de Israel' },
      { label: 'Menaém', year: -752, description: 'Rei de Israel' },
      { label: 'Salum', year: -752, description: 'Rei de Israel' },
      { label: 'Pecáias', year: -741, description: 'Rei de Israel' },
      { label: 'Pecá', year: -740, description: 'Rei de Israel' },
      { label: 'Oseias, último rei de Israel', year: -732, description: 'Último rei do Norte' },
      // PROFETAS DO NORTE
      { label: 'Jonas', year: -780, description: 'Profeta' },
      { label: 'Amós', year: -762, description: 'Profeta' },
      { label: 'Oseias (profeta)', year: -738, description: 'Profeta' },
    ],
  },
  // =====================================================
  // REINO DIVIDIDO - JUDÁ (SUL) - COLUNA DIREITA (1)
  // =====================================================
  {
    id: 'reino_sul',
    label: 'Reino Dividido - Judá (Sul)',
    year_start: -931,
    year_end: -586,
    color: PERIOD_COLORS.primary,
    column: 1, // DIREITA
    events: [
      // REIS DO SUL (Judá) - Todos na coluna DIREITA
      { label: 'Roboão, filho', year: -931, description: 'Primeiro rei de Judá' },
      { label: 'Abias', year: -913, description: 'Rei de Judá' },
      { label: 'Asa', year: -911, description: 'Rei de Judá' },
      { label: 'Josafá', year: -873, description: 'Rei piedoso' },
      { label: 'Jorão (Judá)', year: -854, description: 'Rei de Judá' },
      { label: 'Acazias (Judá)', year: -841, description: 'Rei de Judá' },
      { label: 'Rainha Atalia', year: -841, description: 'Rainha de Judá' },
      { label: 'Joás', year: -835, description: 'Rei de Judá' },
      { label: 'Amazias', year: -796, description: 'Rei de Judá' },
      { label: 'Azarias (Uzias)', year: -792, description: 'Rei de Judá' },
      { label: 'Jotão', year: -750, description: 'Rei de Judá' },
      { label: 'Acaz', year: -743, description: 'Rei de Judá' },
      { label: 'Ezequias', year: -728, description: 'Rei piedoso' },
      { label: 'Manassés', year: -697, description: 'Rei ímpio' },
      { label: 'Amon; caos até 632', year: -643, description: 'Rei de Judá' },
      { label: 'Josias coroado aos 8 anos', year: -641, description: 'Rei reformador' },
      { label: 'Jeoacaz', year: -609, description: 'Rei de Judá' },
      { label: 'Jeoaquim', year: -608, description: 'Rei de Judá' },
      { label: 'Zedequias, último Rei de Judá', year: -597, description: 'Último rei' },
      // PROFETAS DO SUL
      { label: 'Obadias', year: -855, description: 'Profeta' },
      { label: 'Isaías, Miquéias', year: -762, description: 'Profetas' },
      { label: 'Naum', year: -663, description: 'Profeta' },
      { label: 'Reforma de Josias', year: -628, description: 'Grande reforma' },
      { label: 'Jeremias', year: -627, description: 'Profeta' },
      { label: 'Descoberta do Livro da Lei no Templo', year: -621, description: 'Renascimento nacional' },
      { label: 'Sofonias', year: -618, description: 'Profeta' },
      { label: 'Daniel', year: -606, description: 'Profeta' },
      { label: 'Habacuque', year: -606, description: 'Profeta' },
      { label: 'Doença de Ezequias', year: -702, description: 'Cura milagrosa' },
      { label: 'Embaixada de Merodaque-baladan', year: -701, description: 'Embaixada babilônica' },
      { label: 'Manassés levado para a Babilônia', year: -650, description: 'Cativeiro de Manassés' },
    ],
  },
  // Período Exílico - 586 a.C. até 538 a.C.
  {
    id: 'exilico',
    label: 'Período Exílico',
    year_start: -586,
    year_end: -538,
    color: PERIOD_COLORS.secondary,
    column: null,
    events: [
      { label: 'Queda de Jerusalém, Exílio Babilônico', year: -586, description: 'Destruição do Templo' },
      { label: 'Lamentações', year: -586, description: 'Livro de Lamentações' },
      { label: 'Ezequiel', year: -593, description: 'Profeta no exílio' },
      { label: 'Joel', year: -592, description: 'Profeta' },
    ],
  },
  // Período Pós-Exílico - 538 a.C. até 424 a.C.
  {
    id: 'pos_exilico',
    label: 'Período Pós-Exílico',
    year_start: -538,
    year_end: -424,
    color: PERIOD_COLORS.primary,
    column: null,
    events: [
      { label: 'Esdras', year: -536, description: 'Escriba' },
      { label: 'Zorobabel', year: -536, description: 'Governador' },
      { label: 'Decreto de Ciro, judeus chegam a Jerusalém', year: -536, description: 'Retorno do exílio' },
      { label: 'Ageu e Zacarias', year: -520, description: 'Profetas' },
      { label: 'Segundo Templo concluído', year: -516, description: 'Templo reconstruído' },
      { label: 'Ester', year: -480, description: 'Rainha Ester' },
      { label: 'Salmos (alguns)', year: -458, description: 'Salmos pós-exílicos' },
      { label: 'O Retorno da Babilônia', year: -458, description: 'Segundo retorno' },
      { label: 'Esdras vai para Jerusalém vinda da Babilônia', year: -458, description: 'Missão de Esdras' },
      { label: 'Malaquias', year: -450, description: 'Último profeta do AT' },
      { label: 'Reconstrução dos muros', year: -445, description: 'Muros de Jerusalém' },
      { label: 'Neemias vai para Jerusalém', year: -445, description: 'Missão de Neemias' },
      { label: 'Neemias', year: -444, description: 'Governador' },
      { label: 'Neemias retorna a Susã', year: -433, description: 'Retorno a Susã' },
      { label: 'Neemias retorna a Jer.', year: -432, description: 'Segunda missão' },
    ],
  },
  // Período Intertestamentário - 424 a.C. até 5 a.C.
  {
    id: 'intertestamentario',
    label: 'Período Intertestamentário',
    year_start: -424,
    year_end: -5,
    color: PERIOD_COLORS.secondary,
    column: null,
    events: [
      // Sumos sacerdotes
      { label: 'Onias I, filho de Jadua', year: -330, description: 'Sumo sacerdote' },
      { label: 'Sumos sacerdotes do Período Macedônio', year: -330, description: 'Período helenístico' },
      { label: 'Simão "o Justo", filho de Onias', year: -310, description: 'Sumo sacerdote' },
      { label: 'Eleazar, irmão de Simão, o Justo', year: -290, description: 'Sumo sacerdote' },
      { label: 'Manessé, irmão de Simão, o Justo', year: -276, description: 'Sumo sacerdote' },
      { label: 'Onias II, filho de Simão, o Justo', year: -250, description: 'Sumo sacerdote' },
      { label: 'Simão II, filho de Onias II', year: -219, description: 'Sumo sacerdote' },
      { label: 'Onias III, filho de Simão II', year: -198, description: 'Sumo sacerdote' },
      { label: 'Jason, irmão de Onias III compra o cargo', year: -175, description: 'Sumo sacerdote' },
      { label: 'Antíoco nomeia Jason sumo sacerdote', year: -174, description: 'Remoção de Onias' },
      { label: 'Menelau supera e substitui Jasão', year: -172, description: 'Sumo sacerdote' },
      { label: 'Menelau executado por Antíoco', year: -163, description: 'Morte de Menelau' },
      { label: 'Hircano recebe o sacerdócio do César', year: -47, description: 'Sumo sacerdote' },
    ],
  },
  // Período da Vida de Jesus - 5 a.C. até 30 d.C.
  {
    id: 'vida_jesus',
    label: 'Período da Vida de Jesus',
    year_start: -5,
    year_end: 30,
    color: PERIOD_COLORS.primary,
    column: null,
    events: [
      { label: 'Jesus Cristo', year: -5, description: 'Vida de Jesus' },
      { label: 'Anás sumo sacerdote', year: 7, description: 'Sumo sacerdote' },
      { label: 'Visita ao Templo', year: 7, description: 'Jesus aos 12 anos' },
      { label: 'Caiáfas sumo sacerdote', year: 18, description: 'Sumo sacerdote' },
      { label: 'João 2:20', year: 27, description: '46 anos do Templo' },
      { label: 'Pentecostes, 26 de maio', year: 30, description: 'Descida do Espírito' },
      { label: 'Crucificação', year: 30, description: 'Morte de Jesus' },
    ],
  },
  // Período Apostólico - 30 d.C. até 100 d.C.
  {
    id: 'apostolico',
    label: 'Período Apostólico',
    year_start: 30,
    year_end: 100,
    color: PERIOD_COLORS.secondary,
    column: null,
    events: [
      { label: 'Conversão e Ministério de Paulo', year: 32, description: 'Apóstolo dos gentios' },
      { label: 'Martírio de Estêvão', year: 32, description: 'Primeiro mártir' },
      { label: 'Paulo levado a Antioquia por Barnabé', year: 43, description: 'Início do ministério' },
      { label: 'Morte de Tiago, filho de Zebedeu', year: 44, description: 'Martírio de Tiago' },
      { label: 'Leva ajuda contra a fome a Jer. com Bar.', year: 45, description: 'Ajuda humanitária' },
      { label: 'Concílio de Jerusalém', year: 49, description: 'Primeiro concílio' },
      { label: 'Livros do NT', year: 50, description: 'Escritos do NT' },
      { label: 'em Atenas e Cor.', year: 51, description: 'Ministério de Paulo' },
      { label: 'em Éf.', year: 53, description: 'Ministério em Éfeso' },
      { label: 'Jer e Antioquia, 3ª viagem missionária', year: 53, description: 'Terceira viagem' },
      { label: 'Macedônia e Cor.', year: 56, description: 'Viagem de Paulo' },
      { label: 'em Cesareia', year: 57, description: 'Prisão de Paulo' },
      { label: 'Preso no Templo', year: 57, description: 'Prisão em Jerusalém' },
      { label: 'Romanos', year: 57, description: 'Carta aos Romanos' },
      { label: 'Naufrágio em Malta', year: 59, description: 'Naufrágio' },
      { label: 'Paulo navega para Roma', year: 59, description: 'Viagem a Roma' },
      { label: 'Chega a Roma, prisão', year: 60, description: 'Prisão em Roma' },
      { label: 'Filemom, Colossenses, Efésios e Filipenses', year: 61, description: 'Cartas da prisão' },
      { label: 'Macedônia, Ásia Menor, Creta, Espanha(?)', year: 64, description: 'Últimas viagens' },
      { label: 'Morte de Pedro', year: 64, description: 'Martírio de Pedro' },
      { label: 'Julgado e absolvido', year: 64, description: 'Libertação de Paulo' },
      { label: 'Grande perseguição', year: 64, description: 'Perseguição de Nero' },
      { label: 'Invernos em Nicop., enviado a Roma', year: 66, description: 'Última prisão' },
      { label: 'Morte de Tiago, o Justo', year: 66, description: 'Martírio de Tiago' },
      { label: 'Mateus, Marcos, Lucas, Atos, Judas e Hebreus', year: 67, description: 'Livros concluídos' },
      { label: 'Apocalipse?', year: 67, description: 'Possível data' },
      { label: 'Guerra na Judeia', year: 69, description: 'Guerra judaica' },
      { label: 'Destruição de Jerusalém', year: 70, description: 'Queda do Templo' },
      { label: 'Morte de João', year: 98, description: 'Último apóstolo' },
      { label: 'João, Apocalipse, 1,2,3 João Finalizados', year: 100, description: 'Escritos joaninos' },
    ],
  },
];

// Configuração da timeline expandida
export const timelineConfig = {
  yearStart: -3900, // Arredondado para múltiplo de 10
  yearEnd: 180,
  yearStep: 10, // intervalo de 10 anos
};

// Metadados
export const chronologyMeta = {
  title: 'Cronologia da Bíblia Expandida',
  subtitle: 'Tabela Cronológica Completa do Antigo e Novo Testamento',
  notes: 'Baseada nos arquivos .ERA do BibleWorks. Datas aproximadas; alguns eventos possuem faixas alternativas.',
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

// =====================================================
// FUNÇÕES DE DETECÇÃO DE SOBREPOSIÇÃO
// =====================================================

// Detectar se há dois impérios ativos no mesmo ano
export const hasTwoActiveEmpires = (year: number): boolean => {
  const activeEmpires = empires.filter(
    empire => year >= empire.year_start && year <= empire.year_end
  );
  return activeEmpires.length >= 2;
};

// Detectar se há dois períodos bíblicos ativos no mesmo ano
export const hasTwoActivePeriods = (year: number): boolean => {
  const activePeriods = biblicalPeriods.filter(
    period => year >= period.year_start && year <= period.year_end
  );
  return activePeriods.length >= 2;
};

// Obter impérios ativos para um ano, ordenados por coluna
export const getActiveEmpiresOrdered = (year: number): Empire[] => {
  const active = empires.filter(
    empire => year >= empire.year_start && year <= empire.year_end
  );
  // Ordenar: coluna 0 primeiro, depois coluna 1, depois null
  return active.sort((a, b) => {
    if (a.column === null && b.column !== null) return 1;
    if (a.column !== null && b.column === null) return -1;
    if (a.column === null && b.column === null) return 0;
    return (a.column || 0) - (b.column || 0);
  });
};

// Obter períodos ativos para um ano, ordenados por coluna
export const getActivePeriodsOrdered = (year: number): BiblicalPeriod[] => {
  const active = biblicalPeriods.filter(
    period => year >= period.year_start && year <= period.year_end
  );
  // Ordenar: coluna 0 primeiro, depois coluna 1, depois null
  return active.sort((a, b) => {
    if (a.column === null && b.column !== null) return 1;
    if (a.column !== null && b.column === null) return -1;
    if (a.column === null && b.column === null) return 0;
    return (a.column || 0) - (b.column || 0);
  });
};

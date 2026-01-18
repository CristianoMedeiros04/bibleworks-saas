/**
 * Dados para a Timeline "História do Movimento Pentecostal"
 * 
 * Estrutura:
 * - ANO (coluna esquerda)
 * - Líderes e Pioneiros
 * - Igrejas e Denominações
 * - Avivamentos e Eventos
 * - Doutrinas e Controvérsias
 * 
 * Fontes: 
 * - "História do Movimento Pentecostal" - Valter Brunelli
 * - "O Século do Espírito Santo" - Harold Vinson Synan
 */

// Tipos de colunas
export type ColumnType = 'lideres' | 'igrejas' | 'eventos' | 'doutrinas';

// Tipos de líderes
export type LeaderType = 'fundador' | 'evangelista' | 'pastor' | 'missionario' | 'teologo';

// Ondas do movimento pentecostal
export type MovementWave = 'classico' | 'carismatico' | 'neopentecostal' | 'nova_reforma';

// Países
export type Country = 'brasil' | 'eua' | 'coreia' | 'chile' | 'argentina' | 'nigeria' | 'suecia' | 'italia' | 'outros';

// Interface para eventos da timeline
export interface PentecostalEvent {
  id: string;
  year: number;
  yearEnd?: number;
  title: string;
  description?: string;
  column: ColumnType;
  leaderType?: LeaderType;
  wave: MovementWave;
  country: Country;
  references?: string[];
  notes?: string;
}

// Configuração dos tipos de líderes
export const leaderTypeConfig: Record<LeaderType, { label: string; color: string; bgColor: string }> = {
  fundador: { label: 'Fundador', color: '#1E40AF', bgColor: 'bg-blue-700' },
  evangelista: { label: 'Evangelista', color: '#DC2626', bgColor: 'bg-red-600' },
  pastor: { label: 'Pastor/Bispo', color: '#7C3AED', bgColor: 'bg-violet-600' },
  missionario: { label: 'Missionário', color: '#059669', bgColor: 'bg-emerald-600' },
  teologo: { label: 'Teólogo', color: '#D97706', bgColor: 'bg-amber-600' },
};

// Configuração das ondas do movimento
export const waveConfig: Record<MovementWave, { label: string; yearStart: number; yearEnd: number; color: string; bgColor: string }> = {
  classico: { label: 'Pentecostalismo Clássico', yearStart: 1901, yearEnd: 1960, color: '#1E40AF', bgColor: 'bg-blue-700' },
  carismatico: { label: 'Movimento Carismático', yearStart: 1960, yearEnd: 1980, color: '#7C3AED', bgColor: 'bg-violet-600' },
  neopentecostal: { label: 'Neopentecostalismo', yearStart: 1980, yearEnd: 2025, color: '#DC2626', bgColor: 'bg-red-600' },
  nova_reforma: { label: 'Nova Reforma Apostólica', yearStart: 1990, yearEnd: 2025, color: '#D97706', bgColor: 'bg-amber-600' },
};

// Configuração dos países
export const countryConfig: Record<Country, { label: string; flag: string }> = {
  brasil: { label: 'Brasil', flag: '🇧🇷' },
  eua: { label: 'Estados Unidos', flag: '🇺🇸' },
  coreia: { label: 'Coreia do Sul', flag: '🇰🇷' },
  chile: { label: 'Chile', flag: '🇨🇱' },
  argentina: { label: 'Argentina', flag: '🇦🇷' },
  nigeria: { label: 'Nigéria', flag: '🇳🇬' },
  suecia: { label: 'Suécia', flag: '🇸🇪' },
  italia: { label: 'Itália', flag: '🇮🇹' },
  outros: { label: 'Outros', flag: '🌍' },
};

// Períodos históricos do movimento
export interface PentecostalPeriod {
  id: MovementWave;
  name: string;
  yearStart: number;
  yearEnd: number;
  color: string;
}

export const pentecostalPeriods: PentecostalPeriod[] = [
  { id: 'classico', name: 'Pentecostalismo Clássico', yearStart: 1901, yearEnd: 1960, color: '#DBEAFE' },
  { id: 'carismatico', name: 'Movimento Carismático', yearStart: 1960, yearEnd: 1980, color: '#E9D5FF' },
  { id: 'neopentecostal', name: 'Neopentecostalismo', yearStart: 1980, yearEnd: 2025, color: '#FECACA' },
];

// Função para formatar ano
export function formatYear(year: number): string {
  return year.toString();
}

// ============================================
// DADOS DA TIMELINE
// ============================================
export const pentecostalEvents: PentecostalEvent[] = [
  // ==========================================
  // PRECURSORES E RAÍZES (1830-1900)
  // ==========================================
  
  // Eventos precursores
  { id: 'movimento-santidade', year: 1830, yearEnd: 1900, title: 'Movimento de Santidade', description: 'Avivamentos de santidade nos EUA preparam o terreno para o pentecostalismo', column: 'eventos', wave: 'classico', country: 'eua' },
  { id: 'avivamento-oracao-1858', year: 1858, title: 'Grande Avivamento de Oração', description: 'Avivamento de oração nos Estados Unidos', column: 'eventos', wave: 'classico', country: 'eua' },
  { id: 'convencao-keswick', year: 1875, title: 'Convenção de Keswick', description: 'Início das conferências de Keswick na Inglaterra sobre vida cristã mais profunda', column: 'eventos', wave: 'classico', country: 'outros' },
  { id: 'avivamento-shearer', year: 1896, title: 'Avivamento de Shearer Schoolhouse', description: 'Avivamento na Carolina do Norte com manifestações pentecostais', column: 'eventos', wave: 'classico', country: 'eua' },

  // ==========================================
  // PENTECOSTALISMO CLÁSSICO (1901-1960)
  // ==========================================
  
  // === LÍDERES E PIONEIROS ===
  
  // Charles Parham
  { id: 'parham', year: 1873, yearEnd: 1929, title: 'Charles Fox Parham', description: 'Fundador do pentecostalismo moderno, estabeleceu a Escola Bíblica Betel em Topeka, Kansas. Formulou a doutrina da glossolalia como evidência inicial do batismo no Espírito Santo.', column: 'lideres', leaderType: 'fundador', wave: 'classico', country: 'eua', references: ['Atos 2:4'] },
  
  // William Seymour
  { id: 'seymour', year: 1870, yearEnd: 1922, title: 'William Joseph Seymour', description: 'Líder do Avivamento da Rua Azusa em Los Angeles. Filho de ex-escravos, estudou com Parham e liderou o avivamento que espalhou o pentecostalismo pelo mundo.', column: 'lideres', leaderType: 'fundador', wave: 'classico', country: 'eua' },
  
  // Agnes Ozman
  { id: 'agnes-ozman', year: 1870, yearEnd: 1937, title: 'Agnes Ozman', description: 'Primeira pessoa a falar em línguas no movimento pentecostal moderno, em 1º de janeiro de 1901, na Escola Bíblica Betel.', column: 'lideres', leaderType: 'missionario', wave: 'classico', country: 'eua' },
  
  // Gunnar Vingren
  { id: 'vingren', year: 1879, yearEnd: 1933, title: 'Gunnar Vingren', description: 'Missionário sueco, co-fundador da Assembleia de Deus no Brasil. Chegou em Belém do Pará em 19 de novembro de 1910 com Daniel Berg.', column: 'lideres', leaderType: 'missionario', wave: 'classico', country: 'brasil', references: ['Diário de Gunnar Vingren'] },
  
  // Daniel Berg
  { id: 'daniel-berg', year: 1884, yearEnd: 1963, title: 'Daniel Berg', description: 'Missionário sueco, co-fundador da Assembleia de Deus no Brasil junto com Gunnar Vingren. Trabalhou como fundidor para sustentar a obra missionária.', column: 'lideres', leaderType: 'missionario', wave: 'classico', country: 'brasil' },
  
  // Luigi Francescon
  { id: 'francescon', year: 1866, yearEnd: 1964, title: 'Luigi Francescon', description: 'Italiano, fundador da Congregação Cristã no Brasil em 1910. Iniciou o trabalho entre imigrantes italianos em São Paulo.', column: 'lideres', leaderType: 'fundador', wave: 'classico', country: 'brasil' },
  
  // Aimee Semple McPherson
  { id: 'aimee-mcpherson', year: 1890, yearEnd: 1944, title: 'Aimee Semple McPherson', description: 'Evangelista canadense-americana, fundadora da Igreja do Evangelho Quadrangular em 1923. Pioneira do uso do rádio para evangelização.', column: 'lideres', leaderType: 'evangelista', wave: 'classico', country: 'eua' },
  
  // Oral Roberts
  { id: 'oral-roberts', year: 1918, yearEnd: 2009, title: 'Oral Roberts', description: 'Evangelista de cura divina, pioneiro da pregação pentecostal na televisão. Fundou a Oral Roberts University em 1963.', column: 'lideres', leaderType: 'evangelista', wave: 'classico', country: 'eua' },
  
  // Tommy Hicks
  { id: 'tommy-hicks', year: 1909, yearEnd: 1973, title: 'Tommy Hicks', description: 'Evangelista pentecostal americano. Conduziu a maior cruzada evangelística do mundo na Argentina em 1954, com 2 milhões de pessoas.', column: 'lideres', leaderType: 'evangelista', wave: 'classico', country: 'argentina' },
  
  // Demos Shakarian
  { id: 'shakarian', year: 1913, yearEnd: 1993, title: 'Demos Shakarian', description: 'Empresário armênio-americano, fundador da Adhonep (Full Gospel Business Men\'s Fellowship International) em 1950.', column: 'lideres', leaderType: 'fundador', wave: 'classico', country: 'eua' },
  
  // Manoel de Mello
  { id: 'manoel-mello', year: 1929, yearEnd: 1990, title: 'Manoel de Mello', description: 'Fundador da Igreja O Brasil para Cristo em 1955. Pioneiro do pentecostalismo brasileiro autóctone.', column: 'lideres', leaderType: 'fundador', wave: 'classico', country: 'brasil' },
  
  // Harold Williams
  { id: 'harold-williams', year: 1913, yearEnd: 1999, title: 'Harold Williams', description: 'Missionário americano, trouxe a Igreja do Evangelho Quadrangular para o Brasil em 1951 através da Cruzada Nacional de Evangelização.', column: 'lideres', leaderType: 'missionario', wave: 'classico', country: 'brasil' },
  
  // David Miranda
  { id: 'david-miranda', year: 1936, yearEnd: 2015, title: 'David Miranda', description: 'Fundador da Igreja Pentecostal Deus é Amor em 1962. Construiu um dos maiores templos evangélicos do mundo em São Paulo.', column: 'lideres', leaderType: 'fundador', wave: 'classico', country: 'brasil' },
  
  // === IGREJAS E DENOMINAÇÕES ===
  
  // Escola Bíblica Betel
  { id: 'escola-betel', year: 1900, title: 'Escola Bíblica Betel', description: 'Charles Parham funda a Escola Bíblica Betel em Topeka, Kansas, onde ocorreu o primeiro derramamento pentecostal moderno.', column: 'igrejas', wave: 'classico', country: 'eua' },
  
  // Missão da Rua Azusa
  { id: 'missao-azusa', year: 1906, yearEnd: 1915, title: 'Missão da Fé Apostólica', description: 'William Seymour estabelece a Missão da Fé Apostólica na Rua Azusa 312, Los Angeles. Centro do avivamento pentecostal mundial.', column: 'igrejas', wave: 'classico', country: 'eua' },
  
  // Congregação Cristã no Brasil
  { id: 'ccb', year: 1910, title: 'Congregação Cristã no Brasil', description: 'Luigi Francescon funda a Congregação Cristã no Brasil em São Paulo, entre imigrantes italianos. Primeira igreja pentecostal do Brasil.', column: 'igrejas', wave: 'classico', country: 'brasil' },
  
  // Assembleia de Deus Brasil
  { id: 'ad-brasil', year: 1911, title: 'Assembleia de Deus no Brasil', description: 'Gunnar Vingren e Daniel Berg fundam a Assembleia de Deus em Belém do Pará, em 18 de junho de 1911. Maior denominação pentecostal do Brasil.', column: 'igrejas', wave: 'classico', country: 'brasil' },
  
  // Assemblies of God USA
  { id: 'ag-usa', year: 1914, title: 'Assemblies of God (EUA)', description: 'Fundação das Assembleias de Deus nos Estados Unidos em Hot Springs, Arkansas. Maior denominação pentecostal do mundo.', column: 'igrejas', wave: 'classico', country: 'eua' },
  
  // Igreja do Evangelho Quadrangular
  { id: 'quadrangular-usa', year: 1923, title: 'Igreja do Evangelho Quadrangular', description: 'Aimee Semple McPherson funda a International Church of the Foursquare Gospel em Los Angeles.', column: 'igrejas', wave: 'classico', country: 'eua' },
  
  // Adhonep/FGBMFI
  { id: 'adhonep', year: 1950, title: 'FGBMFI (Adhonep)', description: 'Demos Shakarian funda a Full Gospel Business Men\'s Fellowship International, ministério de leigos empresários.', column: 'igrejas', wave: 'classico', country: 'eua' },
  
  // Cruzada Nacional de Evangelização
  { id: 'cruzada-nacional', year: 1951, title: 'Cruzada Nacional de Evangelização', description: 'Harold Williams e Raymond Boatright iniciam a Cruzada Nacional de Evangelização no Brasil, trazendo a Igreja Quadrangular.', column: 'igrejas', wave: 'classico', country: 'brasil' },
  
  // Quadrangular Brasil
  { id: 'quadrangular-brasil', year: 1953, title: 'Igreja Quadrangular no Brasil', description: 'Estabelecimento oficial da Igreja do Evangelho Quadrangular no Brasil.', column: 'igrejas', wave: 'classico', country: 'brasil' },
  
  // Brasil para Cristo
  { id: 'brasil-para-cristo', year: 1955, title: 'Igreja O Brasil para Cristo', description: 'Manoel de Mello funda a Igreja O Brasil para Cristo em São Paulo. Primeira grande denominação pentecostal genuinamente brasileira.', column: 'igrejas', wave: 'classico', country: 'brasil' },
  
  // Igreja Yoido
  { id: 'yoido', year: 1958, title: 'Igreja do Evangelho Pleno de Yoido', description: 'David Yonggi Cho funda a Igreja do Evangelho Pleno em Seul, Coreia do Sul. Torna-se a maior igreja do mundo.', column: 'igrejas', wave: 'classico', country: 'coreia' },
  
  // JOCUM
  { id: 'jocum', year: 1960, title: 'JOCUM - Jovens com uma Missão', description: 'Loren Cunningham funda a JOCUM (YWAM), agência missionária carismática de envio de jovens.', column: 'igrejas', wave: 'classico', country: 'eua' },
  
  // Deus é Amor
  { id: 'deus-amor', year: 1962, title: 'Igreja Pentecostal Deus é Amor', description: 'David Miranda funda a Igreja Pentecostal Deus é Amor em São Paulo. Conhecida pelo programa "A Voz da Libertação".', column: 'igrejas', wave: 'classico', country: 'brasil' },
  
  // === AVIVAMENTOS E EVENTOS ===
  
  // Avivamento de Topeka
  { id: 'avivamento-topeka', year: 1901, title: 'Avivamento de Topeka', description: 'Em 1º de janeiro de 1901, Agnes Ozman fala em línguas na Escola Bíblica Betel. Marco inicial do pentecostalismo moderno.', column: 'eventos', wave: 'classico', country: 'eua', references: ['Atos 2:4'] },
  
  // Avivamento da Rua Azusa
  { id: 'avivamento-azusa', year: 1906, yearEnd: 1909, title: 'Avivamento da Rua Azusa', description: 'William Seymour lidera o avivamento na Rua Azusa 312, Los Angeles. Cultos contínuos por três anos, visitantes de todo o mundo.', column: 'eventos', wave: 'classico', country: 'eua' },
  
  // Chegada ao Brasil
  { id: 'chegada-brasil', year: 1910, title: 'Pentecostalismo chega ao Brasil', description: 'Gunnar Vingren e Daniel Berg chegam em Belém do Pará em 19 de novembro de 1910, iniciando o pentecostalismo no Brasil.', column: 'eventos', wave: 'classico', country: 'brasil' },
  
  // Primeira Conferência Mundial
  { id: 'conf-mundial-1', year: 1947, title: '1ª Conferência Mundial Pentecostal', description: 'Primeira Conferência Mundial Pentecostal em Zurique, Suíça. Início da cooperação internacional pentecostal.', column: 'eventos', wave: 'classico', country: 'outros' },
  
  // Segunda Conferência Mundial
  { id: 'conf-mundial-2', year: 1949, title: '2ª Conferência Mundial Pentecostal', description: 'Segunda Conferência Mundial Pentecostal em Paris, França.', column: 'eventos', wave: 'classico', country: 'outros' },
  
  // Terceira Conferência Mundial
  { id: 'conf-mundial-3', year: 1952, title: '3ª Conferência Mundial Pentecostal', description: 'Terceira Conferência Mundial Pentecostal em Londres, Inglaterra.', column: 'eventos', wave: 'classico', country: 'outros' },
  
  // Cruzada Tommy Hicks
  { id: 'cruzada-argentina', year: 1954, title: 'Cruzada de Tommy Hicks na Argentina', description: 'Tommy Hicks conduz a maior cruzada evangelística do mundo em Buenos Aires. 2 milhões de pessoas em 52 dias.', column: 'eventos', wave: 'classico', country: 'argentina' },
  
  // Quarta Conferência Mundial
  { id: 'conf-mundial-4', year: 1955, title: '4ª Conferência Mundial Pentecostal', description: 'Quarta Conferência Mundial Pentecostal em Estocolmo, Suécia. Tema: "O chamado e a comissão do movimento pentecostal".', column: 'eventos', wave: 'classico', country: 'suecia' },
  
  // Quinta Conferência Mundial
  { id: 'conf-mundial-5', year: 1958, title: '5ª Conferência Mundial Pentecostal', description: 'Quinta Conferência Mundial Pentecostal em Toronto, Canadá.', column: 'eventos', wave: 'classico', country: 'outros' },
  
  // Renovação Brasil
  { id: 'renovacao-brasil', year: 1958, title: 'Início da Renovação no Brasil', description: 'Avivamento neopentecostal (carismático) chamado de "renovação" inicia entre pastores batistas brasileiros.', column: 'eventos', wave: 'carismatico', country: 'brasil' },
  
  // === DOUTRINAS E CONTROVÉRSIAS ===
  
  // Doutrina da Evidência Inicial
  { id: 'evidencia-inicial', year: 1901, title: 'Doutrina da Evidência Inicial', description: 'Charles Parham formula a doutrina de que falar em línguas é a evidência inicial do batismo no Espírito Santo.', column: 'doutrinas', wave: 'classico', country: 'eua' },
  
  // Controvérsia da Obra Consumada
  { id: 'obra-consumada', year: 1911, title: 'Controvérsia da Obra Consumada', description: 'William Durham ensina que a santificação ocorre na conversão, não como segunda bênção. Causa divisão no movimento.', column: 'doutrinas', wave: 'classico', country: 'eua' },
  
  // Controvérsia Unicista
  { id: 'unicismo', year: 1913, yearEnd: 1916, title: 'Controvérsia Unicista (Jesus Só)', description: 'Surge o movimento "Jesus Só" ou Unicista, negando a Trindade e batizando apenas em nome de Jesus. Causa cisma nas Assembleias de Deus.', column: 'doutrinas', wave: 'classico', country: 'eua' },
  
  // Movimento Chuva Serôdia
  { id: 'chuva-serodia', year: 1948, title: 'Movimento da Chuva Serôdia', description: 'Surge o movimento Latter Rain em Saskatchewan, Canadá. Ênfase em profecia, imposição de mãos e restauração dos cinco ministérios.', column: 'doutrinas', wave: 'classico', country: 'outros' },
  
  // ==========================================
  // MOVIMENTO CARISMÁTICO (1960-1980)
  // ==========================================
  
  // === LÍDERES E PIONEIROS ===
  
  // Dennis Bennett
  { id: 'dennis-bennett', year: 1917, yearEnd: 1991, title: 'Dennis Bennett', description: 'Padre episcopal americano, marco inicial do movimento carismático em 1960. Sua experiência pentecostal na Igreja Episcopal desencadeou a renovação carismática.', column: 'lideres', leaderType: 'pastor', wave: 'carismatico', country: 'eua' },
  
  // David du Plessis
  { id: 'du-plessis', year: 1905, yearEnd: 1987, title: 'David du Plessis', description: 'Líder pentecostal sul-africano conhecido como "Mr. Pentecost". Promoveu o diálogo entre pentecostais e igrejas históricas.', column: 'lideres', leaderType: 'evangelista', wave: 'carismatico', country: 'eua' },
  
  // Léon-Joseph Suenens
  { id: 'suenens', year: 1904, yearEnd: 1996, title: 'Cardeal Léon-Joseph Suenens', description: 'Cardeal católico belga, principal líder da Renovação Carismática Católica. Influente no Concílio Vaticano II.', column: 'lideres', leaderType: 'pastor', wave: 'carismatico', country: 'outros' },
  
  // David Yonggi Cho
  { id: 'cho', year: 1936, yearEnd: 2021, title: 'David Yonggi Cho', description: 'Pastor sul-coreano, fundador da Igreja do Evangelho Pleno de Yoido, a maior igreja do mundo com mais de 800 mil membros.', column: 'lideres', leaderType: 'pastor', wave: 'carismatico', country: 'coreia' },
  
  // Jimmy Swaggart
  { id: 'swaggart', year: 1935, title: 'Jimmy Swaggart', description: 'Evangelista pentecostal americano, pioneiro do televangelismo. Seus programas alcançaram 145 países. Envolvido em escândalo em 1988.', column: 'lideres', leaderType: 'evangelista', wave: 'carismatico', country: 'eua' },
  
  // Pat Robertson
  { id: 'pat-robertson', year: 1930, yearEnd: 2023, title: 'Pat Robertson', description: 'Televangelista americano, fundador da CBN (Christian Broadcasting Network) e do programa "700 Club".', column: 'lideres', leaderType: 'evangelista', wave: 'carismatico', country: 'eua' },
  
  // Morris Cerullo
  { id: 'morris-cerullo', year: 1931, yearEnd: 2020, title: 'Morris Cerullo', description: 'Evangelista pentecostal americano, fundador do World Evangelism em 1961. Realizou cruzadas em todo o mundo.', column: 'lideres', leaderType: 'evangelista', wave: 'carismatico', country: 'eua' },
  
  // Kenneth Hagin
  { id: 'kenneth-hagin', year: 1917, yearEnd: 2003, title: 'Kenneth Hagin', description: 'Evangelista americano, considerado o "pai" do Movimento da Fé/Palavra da Fé. Fundou o RHEMA Bible Training Center.', column: 'lideres', leaderType: 'teologo', wave: 'carismatico', country: 'eua' },
  
  // === IGREJAS E DENOMINAÇÕES ===
  
  // TBN
  { id: 'tbn', year: 1973, title: 'TBN - Trinity Broadcasting Network', description: 'Paul Crouch funda a TBN na Califórnia, maior rede de televisão cristã do mundo.', column: 'igrejas', wave: 'carismatico', country: 'eua' },
  
  // SPS
  { id: 'sps', year: 1970, title: 'Society for Pentecostal Studies', description: 'Fundação da Sociedade de Estudos Pentecostais nos EUA para coordenar pesquisas acadêmicas sobre o movimento.', column: 'igrejas', wave: 'carismatico', country: 'eua' },
  
  // ICCRO
  { id: 'iccro', year: 1972, title: 'ICCRO - Renovação Carismática Católica', description: 'Estabelecimento do Escritório Internacional da Renovação Carismática Católica em Ann Arbor, EUA.', column: 'igrejas', wave: 'carismatico', country: 'eua' },
  
  // === AVIVAMENTOS E EVENTOS ===
  
  // Início do Movimento Carismático
  { id: 'inicio-carismatico', year: 1960, title: 'Início do Movimento Carismático', description: 'Dennis Bennett, padre episcopal, recebe o batismo no Espírito Santo. Marco inicial da renovação carismática nas igrejas históricas.', column: 'eventos', wave: 'carismatico', country: 'eua' },
  
  // Sexta Conferência Mundial
  { id: 'conf-mundial-6', year: 1961, title: '6ª Conferência Mundial Pentecostal', description: 'Sexta Conferência Mundial Pentecostal em Jerusalém. Tema: "Pentecoste em Jerusalém — antes e agora".', column: 'eventos', wave: 'carismatico', country: 'outros' },
  
  // Sétima Conferência Mundial
  { id: 'conf-mundial-7', year: 1964, title: '7ª Conferência Mundial Pentecostal', description: 'Sétima Conferência Mundial Pentecostal em Helsinque, Finlândia. Tema: "Evangelização mundial".', column: 'eventos', wave: 'carismatico', country: 'outros' },
  
  // Renovação Carismática Católica
  { id: 'rcc-inicio', year: 1967, title: 'Início da Renovação Carismática Católica', description: 'Estudantes da Universidade de Duquesne, Pittsburgh, recebem o batismo no Espírito Santo. Início da RCC.', column: 'eventos', wave: 'carismatico', country: 'eua' },
  
  // Oitava Conferência Mundial
  { id: 'conf-mundial-8', year: 1967, title: '8ª Conferência Mundial Pentecostal', description: 'Oitava Conferência Mundial Pentecostal no Rio de Janeiro, Brasil. Tema: "O Espírito Santo glorificando a Cristo".', column: 'eventos', wave: 'carismatico', country: 'brasil' },
  
  // Nona Conferência Mundial
  { id: 'conf-mundial-9', year: 1970, title: '9ª Conferência Mundial Pentecostal', description: 'Nona Conferência Mundial Pentecostal em Dallas, Estados Unidos.', column: 'eventos', wave: 'carismatico', country: 'eua' },
  
  // Décima Conferência Mundial
  { id: 'conf-mundial-10', year: 1973, title: '10ª Conferência Mundial Pentecostal', description: 'Décima Conferência Mundial Pentecostal em Seul, Coreia do Sul. Tema: "Ungidos para pregar". 3 mil delegados.', column: 'eventos', wave: 'carismatico', country: 'coreia' },
  
  // Conferência Carismática Roma
  { id: 'conf-roma-1975', year: 1975, title: 'Conferência Carismática em Roma', description: 'Conferência Internacional Carismática Católica em Roma. 10 mil peregrinos ouvem o Papa Paulo VI na Basílica de São Pedro.', column: 'eventos', wave: 'carismatico', country: 'italia' },
  
  // Conferência Kansas City
  { id: 'conf-kansas-1977', year: 1977, title: 'Conferência Carismática Kansas City', description: 'Primeira Conferência sobre Renovação Carismática nas Igrejas Cristãs em Kansas City. 59 mil presentes.', column: 'eventos', wave: 'carismatico', country: 'eua' },
  
  // === DOUTRINAS E CONTROVÉRSIAS ===
  
  // Movimento da Fé
  { id: 'movimento-fe', year: 1970, title: 'Movimento da Fé/Palavra da Fé', description: 'Kenneth Hagin populariza o ensino da confissão positiva e prosperidade. Influencia profundamente o neopentecostalismo.', column: 'doutrinas', wave: 'carismatico', country: 'eua' },
  
  // ==========================================
  // NEOPENTECOSTALISMO (1980-presente)
  // ==========================================
  
  // === LÍDERES E PIONEIROS ===
  
  // Edir Macedo
  { id: 'edir-macedo', year: 1945, title: 'Edir Macedo', description: 'Fundador da Igreja Universal do Reino de Deus em 1977. Empresário de mídia, dono da TV Record. Uma das figuras mais influentes do neopentecostalismo brasileiro.', column: 'lideres', leaderType: 'fundador', wave: 'neopentecostal', country: 'brasil' },
  
  // R.R. Soares
  { id: 'rr-soares', year: 1948, title: 'R.R. Soares', description: 'Fundador da Igreja Internacional da Graça de Deus em 1980. Pioneiro do televangelismo no Brasil com o programa "Show da Fé".', column: 'lideres', leaderType: 'fundador', wave: 'neopentecostal', country: 'brasil' },
  
  // Silas Malafaia
  { id: 'silas-malafaia', year: 1958, title: 'Silas Malafaia', description: 'Pastor da Assembleia de Deus Vitória em Cristo. Televangelista e figura pública influente no Brasil.', column: 'lideres', leaderType: 'pastor', wave: 'neopentecostal', country: 'brasil' },
  
  // Estevam Hernandes
  { id: 'estevam-hernandes', year: 1955, title: 'Estevam e Sônia Hernandes', description: 'Fundadores da Igreja Renascer em Cristo em 1986. Pioneiros do movimento gospel brasileiro.', column: 'lideres', leaderType: 'fundador', wave: 'neopentecostal', country: 'brasil' },
  
  // Valdemiro Santiago
  { id: 'valdemiro-santiago', year: 1963, title: 'Valdemiro Santiago', description: 'Fundador da Igreja Mundial do Poder de Deus em 1998. Ex-bispo da IURD.', column: 'lideres', leaderType: 'fundador', wave: 'neopentecostal', country: 'brasil' },
  
  // Reinhard Bonnke
  { id: 'bonnke', year: 1940, yearEnd: 2019, title: 'Reinhard Bonnke', description: 'Evangelista alemão, fundador da Christ for All Nations. Realizou as maiores cruzadas evangelísticas da história na África.', column: 'lideres', leaderType: 'evangelista', wave: 'neopentecostal', country: 'nigeria' },
  
  // Kenneth Copeland
  { id: 'kenneth-copeland', year: 1936, title: 'Kenneth Copeland', description: 'Evangelista americano, líder do Movimento da Fé. Fundador da Kenneth Copeland Ministries.', column: 'lideres', leaderType: 'evangelista', wave: 'neopentecostal', country: 'eua' },
  
  // Benny Hinn
  { id: 'benny-hinn', year: 1952, title: 'Benny Hinn', description: 'Televangelista israelense-americano, conhecido por cruzadas de cura divina e o programa "This Is Your Day".', column: 'lideres', leaderType: 'evangelista', wave: 'neopentecostal', country: 'eua' },
  
  // C. Peter Wagner
  { id: 'peter-wagner', year: 1930, yearEnd: 2016, title: 'C. Peter Wagner', description: 'Teólogo americano, principal articulador da Nova Reforma Apostólica. Professor do Fuller Theological Seminary.', column: 'lideres', leaderType: 'teologo', wave: 'nova_reforma', country: 'eua' },
  
  // === IGREJAS E DENOMINAÇÕES ===
  
  // IURD
  { id: 'iurd', year: 1977, title: 'Igreja Universal do Reino de Deus', description: 'Edir Macedo funda a IURD no Rio de Janeiro em 9 de julho de 1977. Torna-se uma das maiores denominações neopentecostais do mundo.', column: 'igrejas', wave: 'neopentecostal', country: 'brasil' },
  
  // Igreja da Graça
  { id: 'igreja-graca', year: 1980, title: 'Igreja Internacional da Graça de Deus', description: 'R.R. Soares funda a Igreja Internacional da Graça de Deus no Rio de Janeiro.', column: 'igrejas', wave: 'neopentecostal', country: 'brasil' },
  
  // Renascer em Cristo
  { id: 'renascer', year: 1986, title: 'Igreja Renascer em Cristo', description: 'Estevam e Sônia Hernandes fundam a Igreja Renascer em Cristo em São Paulo. Pioneira do movimento gospel brasileiro.', column: 'igrejas', wave: 'neopentecostal', country: 'brasil' },
  
  // Sara Nossa Terra
  { id: 'sara-nossa-terra', year: 1992, title: 'Igreja Sara Nossa Terra', description: 'Robson Rodovalho funda a Igreja Sara Nossa Terra em Brasília.', column: 'igrejas', wave: 'neopentecostal', country: 'brasil' },
  
  // Mundial do Poder de Deus
  { id: 'mundial', year: 1998, title: 'Igreja Mundial do Poder de Deus', description: 'Valdemiro Santiago funda a Igreja Mundial do Poder de Deus em Sorocaba, SP.', column: 'igrejas', wave: 'neopentecostal', country: 'brasil' },
  
  // Bola de Neve
  { id: 'bola-neve', year: 1999, title: 'Igreja Bola de Neve', description: 'Rinaldo Luiz de Seixas Pereira (Apóstolo Rina) funda a Igreja Bola de Neve em São Paulo, voltada para jovens e surfistas.', column: 'igrejas', wave: 'neopentecostal', country: 'brasil' },
  
  // === AVIVAMENTOS E EVENTOS ===
  
  // Terceira Onda
  { id: 'terceira-onda', year: 1980, title: 'Início da Terceira Onda', description: 'C. Peter Wagner identifica o início da "terceira onda" do avivamento pentecostal em igrejas evangelicais independentes.', column: 'eventos', wave: 'neopentecostal', country: 'eua' },
  
  // Escândalo Swaggart
  { id: 'escandalo-swaggart', year: 1988, title: 'Escândalo de Jimmy Swaggart', description: 'Jimmy Swaggart é envolvido em escândalo sexual, causando grande impacto no televangelismo pentecostal.', column: 'eventos', wave: 'neopentecostal', country: 'eua' },
  
  // Avivamento de Toronto
  { id: 'avivamento-toronto', year: 1994, title: 'Avivamento de Toronto', description: 'Início do "Toronto Blessing" na Toronto Airport Christian Fellowship. Caracterizado por manifestações como riso santo e queda no Espírito.', column: 'eventos', wave: 'neopentecostal', country: 'outros' },
  
  // Avivamento de Pensacola
  { id: 'avivamento-pensacola', year: 1995, title: 'Avivamento de Pensacola', description: 'Início do avivamento de Brownsville/Pensacola na Assembleia de Deus da Flórida. Milhões de visitantes em 5 anos.', column: 'eventos', wave: 'neopentecostal', country: 'eua' },
  
  // Marcha para Jesus
  { id: 'marcha-jesus', year: 1993, title: 'Marcha para Jesus no Brasil', description: 'Primeira Marcha para Jesus no Brasil, organizada pela Igreja Renascer em Cristo em São Paulo.', column: 'eventos', wave: 'neopentecostal', country: 'brasil' },
  
  // === DOUTRINAS E CONTROVÉRSIAS ===
  
  // Teologia da Prosperidade
  { id: 'teologia-prosperidade', year: 1980, title: 'Teologia da Prosperidade', description: 'Popularização da Teologia da Prosperidade no Brasil através das igrejas neopentecostais. Ênfase em bênçãos materiais e financeiras.', column: 'doutrinas', wave: 'neopentecostal', country: 'brasil' },
  
  // Guerra Espiritual
  { id: 'guerra-espiritual', year: 1986, title: 'Guerra Espiritual Estratégica', description: 'C. Peter Wagner e outros desenvolvem conceitos de guerra espiritual territorial e mapeamento espiritual.', column: 'doutrinas', wave: 'neopentecostal', country: 'eua' },
  
  // Nova Reforma Apostólica
  { id: 'nova-reforma', year: 1990, title: 'Nova Reforma Apostólica', description: 'C. Peter Wagner articula o movimento da Nova Reforma Apostólica, enfatizando a restauração dos ministérios de apóstolo e profeta.', column: 'doutrinas', wave: 'nova_reforma', country: 'eua' },
  
  // G12
  { id: 'g12', year: 1991, title: 'Visão Celular G12', description: 'César Castellanos desenvolve o modelo de células G12 na Colômbia. Adotado por muitas igrejas neopentecostais no Brasil.', column: 'doutrinas', wave: 'neopentecostal', country: 'outros' },
];

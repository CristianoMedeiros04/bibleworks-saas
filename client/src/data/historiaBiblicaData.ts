// Timeline de História Bíblica - Dados Estruturados
// 5 Colunas: Patriarcas/Líderes | Reis/Governantes | ANO | Profetas | Eventos Marcantes

export type EventType = 
  | 'alianca'      // Aliança/Promessa (Dourado)
  | 'milagre'      // Milagre (Amarelo)
  | 'batalha'      // Batalha/Conquista (Vermelho)
  | 'construcao'   // Construção (Marrom)
  | 'destruicao'   // Destruição (Laranja)
  | 'exilio'       // Exílio/Migração (Roxo)
  | 'profecia'     // Profecia (Verde)
  | 'julgamento'   // Julgamento (Preto)
  | 'nascimento'   // Nascimento (Cinza claro)
  | 'morte';       // Morte (Cinza escuro)

export type ColumnType = 'patriarcas' | 'reis' | 'profetas' | 'eventos';

export type BiblicalPeriod = 
  | 'pre-patriarcal'
  | 'patriarcal'
  | 'exodo'
  | 'juizes'
  | 'monarquia-unida'
  | 'reino-norte'
  | 'reino-sul'
  | 'exilio'
  | 'pos-exilio'
  | 'intertestamentario'
  | 'novo-testamento';

export interface TimelineEvent {
  id: string;
  year: number; // Negativo para a.C., positivo para d.C.
  yearEnd?: number; // Para eventos com duração
  title: string;
  description?: string;
  column: ColumnType;
  eventType: EventType;
  period: BiblicalPeriod;
  scripture?: string; // Referência bíblica
}

export interface TimelinePeriod {
  id: BiblicalPeriod;
  name: string;
  yearStart: number;
  yearEnd: number;
  color: string;
}

// Configuração dos tipos de eventos com cores
export const eventTypeConfig: Record<EventType, { label: string; color: string; bgColor: string; icon: string }> = {
  alianca: { label: 'Aliança/Promessa', color: '#B8860B', bgColor: 'bg-amber-600', icon: '📜' },
  milagre: { label: 'Milagre', color: '#FFD700', bgColor: 'bg-yellow-400', icon: '✨' },
  batalha: { label: 'Batalha/Conquista', color: '#DC2626', bgColor: 'bg-red-600', icon: '⚔️' },
  construcao: { label: 'Construção', color: '#8B4513', bgColor: 'bg-amber-800', icon: '🏛️' },
  destruicao: { label: 'Destruição', color: '#EA580C', bgColor: 'bg-orange-600', icon: '🔥' },
  exilio: { label: 'Exílio/Migração', color: '#7C3AED', bgColor: 'bg-violet-600', icon: '🚶' },
  profecia: { label: 'Profecia', color: '#16A34A', bgColor: 'bg-green-600', icon: '📢' },
  julgamento: { label: 'Julgamento', color: '#1F2937', bgColor: 'bg-gray-800', icon: '⚖️' },
  nascimento: { label: 'Nascimento', color: '#6B7280', bgColor: 'bg-gray-400', icon: '👶' },
  morte: { label: 'Morte', color: '#374151', bgColor: 'bg-gray-600', icon: '✝️' },
};

// Configuração dos períodos bíblicos
export const biblicalPeriods: TimelinePeriod[] = [
  { id: 'pre-patriarcal', name: 'Pré-Patriarcal', yearStart: -4000, yearEnd: -2100, color: '#E5E7EB' },
  { id: 'patriarcal', name: 'Patriarcal', yearStart: -2100, yearEnd: -1700, color: '#DBEAFE' },
  { id: 'exodo', name: 'Êxodo e Conquista', yearStart: -1700, yearEnd: -1400, color: '#FEF3C7' },
  { id: 'juizes', name: 'Juízes', yearStart: -1400, yearEnd: -1050, color: '#FED7AA' },
  { id: 'monarquia-unida', name: 'Monarquia Unida', yearStart: -1050, yearEnd: -930, color: '#C4B5FD' },
  { id: 'reino-norte', name: 'Reino do Norte', yearStart: -930, yearEnd: -722, color: '#FECACA' },
  { id: 'reino-sul', name: 'Reino do Sul', yearStart: -930, yearEnd: -586, color: '#BBF7D0' },
  { id: 'exilio', name: 'Exílio Babilônico', yearStart: -586, yearEnd: -538, color: '#E9D5FF' },
  { id: 'pos-exilio', name: 'Pós-Exílio', yearStart: -538, yearEnd: -400, color: '#CFFAFE' },
  { id: 'intertestamentario', name: 'Intertestamentário', yearStart: -400, yearEnd: -6, color: '#F3F4F6' },
  { id: 'novo-testamento', name: 'Novo Testamento', yearStart: -6, yearEnd: 100, color: '#FEE2E2' },
];

// Dados da Timeline
export const historiaBiblicaEvents: TimelineEvent[] = [
  // ==========================================
  // PERÍODO PRÉ-PATRIARCAL
  // ==========================================
  
  // Eventos
  { id: 'criacao', year: -4000, title: 'Criação', description: 'Deus cria os céus e a terra', column: 'eventos', eventType: 'milagre', period: 'pre-patriarcal', scripture: 'Gênesis 1-2' },
  { id: 'queda', year: -3950, title: 'Queda do Homem', description: 'Adão e Eva pecam no Éden', column: 'eventos', eventType: 'julgamento', period: 'pre-patriarcal', scripture: 'Gênesis 3' },
  { id: 'diluvio', year: -2348, title: 'Dilúvio', description: 'Deus julga a terra com o dilúvio', column: 'eventos', eventType: 'julgamento', period: 'pre-patriarcal', scripture: 'Gênesis 6-8' },
  { id: 'alianca-noe', year: -2347, title: 'Aliança com Noé', description: 'Deus faz aliança com Noé - o arco-íris', column: 'eventos', eventType: 'alianca', period: 'pre-patriarcal', scripture: 'Gênesis 9:8-17' },
  { id: 'babel', year: -2242, title: 'Torre de Babel', description: 'Confusão das línguas', column: 'eventos', eventType: 'julgamento', period: 'pre-patriarcal', scripture: 'Gênesis 11:1-9' },
  
  // Patriarcas/Líderes
  { id: 'adao', year: -4000, yearEnd: -3070, title: 'Adão', description: 'Primeiro homem, viveu 930 anos', column: 'patriarcas', eventType: 'nascimento', period: 'pre-patriarcal', scripture: 'Gênesis 2-5' },
  { id: 'noe', year: -2948, yearEnd: -1998, title: 'Noé', description: 'Construtor da arca, viveu 950 anos', column: 'patriarcas', eventType: 'nascimento', period: 'pre-patriarcal', scripture: 'Gênesis 5-9' },
  
  // ==========================================
  // PERÍODO PATRIARCAL (2100-1700 a.C.)
  // ==========================================
  
  // Patriarcas
  { id: 'abraao-nasc', year: -2166, title: 'Nascimento de Abraão', description: 'Nasce em Ur dos Caldeus', column: 'patriarcas', eventType: 'nascimento', period: 'patriarcal', scripture: 'Gênesis 11:26' },
  { id: 'abraao', year: -2166, yearEnd: -1991, title: 'Abraão', description: 'Pai da fé, viveu 175 anos', column: 'patriarcas', eventType: 'nascimento', period: 'patriarcal', scripture: 'Gênesis 12-25' },
  { id: 'isaque', year: -2066, yearEnd: -1886, title: 'Isaque', description: 'Filho da promessa, viveu 180 anos', column: 'patriarcas', eventType: 'nascimento', period: 'patriarcal', scripture: 'Gênesis 21-35' },
  { id: 'jaco', year: -2006, yearEnd: -1859, title: 'Jacó (Israel)', description: 'Pai das 12 tribos, viveu 147 anos', column: 'patriarcas', eventType: 'nascimento', period: 'patriarcal', scripture: 'Gênesis 25-50' },
  { id: 'jose', year: -1915, yearEnd: -1805, title: 'José', description: 'Governador do Egito, viveu 110 anos', column: 'patriarcas', eventType: 'nascimento', period: 'patriarcal', scripture: 'Gênesis 37-50' },
  
  // Eventos
  { id: 'chamado-abraao', year: -2091, title: 'Chamado de Abraão', description: 'Deus chama Abraão para deixar Ur', column: 'eventos', eventType: 'alianca', period: 'patriarcal', scripture: 'Gênesis 12:1-3' },
  { id: 'alianca-abraao', year: -2081, title: 'Aliança Abraâmica', description: 'Aliança de Deus com Abraão', column: 'eventos', eventType: 'alianca', period: 'patriarcal', scripture: 'Gênesis 15' },
  { id: 'sodoma', year: -2067, title: 'Destruição de Sodoma', description: 'Sodoma e Gomorra destruídas', column: 'eventos', eventType: 'julgamento', period: 'patriarcal', scripture: 'Gênesis 19' },
  { id: 'sacrificio-isaque', year: -2050, title: 'Sacrifício de Isaque', description: 'Abraão oferece Isaque', column: 'eventos', eventType: 'milagre', period: 'patriarcal', scripture: 'Gênesis 22' },
  { id: 'jaco-luta', year: -1929, title: 'Jacó luta com o Anjo', description: 'Jacó recebe o nome Israel', column: 'eventos', eventType: 'milagre', period: 'patriarcal', scripture: 'Gênesis 32:22-32' },
  { id: 'jose-vendido', year: -1898, title: 'José vendido', description: 'José vendido pelos irmãos', column: 'eventos', eventType: 'exilio', period: 'patriarcal', scripture: 'Gênesis 37' },
  { id: 'jose-governador', year: -1885, title: 'José governador', description: 'José se torna governador do Egito', column: 'eventos', eventType: 'milagre', period: 'patriarcal', scripture: 'Gênesis 41' },
  { id: 'jaco-egito', year: -1876, title: 'Jacó vai ao Egito', description: 'Jacó e família descem ao Egito', column: 'eventos', eventType: 'exilio', period: 'patriarcal', scripture: 'Gênesis 46' },
  
  // ==========================================
  // PERÍODO DO ÊXODO (1700-1400 a.C.)
  // ==========================================
  
  // Líderes
  { id: 'moises-nasc', year: -1527, title: 'Nascimento de Moisés', description: 'Nasce no Egito, salvo das águas', column: 'patriarcas', eventType: 'nascimento', period: 'exodo', scripture: 'Êxodo 2:1-10' },
  { id: 'moises', year: -1527, yearEnd: -1407, title: 'Moisés', description: 'Libertador de Israel, viveu 120 anos', column: 'patriarcas', eventType: 'nascimento', period: 'exodo', scripture: 'Êxodo-Deuteronômio' },
  { id: 'arao', year: -1530, yearEnd: -1407, title: 'Arão', description: 'Primeiro sumo sacerdote', column: 'patriarcas', eventType: 'nascimento', period: 'exodo', scripture: 'Êxodo-Números' },
  { id: 'josue', year: -1500, yearEnd: -1390, title: 'Josué', description: 'Conquistador de Canaã, viveu 110 anos', column: 'patriarcas', eventType: 'nascimento', period: 'exodo', scripture: 'Josué' },
  
  // Eventos
  { id: 'sarsa-ardente', year: -1447, title: 'Sarça Ardente', description: 'Deus chama Moisés', column: 'eventos', eventType: 'milagre', period: 'exodo', scripture: 'Êxodo 3' },
  { id: 'pragas', year: -1446, title: 'Dez Pragas do Egito', description: 'Julgamento sobre o Egito', column: 'eventos', eventType: 'julgamento', period: 'exodo', scripture: 'Êxodo 7-12' },
  { id: 'pascoa', year: -1446, title: 'Primeira Páscoa', description: 'Instituição da Páscoa', column: 'eventos', eventType: 'alianca', period: 'exodo', scripture: 'Êxodo 12' },
  { id: 'exodo', year: -1446, title: 'Êxodo do Egito', description: 'Israel sai do Egito', column: 'eventos', eventType: 'exilio', period: 'exodo', scripture: 'Êxodo 12-14' },
  { id: 'mar-vermelho', year: -1446, title: 'Travessia do Mar Vermelho', description: 'Deus abre o mar', column: 'eventos', eventType: 'milagre', period: 'exodo', scripture: 'Êxodo 14' },
  { id: 'mana', year: -1446, title: 'Maná do Céu', description: 'Deus alimenta Israel no deserto', column: 'eventos', eventType: 'milagre', period: 'exodo', scripture: 'Êxodo 16' },
  { id: 'sinai', year: -1446, title: 'Lei no Sinai', description: 'Deus entrega os Dez Mandamentos', column: 'eventos', eventType: 'alianca', period: 'exodo', scripture: 'Êxodo 19-20' },
  { id: 'tabernaculo', year: -1445, title: 'Construção do Tabernáculo', description: 'Tabernáculo é construído', column: 'eventos', eventType: 'construcao', period: 'exodo', scripture: 'Êxodo 35-40' },
  { id: 'bezerro-ouro', year: -1446, title: 'Bezerro de Ouro', description: 'Israel peca com idolatria', column: 'eventos', eventType: 'julgamento', period: 'exodo', scripture: 'Êxodo 32' },
  { id: 'espias', year: -1445, title: 'Espias em Canaã', description: '12 espias enviados', column: 'eventos', eventType: 'batalha', period: 'exodo', scripture: 'Números 13-14' },
  { id: 'moises-morte', year: -1407, title: 'Morte de Moisés', description: 'Moisés morre no Monte Nebo', column: 'patriarcas', eventType: 'morte', period: 'exodo', scripture: 'Deuteronômio 34' },
  { id: 'jordao', year: -1406, title: 'Travessia do Jordão', description: 'Israel entra em Canaã', column: 'eventos', eventType: 'milagre', period: 'exodo', scripture: 'Josué 3-4' },
  { id: 'jerico', year: -1406, title: 'Queda de Jericó', description: 'Muros de Jericó caem', column: 'eventos', eventType: 'batalha', period: 'exodo', scripture: 'Josué 6' },
  { id: 'conquista', year: -1406, yearEnd: -1380, title: 'Conquista de Canaã', description: 'Josué conquista a terra prometida', column: 'eventos', eventType: 'batalha', period: 'exodo', scripture: 'Josué 7-12' },
  
  // ==========================================
  // PERÍODO DOS JUÍZES (1400-1050 a.C.)
  // ==========================================
  
  // Juízes
  { id: 'otniel', year: -1367, yearEnd: -1327, title: 'Otniel', description: 'Primeiro juiz, 40 anos de paz', column: 'patriarcas', eventType: 'nascimento', period: 'juizes', scripture: 'Juízes 3:7-11' },
  { id: 'eude', year: -1309, yearEnd: -1229, title: 'Eúde', description: 'Libertou Israel de Moabe, 80 anos de paz', column: 'patriarcas', eventType: 'nascimento', period: 'juizes', scripture: 'Juízes 3:12-30' },
  { id: 'sangar', year: -1280, title: 'Sangar', description: 'Matou 600 filisteus', column: 'patriarcas', eventType: 'nascimento', period: 'juizes', scripture: 'Juízes 3:31' },
  { id: 'debora', year: -1209, yearEnd: -1169, title: 'Débora', description: 'Profetisa e juíza, 40 anos de paz', column: 'patriarcas', eventType: 'nascimento', period: 'juizes', scripture: 'Juízes 4-5' },
  { id: 'gideao', year: -1162, yearEnd: -1122, title: 'Gideão', description: 'Derrotou os midianitas com 300 homens', column: 'patriarcas', eventType: 'nascimento', period: 'juizes', scripture: 'Juízes 6-8' },
  { id: 'jefte', year: -1100, yearEnd: -1094, title: 'Jefté', description: 'Juiz por 6 anos', column: 'patriarcas', eventType: 'nascimento', period: 'juizes', scripture: 'Juízes 10:6-12:7' },
  { id: 'sansao', year: -1118, yearEnd: -1078, title: 'Sansão', description: 'Juiz por 20 anos, força sobrenatural', column: 'patriarcas', eventType: 'nascimento', period: 'juizes', scripture: 'Juízes 13-16' },
  { id: 'samuel', year: -1105, yearEnd: -1020, title: 'Samuel', description: 'Último juiz, profeta e sacerdote', column: 'patriarcas', eventType: 'nascimento', period: 'juizes', scripture: '1 Samuel 1-25' },
  
  // Profetas
  { id: 'debora-prof', year: -1209, yearEnd: -1169, title: 'Débora', description: 'Profetisa e juíza', column: 'profetas', eventType: 'profecia', period: 'juizes', scripture: 'Juízes 4-5' },
  { id: 'samuel-prof', year: -1105, yearEnd: -1020, title: 'Samuel', description: 'Profeta, último juiz', column: 'profetas', eventType: 'profecia', period: 'juizes', scripture: '1 Samuel' },
  
  // Eventos
  { id: 'vitoria-debora', year: -1200, title: 'Vitória de Débora', description: 'Débora e Baraque derrotam Sísera', column: 'eventos', eventType: 'batalha', period: 'juizes', scripture: 'Juízes 4-5' },
  { id: 'vitoria-gideao', year: -1150, title: 'Vitória de Gideão', description: '300 homens derrotam os midianitas', column: 'eventos', eventType: 'milagre', period: 'juizes', scripture: 'Juízes 7' },
  { id: 'sansao-templo', year: -1078, title: 'Sansão derruba o templo', description: 'Sansão destrói o templo de Dagom', column: 'eventos', eventType: 'batalha', period: 'juizes', scripture: 'Juízes 16:23-31' },
  
  // ==========================================
  // MONARQUIA UNIDA (1050-930 a.C.)
  // ==========================================
  
  // Reis
  { id: 'saul', year: -1050, yearEnd: -1010, title: 'Saul', description: 'Primeiro rei de Israel, reinou 40 anos', column: 'reis', eventType: 'nascimento', period: 'monarquia-unida', scripture: '1 Samuel 9-31' },
  { id: 'davi', year: -1010, yearEnd: -970, title: 'Davi', description: 'Rei segundo o coração de Deus, reinou 40 anos', column: 'reis', eventType: 'nascimento', period: 'monarquia-unida', scripture: '2 Samuel, 1 Crônicas' },
  { id: 'salomao', year: -970, yearEnd: -930, title: 'Salomão', description: 'Rei sábio, construtor do Templo, reinou 40 anos', column: 'reis', eventType: 'nascimento', period: 'monarquia-unida', scripture: '1 Reis 1-11, 2 Crônicas 1-9' },
  
  // Profetas
  { id: 'nata', year: -1010, yearEnd: -970, title: 'Natã', description: 'Profeta na corte de Davi e Salomão', column: 'profetas', eventType: 'profecia', period: 'monarquia-unida', scripture: '2 Samuel 7, 12' },
  { id: 'gade', year: -1010, yearEnd: -970, title: 'Gade', description: 'Profeta e vidente de Davi', column: 'profetas', eventType: 'profecia', period: 'monarquia-unida', scripture: '1 Samuel 22:5' },
  
  // Eventos
  { id: 'saul-ungido', year: -1050, title: 'Saul ungido rei', description: 'Samuel unge Saul como primeiro rei', column: 'eventos', eventType: 'alianca', period: 'monarquia-unida', scripture: '1 Samuel 10' },
  { id: 'davi-golias', year: -1025, title: 'Davi e Golias', description: 'Davi mata o gigante Golias', column: 'eventos', eventType: 'batalha', period: 'monarquia-unida', scripture: '1 Samuel 17' },
  { id: 'davi-ungido', year: -1010, title: 'Davi ungido rei', description: 'Davi se torna rei de todo Israel', column: 'eventos', eventType: 'alianca', period: 'monarquia-unida', scripture: '2 Samuel 5' },
  { id: 'alianca-davi', year: -1000, title: 'Aliança Davídica', description: 'Deus promete um reino eterno a Davi', column: 'eventos', eventType: 'alianca', period: 'monarquia-unida', scripture: '2 Samuel 7' },
  { id: 'arca-jerusalem', year: -1000, title: 'Arca em Jerusalém', description: 'Davi traz a arca para Jerusalém', column: 'eventos', eventType: 'milagre', period: 'monarquia-unida', scripture: '2 Samuel 6' },
  { id: 'templo-inicio', year: -966, title: 'Início do Templo', description: 'Salomão começa a construir o Templo', column: 'eventos', eventType: 'construcao', period: 'monarquia-unida', scripture: '1 Reis 6' },
  { id: 'templo-dedicacao', year: -959, title: 'Dedicação do Templo', description: 'Templo de Salomão é dedicado', column: 'eventos', eventType: 'construcao', period: 'monarquia-unida', scripture: '1 Reis 8' },
  { id: 'rainha-saba', year: -950, title: 'Rainha de Sabá', description: 'Rainha de Sabá visita Salomão', column: 'eventos', eventType: 'milagre', period: 'monarquia-unida', scripture: '1 Reis 10' },
  { id: 'divisao-reino', year: -930, title: 'Divisão do Reino', description: 'Reino se divide em Norte e Sul', column: 'eventos', eventType: 'julgamento', period: 'monarquia-unida', scripture: '1 Reis 12' },
  
  // ==========================================
  // REINO DO NORTE - ISRAEL (930-722 a.C.)
  // ==========================================
  
  // Reis do Norte
  { id: 'jeroboao1', year: -931, yearEnd: -910, title: 'Jeroboão I', description: 'Primeiro rei do Norte, mau', column: 'reis', eventType: 'nascimento', period: 'reino-norte', scripture: '1 Reis 12-14' },
  { id: 'nadabe', year: -910, yearEnd: -909, title: 'Nadabe', description: 'Rei mau, assassinado', column: 'reis', eventType: 'nascimento', period: 'reino-norte', scripture: '1 Reis 15' },
  { id: 'baasa', year: -909, yearEnd: -886, title: 'Baasa', description: 'Usurpador, rei mau', column: 'reis', eventType: 'nascimento', period: 'reino-norte', scripture: '1 Reis 15-16' },
  { id: 'ela', year: -886, yearEnd: -885, title: 'Elá', description: 'Rei mau, assassinado', column: 'reis', eventType: 'nascimento', period: 'reino-norte', scripture: '1 Reis 16' },
  { id: 'zinri', year: -885, title: 'Zinri', description: 'Reinou 7 dias, suicidou-se', column: 'reis', eventType: 'nascimento', period: 'reino-norte', scripture: '1 Reis 16' },
  { id: 'onri', year: -885, yearEnd: -874, title: 'Onri', description: 'Fundou Samaria, rei mau', column: 'reis', eventType: 'nascimento', period: 'reino-norte', scripture: '1 Reis 16' },
  { id: 'acabe', year: -874, yearEnd: -853, title: 'Acabe', description: 'Casou com Jezabel, muito mau', column: 'reis', eventType: 'nascimento', period: 'reino-norte', scripture: '1 Reis 16-22' },
  { id: 'acazias-n', year: -853, yearEnd: -852, title: 'Acazias', description: 'Filho de Acabe, rei mau', column: 'reis', eventType: 'nascimento', period: 'reino-norte', scripture: '1 Reis 22, 2 Reis 1' },
  { id: 'jorao-n', year: -852, yearEnd: -841, title: 'Jorão', description: 'Filho de Acabe, rei mau', column: 'reis', eventType: 'nascimento', period: 'reino-norte', scripture: '2 Reis 1-9' },
  { id: 'jeu', year: -841, yearEnd: -814, title: 'Jeú', description: 'Destruiu a casa de Acabe', column: 'reis', eventType: 'nascimento', period: 'reino-norte', scripture: '2 Reis 9-10' },
  { id: 'jeoacaz-n', year: -814, yearEnd: -798, title: 'Jeoacaz', description: 'Filho de Jeú, rei mau', column: 'reis', eventType: 'nascimento', period: 'reino-norte', scripture: '2 Reis 13' },
  { id: 'joas-n', year: -798, yearEnd: -782, title: 'Jeoás', description: 'Rei mau', column: 'reis', eventType: 'nascimento', period: 'reino-norte', scripture: '2 Reis 13-14' },
  { id: 'jeroboao2', year: -782, yearEnd: -753, title: 'Jeroboão II', description: 'Longo reinado, rei mau', column: 'reis', eventType: 'nascimento', period: 'reino-norte', scripture: '2 Reis 14' },
  { id: 'zacarias-n', year: -753, yearEnd: -752, title: 'Zacarias', description: 'Rei mau, assassinado', column: 'reis', eventType: 'nascimento', period: 'reino-norte', scripture: '2 Reis 15' },
  { id: 'salum', year: -752, title: 'Salum', description: 'Usurpador, reinou 1 mês', column: 'reis', eventType: 'nascimento', period: 'reino-norte', scripture: '2 Reis 15' },
  { id: 'menaem', year: -752, yearEnd: -742, title: 'Menaém', description: 'Rei mau, cruel', column: 'reis', eventType: 'nascimento', period: 'reino-norte', scripture: '2 Reis 15' },
  { id: 'pecaias', year: -742, yearEnd: -740, title: 'Pecaías', description: 'Rei mau, assassinado', column: 'reis', eventType: 'nascimento', period: 'reino-norte', scripture: '2 Reis 15' },
  { id: 'peca', year: -752, yearEnd: -732, title: 'Peca', description: 'Rei mau, assassinado', column: 'reis', eventType: 'nascimento', period: 'reino-norte', scripture: '2 Reis 15' },
  { id: 'oseias-rei', year: -732, yearEnd: -722, title: 'Oseias', description: 'Último rei do Norte', column: 'reis', eventType: 'nascimento', period: 'reino-norte', scripture: '2 Reis 17' },
  
  // Profetas do Norte
  { id: 'elias', year: -870, yearEnd: -848, title: 'Elias', description: 'Grande profeta, confrontou Acabe', column: 'profetas', eventType: 'profecia', period: 'reino-norte', scripture: '1 Reis 17-2 Reis 2' },
  { id: 'eliseu', year: -848, yearEnd: -798, title: 'Eliseu', description: 'Sucessor de Elias, muitos milagres', column: 'profetas', eventType: 'profecia', period: 'reino-norte', scripture: '2 Reis 2-13' },
  { id: 'jonas', year: -780, yearEnd: -750, title: 'Jonas', description: 'Profeta enviado a Nínive', column: 'profetas', eventType: 'profecia', period: 'reino-norte', scripture: 'Jonas' },
  { id: 'amos', year: -760, yearEnd: -750, title: 'Amós', description: 'Profeta de justiça social', column: 'profetas', eventType: 'profecia', period: 'reino-norte', scripture: 'Amós' },
  { id: 'oseias-prof', year: -755, yearEnd: -715, title: 'Oseias', description: 'Profeta do amor de Deus', column: 'profetas', eventType: 'profecia', period: 'reino-norte', scripture: 'Oseias' },
  
  // Eventos do Norte
  { id: 'elias-carmelo', year: -860, title: 'Elias no Carmelo', description: 'Elias confronta os profetas de Baal', column: 'eventos', eventType: 'milagre', period: 'reino-norte', scripture: '1 Reis 18' },
  { id: 'elias-arrebatado', year: -848, title: 'Elias arrebatado', description: 'Elias sobe ao céu em carro de fogo', column: 'eventos', eventType: 'milagre', period: 'reino-norte', scripture: '2 Reis 2' },
  { id: 'queda-samaria', year: -722, title: 'Queda de Samaria', description: 'Assíria conquista o Reino do Norte', column: 'eventos', eventType: 'destruicao', period: 'reino-norte', scripture: '2 Reis 17' },
  { id: 'exilio-norte', year: -722, title: 'Exílio do Norte', description: 'Israel levado cativo pela Assíria', column: 'eventos', eventType: 'exilio', period: 'reino-norte', scripture: '2 Reis 17' },
  
  // ==========================================
  // REINO DO SUL - JUDÁ (930-586 a.C.)
  // ==========================================
  
  // Reis do Sul
  { id: 'roboao', year: -931, yearEnd: -913, title: 'Roboão', description: 'Filho de Salomão, rei mau', column: 'reis', eventType: 'nascimento', period: 'reino-sul', scripture: '1 Reis 12-14, 2 Crônicas 10-12' },
  { id: 'abias', year: -913, yearEnd: -911, title: 'Abias', description: 'Rei mau', column: 'reis', eventType: 'nascimento', period: 'reino-sul', scripture: '1 Reis 15, 2 Crônicas 13' },
  { id: 'asa', year: -911, yearEnd: -870, title: 'Asa', description: 'Rei bom, reformador', column: 'reis', eventType: 'nascimento', period: 'reino-sul', scripture: '1 Reis 15, 2 Crônicas 14-16' },
  { id: 'josafa', year: -870, yearEnd: -848, title: 'Josafá', description: 'Rei bom, fez paz com Israel', column: 'reis', eventType: 'nascimento', period: 'reino-sul', scripture: '1 Reis 22, 2 Crônicas 17-20' },
  { id: 'jeorao-s', year: -848, yearEnd: -841, title: 'Jeorão', description: 'Casou com filha de Acabe, rei mau', column: 'reis', eventType: 'nascimento', period: 'reino-sul', scripture: '2 Reis 8, 2 Crônicas 21' },
  { id: 'acazias-s', year: -841, title: 'Acazias', description: 'Rei mau, reinou menos de 1 ano', column: 'reis', eventType: 'nascimento', period: 'reino-sul', scripture: '2 Reis 8-9, 2 Crônicas 22' },
  { id: 'atalia', year: -841, yearEnd: -835, title: 'Atalia', description: 'Única rainha, muito má', column: 'reis', eventType: 'nascimento', period: 'reino-sul', scripture: '2 Reis 11, 2 Crônicas 22-23' },
  { id: 'joas-s', year: -835, yearEnd: -796, title: 'Joás', description: 'Começou bem, terminou mal', column: 'reis', eventType: 'nascimento', period: 'reino-sul', scripture: '2 Reis 11-12, 2 Crônicas 23-24' },
  { id: 'amazias', year: -796, yearEnd: -767, title: 'Amazias', description: 'Rei misto', column: 'reis', eventType: 'nascimento', period: 'reino-sul', scripture: '2 Reis 14, 2 Crônicas 25' },
  { id: 'uzias', year: -767, yearEnd: -740, title: 'Uzias (Azarias)', description: 'Rei bom, ficou leproso', column: 'reis', eventType: 'nascimento', period: 'reino-sul', scripture: '2 Reis 15, 2 Crônicas 26' },
  { id: 'jotao', year: -750, yearEnd: -732, title: 'Jotão', description: 'Rei bom', column: 'reis', eventType: 'nascimento', period: 'reino-sul', scripture: '2 Reis 15, 2 Crônicas 27' },
  { id: 'acaz', year: -732, yearEnd: -716, title: 'Acaz', description: 'Rei muito mau, sacrifício de filhos', column: 'reis', eventType: 'nascimento', period: 'reino-sul', scripture: '2 Reis 16, 2 Crônicas 28' },
  { id: 'ezequias', year: -716, yearEnd: -687, title: 'Ezequias', description: 'Rei muito bom, grande reformador', column: 'reis', eventType: 'nascimento', period: 'reino-sul', scripture: '2 Reis 18-20, 2 Crônicas 29-32' },
  { id: 'manasses', year: -687, yearEnd: -642, title: 'Manassés', description: 'Muito mau, arrependeu-se no fim', column: 'reis', eventType: 'nascimento', period: 'reino-sul', scripture: '2 Reis 21, 2 Crônicas 33' },
  { id: 'amom', year: -642, yearEnd: -640, title: 'Amom', description: 'Rei mau, assassinado', column: 'reis', eventType: 'nascimento', period: 'reino-sul', scripture: '2 Reis 21, 2 Crônicas 33' },
  { id: 'josias', year: -640, yearEnd: -609, title: 'Josias', description: 'Rei muito bom, grande reforma', column: 'reis', eventType: 'nascimento', period: 'reino-sul', scripture: '2 Reis 22-23, 2 Crônicas 34-35' },
  { id: 'jeoacaz-s', year: -609, title: 'Jeoacaz', description: 'Rei mau, reinou 3 meses', column: 'reis', eventType: 'nascimento', period: 'reino-sul', scripture: '2 Reis 23, 2 Crônicas 36' },
  { id: 'jeoaquim', year: -609, yearEnd: -598, title: 'Jeoaquim', description: 'Rei mau', column: 'reis', eventType: 'nascimento', period: 'reino-sul', scripture: '2 Reis 23-24, 2 Crônicas 36' },
  { id: 'joaquim', year: -598, yearEnd: -597, title: 'Joaquim', description: 'Rei mau, reinou 3 meses', column: 'reis', eventType: 'nascimento', period: 'reino-sul', scripture: '2 Reis 24-25, 2 Crônicas 36' },
  { id: 'zedequias', year: -597, yearEnd: -586, title: 'Zedequias', description: 'Último rei, rei mau', column: 'reis', eventType: 'nascimento', period: 'reino-sul', scripture: '2 Reis 24-25, 2 Crônicas 36' },
  
  // Profetas do Sul
  { id: 'isaias', year: -740, yearEnd: -680, title: 'Isaías', description: 'Grande profeta messiânico', column: 'profetas', eventType: 'profecia', period: 'reino-sul', scripture: 'Isaías' },
  { id: 'miqueias', year: -735, yearEnd: -700, title: 'Miqueias', description: 'Profeta de justiça', column: 'profetas', eventType: 'profecia', period: 'reino-sul', scripture: 'Miqueias' },
  { id: 'sofonias', year: -640, yearEnd: -609, title: 'Sofonias', description: 'Profeta do Dia do Senhor', column: 'profetas', eventType: 'profecia', period: 'reino-sul', scripture: 'Sofonias' },
  { id: 'habacuque', year: -620, yearEnd: -600, title: 'Habacuque', description: 'Profeta que questionou Deus', column: 'profetas', eventType: 'profecia', period: 'reino-sul', scripture: 'Habacuque' },
  { id: 'jeremias', year: -627, yearEnd: -580, title: 'Jeremias', description: 'Profeta chorão, testemunhou a queda', column: 'profetas', eventType: 'profecia', period: 'reino-sul', scripture: 'Jeremias, Lamentações' },
  
  // Eventos do Sul
  { id: 'livro-lei', year: -622, title: 'Livro da Lei encontrado', description: 'Josias encontra o livro da Lei', column: 'eventos', eventType: 'milagre', period: 'reino-sul', scripture: '2 Reis 22' },
  { id: 'reforma-josias', year: -622, title: 'Reforma de Josias', description: 'Grande reforma religiosa', column: 'eventos', eventType: 'alianca', period: 'reino-sul', scripture: '2 Reis 23' },
  { id: 'primeira-deportacao', year: -605, title: 'Primeira Deportação', description: 'Daniel levado para Babilônia', column: 'eventos', eventType: 'exilio', period: 'reino-sul', scripture: 'Daniel 1' },
  { id: 'segunda-deportacao', year: -597, title: 'Segunda Deportação', description: 'Ezequiel levado para Babilônia', column: 'eventos', eventType: 'exilio', period: 'reino-sul', scripture: '2 Reis 24' },
  { id: 'queda-jerusalem', year: -586, title: 'Queda de Jerusalém', description: 'Babilônia conquista Jerusalém', column: 'eventos', eventType: 'destruicao', period: 'reino-sul', scripture: '2 Reis 25' },
  { id: 'templo-destruido', year: -586, title: 'Templo Destruído', description: 'Templo de Salomão é destruído', column: 'eventos', eventType: 'destruicao', period: 'reino-sul', scripture: '2 Reis 25' },
  
  // ==========================================
  // EXÍLIO BABILÔNICO (586-538 a.C.)
  // ==========================================
  
  // Profetas
  { id: 'ezequiel', year: -593, yearEnd: -570, title: 'Ezequiel', description: 'Profeta no exílio', column: 'profetas', eventType: 'profecia', period: 'exilio', scripture: 'Ezequiel' },
  { id: 'daniel', year: -605, yearEnd: -536, title: 'Daniel', description: 'Profeta na corte babilônica', column: 'profetas', eventType: 'profecia', period: 'exilio', scripture: 'Daniel' },
  { id: 'obadias', year: -586, title: 'Obadias', description: 'Profecia contra Edom', column: 'profetas', eventType: 'profecia', period: 'exilio', scripture: 'Obadias' },
  
  // Eventos
  { id: 'daniel-fornalha', year: -580, title: 'Fornalha Ardente', description: 'Três jovens salvos da fornalha', column: 'eventos', eventType: 'milagre', period: 'exilio', scripture: 'Daniel 3' },
  { id: 'daniel-leoes', year: -539, title: 'Daniel na Cova dos Leões', description: 'Daniel salvo dos leões', column: 'eventos', eventType: 'milagre', period: 'exilio', scripture: 'Daniel 6' },
  { id: 'queda-babilonia', year: -539, title: 'Queda da Babilônia', description: 'Pérsia conquista Babilônia', column: 'eventos', eventType: 'batalha', period: 'exilio', scripture: 'Daniel 5' },
  
  // ==========================================
  // PERÍODO PÓS-EXÍLICO (538-400 a.C.)
  // ==========================================
  
  // Líderes
  { id: 'zorobabel', year: -538, yearEnd: -515, title: 'Zorobabel', description: 'Governador, liderou o retorno', column: 'patriarcas', eventType: 'nascimento', period: 'pos-exilio', scripture: 'Esdras 1-6' },
  { id: 'esdras', year: -458, yearEnd: -420, title: 'Esdras', description: 'Sacerdote e escriba', column: 'patriarcas', eventType: 'nascimento', period: 'pos-exilio', scripture: 'Esdras 7-10' },
  { id: 'neemias', year: -445, yearEnd: -420, title: 'Neemias', description: 'Governador, reconstruiu muros', column: 'patriarcas', eventType: 'nascimento', period: 'pos-exilio', scripture: 'Neemias' },
  
  // Profetas
  { id: 'ageu', year: -520, title: 'Ageu', description: 'Profeta da reconstrução do Templo', column: 'profetas', eventType: 'profecia', period: 'pos-exilio', scripture: 'Ageu' },
  { id: 'zacarias', year: -520, yearEnd: -480, title: 'Zacarias', description: 'Profeta messiânico', column: 'profetas', eventType: 'profecia', period: 'pos-exilio', scripture: 'Zacarias' },
  { id: 'malaquias', year: -430, title: 'Malaquias', description: 'Último profeta do AT', column: 'profetas', eventType: 'profecia', period: 'pos-exilio', scripture: 'Malaquias' },
  
  // Eventos
  { id: 'decreto-ciro', year: -538, title: 'Decreto de Ciro', description: 'Ciro permite o retorno dos judeus', column: 'eventos', eventType: 'alianca', period: 'pos-exilio', scripture: 'Esdras 1' },
  { id: 'retorno-exilio', year: -538, title: 'Retorno do Exílio', description: 'Primeiro grupo retorna a Jerusalém', column: 'eventos', eventType: 'exilio', period: 'pos-exilio', scripture: 'Esdras 1-2' },
  { id: 'templo-fundacao', year: -536, title: 'Fundação do Templo', description: 'Fundação do Segundo Templo', column: 'eventos', eventType: 'construcao', period: 'pos-exilio', scripture: 'Esdras 3' },
  { id: 'templo-concluido', year: -516, title: 'Segundo Templo Concluído', description: 'Templo reconstruído e dedicado', column: 'eventos', eventType: 'construcao', period: 'pos-exilio', scripture: 'Esdras 6' },
  { id: 'ester', year: -479, title: 'Ester salva os judeus', description: 'Ester impede o genocídio', column: 'eventos', eventType: 'milagre', period: 'pos-exilio', scripture: 'Ester' },
  { id: 'esdras-retorno', year: -458, title: 'Esdras retorna', description: 'Esdras lidera segundo retorno', column: 'eventos', eventType: 'exilio', period: 'pos-exilio', scripture: 'Esdras 7' },
  { id: 'muros-jerusalem', year: -445, title: 'Muros Reconstruídos', description: 'Neemias reconstrói os muros', column: 'eventos', eventType: 'construcao', period: 'pos-exilio', scripture: 'Neemias 6' },
  
  // ==========================================
  // PERÍODO INTERTESTAMENTÁRIO (400-6 a.C.)
  // ==========================================
  
  // Eventos
  { id: 'silencio-profetico', year: -400, title: 'Silêncio Profético', description: '400 anos sem profetas', column: 'eventos', eventType: 'profecia', period: 'intertestamentario', scripture: '' },
  { id: 'alexandre', year: -332, title: 'Alexandre conquista', description: 'Alexandre, o Grande conquista a Palestina', column: 'eventos', eventType: 'batalha', period: 'intertestamentario', scripture: '' },
  { id: 'septuaginta', year: -250, title: 'Septuaginta', description: 'AT traduzido para o grego', column: 'eventos', eventType: 'construcao', period: 'intertestamentario', scripture: '' },
  { id: 'antioco', year: -167, title: 'Profanação do Templo', description: 'Antíoco IV profana o Templo', column: 'eventos', eventType: 'destruicao', period: 'intertestamentario', scripture: '' },
  { id: 'macabeus', year: -167, yearEnd: -142, title: 'Revolta dos Macabeus', description: 'Judeus se revoltam contra os selêucidas', column: 'eventos', eventType: 'batalha', period: 'intertestamentario', scripture: '' },
  { id: 'hanukkah', year: -164, title: 'Rededicação do Templo', description: 'Templo purificado (Hanukkah)', column: 'eventos', eventType: 'construcao', period: 'intertestamentario', scripture: '' },
  { id: 'roma-conquista', year: -63, title: 'Roma conquista', description: 'Pompeu conquista Jerusalém', column: 'eventos', eventType: 'batalha', period: 'intertestamentario', scripture: '' },
  { id: 'herodes', year: -37, yearEnd: -4, title: 'Herodes, o Grande', description: 'Herodes reina sobre a Judeia', column: 'reis', eventType: 'nascimento', period: 'intertestamentario', scripture: 'Mateus 2' },
  { id: 'templo-herodes', year: -20, title: 'Expansão do Templo', description: 'Herodes expande o Templo', column: 'eventos', eventType: 'construcao', period: 'intertestamentario', scripture: '' },
  
  // ==========================================
  // NOVO TESTAMENTO (6 a.C. - 100 d.C.)
  // ==========================================
  
  // Personagens
  { id: 'joao-batista', year: -6, yearEnd: 29, title: 'João Batista', description: 'Precursor do Messias', column: 'profetas', eventType: 'profecia', period: 'novo-testamento', scripture: 'Mateus 3, Lucas 1' },
  { id: 'jesus', year: -5, yearEnd: 33, title: 'Jesus Cristo', description: 'O Messias, Filho de Deus', column: 'patriarcas', eventType: 'nascimento', period: 'novo-testamento', scripture: 'Evangelhos' },
  { id: 'pedro', year: 1, yearEnd: 67, title: 'Pedro', description: 'Apóstolo, líder da igreja', column: 'patriarcas', eventType: 'nascimento', period: 'novo-testamento', scripture: 'Atos, 1-2 Pedro' },
  { id: 'paulo', year: 5, yearEnd: 67, title: 'Paulo', description: 'Apóstolo dos gentios', column: 'patriarcas', eventType: 'nascimento', period: 'novo-testamento', scripture: 'Atos, Epístolas' },
  { id: 'joao-apostolo', year: 6, yearEnd: 100, title: 'João', description: 'Apóstolo amado', column: 'patriarcas', eventType: 'nascimento', period: 'novo-testamento', scripture: 'João, 1-3 João, Apocalipse' },
  { id: 'tiago', year: 5, yearEnd: 62, title: 'Tiago', description: 'Irmão de Jesus, líder em Jerusalém', column: 'patriarcas', eventType: 'nascimento', period: 'novo-testamento', scripture: 'Tiago, Atos 15' },
  
  // Eventos
  { id: 'jesus-nasc', year: -5, title: 'Nascimento de Jesus', description: 'Jesus nasce em Belém', column: 'eventos', eventType: 'nascimento', period: 'novo-testamento', scripture: 'Mateus 1-2, Lucas 2' },
  { id: 'fuga-egito', year: -4, title: 'Fuga para o Egito', description: 'José leva família para o Egito', column: 'eventos', eventType: 'exilio', period: 'novo-testamento', scripture: 'Mateus 2:13-18' },
  { id: 'jesus-templo', year: 8, title: 'Jesus no Templo', description: 'Jesus aos 12 anos no Templo', column: 'eventos', eventType: 'milagre', period: 'novo-testamento', scripture: 'Lucas 2:41-50' },
  { id: 'batismo-jesus', year: 29, title: 'Batismo de Jesus', description: 'João batiza Jesus', column: 'eventos', eventType: 'alianca', period: 'novo-testamento', scripture: 'Mateus 3:13-17' },
  { id: 'tentacao', year: 29, title: 'Tentação no Deserto', description: 'Jesus tentado por Satanás', column: 'eventos', eventType: 'milagre', period: 'novo-testamento', scripture: 'Mateus 4:1-11' },
  { id: 'ministerio-jesus', year: 29, yearEnd: 33, title: 'Ministério de Jesus', description: 'Jesus prega, ensina e faz milagres', column: 'eventos', eventType: 'milagre', period: 'novo-testamento', scripture: 'Evangelhos' },
  { id: 'transfiguracao', year: 32, title: 'Transfiguração', description: 'Jesus transfigurado no monte', column: 'eventos', eventType: 'milagre', period: 'novo-testamento', scripture: 'Mateus 17:1-8' },
  { id: 'crucificacao', year: 33, title: 'Crucificação', description: 'Jesus morre na cruz', column: 'eventos', eventType: 'morte', period: 'novo-testamento', scripture: 'Mateus 27, João 19' },
  { id: 'ressurreicao', year: 33, title: 'Ressurreição', description: 'Jesus ressuscita ao terceiro dia', column: 'eventos', eventType: 'milagre', period: 'novo-testamento', scripture: 'Mateus 28, João 20' },
  { id: 'ascensao', year: 33, title: 'Ascensão', description: 'Jesus sobe ao céu', column: 'eventos', eventType: 'milagre', period: 'novo-testamento', scripture: 'Atos 1:9-11' },
  { id: 'pentecostes', year: 33, title: 'Pentecostes', description: 'Espírito Santo derramado', column: 'eventos', eventType: 'milagre', period: 'novo-testamento', scripture: 'Atos 2' },
  { id: 'conversao-paulo', year: 34, title: 'Conversão de Paulo', description: 'Saulo encontra Jesus na estrada', column: 'eventos', eventType: 'milagre', period: 'novo-testamento', scripture: 'Atos 9' },
  { id: 'cornelio', year: 38, title: 'Conversão de Cornélio', description: 'Primeiro gentio convertido', column: 'eventos', eventType: 'milagre', period: 'novo-testamento', scripture: 'Atos 10' },
  { id: 'primeira-viagem', year: 47, yearEnd: 48, title: 'Primeira Viagem Missionária', description: 'Paulo e Barnabé', column: 'eventos', eventType: 'exilio', period: 'novo-testamento', scripture: 'Atos 13-14' },
  { id: 'concilio-jerusalem', year: 49, title: 'Concílio de Jerusalém', description: 'Gentios não precisam circuncidar', column: 'eventos', eventType: 'alianca', period: 'novo-testamento', scripture: 'Atos 15' },
  { id: 'segunda-viagem', year: 50, yearEnd: 52, title: 'Segunda Viagem Missionária', description: 'Paulo e Silas', column: 'eventos', eventType: 'exilio', period: 'novo-testamento', scripture: 'Atos 15:36-18:22' },
  { id: 'terceira-viagem', year: 53, yearEnd: 57, title: 'Terceira Viagem Missionária', description: 'Paulo em Éfeso', column: 'eventos', eventType: 'exilio', period: 'novo-testamento', scripture: 'Atos 18:23-21:17' },
  { id: 'paulo-preso', year: 57, title: 'Paulo preso em Jerusalém', description: 'Paulo é preso no Templo', column: 'eventos', eventType: 'julgamento', period: 'novo-testamento', scripture: 'Atos 21:27-36' },
  { id: 'paulo-roma', year: 60, yearEnd: 62, title: 'Paulo em Roma', description: 'Paulo preso em Roma', column: 'eventos', eventType: 'exilio', period: 'novo-testamento', scripture: 'Atos 28' },
  { id: 'tiago-morte', year: 62, title: 'Martírio de Tiago', description: 'Tiago, irmão de Jesus, martirizado', column: 'eventos', eventType: 'morte', period: 'novo-testamento', scripture: '' },
  { id: 'incendio-roma', year: 64, title: 'Incêndio de Roma', description: 'Nero culpa os cristãos', column: 'eventos', eventType: 'julgamento', period: 'novo-testamento', scripture: '' },
  { id: 'paulo-pedro-morte', year: 67, title: 'Martírio de Paulo e Pedro', description: 'Paulo e Pedro martirizados em Roma', column: 'eventos', eventType: 'morte', period: 'novo-testamento', scripture: '' },
  { id: 'templo-destruido-70', year: 70, title: 'Destruição do Templo', description: 'Roma destrói o Segundo Templo', column: 'eventos', eventType: 'destruicao', period: 'novo-testamento', scripture: 'Mateus 24' },
  { id: 'masada', year: 73, title: 'Queda de Masada', description: 'Última resistência judaica', column: 'eventos', eventType: 'batalha', period: 'novo-testamento', scripture: '' },
  { id: 'apocalipse', year: 95, title: 'Apocalipse escrito', description: 'João escreve Apocalipse em Patmos', column: 'eventos', eventType: 'profecia', period: 'novo-testamento', scripture: 'Apocalipse 1:9' },
];

// Função para obter eventos por período
export function getEventsByPeriod(period: BiblicalPeriod): TimelineEvent[] {
  return historiaBiblicaEvents.filter(event => event.period === period);
}

// Função para obter eventos por coluna
export function getEventsByColumn(column: ColumnType): TimelineEvent[] {
  return historiaBiblicaEvents.filter(event => event.column === column);
}

// Função para obter eventos por tipo
export function getEventsByType(eventType: EventType): TimelineEvent[] {
  return historiaBiblicaEvents.filter(event => event.eventType === eventType);
}

// Função para obter período de um ano
export function getPeriodForYear(year: number): BiblicalPeriod | null {
  const period = biblicalPeriods.find(p => year >= p.yearStart && year <= p.yearEnd);
  return period?.id || null;
}

// Função para formatar ano
export function formatYear(year: number): string {
  if (year < 0) {
    return `${Math.abs(year)} a.C.`;
  } else if (year === 0) {
    return '0';
  } else {
    return `${year} d.C.`;
  }
}

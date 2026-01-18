// Dados de Produção Agropecuária de Canaã - Versão com Marcadores/Ícones
// Inspirado no mapa de referência com símbolos agrupados

export type ProductionType = 
  | 'cereais'
  | 'frutos'
  | 'vinhas'
  | 'gado'
  | 'sal'
  | 'purpura'
  | 'cedro';

export interface ProductionMarker {
  id: string;
  type: ProductionType;
  coordinates: [number, number]; // [lat, lng]
  region: string;
  regionId: string;
}

export interface ProductionRegion {
  id: string;
  type: ProductionType;
  name: string;
  nameHebrew?: string;
  description: string;
  historicalNotes: string;
  biblicalReferences: BibleReference[];
}

export interface BibleReference {
  reference: string;
  text: string;
}

export interface ProductionTypeInfo {
  id: ProductionType;
  name: string;
  nameHebrew: string;
  symbol: string; // SVG path ou símbolo
  color: string;
  description: string;
}

// Tipos de produção com símbolos inspirados no mapa de referência
export const productionTypesMarkers: ProductionTypeInfo[] = [
  {
    id: 'cereais',
    name: 'Cereais',
    nameHebrew: 'חִטָּה / שְׂעֹרָה',
    symbol: 'diagonal-lines', // Linhas diagonais hachuradas
    color: '#8B4513', // Marrom
    description: 'Trigo e cevada cultivados nas planícies férteis'
  },
  {
    id: 'frutos',
    name: 'Frutos',
    nameHebrew: 'פְּרִי (Peri)',
    symbol: 'dots', // Círculos vermelhos
    color: '#DC143C', // Vermelho carmesim
    description: 'Azeitonas, figos, tâmaras e romãs'
  },
  {
    id: 'vinhas',
    name: 'Vinhas',
    nameHebrew: 'גֶּפֶן (Gephen)',
    symbol: 'chevrons', // V's verdes
    color: '#228B22', // Verde floresta
    description: 'Uvas e vinho nas encostas montanhosas'
  },
  {
    id: 'gado',
    name: 'Rebanhos',
    nameHebrew: 'בָּקָר / צֹאן',
    symbol: 'squares', // Quadrados marrons
    color: '#654321', // Marrom escuro
    description: 'Bovinos e ovinos nas pastagens'
  },
  {
    id: 'sal',
    name: 'Sal',
    nameHebrew: 'מֶלַח (Melach)',
    symbol: 'circle-s', // S em círculo
    color: '#4A4A4A', // Cinza escuro
    description: 'Extraído do Mar Morto'
  },
  {
    id: 'purpura',
    name: 'Púrpura',
    nameHebrew: 'אַרְגָּמָן (Argaman)',
    symbol: 'circle-purple', // Círculos roxos
    color: '#8B008B', // Roxo escuro (magenta escuro)
    description: 'Tintura preciosa extraída do molusco Murex na costa fenícia'
  },
  {
    id: 'cedro',
    name: 'Cedro',
    nameHebrew: 'אֶרֶז (Erez)',
    symbol: 'tree', // Árvore estilizada
    color: '#006400', // Verde escuro
    description: 'Madeira nobre das florestas do Líbano'
  }
];

// Regiões de produção com informações detalhadas
export const productionRegions: ProductionRegion[] = [
  // CEREAIS
  {
    id: 'cereais-jezreel',
    type: 'cereais',
    name: 'Vale de Jezreel',
    nameHebrew: 'עֵמֶק יִזְרְעֶאל',
    description: 'O maior vale agrícola de Israel, conhecido como "celeiro da terra". Planície fértil entre o Monte Carmelo e o Monte Gilboa.',
    historicalNotes: 'Palco de importantes batalhas bíblicas (Débora, Gideão, Saul). Solo aluvial extremamente fértil para cultivo de grãos.',
    biblicalReferences: [
      { reference: 'Juízes 6:33', text: 'Todos os midianitas, amalequitas e os povos do oriente se ajuntaram, e passaram e acamparam no vale de Jezreel' },
      { reference: 'Oseias 1:5', text: 'Naquele dia quebrarei o arco de Israel no vale de Jezreel' },
      { reference: '1 Samuel 29:1', text: 'Os filisteus ajuntaram todos os seus exércitos em Afeque; e os israelitas acamparam junto à fonte que está em Jezreel' }
    ]
  },
  {
    id: 'cereais-sefela',
    type: 'cereais',
    name: 'Sefelá',
    nameHebrew: 'שְׁפֵלָה',
    description: 'Região de colinas baixas entre a planície costeira e as montanhas de Judá.',
    historicalNotes: 'Região de transição estratégica, frequentemente disputada entre israelitas e filisteus.',
    biblicalReferences: [
      { reference: '1 Samuel 6:13', text: 'Estavam os de Bete-Semes segando o trigo no vale' },
      { reference: '2 Crônicas 26:10', text: 'Também edificou torres no deserto, e cavou muitas cisternas, porque tinha muito gado' },
      { reference: 'Josué 15:33', text: 'Na planície: Estaol, Zorá, Asna' }
    ]
  },
  {
    id: 'cereais-galileia',
    type: 'cereais',
    name: 'Baixa Galileia',
    nameHebrew: 'גָּלִיל הַתַּחְתּוֹן',
    description: 'Região de colinas suaves ao norte de Jezreel, com vales férteis.',
    historicalNotes: 'Região onde Jesus realizou grande parte de seu ministério.',
    biblicalReferences: [
      { reference: 'Isaías 9:1', text: 'Mas para a terra que estava angustiada não haverá escuridão... honrou a Galileia das nações' },
      { reference: 'Mateus 4:15', text: 'Terra de Zebulom e terra de Naftali, caminho do mar, além do Jordão, Galileia dos gentios' }
    ]
  },
  // FRUTOS
  {
    id: 'frutos-juda',
    type: 'frutos',
    name: 'Montes de Judá',
    nameHebrew: 'הַר יְהוּדָה',
    description: 'Encostas montanhosas ideais para oliveiras e figueiras.',
    historicalNotes: 'Região central do reino de Judá, conhecida pela produção de azeite.',
    biblicalReferences: [
      { reference: 'Deuteronômio 8:8', text: 'Terra de trigo e cevada, de vides, figueiras e romãzeiras; terra de oliveiras, de azeite e mel' },
      { reference: 'Juízes 9:8-9', text: 'Foram uma vez as árvores a ungir para si um rei, e disseram à oliveira: Reina sobre nós' }
    ]
  },
  {
    id: 'frutos-galileia',
    type: 'frutos',
    name: 'Alta Galileia',
    nameHebrew: 'גָּלִיל הָעֶלְיוֹן',
    description: 'Região montanhosa com olivais e pomares diversos.',
    historicalNotes: 'Área de produção de azeite de alta qualidade desde tempos antigos.',
    biblicalReferences: [
      { reference: 'Deuteronômio 33:24', text: 'Bendito seja Aser entre os filhos; seja o favorito de seus irmãos, e banhe em azeite o seu pé' }
    ]
  },
  {
    id: 'frutos-jordao',
    type: 'frutos',
    name: 'Vale do Jordão',
    nameHebrew: 'עֵמֶק הַיַּרְדֵּן',
    description: 'Oásis com tâmaras e frutas tropicais, especialmente em Jericó.',
    historicalNotes: 'Jericó era conhecida como "cidade das palmeiras".',
    biblicalReferences: [
      { reference: 'Deuteronômio 34:3', text: 'E o Neguebe, e a campina do vale de Jericó, a cidade das palmeiras, até Zoar' },
      { reference: '2 Reis 2:4', text: 'E Elias lhe disse: Eliseu, fica-te aqui, porque o SENHOR me enviou a Jericó' }
    ]
  },
  // VINHAS
  {
    id: 'vinhas-hebrom',
    type: 'vinhas',
    name: 'Região de Hebrom',
    nameHebrew: 'חֶבְרוֹן',
    description: 'Encostas montanhosas ideais para viticultura.',
    historicalNotes: 'Os espias trouxeram um cacho de uvas gigante de Escol, perto de Hebrom.',
    biblicalReferences: [
      { reference: 'Números 13:23-24', text: 'Chegaram até ao vale de Escol, e dali cortaram um ramo de vide com um cacho de uvas' },
      { reference: 'Gênesis 49:11', text: 'Ele amarrará o seu jumentinho à vide, e o filho da sua jumenta à cepa mais excelente' }
    ]
  },
  {
    id: 'vinhas-samaria',
    type: 'vinhas',
    name: 'Montes de Samaria',
    nameHebrew: 'הַר שֹׁמְרוֹן',
    description: 'Colinas calcárias com terraços para vinhedos.',
    historicalNotes: 'Região conhecida por vinhedos desde o período do Reino do Norte.',
    biblicalReferences: [
      { reference: 'Jeremias 31:5', text: 'Ainda plantarás vinhas nos montes de Samaria; os plantadores plantarão e comerão o fruto' },
      { reference: 'Oseias 14:7', text: 'Voltarão a sentar-se à sua sombra; serão vivificados como o trigo, e florescerão como a vide' }
    ]
  },
  {
    id: 'vinhas-carmelo',
    type: 'vinhas',
    name: 'Monte Carmelo',
    nameHebrew: 'הַר הַכַּרְמֶל',
    description: 'Encostas do Carmelo com vinhedos históricos.',
    historicalNotes: 'O nome Carmelo significa "vinha de Deus" ou "jardim frutífero".',
    biblicalReferences: [
      { reference: 'Isaías 35:2', text: 'Florescerá abundantemente; a glória do Líbano se lhe deu, a excelência do Carmelo e de Sarom' },
      { reference: 'Cantares 7:5', text: 'A tua cabeça sobre ti é como o Carmelo' }
    ]
  },
  // GADO
  {
    id: 'gado-basa',
    type: 'gado',
    name: 'Basã',
    nameHebrew: 'הַבָּשָׁן',
    description: 'Planalto vulcânico famoso por suas pastagens ricas e gado robusto.',
    historicalNotes: 'Os touros de Basã eram símbolo de força e poder.',
    biblicalReferences: [
      { reference: 'Deuteronômio 32:14', text: 'Manteiga de vacas e leite de ovelhas, com a gordura de cordeiros e carneiros de Basã' },
      { reference: 'Salmo 22:12', text: 'Muitos touros me cercaram; fortes touros de Basã me rodearam' },
      { reference: 'Amós 4:1', text: 'Ouvi esta palavra, vacas de Basã, que estais no monte de Samaria' }
    ]
  },
  {
    id: 'gado-gileade',
    type: 'gado',
    name: 'Gileade',
    nameHebrew: 'גִּלְעָד',
    description: 'Região montanhosa a leste do Jordão, rica em pastagens.',
    historicalNotes: 'Território das tribos de Gade e metade de Manassés.',
    biblicalReferences: [
      { reference: 'Números 32:1', text: 'Os filhos de Rúben e os filhos de Gade tinham muito gado; e viram a terra de Jazer e a terra de Gileade, e eis que o lugar era lugar de gado' },
      { reference: 'Jeremias 8:22', text: 'Não há bálsamo em Gileade? Não há lá médico?' },
      { reference: 'Cantares 4:1', text: 'O teu cabelo é como o rebanho de cabras que descem do monte de Gileade' }
    ]
  },
  {
    id: 'gado-neguebe',
    type: 'gado',
    name: 'Neguebe',
    nameHebrew: 'הַנֶּגֶב',
    description: 'Região desértica ao sul de Judá, usada para pastoreio seminômade.',
    historicalNotes: 'Abraão, Isaque e Jacó pastoreavam seus rebanhos nesta região.',
    biblicalReferences: [
      { reference: 'Gênesis 13:1', text: 'Subiu, pois, Abrão do Egito para o Neguebe, ele e sua mulher, e tudo o que tinha, e Ló com ele' },
      { reference: 'Gênesis 24:62', text: 'Ora, Isaque vinha de Beer-Laai-Roi; porque habitava na terra do Neguebe' }
    ]
  },
  // SAL
  {
    id: 'sal-mar-morto',
    type: 'sal',
    name: 'Mar Morto',
    nameHebrew: 'יָם הַמֶּלַח',
    description: 'Principal fonte de sal da região, com concentração extrema de minerais.',
    historicalNotes: 'O sal era essencial para preservação de alimentos e rituais religiosos.',
    biblicalReferences: [
      { reference: 'Gênesis 14:3', text: 'Todos estes se ajuntaram no vale de Sidim, que é o Mar Salgado' },
      { reference: 'Levítico 2:13', text: 'E toda a oferta dos teus manjares salgarás com sal' },
      { reference: 'Mateus 5:13', text: 'Vós sois o sal da terra' }
    ]
  },
  {
    id: 'sal-sodoma',
    type: 'sal',
    name: 'Monte Sodoma',
    nameHebrew: 'הַר סְדוֹם',
    description: 'Montanha de sal puro na margem sudoeste do Mar Morto.',
    historicalNotes: 'Associado à destruição de Sodoma e à mulher de Ló transformada em estátua de sal.',
    biblicalReferences: [
      { reference: 'Gênesis 19:26', text: 'E a mulher de Ló olhou para trás e ficou convertida numa estátua de sal' },
      { reference: 'Ezequiel 47:11', text: 'Mas os seus charcos e os seus pântanos não serão saneados; serão deixados para sal' }
    ]
  },
  // PÚPURA - Costa Fenícia
  {
    id: 'purpura-tiro',
    type: 'purpura',
    name: 'Tiro',
    nameHebrew: 'צוֹר (Tzor)',
    description: 'Principal centro de produção de tintura púrpura na antiguidade.',
    historicalNotes: 'Os fenícios de Tiro eram famosos pela extração da tintura púrpura do molusco Murex. A cor era tão valiosa que era reservada para a realeza.',
    biblicalReferences: [
      { reference: 'Êxodo 25:4', text: 'E azul, e púrpura, e carmesim, e linho fino, e pêlos de cabras' },
      { reference: 'Ezequiel 27:7', text: 'De linho fino com bordados do Egito era a tua vela, para te servir de bandeira; azul e púrpura das ilhas de Elisa era a tua coberta' },
      { reference: 'Atos 16:14', text: 'E uma certa mulher, chamada Lídia, vendedora de púrpura, da cidade de Tiatira' }
    ]
  },
  {
    id: 'purpura-sidom',
    type: 'purpura',
    name: 'Sidom',
    nameHebrew: 'צִידוֹן (Tzidon)',
    description: 'Importante cidade fenícia produtora de tintura púrpura.',
    historicalNotes: 'Sidom competia com Tiro na produção de púrpura. Os sidonenses eram hábeis artesãos e comerciantes marítimos.',
    biblicalReferences: [
      { reference: 'Gênesis 10:15', text: 'E Canaã gerou a Sidom, seu primogênito' },
      { reference: '1 Reis 5:6', text: 'Dá ordem, pois, que do Líbano me cortem cedros; e os meus servos estarão com os teus servos' },
      { reference: 'Mateus 15:21', text: 'E, partindo Jesus dali, foi para as partes de Tiro e de Sidom' }
    ]
  },
  {
    id: 'purpura-acre',
    type: 'purpura',
    name: 'Acre (Aco)',
    nameHebrew: 'עַכּוֹ (Akko)',
    description: 'Porto costeiro com produção de púrpura na costa sul da Fenícia.',
    historicalNotes: 'Acre era um importante porto comercial onde a tintura púrpura era produzida e exportada.',
    biblicalReferences: [
      { reference: 'Juízes 1:31', text: 'Também Aser não expulsou os moradores de Aco' },
      { reference: 'Atos 21:7', text: 'E nós, completada a navegação de Tiro, viemos a Ptolemaida' }
    ]
  },
  // CEDRO - Montes do Líbano
  {
    id: 'cedro-libano-norte',
    type: 'cedro',
    name: 'Florestas do Norte do Líbano',
    nameHebrew: 'יַעַר הַלְּבָנוֹן',
    description: 'Região montanhosa com as principais florestas de cedros, acima dos Montes do Hermom.',
    historicalNotes: 'O rei Hirão de Tiro forneceu cedros para a construção do Templo de Salomão. Os cedros do Líbano eram símbolo de majestade e força.',
    biblicalReferences: [
      { reference: '1 Reis 5:6', text: 'Dá ordem, pois, que do Líbano me cortem cedros; porque ninguém há entre nós que saiba cortar madeira como os sidonenses' },
      { reference: '1 Reis 5:10', text: 'Assim deu Hirão a Salomão madeira de cedros e madeira de ciprestes' },
      { reference: 'Salmo 92:12', text: 'O justo florescerá como a palmeira; crescerá como o cedro no Líbano' },
      { reference: 'Isaías 2:13', text: 'E contra todos os cedros do Líbano, altos e sublimes' }
    ]
  },
  {
    id: 'cedro-libano-central',
    type: 'cedro',
    name: 'Florestas Centrais do Líbano',
    nameHebrew: 'אַרְזֵי הַלְּבָנוֹן',
    description: 'Cadeia montanhosa central do Líbano, famosa por suas florestas de cedros.',
    historicalNotes: 'Os cedros eram exportados para o Egito, Mesopotâmia e Israel. A madeira era usada em construções reais e templos.',
    biblicalReferences: [
      { reference: '2 Crônicas 2:8', text: 'Envia-me também madeira de cedro, de cipreste e de sândalo, do Líbano' },
      { reference: 'Ezequiel 31:3', text: 'Eis que a Assíria era um cedro no Líbano, de ramos formosos' },
      { reference: 'Cantares 5:15', text: 'As suas pernas são como colunas de mármore, fundadas sobre bases de ouro puro; o seu aspecto é como o Líbano, excelente como os cedros' }
    ]
  }
];

// Marcadores individuais - pontos onde os ícones serão renderizados
// Cada região tem múltiplos pontos para criar o efeito de agrupamento
export const productionMarkers: ProductionMarker[] = [
  // ==================== CEREAIS - Vale de Jezreel ====================
  { id: 'c-jez-1', type: 'cereais', coordinates: [32.58, 35.18], region: 'Vale de Jezreel', regionId: 'cereais-jezreel' },
  { id: 'c-jez-2', type: 'cereais', coordinates: [32.60, 35.25], region: 'Vale de Jezreel', regionId: 'cereais-jezreel' },
  { id: 'c-jez-3', type: 'cereais', coordinates: [32.55, 35.30], region: 'Vale de Jezreel', regionId: 'cereais-jezreel' },
  { id: 'c-jez-4', type: 'cereais', coordinates: [32.62, 35.35], region: 'Vale de Jezreel', regionId: 'cereais-jezreel' },
  { id: 'c-jez-5', type: 'cereais', coordinates: [32.57, 35.40], region: 'Vale de Jezreel', regionId: 'cereais-jezreel' },
  { id: 'c-jez-6', type: 'cereais', coordinates: [32.52, 35.22], region: 'Vale de Jezreel', regionId: 'cereais-jezreel' },
  { id: 'c-jez-7', type: 'cereais', coordinates: [32.65, 35.28], region: 'Vale de Jezreel', regionId: 'cereais-jezreel' },
  
  // ==================== CEREAIS - Sefelá ====================
  { id: 'c-sef-1', type: 'cereais', coordinates: [31.72, 34.82], region: 'Sefelá', regionId: 'cereais-sefela' },
  { id: 'c-sef-2', type: 'cereais', coordinates: [31.65, 34.88], region: 'Sefelá', regionId: 'cereais-sefela' },
  { id: 'c-sef-3', type: 'cereais', coordinates: [31.58, 34.78], region: 'Sefelá', regionId: 'cereais-sefela' },
  { id: 'c-sef-4', type: 'cereais', coordinates: [31.50, 34.85], region: 'Sefelá', regionId: 'cereais-sefela' },
  { id: 'c-sef-5', type: 'cereais', coordinates: [31.78, 34.90], region: 'Sefelá', regionId: 'cereais-sefela' },
  
  // ==================== CEREAIS - Baixa Galileia ====================
  { id: 'c-gal-1', type: 'cereais', coordinates: [32.75, 35.30], region: 'Baixa Galileia', regionId: 'cereais-galileia' },
  { id: 'c-gal-2', type: 'cereais', coordinates: [32.78, 35.38], region: 'Baixa Galileia', regionId: 'cereais-galileia' },
  { id: 'c-gal-3', type: 'cereais', coordinates: [32.72, 35.45], region: 'Baixa Galileia', regionId: 'cereais-galileia' },
  { id: 'c-gal-4', type: 'cereais', coordinates: [32.80, 35.25], region: 'Baixa Galileia', regionId: 'cereais-galileia' },
  
  // ==================== FRUTOS - Montes de Judá ====================
  { id: 'f-jud-1', type: 'frutos', coordinates: [31.55, 35.08], region: 'Montes de Judá', regionId: 'frutos-juda' },
  { id: 'f-jud-2', type: 'frutos', coordinates: [31.60, 35.15], region: 'Montes de Judá', regionId: 'frutos-juda' },
  { id: 'f-jud-3', type: 'frutos', coordinates: [31.48, 35.12], region: 'Montes de Judá', regionId: 'frutos-juda' },
  { id: 'f-jud-4', type: 'frutos', coordinates: [31.52, 35.20], region: 'Montes de Judá', regionId: 'frutos-juda' },
  { id: 'f-jud-5', type: 'frutos', coordinates: [31.65, 35.05], region: 'Montes de Judá', regionId: 'frutos-juda' },
  { id: 'f-jud-6', type: 'frutos', coordinates: [31.42, 35.18], region: 'Montes de Judá', regionId: 'frutos-juda' },
  { id: 'f-jud-7', type: 'frutos', coordinates: [31.58, 35.02], region: 'Montes de Judá', regionId: 'frutos-juda' },
  { id: 'f-jud-8', type: 'frutos', coordinates: [31.70, 35.10], region: 'Montes de Judá', regionId: 'frutos-juda' },
  
  // ==================== FRUTOS - Alta Galileia ====================
  { id: 'f-gal-1', type: 'frutos', coordinates: [32.95, 35.45], region: 'Alta Galileia', regionId: 'frutos-galileia' },
  { id: 'f-gal-2', type: 'frutos', coordinates: [33.00, 35.38], region: 'Alta Galileia', regionId: 'frutos-galileia' },
  { id: 'f-gal-3', type: 'frutos', coordinates: [32.92, 35.52], region: 'Alta Galileia', regionId: 'frutos-galileia' },
  { id: 'f-gal-4', type: 'frutos', coordinates: [33.05, 35.48], region: 'Alta Galileia', regionId: 'frutos-galileia' },
  { id: 'f-gal-5', type: 'frutos', coordinates: [32.88, 35.42], region: 'Alta Galileia', regionId: 'frutos-galileia' },
  
  // ==================== FRUTOS - Vale do Jordão ====================
  { id: 'f-jor-1', type: 'frutos', coordinates: [31.85, 35.45], region: 'Vale do Jordão', regionId: 'frutos-jordao' },
  { id: 'f-jor-2', type: 'frutos', coordinates: [31.90, 35.50], region: 'Vale do Jordão', regionId: 'frutos-jordao' },
  { id: 'f-jor-3', type: 'frutos', coordinates: [31.78, 35.48], region: 'Vale do Jordão', regionId: 'frutos-jordao' },
  { id: 'f-jor-4', type: 'frutos', coordinates: [32.00, 35.52], region: 'Vale do Jordão', regionId: 'frutos-jordao' },
  { id: 'f-jor-5', type: 'frutos', coordinates: [32.10, 35.55], region: 'Vale do Jordão', regionId: 'frutos-jordao' },
  { id: 'f-jor-6', type: 'frutos', coordinates: [32.20, 35.58], region: 'Vale do Jordão', regionId: 'frutos-jordao' },
  
  // ==================== VINHAS - Região de Hebrom ====================
  { id: 'v-heb-1', type: 'vinhas', coordinates: [31.52, 35.10], region: 'Região de Hebrom', regionId: 'vinhas-hebrom' },
  { id: 'v-heb-2', type: 'vinhas', coordinates: [31.48, 35.05], region: 'Região de Hebrom', regionId: 'vinhas-hebrom' },
  { id: 'v-heb-3', type: 'vinhas', coordinates: [31.55, 35.02], region: 'Região de Hebrom', regionId: 'vinhas-hebrom' },
  { id: 'v-heb-4', type: 'vinhas', coordinates: [31.45, 35.12], region: 'Região de Hebrom', regionId: 'vinhas-hebrom' },
  { id: 'v-heb-5', type: 'vinhas', coordinates: [31.58, 35.08], region: 'Região de Hebrom', regionId: 'vinhas-hebrom' },
  
  // ==================== VINHAS - Montes de Samaria ====================
  { id: 'v-sam-1', type: 'vinhas', coordinates: [32.22, 35.25], region: 'Montes de Samaria', regionId: 'vinhas-samaria' },
  { id: 'v-sam-2', type: 'vinhas', coordinates: [32.28, 35.18], region: 'Montes de Samaria', regionId: 'vinhas-samaria' },
  { id: 'v-sam-3', type: 'vinhas', coordinates: [32.18, 35.30], region: 'Montes de Samaria', regionId: 'vinhas-samaria' },
  { id: 'v-sam-4', type: 'vinhas', coordinates: [32.32, 35.22], region: 'Montes de Samaria', regionId: 'vinhas-samaria' },
  { id: 'v-sam-5', type: 'vinhas', coordinates: [32.25, 35.35], region: 'Montes de Samaria', regionId: 'vinhas-samaria' },
  { id: 'v-sam-6', type: 'vinhas', coordinates: [32.15, 35.20], region: 'Montes de Samaria', regionId: 'vinhas-samaria' },
  
  // ==================== VINHAS - Monte Carmelo ====================
  { id: 'v-car-1', type: 'vinhas', coordinates: [32.72, 35.05], region: 'Monte Carmelo', regionId: 'vinhas-carmelo' },
  { id: 'v-car-2', type: 'vinhas', coordinates: [32.68, 35.00], region: 'Monte Carmelo', regionId: 'vinhas-carmelo' },
  { id: 'v-car-3', type: 'vinhas', coordinates: [32.75, 34.98], region: 'Monte Carmelo', regionId: 'vinhas-carmelo' },
  { id: 'v-car-4', type: 'vinhas', coordinates: [32.65, 35.08], region: 'Monte Carmelo', regionId: 'vinhas-carmelo' },
  
  // ==================== GADO - Basã ====================
  { id: 'g-bas-1', type: 'gado', coordinates: [32.85, 35.95], region: 'Basã', regionId: 'gado-basa' },
  { id: 'g-bas-2', type: 'gado', coordinates: [32.92, 36.05], region: 'Basã', regionId: 'gado-basa' },
  { id: 'g-bas-3', type: 'gado', coordinates: [32.78, 36.00], region: 'Basã', regionId: 'gado-basa' },
  { id: 'g-bas-4', type: 'gado', coordinates: [32.95, 35.90], region: 'Basã', regionId: 'gado-basa' },
  { id: 'g-bas-5', type: 'gado', coordinates: [32.88, 36.10], region: 'Basã', regionId: 'gado-basa' },
  { id: 'g-bas-6', type: 'gado', coordinates: [32.70, 35.92], region: 'Basã', regionId: 'gado-basa' },
  { id: 'g-bas-7', type: 'gado', coordinates: [33.00, 36.00], region: 'Basã', regionId: 'gado-basa' },
  { id: 'g-bas-8', type: 'gado', coordinates: [32.82, 36.08], region: 'Basã', regionId: 'gado-basa' },
  
  // ==================== GADO - Gileade ====================
  { id: 'g-gil-1', type: 'gado', coordinates: [32.25, 35.85], region: 'Gileade', regionId: 'gado-gileade' },
  { id: 'g-gil-2', type: 'gado', coordinates: [32.32, 35.92], region: 'Gileade', regionId: 'gado-gileade' },
  { id: 'g-gil-3', type: 'gado', coordinates: [32.18, 35.90], region: 'Gileade', regionId: 'gado-gileade' },
  { id: 'g-gil-4', type: 'gado', coordinates: [32.38, 35.88], region: 'Gileade', regionId: 'gado-gileade' },
  { id: 'g-gil-5', type: 'gado', coordinates: [32.28, 35.98], region: 'Gileade', regionId: 'gado-gileade' },
  { id: 'g-gil-6', type: 'gado', coordinates: [32.12, 35.82], region: 'Gileade', regionId: 'gado-gileade' },
  { id: 'g-gil-7', type: 'gado', coordinates: [32.42, 35.95], region: 'Gileade', regionId: 'gado-gileade' },
  
  // ==================== GADO - Neguebe ====================
  { id: 'g-neg-1', type: 'gado', coordinates: [31.00, 34.85], region: 'Neguebe', regionId: 'gado-neguebe' },
  { id: 'g-neg-2', type: 'gado', coordinates: [30.92, 34.78], region: 'Neguebe', regionId: 'gado-neguebe' },
  { id: 'g-neg-3', type: 'gado', coordinates: [31.08, 34.92], region: 'Neguebe', regionId: 'gado-neguebe' },
  { id: 'g-neg-4', type: 'gado', coordinates: [30.85, 34.88], region: 'Neguebe', regionId: 'gado-neguebe' },
  { id: 'g-neg-5', type: 'gado', coordinates: [31.15, 34.82], region: 'Neguebe', regionId: 'gado-neguebe' },
  { id: 'g-neg-6', type: 'gado', coordinates: [30.78, 34.95], region: 'Neguebe', regionId: 'gado-neguebe' },
  
  // ==================== SAL - Mar Morto ====================
  { id: 's-mm-1', type: 'sal', coordinates: [31.50, 35.48], region: 'Mar Morto', regionId: 'sal-mar-morto' },
  { id: 's-mm-2', type: 'sal', coordinates: [31.35, 35.45], region: 'Mar Morto', regionId: 'sal-mar-morto' },
  { id: 's-mm-3', type: 'sal', coordinates: [31.20, 35.42], region: 'Mar Morto', regionId: 'sal-mar-morto' },
  
  // ==================== SAL - Monte Sodoma ====================
  { id: 's-sod-1', type: 'sal', coordinates: [31.08, 35.38], region: 'Monte Sodoma', regionId: 'sal-sodoma' },
  { id: 's-sod-2', type: 'sal', coordinates: [31.02, 35.35], region: 'Monte Sodoma', regionId: 'sal-sodoma' },
  
  // ==================== PÚPURA - Tiro (costa norte) ====================
  { id: 'p-tiro-1', type: 'purpura', coordinates: [33.27, 35.20], region: 'Tiro', regionId: 'purpura-tiro' },
  { id: 'p-tiro-2', type: 'purpura', coordinates: [33.25, 35.18], region: 'Tiro', regionId: 'purpura-tiro' },
  { id: 'p-tiro-3', type: 'purpura', coordinates: [33.23, 35.22], region: 'Tiro', regionId: 'purpura-tiro' },
  { id: 'p-tiro-4', type: 'purpura', coordinates: [33.29, 35.19], region: 'Tiro', regionId: 'purpura-tiro' },
  
  // ==================== PÚPURA - Sidom ====================
  { id: 'p-sid-1', type: 'purpura', coordinates: [33.56, 35.37], region: 'Sidom', regionId: 'purpura-sidom' },
  { id: 'p-sid-2', type: 'purpura', coordinates: [33.54, 35.35], region: 'Sidom', regionId: 'purpura-sidom' },
  { id: 'p-sid-3', type: 'purpura', coordinates: [33.58, 35.38], region: 'Sidom', regionId: 'purpura-sidom' },
  { id: 'p-sid-4', type: 'purpura', coordinates: [33.52, 35.36], region: 'Sidom', regionId: 'purpura-sidom' },
  
  // ==================== PÚPURA - Acre (Aco) ====================
  { id: 'p-acre-1', type: 'purpura', coordinates: [32.93, 35.07], region: 'Acre (Aco)', regionId: 'purpura-acre' },
  { id: 'p-acre-2', type: 'purpura', coordinates: [32.91, 35.05], region: 'Acre (Aco)', regionId: 'purpura-acre' },
  { id: 'p-acre-3', type: 'purpura', coordinates: [32.95, 35.08], region: 'Acre (Aco)', regionId: 'purpura-acre' },
  
  // ==================== CEDRO - Florestas do Norte do Líbano ====================
  { id: 'ced-n-1', type: 'cedro', coordinates: [34.25, 35.85], region: 'Florestas do Norte do Líbano', regionId: 'cedro-libano-norte' },
  { id: 'ced-n-2', type: 'cedro', coordinates: [34.22, 35.90], region: 'Florestas do Norte do Líbano', regionId: 'cedro-libano-norte' },
  { id: 'ced-n-3', type: 'cedro', coordinates: [34.28, 35.88], region: 'Florestas do Norte do Líbano', regionId: 'cedro-libano-norte' },
  { id: 'ced-n-4', type: 'cedro', coordinates: [34.20, 35.82], region: 'Florestas do Norte do Líbano', regionId: 'cedro-libano-norte' },
  { id: 'ced-n-5', type: 'cedro', coordinates: [34.30, 35.92], region: 'Florestas do Norte do Líbano', regionId: 'cedro-libano-norte' },
  { id: 'ced-n-6', type: 'cedro', coordinates: [34.18, 35.78], region: 'Florestas do Norte do Líbano', regionId: 'cedro-libano-norte' },
  
  // ==================== CEDRO - Florestas Centrais do Líbano ====================
  { id: 'ced-c-1', type: 'cedro', coordinates: [34.00, 35.95], region: 'Florestas Centrais do Líbano', regionId: 'cedro-libano-central' },
  { id: 'ced-c-2', type: 'cedro', coordinates: [33.95, 35.90], region: 'Florestas Centrais do Líbano', regionId: 'cedro-libano-central' },
  { id: 'ced-c-3', type: 'cedro', coordinates: [34.05, 35.98], region: 'Florestas Centrais do Líbano', regionId: 'cedro-libano-central' },
  { id: 'ced-c-4', type: 'cedro', coordinates: [33.90, 35.85], region: 'Florestas Centrais do Líbano', regionId: 'cedro-libano-central' },
  { id: 'ced-c-5', type: 'cedro', coordinates: [34.08, 36.00], region: 'Florestas Centrais do Líbano', regionId: 'cedro-libano-central' },
];

// Função auxiliar para obter região por ID
export function getRegionById(regionId: string): ProductionRegion | undefined {
  return productionRegions.find(r => r.id === regionId);
}

// Função auxiliar para obter tipo de produção por ID
export function getProductionTypeById(typeId: ProductionType): ProductionTypeInfo | undefined {
  return productionTypesMarkers.find(t => t.id === typeId);
}

// Função auxiliar para obter marcadores por tipo
export function getMarkersByType(type: ProductionType): ProductionMarker[] {
  return productionMarkers.filter(m => m.type === type);
}

// Função auxiliar para obter marcadores por região
export function getMarkersByRegion(regionId: string): ProductionMarker[] {
  return productionMarkers.filter(m => m.regionId === regionId);
}

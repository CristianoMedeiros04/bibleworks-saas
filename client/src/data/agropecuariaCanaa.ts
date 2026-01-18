// Dados de Produção Agropecuária de Canaã
// Baseado em pesquisa acadêmica e fontes bíblicas

export interface ProductionZone {
  id: string;
  type: ProductionType;
  name: string;
  nameHebrew?: string;
  description: string;
  historicalNotes: string;
  biblicalReferences: BibleReference[];
  coordinates: [number, number][]; // [lng, lat][]
  color: string;
  fillOpacity: number;
}

export interface BibleReference {
  reference: string;
  text: string;
}

export type ProductionType = 
  | 'cedro'
  | 'cereais'
  | 'gado'
  | 'vinhas'
  | 'frutos'
  | 'sal'
  | 'purpura';

export interface ProductionTypeInfo {
  id: ProductionType;
  name: string;
  nameHebrew: string;
  icon: string;
  color: string;
  description: string;
}

export const productionTypes: ProductionTypeInfo[] = [
  {
    id: 'cedro',
    name: 'Cedro',
    nameHebrew: 'אֶרֶז (Erez)',
    icon: '🌲',
    color: '#2D5016',
    description: 'Madeira nobre exportada do Líbano para construção de templos e palácios'
  },
  {
    id: 'cereais',
    name: 'Cereais',
    nameHebrew: 'חִטָּה / שְׂעֹרָה (Chittah/Seorah)',
    icon: '🌾',
    color: '#D4A017',
    description: 'Trigo e cevada cultivados nas planícies férteis'
  },
  {
    id: 'gado',
    name: 'Gado',
    nameHebrew: 'בָּקָר / צֹאן (Baqar/Tson)',
    icon: '🐄',
    color: '#8B4513',
    description: 'Bovinos e ovinos criados nas pastagens da Transjordânia e Neguebe'
  },
  {
    id: 'vinhas',
    name: 'Vinhas',
    nameHebrew: 'גֶּפֶן (Gephen)',
    icon: '🍇',
    color: '#722F37',
    description: 'Uvas e vinho produzidos nas encostas montanhosas'
  },
  {
    id: 'frutos',
    name: 'Frutos',
    nameHebrew: 'פְּרִי (Peri)',
    icon: '🫒',
    color: '#6B8E23',
    description: 'Azeitonas, figos, tâmaras e romãs em diversas regiões'
  },
  {
    id: 'sal',
    name: 'Sal',
    nameHebrew: 'מֶלַח (Melach)',
    icon: '🧂',
    color: '#E8E8E8',
    description: 'Extraído do Mar Morto e Monte Sodoma'
  },
  {
    id: 'purpura',
    name: 'Púrpura',
    nameHebrew: 'אַרְגָּמָן (Argaman)',
    icon: '🟣',
    color: '#6B2D5B',
    description: 'Tintura extraída do molusco Murex na costa fenícia'
  }
];

export const productionZones: ProductionZone[] = [
  // ==================== CEDRO ====================
  {
    id: 'cedro-libano-norte',
    type: 'cedro',
    name: 'Florestas do Norte do Líbano',
    nameHebrew: 'יַעַר הַלְּבָנוֹן',
    description: 'Região montanhosa com as principais florestas de cedros, incluindo a floresta de Ehden. Os cedros eram transportados por via marítima até Jope.',
    historicalNotes: 'O rei Hirão de Tiro forneceu cedros para o Templo de Salomão. A madeira era cortada nas montanhas e transportada por flutuação até os portos fenícios.',
    biblicalReferences: [
      { reference: '1 Reis 5:6', text: 'Dá ordem, pois, que do Líbano me cortem cedros; e os meus servos estarão com os teus servos' },
      { reference: '1 Reis 5:10', text: 'Assim deu Hirão a Salomão madeira de cedros e madeira de faias, conforme toda a sua vontade' },
      { reference: '2 Crônicas 2:8', text: 'Envia-me também madeira de cedro, de cipreste e de sândalo do Líbano' }
    ],
    coordinates: [
      [35.85, 34.45],
      [36.15, 34.45],
      [36.20, 34.25],
      [36.15, 34.05],
      [35.90, 34.00],
      [35.75, 34.15],
      [35.75, 34.35],
      [35.85, 34.45]
    ],
    color: '#2D5016',
    fillOpacity: 0.5
  },
  {
    id: 'cedro-libano-sul',
    type: 'cedro',
    name: 'Florestas do Sul do Líbano',
    description: 'Extensão sul das florestas de cedros, próxima às cidades fenícias de Tiro e Sidom.',
    historicalNotes: 'Região de onde Hirão enviava madeira para Davi e Salomão. Os cedros eram símbolo de força e majestade.',
    biblicalReferences: [
      { reference: 'Salmo 92:12', text: 'O justo florescerá como a palmeira; crescerá como o cedro no Líbano' },
      { reference: 'Salmo 29:5', text: 'A voz do SENHOR quebra os cedros; sim, o SENHOR despedaça os cedros do Líbano' },
      { reference: 'Ezequiel 31:3', text: 'Eis que a Assíria era um cedro no Líbano, de ramos formosos, de sombrosa ramagem e de alta estatura' }
    ],
    coordinates: [
      [35.70, 34.00],
      [35.95, 34.00],
      [36.00, 33.80],
      [35.90, 33.60],
      [35.65, 33.55],
      [35.55, 33.70],
      [35.55, 33.90],
      [35.70, 34.00]
    ],
    color: '#2D5016',
    fillOpacity: 0.5
  },

  // ==================== CEREAIS ====================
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
    ],
    coordinates: [
      [35.10, 32.70],
      [35.45, 32.70],
      [35.50, 32.55],
      [35.40, 32.45],
      [35.15, 32.45],
      [35.05, 32.55],
      [35.10, 32.70]
    ],
    color: '#D4A017',
    fillOpacity: 0.5
  },
  {
    id: 'cereais-sefela',
    type: 'cereais',
    name: 'Sefelá (Planície Costeira)',
    nameHebrew: 'שְׁפֵלָה',
    description: 'Região de colinas baixas entre a planície costeira e as montanhas de Judá. Ideal para cultivo de cereais e oliveiras.',
    historicalNotes: 'Região de transição estratégica, frequentemente disputada entre israelitas e filisteus. Solo calcário com vales férteis.',
    biblicalReferences: [
      { reference: '1 Samuel 6:13', text: 'Estavam os de Bete-Semes segando o trigo no vale; e, levantando os olhos, viram a arca' },
      { reference: '2 Crônicas 26:10', text: 'Também edificou torres no deserto, e cavou muitas cisternas, porque tinha muito gado, tanto nas campinas como nas planícies' },
      { reference: 'Josué 15:33', text: 'Na planície: Estaol, Zorá, Asna' }
    ],
    coordinates: [
      [34.75, 31.90],
      [35.00, 31.90],
      [35.05, 31.65],
      [35.00, 31.45],
      [34.80, 31.40],
      [34.65, 31.55],
      [34.65, 31.75],
      [34.75, 31.90]
    ],
    color: '#D4A017',
    fillOpacity: 0.5
  },
  {
    id: 'cereais-galileia',
    type: 'cereais',
    name: 'Baixa Galileia',
    nameHebrew: 'גָּלִיל הַתַּחְתּוֹן',
    description: 'Região de colinas suaves ao norte de Jezreel, com vales férteis para agricultura.',
    historicalNotes: 'Região onde Jesus realizou grande parte de seu ministério. Conhecida pela fertilidade e produção agrícola diversificada.',
    biblicalReferences: [
      { reference: 'Isaías 9:1', text: 'Mas para a terra que estava angustiada não haverá escuridão... honrou a Galileia das nações' },
      { reference: 'Mateus 4:15', text: 'Terra de Zebulom e terra de Naftali, caminho do mar, além do Jordão, Galileia dos gentios' },
      { reference: '1 Reis 9:11', text: 'Salomão deu a Hirão vinte cidades na terra da Galileia' }
    ],
    coordinates: [
      [35.20, 32.85],
      [35.50, 32.85],
      [35.55, 32.70],
      [35.45, 32.60],
      [35.20, 32.60],
      [35.10, 32.70],
      [35.20, 32.85]
    ],
    color: '#D4A017',
    fillOpacity: 0.5
  },

  // ==================== GADO ====================
  {
    id: 'gado-basa',
    type: 'gado',
    name: 'Basã',
    nameHebrew: 'הַבָּשָׁן',
    description: 'Planalto vulcânico a leste do Mar da Galileia, famoso por suas pastagens ricas e gado robusto.',
    historicalNotes: 'Os touros de Basã eram símbolo de força e poder. A região era conhecida por seus carvalhos e pastagens exuberantes.',
    biblicalReferences: [
      { reference: 'Deuteronômio 32:14', text: 'Manteiga de vacas e leite de ovelhas, com a gordura de cordeiros e carneiros de Basã' },
      { reference: 'Salmo 22:12', text: 'Muitos touros me cercaram; fortes touros de Basã me rodearam' },
      { reference: 'Amós 4:1', text: 'Ouvi esta palavra, vacas de Basã, que estais no monte de Samaria' },
      { reference: 'Ezequiel 39:18', text: 'Comereis a carne dos poderosos, e bebereis o sangue dos príncipes da terra, dos carneiros, dos cordeiros, dos bodes, dos novilhos, todos cevados de Basã' }
    ],
    coordinates: [
      [35.80, 33.10],
      [36.20, 33.10],
      [36.30, 32.85],
      [36.25, 32.60],
      [35.95, 32.55],
      [35.75, 32.70],
      [35.70, 32.95],
      [35.80, 33.10]
    ],
    color: '#8B4513',
    fillOpacity: 0.5
  },
  {
    id: 'gado-gileade',
    type: 'gado',
    name: 'Gileade',
    nameHebrew: 'גִּלְעָד',
    description: 'Região montanhosa a leste do Jordão, entre o rio Jaboque e o rio Arnom. Rica em pastagens e florestas.',
    historicalNotes: 'Território das tribos de Gade e metade de Manassés. Conhecido pelo bálsamo de Gileade e pastagens abundantes.',
    biblicalReferences: [
      { reference: 'Números 32:1', text: 'Os filhos de Rúben e os filhos de Gade tinham muito gado; e viram a terra de Jazer e a terra de Gileade, e eis que o lugar era lugar de gado' },
      { reference: 'Jeremias 8:22', text: 'Não há bálsamo em Gileade? Não há lá médico?' },
      { reference: 'Gênesis 31:21', text: 'Assim fugiu ele com tudo o que tinha; e levantou-se, e passou o rio, e dirigiu o seu rosto para o monte de Gileade' },
      { reference: 'Cantares 4:1', text: 'O teu cabelo é como o rebanho de cabras que descem do monte de Gileade' }
    ],
    coordinates: [
      [35.70, 32.50],
      [36.10, 32.50],
      [36.15, 32.20],
      [36.05, 31.90],
      [35.75, 31.85],
      [35.60, 32.05],
      [35.55, 32.35],
      [35.70, 32.50]
    ],
    color: '#8B4513',
    fillOpacity: 0.5
  },
  {
    id: 'gado-neguebe',
    type: 'gado',
    name: 'Neguebe',
    nameHebrew: 'הַנֶּגֶב',
    description: 'Região desértica ao sul de Judá, usada para pastoreio seminômade de ovelhas e cabras.',
    historicalNotes: 'Região onde os patriarcas pastoreavam seus rebanhos. Abraão, Isaque e Jacó viveram nesta região.',
    biblicalReferences: [
      { reference: 'Gênesis 13:1-2', text: 'Subiu, pois, Abrão do Egito para o Neguebe, ele e sua mulher, e tudo o que tinha, e com ele Ló. E era Abrão muito rico em gado' },
      { reference: 'Gênesis 20:1', text: 'Partiu Abraão dali para a terra do Neguebe, e habitou entre Cades e Sur' },
      { reference: 'Gênesis 24:62', text: 'Isaque vinha de Beer-Laai-Roi; porque habitava na terra do Neguebe' },
      { reference: '1 Samuel 27:10', text: 'Davi fez incursões contra o Neguebe dos jeramelitas e contra o Neguebe dos queneus' }
    ],
    coordinates: [
      [34.40, 31.20],
      [35.00, 31.20],
      [35.20, 30.90],
      [35.10, 30.50],
      [34.70, 30.30],
      [34.30, 30.50],
      [34.20, 30.90],
      [34.40, 31.20]
    ],
    color: '#8B4513',
    fillOpacity: 0.5
  },

  // ==================== VINHAS ====================
  {
    id: 'vinhas-juda',
    type: 'vinhas',
    name: 'Montes de Judá',
    nameHebrew: 'הַר יְהוּדָה',
    description: 'Região montanhosa ao redor de Hebrom e Belém, famosa por suas vinhas e o Vale de Escol.',
    historicalNotes: 'Os espias trouxeram um cacho de uvas do Vale de Escol tão grande que precisaram de dois homens para carregá-lo.',
    biblicalReferences: [
      { reference: 'Números 13:23-24', text: 'Chegaram até ao vale de Escol, e dali cortaram um ramo de vide com um cacho de uvas, o qual trouxeram dois homens numa vara' },
      { reference: 'Gênesis 49:11', text: 'Ele amarrará o seu jumentinho à vide, e o filho da sua jumenta à videira mais excelente' },
      { reference: 'Isaías 5:1-2', text: 'Cantarei ao meu amado o cântico do meu amado a respeito da sua vinha. O meu amado tinha uma vinha num outeiro fértil' },
      { reference: 'Miquéias 4:4', text: 'Mas assentar-se-á cada um debaixo da sua videira, e debaixo da sua figueira' }
    ],
    coordinates: [
      [34.95, 31.75],
      [35.25, 31.75],
      [35.30, 31.50],
      [35.20, 31.30],
      [34.95, 31.25],
      [34.80, 31.45],
      [34.85, 31.65],
      [34.95, 31.75]
    ],
    color: '#722F37',
    fillOpacity: 0.5
  },
  {
    id: 'vinhas-samaria',
    type: 'vinhas',
    name: 'Montes de Samaria',
    nameHebrew: 'הַר שֹׁמְרוֹן',
    description: 'Região montanhosa central de Israel, com encostas ideais para cultivo de vinhas.',
    historicalNotes: 'Capital do Reino do Norte. A vinha de Nabote, cobiçada por Acabe, ficava nesta região.',
    biblicalReferences: [
      { reference: '1 Reis 21:1', text: 'Nabote, o jezreelita, tinha uma vinha em Jezreel, junto ao palácio de Acabe, rei de Samaria' },
      { reference: 'Oseias 14:7', text: 'Voltarão os que se assentam debaixo da sua sombra; serão vivificados como o trigo, e florescerão como a vide' },
      { reference: 'Jeremias 31:5', text: 'Ainda plantarás vinhas nos montes de Samaria; os plantadores plantarão e comerão o fruto' }
    ],
    coordinates: [
      [35.05, 32.40],
      [35.35, 32.40],
      [35.40, 32.15],
      [35.30, 31.95],
      [35.05, 31.90],
      [34.90, 32.10],
      [34.95, 32.30],
      [35.05, 32.40]
    ],
    color: '#722F37',
    fillOpacity: 0.5
  },
  {
    id: 'vinhas-galileia',
    type: 'vinhas',
    name: 'Alta Galileia',
    nameHebrew: 'גָּלִיל הָעֶלְיוֹן',
    description: 'Região montanhosa no norte de Israel, com clima favorável para viticultura.',
    historicalNotes: 'Jesus transformou água em vinho em Caná da Galileia, demonstrando a importância do vinho na cultura local.',
    biblicalReferences: [
      { reference: 'João 2:1-11', text: 'Ao terceiro dia houve umas bodas em Caná da Galileia... Jesus principiou assim os seus sinais em Caná da Galileia' },
      { reference: 'Deuteronômio 33:28', text: 'Israel habitará satisfeito, à parte, na terra de trigo e de mosto' },
      { reference: 'Joel 3:18', text: 'Naquele dia os montes destilarão mosto, e os outeiros manarão leite' }
    ],
    coordinates: [
      [35.25, 33.10],
      [35.55, 33.10],
      [35.60, 32.90],
      [35.50, 32.75],
      [35.25, 32.70],
      [35.10, 32.85],
      [35.15, 33.00],
      [35.25, 33.10]
    ],
    color: '#722F37',
    fillOpacity: 0.5
  },

  // ==================== FRUTOS ====================
  {
    id: 'frutos-jerico',
    type: 'frutos',
    name: 'Oásis de Jericó',
    nameHebrew: 'יְרִיחוֹ - עִיר הַתְּמָרִים',
    description: 'Oásis no Vale do Jordão, conhecido como "Cidade das Palmeiras" por suas abundantes tamareiras.',
    historicalNotes: 'Uma das cidades mais antigas do mundo. O clima quente e as fontes de água permitiam cultivo de tâmaras e bálsamo.',
    biblicalReferences: [
      { reference: 'Deuteronômio 34:3', text: 'E o Neguebe, e a campina do vale de Jericó, a cidade das palmeiras, até Zoar' },
      { reference: 'Juízes 1:16', text: 'Os filhos do queneu, sogro de Moisés, subiram da cidade das palmeiras com os filhos de Judá' },
      { reference: '2 Crônicas 28:15', text: 'E os levaram a Jericó, a cidade das palmeiras, a seus irmãos' }
    ],
    coordinates: [
      [35.35, 32.00],
      [35.55, 32.00],
      [35.60, 31.80],
      [35.50, 31.70],
      [35.35, 31.70],
      [35.25, 31.85],
      [35.35, 32.00]
    ],
    color: '#6B8E23',
    fillOpacity: 0.5
  },
  {
    id: 'frutos-oliveiras',
    type: 'frutos',
    name: 'Monte das Oliveiras e Arredores',
    nameHebrew: 'הַר הַזֵּיתִים',
    description: 'Região ao redor de Jerusalém famosa por seus olivais, incluindo o Monte das Oliveiras e Getsêmani.',
    historicalNotes: 'O azeite era essencial para iluminação, alimentação, medicina e rituais religiosos. O Getsêmani significa "lagar de azeite".',
    biblicalReferences: [
      { reference: 'Zacarias 14:4', text: 'Naquele dia estarão os seus pés sobre o monte das Oliveiras, que está defronte de Jerusalém' },
      { reference: 'Mateus 26:36', text: 'Então foi Jesus com eles a um lugar chamado Getsêmani' },
      { reference: 'Lucas 19:29', text: 'Quando se aproximou de Betfagé e de Betânia, junto do monte chamado das Oliveiras' },
      { reference: 'Romanos 11:17', text: 'Se alguns dos ramos foram quebrados, e tu, sendo zambujeiro, foste enxertado em lugar deles' }
    ],
    coordinates: [
      [35.20, 31.85],
      [35.35, 31.85],
      [35.38, 31.75],
      [35.32, 31.68],
      [35.18, 31.68],
      [35.12, 31.78],
      [35.20, 31.85]
    ],
    color: '#6B8E23',
    fillOpacity: 0.5
  },
  {
    id: 'frutos-galileia',
    type: 'frutos',
    name: 'Galileia - Oliveiras e Figueiras',
    description: 'Região norte de Israel com abundantes oliveiras, figueiras e outras árvores frutíferas.',
    historicalNotes: 'Jesus frequentemente usava imagens de figueiras e oliveiras em seus ensinamentos. A região era conhecida pela produção de azeite.',
    biblicalReferences: [
      { reference: 'Lucas 13:6-9', text: 'Um homem tinha uma figueira plantada na sua vinha, e foi procurar nela fruto, e não o achou' },
      { reference: 'Marcos 11:13', text: 'Vendo de longe uma figueira que tinha folhas, foi ver se nela acharia alguma coisa' },
      { reference: 'Mateus 21:19', text: 'E, avistando uma figueira perto do caminho, dirigiu-se a ela' }
    ],
    coordinates: [
      [35.30, 32.95],
      [35.55, 32.95],
      [35.60, 32.75],
      [35.50, 32.60],
      [35.30, 32.55],
      [35.15, 32.70],
      [35.20, 32.85],
      [35.30, 32.95]
    ],
    color: '#6B8E23',
    fillOpacity: 0.5
  },

  // ==================== SAL ====================
  {
    id: 'sal-mar-morto',
    type: 'sal',
    name: 'Mar Morto',
    nameHebrew: 'יָם הַמֶּלַח',
    description: 'O corpo de água mais salgado do mundo, fonte principal de sal na antiguidade. Também chamado "Mar Salgado" ou "Mar da Arabá".',
    historicalNotes: 'O sal era essencial para conservação de alimentos, rituais religiosos e comércio. A "aliança de sal" era símbolo de pacto eterno.',
    biblicalReferences: [
      { reference: 'Gênesis 14:3', text: 'Todos estes se ajuntaram no vale de Sidim, que é o Mar Salgado' },
      { reference: 'Números 34:12', text: 'E descerá esta fronteira ao longo do Jordão, e as suas saídas serão no Mar Salgado' },
      { reference: 'Levítico 2:13', text: 'Toda a oferta de tua oferta de manjares salgarás com sal; não deixarás faltar à tua oferta de manjares o sal da aliança do teu Deus' },
      { reference: 'Ezequiel 47:11', text: 'Mas os seus charcos e os seus pântanos não serão saneados; serão deixados para sal' }
    ],
    coordinates: [
      [35.40, 31.75],
      [35.58, 31.75],
      [35.60, 31.50],
      [35.55, 31.20],
      [35.45, 31.00],
      [35.35, 31.00],
      [35.30, 31.25],
      [35.32, 31.55],
      [35.40, 31.75]
    ],
    color: '#E8E8E8',
    fillOpacity: 0.6
  },
  {
    id: 'sal-sodoma',
    type: 'sal',
    name: 'Monte Sodoma',
    nameHebrew: 'הַר סְדוֹם',
    description: 'Formação geológica de sal puro ao sul do Mar Morto, associada à destruição de Sodoma e Gomorra.',
    historicalNotes: 'A mulher de Ló foi transformada em estátua de sal ao olhar para trás durante a destruição de Sodoma.',
    biblicalReferences: [
      { reference: 'Gênesis 19:26', text: 'E a mulher de Ló olhou para trás e ficou convertida numa estátua de sal' },
      { reference: 'Gênesis 19:24-25', text: 'Então o SENHOR fez chover enxofre e fogo sobre Sodoma e sobre Gomorra' },
      { reference: 'Deuteronômio 29:23', text: 'Toda a sua terra é enxofre e sal' }
    ],
    coordinates: [
      [35.35, 31.10],
      [35.45, 31.10],
      [35.48, 30.95],
      [35.42, 30.85],
      [35.32, 30.85],
      [35.28, 30.98],
      [35.35, 31.10]
    ],
    color: '#E8E8E8',
    fillOpacity: 0.6
  },

  // ==================== PÚRPURA ====================
  {
    id: 'purpura-tiro',
    type: 'purpura',
    name: 'Tiro - Centro da Púrpura',
    nameHebrew: 'צוֹר',
    description: 'Principal cidade fenícia produtora de tintura púrpura, extraída do molusco Murex. A cor era tão valiosa quanto ouro.',
    historicalNotes: 'A palavra "Fenícia" deriva do grego "phoinix" (púrpura). Tiro era o centro mundial de produção desta tintura real.',
    biblicalReferences: [
      { reference: 'Ezequiel 27:7', text: 'De linho fino bordado do Egito era a tua vela, para te servir de bandeira; azul e púrpura das ilhas de Elisá era a tua cobertura' },
      { reference: 'Ezequiel 27:16', text: 'A Síria negociava contigo pela abundância das tuas obras; com esmeraldas, púrpura, bordados, linho fino' },
      { reference: 'Atos 16:14', text: 'E uma certa mulher, chamada Lídia, vendedora de púrpura, da cidade de Tiatira' }
    ],
    coordinates: [
      [35.15, 33.35],
      [35.30, 33.35],
      [35.32, 33.20],
      [35.25, 33.10],
      [35.12, 33.10],
      [35.08, 33.22],
      [35.15, 33.35]
    ],
    color: '#6B2D5B',
    fillOpacity: 0.5
  },
  {
    id: 'purpura-sidom',
    type: 'purpura',
    name: 'Sidom',
    nameHebrew: 'צִידוֹן',
    description: 'Segunda maior cidade fenícia, também importante centro de produção de púrpura e comércio marítimo.',
    historicalNotes: 'Sidom era conhecida por seus artesãos habilidosos e comércio de luxo. Jezabel era filha do rei de Sidom.',
    biblicalReferences: [
      { reference: '1 Reis 16:31', text: 'Tomou por mulher a Jezabel, filha de Etbaal, rei dos sidônios' },
      { reference: 'Gênesis 10:15', text: 'E Canaã gerou a Sidom, seu primogênito' },
      { reference: 'Mateus 11:21', text: 'Ai de ti, Corazim! Ai de ti, Betsaida! Porque, se em Tiro e em Sidom se fizessem os prodígios que em vós se fizeram' }
    ],
    coordinates: [
      [35.30, 33.60],
      [35.45, 33.60],
      [35.48, 33.45],
      [35.42, 33.35],
      [35.28, 33.35],
      [35.22, 33.48],
      [35.30, 33.60]
    ],
    color: '#6B2D5B',
    fillOpacity: 0.5
  },
  {
    id: 'purpura-costa',
    type: 'purpura',
    name: 'Costa Fenícia',
    description: 'Faixa costeira onde os fenícios coletavam moluscos Murex para extração da tintura púrpura.',
    historicalNotes: 'Eram necessários milhares de moluscos para produzir pequenas quantidades de tintura, tornando-a extremamente valiosa.',
    biblicalReferences: [
      { reference: 'Êxodo 25:4', text: 'E azul, e púrpura, e carmesim, e linho fino, e pelos de cabras' },
      { reference: 'Êxodo 26:1', text: 'Farás também o tabernáculo de dez cortinas de linho fino torcido, e azul, e púrpura, e carmesim' },
      { reference: 'Provérbios 31:22', text: 'Faz para si cobertas de tapeçaria; seu vestido é de seda e de púrpura' }
    ],
    coordinates: [
      [35.00, 33.55],
      [35.15, 33.55],
      [35.18, 33.25],
      [35.12, 33.00],
      [35.05, 32.85],
      [34.95, 32.85],
      [34.92, 33.10],
      [34.95, 33.40],
      [35.00, 33.55]
    ],
    color: '#6B2D5B',
    fillOpacity: 0.4
  }
];

export default productionZones;

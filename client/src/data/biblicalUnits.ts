// Laboratório do Mundo Bíblico - Estrutura de Dados
// Medidas, Pesos, Valores e Escalas do Mundo Bíblico

export interface BiblicalUnit {
  id: string;
  type: 'length' | 'volume' | 'weight' | 'money' | 'time' | 'distance';
  names: {
    pt: string;
    he?: string;
    gr?: string;
  };
  approxMetric: {
    value: number;
    unit: string;
  };
  variants?: {
    name: string;
    value: number;
    unit: string;
    notes?: string;
  }[];
  biblicalReferences: {
    ref: string;
    text: string;
    context: string;
  }[];
  events: {
    id: string;
    name: string;
    description: string;
  }[];
  notes: string;
  confidence: 'high' | 'medium' | 'low';
  comparisons?: {
    description: string;
    value: number;
    unit: string;
  }[];
}

export interface BiblicalEvent {
  id: string;
  name: string;
  description: string;
  period: string;
  references: string[];
  placeId?: string;
}

// ========================================
// UNIDADES DE COMPRIMENTO
// ========================================
export const lengthUnits: BiblicalUnit[] = [
  {
    id: 'cubit',
    type: 'length',
    names: {
      pt: 'Côvado',
      he: 'אַמָּה (ammah)',
    },
    approxMetric: {
      value: 44.5,
      unit: 'cm',
    },
    variants: [
      {
        name: 'Côvado comum',
        value: 44.5,
        unit: 'cm',
        notes: 'Medida padrão do antebraço até a ponta dos dedos',
      },
      {
        name: 'Côvado real (egípcio)',
        value: 52.5,
        unit: 'cm',
        notes: 'Usado em construções reais e no Templo de Ezequiel',
      },
    ],
    biblicalReferences: [
      {
        ref: 'Gênesis 6:15',
        text: 'Desta maneira a farás: de trezentos côvados o comprimento da arca, de cinquenta côvados a sua largura, e de trinta côvados a sua altura.',
        context: 'Dimensões da Arca de Noé',
      },
      {
        ref: 'Êxodo 25:10',
        text: 'Também farão uma arca de madeira de acácia; o seu comprimento será de dois côvados e meio, e a sua largura de um côvado e meio, e de um côvado e meio a sua altura.',
        context: 'Dimensões da Arca da Aliança',
      },
      {
        ref: '1 Reis 6:2',
        text: 'E a casa que o rei Salomão edificou ao SENHOR era de sessenta côvados de comprimento, e de vinte côvados de largura, e de trinta côvados de altura.',
        context: 'Dimensões do Templo de Salomão',
      },
      {
        ref: 'Ezequiel 40:5',
        text: 'E eis que havia um muro por fora da casa, em redor, e na mão daquele homem uma cana de medir de seis côvados, cada côvado de um côvado e um palmo.',
        context: 'Visão do Templo futuro - côvado longo',
      },
      {
        ref: 'Ezequiel 43:13',
        text: 'E estas são as medidas do altar em côvados (o côvado é de um côvado e um palmo).',
        context: 'Medidas do altar no Templo de Ezequiel',
      },
      {
        ref: '2 Crônicas 3:3',
        text: 'E estas são as medidas dos fundamentos que Salomão pôs para edificar a Casa de Deus: o comprimento em côvados, segundo a medida antiga, era de sessenta côvados.',
        context: 'Confirmação das medidas do Templo',
      },
    ],
    events: [
      {
        id: 'noahs-ark',
        name: 'Construção da Arca de Noé',
        description: 'A arca tinha 300 côvados de comprimento (~133m), 50 de largura (~22m) e 30 de altura (~13m)',
      },
      {
        id: 'tabernacle',
        name: 'Construção do Tabernáculo',
        description: 'O Tabernáculo no deserto foi construído seguindo medidas em côvados dadas por Deus',
      },
      {
        id: 'solomons-temple',
        name: 'Templo de Salomão',
        description: 'O Templo tinha 60 côvados de comprimento, 20 de largura e 30 de altura',
      },
      {
        id: 'ezekiels-temple',
        name: 'Templo de Ezequiel',
        description: 'Visão profética do Templo futuro usando o côvado longo (52,5cm)',
      },
    ],
    notes: 'O côvado é a unidade de medida mais comum na Bíblia, baseada no comprimento do antebraço. Existem variações: o côvado comum (~44,5cm) e o côvado real/longo (~52,5cm) usado em construções importantes.',
    confidence: 'high',
    comparisons: [
      {
        description: 'Altura média de uma pessoa',
        value: 4,
        unit: 'côvados',
      },
      {
        description: 'Comprimento da Arca de Noé',
        value: 300,
        unit: 'côvados',
      },
    ],
  },
  {
    id: 'span',
    type: 'length',
    names: {
      pt: 'Palmo (zeret)',
      he: 'זֶרֶת (zeret)',
    },
    approxMetric: {
      value: 22.25,
      unit: 'cm',
    },
    biblicalReferences: [
      {
        ref: 'Êxodo 28:16',
        text: 'Será quadrado e dobrado; de um palmo será o seu comprimento, e de um palmo a sua largura.',
        context: 'Medidas do peitoral do sumo sacerdote',
      },
      {
        ref: '1 Samuel 17:4',
        text: 'Então saiu do arraial dos filisteus um homem guerreiro, cujo nome era Golias, de Gate, que tinha de altura seis côvados e um palmo.',
        context: 'Altura de Golias (~2,9m)',
      },
      {
        ref: 'Ezequiel 43:13',
        text: 'O côvado é de um côvado e um palmo.',
        context: 'Definição do côvado longo',
      },
    ],
    events: [
      {
        id: 'goliath',
        name: 'Davi e Golias',
        description: 'Golias tinha 6 côvados e 1 palmo de altura (~2,9m)',
      },
      {
        id: 'priestly-garments',
        name: 'Vestes Sacerdotais',
        description: 'O peitoral do sumo sacerdote era de 1 palmo x 1 palmo',
      },
    ],
    notes: 'O palmo (zeret) é a distância entre o polegar e o dedo mínimo com a mão aberta. Equivale a meio côvado.',
    confidence: 'high',
  },
  {
    id: 'handbreadth',
    type: 'length',
    names: {
      pt: 'Palmo menor (tefach)',
      he: 'טֶפַח (tefach)',
    },
    approxMetric: {
      value: 7.4,
      unit: 'cm',
    },
    biblicalReferences: [
      {
        ref: 'Êxodo 25:25',
        text: 'Far-lhe-ás também uma moldura ao redor, da largura de um palmo.',
        context: 'Moldura da mesa dos pães da proposição',
      },
      {
        ref: '1 Reis 7:26',
        text: 'E a sua grossura era de um palmo, e a sua borda era como a de um copo.',
        context: 'Espessura do Mar de Bronze',
      },
      {
        ref: 'Salmo 39:5',
        text: 'Eis que fizeste os meus dias como palmos.',
        context: 'Brevidade da vida humana',
      },
    ],
    events: [
      {
        id: 'bronze-sea',
        name: 'Mar de Bronze',
        description: 'A espessura do Mar de Bronze no Templo era de 1 palmo menor',
      },
    ],
    notes: 'O palmo menor (tefach) é a largura de quatro dedos juntos. Equivale a 1/6 do côvado.',
    confidence: 'high',
  },
  {
    id: 'finger',
    type: 'length',
    names: {
      pt: 'Dedo',
      he: 'אֶצְבַּע (etsba)',
    },
    approxMetric: {
      value: 1.85,
      unit: 'cm',
    },
    biblicalReferences: [
      {
        ref: 'Jeremias 52:21',
        text: 'E a grossura delas era de quatro dedos, e eram ocas.',
        context: 'Espessura das colunas do Templo',
      },
    ],
    events: [
      {
        id: 'temple-pillars',
        name: 'Colunas do Templo',
        description: 'As colunas Jaquim e Boaz tinham 4 dedos de espessura',
      },
    ],
    notes: 'O dedo é a menor unidade de medida linear, equivalente a 1/4 do palmo menor.',
    confidence: 'high',
  },
  {
    id: 'stadium',
    type: 'length',
    names: {
      pt: 'Estádio',
      gr: 'στάδιον (stadion)',
    },
    approxMetric: {
      value: 185,
      unit: 'm',
    },
    biblicalReferences: [
      {
        ref: 'João 6:19',
        text: 'E, tendo navegado uns vinte e cinco ou trinta estádios, viram a Jesus andando sobre o mar.',
        context: 'Jesus andando sobre as águas (~5km)',
      },
      {
        ref: 'João 11:18',
        text: 'Ora, Betânia estava perto de Jerusalém, à distância de quase quinze estádios.',
        context: 'Distância de Betânia a Jerusalém (~2,8km)',
      },
      {
        ref: 'Lucas 24:13',
        text: 'E eis que no mesmo dia iam dois deles para uma aldeia, que distava de Jerusalém sessenta estádios.',
        context: 'Distância de Jerusalém a Emaús (~11km)',
      },
      {
        ref: 'Apocalipse 14:20',
        text: 'E o lagar foi pisado fora da cidade, e saiu sangue do lagar até aos freios dos cavalos, pelo espaço de mil e seiscentos estádios.',
        context: 'Visão apocalíptica (~296km)',
      },
      {
        ref: 'Apocalipse 21:16',
        text: 'E a cidade estava situada em quadrado; e o seu comprimento era tanto como a sua largura. E mediu a cidade com a cana até doze mil estádios.',
        context: 'Dimensões da Nova Jerusalém (~2.220km)',
      },
    ],
    events: [
      {
        id: 'jesus-walks-water',
        name: 'Jesus anda sobre as águas',
        description: 'Os discípulos navegaram 25-30 estádios (~5km) antes de ver Jesus',
      },
      {
        id: 'road-to-emmaus',
        name: 'Caminho de Emaús',
        description: 'Dois discípulos caminharam 60 estádios (~11km) de Jerusalém a Emaús',
      },
    ],
    notes: 'O estádio era uma medida grega de distância, equivalente ao comprimento de um estádio de corrida. Usado principalmente no Novo Testamento.',
    confidence: 'high',
  },
  {
    id: 'mile',
    type: 'length',
    names: {
      pt: 'Milha (romana)',
      gr: 'μίλιον (milion)',
    },
    approxMetric: {
      value: 1.48,
      unit: 'km',
    },
    biblicalReferences: [
      {
        ref: 'Mateus 5:41',
        text: 'E, se qualquer te obrigar a caminhar uma milha, vai com ele duas.',
        context: 'Ensino de Jesus sobre ir além do exigido',
      },
    ],
    events: [
      {
        id: 'sermon-mount',
        name: 'Sermão do Monte',
        description: 'Jesus ensina sobre ir a segunda milha - referência à lei romana que permitia soldados obrigar civis a carregar bagagem por uma milha',
      },
    ],
    notes: 'A milha romana (mille passus = mil passos) era usada para medir distâncias em estradas. Equivale a aproximadamente 8 estádios.',
    confidence: 'high',
  },
  {
    id: 'sabbath-journey',
    type: 'length',
    names: {
      pt: 'Jornada de um sábado',
      he: 'תְּחוּם שַׁבָּת (techum shabbat)',
    },
    approxMetric: {
      value: 889,
      unit: 'm',
    },
    biblicalReferences: [
      {
        ref: 'Atos 1:12',
        text: 'Então voltaram para Jerusalém, do monte chamado das Oliveiras, o qual está perto de Jerusalém, à distância do caminho de um sábado.',
        context: 'Distância do Monte das Oliveiras a Jerusalém',
      },
      {
        ref: 'Êxodo 16:29',
        text: 'Vede, porquanto o SENHOR vos deu o sábado, por isso ele no sexto dia vos dá pão para dois dias; cada um fique no seu lugar, ninguém saia do seu lugar no sétimo dia.',
        context: 'Origem da limitação de viagem no sábado',
      },
    ],
    events: [
      {
        id: 'ascension',
        name: 'Ascensão de Jesus',
        description: 'Após a ascensão, os discípulos voltaram do Monte das Oliveiras, a uma jornada de sábado de Jerusalém',
      },
    ],
    notes: 'A jornada de um sábado era a distância máxima que um judeu podia andar no sábado sem violar a lei. Equivale a 2.000 côvados (~889m).',
    confidence: 'medium',
  },
];

// ========================================
// UNIDADES DE VOLUME
// ========================================
export const volumeUnits: BiblicalUnit[] = [
  {
    id: 'omer',
    type: 'volume',
    names: {
      pt: 'Ômer',
      he: 'עֹמֶר (omer)',
    },
    approxMetric: {
      value: 2.2,
      unit: 'litros',
    },
    biblicalReferences: [
      {
        ref: 'Êxodo 16:16',
        text: 'Esta é a palavra que o SENHOR tem mandado: Colhei dele cada um conforme ao que pode comer, um ômer por cabeça.',
        context: 'Quantidade diária de maná por pessoa',
      },
      {
        ref: 'Êxodo 16:18',
        text: 'E, medindo-o com o ômer, não sobejava ao que colhera muito, nem faltava ao que colhera pouco.',
        context: 'Milagre da provisão igual de maná',
      },
      {
        ref: 'Êxodo 16:36',
        text: 'E o ômer é a décima parte de um efa.',
        context: 'Definição do ômer em relação ao efa',
      },
    ],
    events: [
      {
        id: 'manna-desert',
        name: 'Maná no deserto',
        description: 'Cada israelita coletava um ômer de maná por dia durante os 40 anos no deserto',
      },
    ],
    notes: 'O ômer era a medida diária de maná para cada pessoa. É a décima parte de um efa. Não confundir com o "ômer" da oferta das primícias (Lv 23:10-11).',
    confidence: 'high',
  },
  {
    id: 'ephah',
    type: 'volume',
    names: {
      pt: 'Efa',
      he: 'אֵיפָה (ephah)',
    },
    approxMetric: {
      value: 22,
      unit: 'litros',
    },
    biblicalReferences: [
      {
        ref: 'Rute 2:17',
        text: 'Assim respigou no campo até à tarde; e debulhou o que tinha respigado, e foi quase um efa de cevada.',
        context: 'Rute respiga um efa de cevada',
      },
      {
        ref: 'Levítico 19:36',
        text: 'Balanças justas, pesos justos, efa justo, e justo him tereis.',
        context: 'Mandamento de usar medidas justas',
      },
      {
        ref: 'Ezequiel 45:10-11',
        text: 'Balanças justas, e efa justo, e bato justo tereis. O efa e o bato serão de uma mesma medida.',
        context: 'Padronização de medidas no Templo futuro',
      },
      {
        ref: 'Zacarias 5:6-10',
        text: 'E eu disse: Que é isto? E ele disse: Isto é um efa que sai.',
        context: 'Visão do efa com a mulher (iniquidade)',
      },
    ],
    events: [
      {
        id: 'ruth-gleaning',
        name: 'Rute respiga nos campos',
        description: 'Rute respigou quase um efa de cevada em um dia de trabalho',
      },
      {
        id: 'temple-offerings',
        name: 'Ofertas no Templo',
        description: 'O efa era usado para medir ofertas de cereais',
      },
    ],
    notes: 'O efa era a principal medida de volume para secos (grãos). Equivale a 10 ômeres ou aproximadamente 22 litros. O bato era seu equivalente para líquidos.',
    confidence: 'high',
    comparisons: [
      {
        description: 'Equivale a',
        value: 10,
        unit: 'ômeres',
      },
    ],
  },
  {
    id: 'bath',
    type: 'volume',
    names: {
      pt: 'Bato',
      he: 'בַּת (bath)',
    },
    approxMetric: {
      value: 22,
      unit: 'litros',
    },
    biblicalReferences: [
      {
        ref: '1 Reis 7:26',
        text: 'E a sua grossura era de um palmo, e a sua borda era como a de um copo, como flor de lírio; cabiam nele dois mil batos.',
        context: 'Capacidade do Mar de Bronze',
      },
      {
        ref: '1 Reis 7:38',
        text: 'Fez também dez pias de bronze; cada pia continha quarenta batos.',
        context: 'Capacidade das pias do Templo',
      },
      {
        ref: 'Ezequiel 45:14',
        text: 'E a ordenança do azeite, por bato de azeite, será a décima parte de um bato de cada coro.',
        context: 'Ofertas de azeite no Templo futuro',
      },
    ],
    events: [
      {
        id: 'bronze-sea',
        name: 'Mar de Bronze',
        description: 'O Mar de Bronze no Templo de Salomão tinha capacidade de 2.000 batos (~44.000 litros)',
      },
    ],
    notes: 'O bato era a principal medida de volume para líquidos (vinho, azeite). Equivalente ao efa para secos.',
    confidence: 'high',
  },
  {
    id: 'hin',
    type: 'volume',
    names: {
      pt: 'Him',
      he: 'הִין (hin)',
    },
    approxMetric: {
      value: 3.67,
      unit: 'litros',
    },
    biblicalReferences: [
      {
        ref: 'Êxodo 29:40',
        text: 'E com um cordeiro a décima parte de um efa de flor de farinha, misturada com a quarta parte de um him de azeite batido.',
        context: 'Oferta diária com azeite',
      },
      {
        ref: 'Êxodo 30:24',
        text: 'E de cássia quinhentos siclos, conforme o siclo do santuário; e de azeite de oliveiras um him.',
        context: 'Receita do óleo da unção',
      },
      {
        ref: 'Levítico 19:36',
        text: 'Balanças justas, pesos justos, efa justo, e justo him tereis.',
        context: 'Mandamento de medidas justas',
      },
      {
        ref: 'Números 15:4-10',
        text: 'A quarta parte de um him de vinho para libação.',
        context: 'Ofertas de libação',
      },
    ],
    events: [
      {
        id: 'anointing-oil',
        name: 'Óleo da unção sagrada',
        description: 'A receita do óleo sagrado usava 1 him de azeite de oliveira',
      },
      {
        id: 'daily-offerings',
        name: 'Ofertas diárias',
        description: 'As libações diárias usavam frações de him',
      },
    ],
    notes: 'O him era usado principalmente para medir azeite e vinho nas ofertas. Equivale a 1/6 do bato.',
    confidence: 'high',
  },
  {
    id: 'log',
    type: 'volume',
    names: {
      pt: 'Logue',
      he: 'לֹג (log)',
    },
    approxMetric: {
      value: 0.31,
      unit: 'litros',
    },
    biblicalReferences: [
      {
        ref: 'Levítico 14:10',
        text: 'E ao oitavo dia tomará dois cordeiros sem defeito, e uma cordeira sem defeito, de um ano, e três dízimas de flor de farinha para oferta de manjares, misturada com azeite, e um logue de azeite.',
        context: 'Purificação do leproso',
      },
      {
        ref: 'Levítico 14:12',
        text: 'E o sacerdote tomará um dos cordeiros, e o oferecerá por expiação da culpa com o logue de azeite.',
        context: 'Oferta pela culpa do leproso',
      },
    ],
    events: [
      {
        id: 'leper-cleansing',
        name: 'Purificação do leproso',
        description: 'O ritual de purificação do leproso incluía 1 logue de azeite',
      },
    ],
    notes: 'O logue era a menor medida de volume para líquidos. Equivale a 1/12 do him.',
    confidence: 'high',
  },
  {
    id: 'cor',
    type: 'volume',
    names: {
      pt: 'Coro (Homer)',
      he: 'כֹּר (kor) / חֹמֶר (homer)',
    },
    approxMetric: {
      value: 220,
      unit: 'litros',
    },
    biblicalReferences: [
      {
        ref: '1 Reis 4:22',
        text: 'E era o mantimento de Salomão, cada dia, trinta coros de flor de farinha, e sessenta coros de farinha.',
        context: 'Provisão diária da corte de Salomão',
      },
      {
        ref: 'Ezequiel 45:14',
        text: 'A décima parte de um bato de cada coro.',
        context: 'Ofertas no Templo futuro',
      },
      {
        ref: 'Oseias 3:2',
        text: 'Comprei-a, pois, para mim por quinze peças de prata, e um ômer e meio de cevada.',
        context: 'Oseias compra Gômer',
      },
    ],
    events: [
      {
        id: 'solomons-provision',
        name: 'Provisão de Salomão',
        description: 'A corte de Salomão consumia 90 coros de farinha por dia (~19.800 litros)',
      },
    ],
    notes: 'O coro (ou homer) era a maior medida de volume, equivalente a 10 efas ou 10 batos (~220 litros). Era a carga de um jumento.',
    confidence: 'high',
  },
];

// ========================================
// UNIDADES DE PESO
// ========================================
export const weightUnits: BiblicalUnit[] = [
  {
    id: 'shekel',
    type: 'weight',
    names: {
      pt: 'Siclo',
      he: 'שֶׁקֶל (shekel)',
    },
    approxMetric: {
      value: 11.4,
      unit: 'g',
    },
    variants: [
      {
        name: 'Siclo comum',
        value: 11.4,
        unit: 'g',
        notes: 'Peso padrão para transações comerciais',
      },
      {
        name: 'Siclo do santuário',
        value: 11.4,
        unit: 'g',
        notes: 'Padrão oficial usado no Templo',
      },
      {
        name: 'Siclo real',
        value: 12.5,
        unit: 'g',
        notes: 'Peso maior usado em transações reais',
      },
    ],
    biblicalReferences: [
      {
        ref: 'Êxodo 30:13',
        text: 'Isto dará todo aquele que passar ao arrolamento: a metade de um siclo, segundo o siclo do santuário.',
        context: 'Imposto do Templo - meio siclo',
      },
      {
        ref: 'Gênesis 23:15-16',
        text: 'A terra vale quatrocentos siclos de prata... E Abraão pesou a Efrom a prata.',
        context: 'Abraão compra a caverna de Macpela',
      },
      {
        ref: '1 Samuel 17:5',
        text: 'E trazia na cabeça um capacete de bronze, e vestia uma couraça de escamas; e era o peso da couraça de cinco mil siclos de bronze.',
        context: 'Peso da armadura de Golias (~57kg)',
      },
      {
        ref: '2 Samuel 14:26',
        text: 'E quando tosquiava a sua cabeça (pois no fim de cada ano a tosquiava, porquanto muito lhe pesava), pesava o cabelo da sua cabeça duzentos siclos.',
        context: 'Peso do cabelo de Absalão (~2,3kg)',
      },
      {
        ref: 'Levítico 27:25',
        text: 'E toda a tua avaliação será conforme ao siclo do santuário; o siclo será de vinte geras.',
        context: 'Definição do siclo do santuário',
      },
    ],
    events: [
      {
        id: 'temple-tax',
        name: 'Imposto do Templo',
        description: 'Todo israelita maior de 20 anos pagava meio siclo anualmente para o Templo',
      },
      {
        id: 'abraham-machpelah',
        name: 'Compra de Macpela',
        description: 'Abraão pagou 400 siclos de prata pela caverna de Macpela',
      },
      {
        id: 'goliath-armor',
        name: 'Armadura de Golias',
        description: 'A couraça de Golias pesava 5.000 siclos de bronze (~57kg)',
      },
    ],
    notes: 'O siclo era a unidade básica de peso, equivalente a 20 geras. O "siclo do santuário" era o padrão oficial. 1 siclo = ~11,4g.',
    confidence: 'high',
    comparisons: [
      {
        description: 'Equivale a',
        value: 20,
        unit: 'geras',
      },
    ],
  },
  {
    id: 'gerah',
    type: 'weight',
    names: {
      pt: 'Gera',
      he: 'גֵּרָה (gerah)',
    },
    approxMetric: {
      value: 0.57,
      unit: 'g',
    },
    biblicalReferences: [
      {
        ref: 'Êxodo 30:13',
        text: 'O siclo é de vinte geras.',
        context: 'Definição da gera',
      },
      {
        ref: 'Levítico 27:25',
        text: 'O siclo será de vinte geras.',
        context: 'Confirmação da definição',
      },
      {
        ref: 'Ezequiel 45:12',
        text: 'E o siclo será de vinte geras.',
        context: 'Padrão no Templo futuro',
      },
    ],
    events: [],
    notes: 'A gera era a menor unidade de peso, equivalente a 1/20 do siclo.',
    confidence: 'high',
  },
  {
    id: 'mina',
    type: 'weight',
    names: {
      pt: 'Mina',
      he: 'מָנֶה (maneh)',
    },
    approxMetric: {
      value: 570,
      unit: 'g',
    },
    biblicalReferences: [
      {
        ref: 'Ezequiel 45:12',
        text: 'E a mina será de vinte siclos, de vinte e cinco siclos e de quinze siclos.',
        context: 'Definição da mina (60 siclos)',
      },
      {
        ref: '1 Reis 10:17',
        text: 'Também fez trezentos escudos de ouro batido; de três minas de ouro entrava em cada escudo.',
        context: 'Escudos de ouro de Salomão',
      },
      {
        ref: 'Esdras 2:69',
        text: 'Conforme as suas posses, deram para o tesouro da obra, sessenta e uma mil dracmas de ouro.',
        context: 'Ofertas para reconstrução do Templo',
      },
    ],
    events: [
      {
        id: 'solomons-shields',
        name: 'Escudos de Salomão',
        description: 'Salomão fez 300 escudos com 3 minas de ouro cada (~1,7kg)',
      },
    ],
    notes: 'A mina equivalia a 50 siclos (sistema babilônico) ou 60 siclos (sistema israelita). Aproximadamente 570g.',
    confidence: 'medium',
  },
  {
    id: 'talent',
    type: 'weight',
    names: {
      pt: 'Talento',
      he: 'כִּכָּר (kikkar)',
      gr: 'τάλαντον (talanton)',
    },
    approxMetric: {
      value: 34.2,
      unit: 'kg',
    },
    biblicalReferences: [
      {
        ref: 'Êxodo 38:24-26',
        text: 'Todo o ouro empregado na obra, em toda a obra do santuário, o ouro da oferta foi vinte e nove talentos.',
        context: 'Ouro usado no Tabernáculo (~992kg)',
      },
      {
        ref: '1 Reis 9:14',
        text: 'E Hirão mandou ao rei cento e vinte talentos de ouro.',
        context: 'Ouro enviado por Hirão (~4.100kg)',
      },
      {
        ref: '1 Reis 10:10',
        text: 'E deu ela ao rei cento e vinte talentos de ouro.',
        context: 'Presente da rainha de Sabá',
      },
      {
        ref: '2 Reis 5:5',
        text: 'E levou consigo dez talentos de prata, e seis mil peças de ouro.',
        context: 'Presente de Naamã para Eliseu',
      },
      {
        ref: 'Mateus 18:24',
        text: 'E, começando a fazer contas, foi-lhe apresentado um que lhe devia dez mil talentos.',
        context: 'Parábola do servo impiedoso',
      },
      {
        ref: 'Mateus 25:14-30',
        text: 'E a um deu cinco talentos, e a outro dois, e a outro um.',
        context: 'Parábola dos talentos',
      },
    ],
    events: [
      {
        id: 'tabernacle-gold',
        name: 'Ouro do Tabernáculo',
        description: 'O Tabernáculo usou 29 talentos de ouro (~992kg)',
      },
      {
        id: 'parable-talents',
        name: 'Parábola dos talentos',
        description: 'Jesus usa talentos para ensinar sobre mordomia',
      },
      {
        id: 'naaman-gift',
        name: 'Presente de Naamã',
        description: 'Naamã levou 10 talentos de prata (~342kg) para Eliseu',
      },
    ],
    notes: 'O talento era a maior unidade de peso, equivalente a 60 minas ou 3.000 siclos. Um talento de ouro valia uma fortuna imensa.',
    confidence: 'high',
    comparisons: [
      {
        description: 'Equivale a',
        value: 60,
        unit: 'minas',
      },
      {
        description: 'Equivale a',
        value: 3000,
        unit: 'siclos',
      },
    ],
  },
];

// ========================================
// UNIDADES MONETÁRIAS
// ========================================
export const moneyUnits: BiblicalUnit[] = [
  {
    id: 'denarius',
    type: 'money',
    names: {
      pt: 'Denário',
      gr: 'δηνάριον (denarion)',
    },
    approxMetric: {
      value: 1,
      unit: 'dia de trabalho',
    },
    biblicalReferences: [
      {
        ref: 'Mateus 20:2',
        text: 'E, ajustando com os trabalhadores a um denário por dia, mandou-os para a sua vinha.',
        context: 'Salário diário de um trabalhador',
      },
      {
        ref: 'Mateus 22:19-21',
        text: 'Mostrai-me a moeda do tributo. E eles lhe apresentaram um denário. E ele disse-lhes: De quem é esta efígie e esta inscrição?',
        context: 'Jesus e o tributo a César',
      },
      {
        ref: 'Marcos 6:37',
        text: 'Iremos nós comprar duzentos denários de pão para lhes dar de comer?',
        context: 'Alimentação dos 5.000 (~200 dias de trabalho)',
      },
      {
        ref: 'Lucas 7:41',
        text: 'Um certo credor tinha dois devedores; um devia-lhe quinhentos denários, e outro cinquenta.',
        context: 'Parábola dos dois devedores',
      },
      {
        ref: 'João 12:5',
        text: 'Por que não se vendeu este unguento por trezentos denários e não se deu aos pobres?',
        context: 'Valor do perfume de Maria (~1 ano de salário)',
      },
      {
        ref: 'Apocalipse 6:6',
        text: 'Uma medida de trigo por um denário, e três medidas de cevada por um denário.',
        context: 'Preços na escassez apocalíptica',
      },
    ],
    events: [
      {
        id: 'workers-vineyard',
        name: 'Parábola dos trabalhadores',
        description: 'Jesus usa o denário como salário diário padrão',
      },
      {
        id: 'tribute-caesar',
        name: 'Tributo a César',
        description: 'Jesus pede um denário para ensinar sobre dar a César o que é de César',
      },
      {
        id: 'feeding-5000',
        name: 'Alimentação dos 5.000',
        description: '200 denários não seriam suficientes para alimentar a multidão',
      },
    ],
    notes: 'O denário era uma moeda de prata romana, equivalente ao salário de um dia de trabalho de um trabalhador comum. Era a principal moeda de circulação no tempo de Jesus.',
    confidence: 'high',
    comparisons: [
      {
        description: 'Salário de',
        value: 1,
        unit: 'dia de trabalho',
      },
      {
        description: 'Peso aproximado',
        value: 3.9,
        unit: 'g de prata',
      },
    ],
  },
  {
    id: 'drachma',
    type: 'money',
    names: {
      pt: 'Dracma',
      gr: 'δραχμή (drachme)',
    },
    approxMetric: {
      value: 1,
      unit: 'dia de trabalho',
    },
    biblicalReferences: [
      {
        ref: 'Lucas 15:8-10',
        text: 'Ou qual é a mulher que, tendo dez dracmas, se perder uma dracma, não acende a candeia, e varre a casa, e busca com diligência até a achar?',
        context: 'Parábola da dracma perdida',
      },
    ],
    events: [
      {
        id: 'lost-coin',
        name: 'Parábola da dracma perdida',
        description: 'Uma mulher busca diligentemente uma dracma perdida',
      },
    ],
    notes: 'A dracma era uma moeda grega de prata, aproximadamente equivalente ao denário romano. Representava um dia de trabalho.',
    confidence: 'high',
  },
  {
    id: 'didrachma',
    type: 'money',
    names: {
      pt: 'Didracma (duas dracmas)',
      gr: 'δίδραχμον (didrachmon)',
    },
    approxMetric: {
      value: 2,
      unit: 'dias de trabalho',
    },
    biblicalReferences: [
      {
        ref: 'Mateus 17:24',
        text: 'E, chegando eles a Cafarnaum, aproximaram-se de Pedro os que cobravam as didracmas, e disseram: O vosso mestre não paga as didracmas?',
        context: 'Imposto do Templo',
      },
    ],
    events: [
      {
        id: 'temple-tax-jesus',
        name: 'Jesus paga o imposto do Templo',
        description: 'Pedro encontra um estáter (4 dracmas) na boca de um peixe para pagar o imposto de Jesus e dele',
      },
    ],
    notes: 'A didracma (duas dracmas) era o equivalente ao meio siclo do imposto anual do Templo.',
    confidence: 'high',
  },
  {
    id: 'stater',
    type: 'money',
    names: {
      pt: 'Estáter (tetradracma)',
      gr: 'στατήρ (stater)',
    },
    approxMetric: {
      value: 4,
      unit: 'dias de trabalho',
    },
    biblicalReferences: [
      {
        ref: 'Mateus 17:27',
        text: 'Vai ao mar, lança o anzol, tira o primeiro peixe que subir, e abrindo-lhe a boca, encontrarás um estáter; toma-o, e dá-o por mim e por ti.',
        context: 'Milagre da moeda na boca do peixe',
      },
    ],
    events: [
      {
        id: 'coin-fish-mouth',
        name: 'Moeda na boca do peixe',
        description: 'Jesus instrui Pedro a encontrar um estáter para pagar o imposto do Templo por ambos',
      },
    ],
    notes: 'O estáter (ou tetradracma) valia 4 dracmas, suficiente para pagar o imposto do Templo de duas pessoas.',
    confidence: 'high',
  },
  {
    id: 'silver-shekel',
    type: 'money',
    names: {
      pt: 'Siclo de prata',
      he: 'שֶׁקֶל כֶּסֶף (shekel kesef)',
    },
    approxMetric: {
      value: 4,
      unit: 'dias de trabalho',
    },
    biblicalReferences: [
      {
        ref: 'Mateus 26:15',
        text: 'E disse: Que me quereis dar, e eu vo-lo entregarei? E eles lhe pesaram trinta moedas de prata.',
        context: 'Preço da traição de Judas',
      },
      {
        ref: 'Mateus 27:3-10',
        text: 'Então Judas, o que o traíra, vendo que fora condenado, trouxe, arrependido, as trinta moedas de prata.',
        context: 'Judas devolve as moedas',
      },
      {
        ref: 'Zacarias 11:12-13',
        text: 'E eu lhes disse: Se parece bem aos vossos olhos, dai-me o meu salário; e, se não, deixai-o. E pesaram o meu salário, trinta moedas de prata.',
        context: 'Profecia sobre as 30 moedas',
      },
      {
        ref: 'Êxodo 21:32',
        text: 'Se o boi escornear um servo, ou uma serva, dar-se-á trinta siclos de prata ao senhor deles.',
        context: 'Preço de um escravo',
      },
    ],
    events: [
      {
        id: 'judas-betrayal',
        name: 'Traição de Judas',
        description: 'Judas traiu Jesus por 30 moedas de prata - o preço de um escravo',
      },
    ],
    notes: 'O siclo de prata era usado para transações maiores. 30 siclos era o preço de um escravo segundo a Lei (Êx 21:32), valor pelo qual Judas traiu Jesus.',
    confidence: 'high',
    comparisons: [
      {
        description: '30 siclos = preço de',
        value: 1,
        unit: 'escravo',
      },
    ],
  },
  {
    id: 'talent-money',
    type: 'money',
    names: {
      pt: 'Talento (moeda)',
      gr: 'τάλαντον (talanton)',
    },
    approxMetric: {
      value: 6000,
      unit: 'dias de trabalho',
    },
    biblicalReferences: [
      {
        ref: 'Mateus 18:24',
        text: 'E, começando a fazer contas, foi-lhe apresentado um que lhe devia dez mil talentos.',
        context: 'Dívida impagável (~60 milhões de dias de trabalho)',
      },
      {
        ref: 'Mateus 25:14-30',
        text: 'E a um deu cinco talentos, e a outro dois, e a outro um, a cada um segundo a sua capacidade.',
        context: 'Parábola dos talentos',
      },
    ],
    events: [
      {
        id: 'unforgiving-servant',
        name: 'Servo impiedoso',
        description: '10.000 talentos representam uma dívida impossível de pagar - ilustra a graça de Deus',
      },
      {
        id: 'parable-talents',
        name: 'Parábola dos talentos',
        description: 'Ensino sobre mordomia e responsabilidade',
      },
    ],
    notes: 'Um talento de prata equivalia a 6.000 denários (~16 anos de trabalho). 10.000 talentos seria uma quantia astronômica, impossível de pagar.',
    confidence: 'high',
    comparisons: [
      {
        description: 'Equivale a',
        value: 6000,
        unit: 'denários',
      },
      {
        description: 'Equivale a',
        value: 16,
        unit: 'anos de trabalho',
      },
    ],
  },
  {
    id: 'lepton',
    type: 'money',
    names: {
      pt: 'Lepto (pequena moeda)',
      gr: 'λεπτόν (lepton)',
    },
    approxMetric: {
      value: 0.0078,
      unit: 'dia de trabalho',
    },
    biblicalReferences: [
      {
        ref: 'Marcos 12:42',
        text: 'Vindo, porém, uma pobre viúva, deitou duas pequenas moedas, que valiam um quadrante.',
        context: 'Oferta da viúva pobre',
      },
      {
        ref: 'Lucas 12:59',
        text: 'Digo-te que de maneira nenhuma sairás dali enquanto não pagares até o último lepto.',
        context: 'Ensino sobre reconciliação',
      },
      {
        ref: 'Lucas 21:2',
        text: 'Viu também uma pobre viúva, que lançava ali duas pequenas moedas.',
        context: 'Oferta da viúva pobre',
      },
    ],
    events: [
      {
        id: 'widows-offering',
        name: 'Oferta da viúva',
        description: 'A viúva deu dois leptos - tudo o que tinha - e Jesus a elogiou',
      },
    ],
    notes: 'O lepto era a menor moeda em circulação, valendo 1/128 de um denário. Dois leptos equivaliam a um quadrante romano.',
    confidence: 'high',
  },
];

// ========================================
// EXPORTAÇÕES
// ========================================
export const allUnits = {
  length: lengthUnits,
  volume: volumeUnits,
  weight: weightUnits,
  money: moneyUnits,
};

export const unitCategories = [
  {
    id: 'length',
    name: 'Comprimento e Distância',
    icon: 'Ruler',
    description: 'Côvado, palmo, estádio, milha e outras medidas de comprimento',
  },
  {
    id: 'volume',
    name: 'Volume e Capacidade',
    icon: 'Beaker',
    description: 'Ômer, efa, bato, him e outras medidas de volume',
  },
  {
    id: 'weight',
    name: 'Peso e Carga',
    icon: 'Scale',
    description: 'Siclo, mina, talento e outras medidas de peso',
  },
  {
    id: 'money',
    name: 'Dinheiro e Valor',
    icon: 'Coins',
    description: 'Denário, dracma, siclo de prata e outras moedas',
  },
];

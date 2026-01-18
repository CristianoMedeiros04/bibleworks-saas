// Dados dos Impérios Bíblicos

export interface Imperio {
  id: string;
  nome: string;
  descricao?: string;
}

export interface CategoriaImperio {
  id: string;
  nome: string;
  imperios: Imperio[];
}

export const imperiosBiblicos: CategoriaImperio[] = [
  {
    id: "imperios-principais",
    nome: "Impérios Principais",
    imperios: [
      { id: "imperio-egipcio", nome: "Império Egípcio", descricao: "O Egito foi uma das primeiras grandes civilizações e exerceu domínio sobre Israel durante o período patriarcal e o êxodo." },
      { id: "imperio-assirio", nome: "Império Assírio", descricao: "O Império Assírio conquistou o Reino do Norte (Israel) em 722 a.C. e deportou suas tribos." },
      { id: "imperio-babilonico", nome: "Império Babilônico", descricao: "O Império Babilônico conquistou Judá em 586 a.C. e destruiu o Primeiro Templo de Jerusalém." },
      { id: "imperio-medo-persa", nome: "Império Medo-Persa", descricao: "O Império Persa permitiu o retorno dos judeus do exílio e a reconstrução do Templo." },
      { id: "imperio-greco-macedonio", nome: "Império Grego-Macedônio", descricao: "Alexandre, o Grande, conquistou o Oriente Médio e introduziu a cultura helenística." },
      { id: "imperio-romano", nome: "Império Romano", descricao: "Roma dominou a Judeia durante o tempo de Jesus e destruiu o Segundo Templo em 70 d.C." },
    ]
  },
  {
    id: "estudos-especiais",
    nome: "Estudos Especiais",
    imperios: [
      { id: "imperios-daniel-apocalipse", nome: "Impérios em Daniel e Apocalipse", descricao: "Estudo das profecias de Daniel e Apocalipse sobre os impérios mundiais." },
      { id: "imperio-dominante-historia", nome: "Império Dominante x História Bíblica", descricao: "Correlação entre os impérios dominantes e os eventos da história bíblica." },
    ]
  }
];

export const getTotalImperios = (): number => {
  return imperiosBiblicos.reduce((total, categoria) => total + categoria.imperios.length, 0);
};

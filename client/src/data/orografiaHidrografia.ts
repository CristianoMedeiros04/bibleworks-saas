// Dados de Orografia e Hidrografia Bíblica

export interface ElementoGeografico {
  id: string;
  nome: string;
  descricao?: string;
}

export interface CategoriaGeografica {
  id: string;
  nome: string;
  elementos: ElementoGeografico[];
}

export const orografiaHidrografia: CategoriaGeografica[] = [
  {
    id: "montanhas-principais",
    nome: "Montanhas Principais",
    elementos: [
      { id: "monte-sinai", nome: "Monte Sinai (Horebe)" },
      { id: "monte-siao", nome: "Monte Sião" },
      { id: "monte-moria", nome: "Monte Moriá" },
      { id: "monte-oliveiras", nome: "Monte das Oliveiras" },
      { id: "monte-carmelo", nome: "Monte Carmelo" },
      { id: "monte-tabor", nome: "Monte Tabor" },
      { id: "monte-hermon", nome: "Monte Hermom" },
      { id: "monte-nebo", nome: "Monte Nebo" },
      { id: "monte-ebal", nome: "Monte Ebal" },
      { id: "monte-gerizim", nome: "Monte Gerizim" },
      { id: "monte-gilboa", nome: "Monte Gilboa" },
      { id: "monte-ararat", nome: "Monte Ararate" },
    ]
  },
  {
    id: "cadeias-montanhosas",
    nome: "Cadeias Montanhosas",
    elementos: [
      { id: "montes-judeia", nome: "Montes da Judeia" },
      { id: "montes-samaria", nome: "Montes de Samaria" },
      { id: "montes-galileia", nome: "Montes da Galileia" },
      { id: "montes-libano", nome: "Montes do Líbano" },
      { id: "montes-antilibano", nome: "Montes do Antilíbano" },
      { id: "montes-seir", nome: "Montes de Seir (Edom)" },
      { id: "montes-moabe", nome: "Montes de Moabe" },
      { id: "montes-gileade", nome: "Montes de Gileade" },
    ]
  },
  {
    id: "rios-principais",
    nome: "Rios Principais",
    elementos: [
      { id: "rio-jordao", nome: "Rio Jordão" },
      { id: "rio-nilo", nome: "Rio Nilo" },
      { id: "rio-eufrates", nome: "Rio Eufrates" },
      { id: "rio-tigre", nome: "Rio Tigre" },
      { id: "rio-jaboque", nome: "Rio Jaboque" },
      { id: "rio-arnom", nome: "Rio Arnom" },
      { id: "rio-quisom", nome: "Rio Quisom" },
      { id: "rio-abana", nome: "Rio Abana" },
      { id: "rio-farpar", nome: "Rio Farpar" },
    ]
  },
  {
    id: "ribeiros-torrentes",
    nome: "Ribeiros e Torrentes",
    elementos: [
      { id: "ribeiro-cedrom", nome: "Ribeiro de Cedrom" },
      { id: "ribeiro-querite", nome: "Ribeiro de Querite" },
      { id: "ribeiro-besor", nome: "Ribeiro de Besor" },
      { id: "ribeiro-egito", nome: "Ribeiro do Egito" },
      { id: "torrente-arnon", nome: "Torrente de Arnom" },
      { id: "torrente-zerede", nome: "Torrente de Zerede" },
    ]
  },
  {
    id: "mares-lagos",
    nome: "Mares e Lagos",
    elementos: [
      { id: "mar-mediterraneo", nome: "Mar Mediterrâneo (Grande Mar)" },
      { id: "mar-morto", nome: "Mar Morto (Mar Salgado)" },
      { id: "mar-galileia", nome: "Mar da Galileia (Quinerete)" },
      { id: "mar-vermelho", nome: "Mar Vermelho" },
      { id: "lago-merom", nome: "Lago de Merom (Águas de Merom)" },
    ]
  },
  {
    id: "vales-principais",
    nome: "Vales Principais",
    elementos: [
      { id: "vale-jordao", nome: "Vale do Jordão" },
      { id: "vale-jezreel", nome: "Vale de Jezreel (Esdrelom)" },
      { id: "vale-cedrom", nome: "Vale do Cedrom" },
      { id: "vale-hinom", nome: "Vale de Hinom (Geena)" },
      { id: "vale-ela", nome: "Vale de Elá" },
      { id: "vale-aijalom", nome: "Vale de Aijalom" },
      { id: "vale-escol", nome: "Vale de Escol" },
      { id: "vale-sidim", nome: "Vale de Sidim" },
      { id: "vale-refaim", nome: "Vale de Refaim" },
      { id: "vale-sal", nome: "Vale do Sal" },
      { id: "vale-acor", nome: "Vale de Acor" },
      { id: "vale-baca", nome: "Vale de Baca" },
    ]
  },
  {
    id: "desertos",
    nome: "Desertos e Regiões Áridas",
    elementos: [
      { id: "deserto-sinai", nome: "Deserto do Sinai" },
      { id: "deserto-judeia", nome: "Deserto da Judeia" },
      { id: "deserto-negev", nome: "Deserto do Neguebe" },
      { id: "deserto-sur", nome: "Deserto de Sur" },
      { id: "deserto-paran", nome: "Deserto de Parã" },
      { id: "deserto-zim", nome: "Deserto de Zim" },
      { id: "deserto-arabá", nome: "Arabá" },
      { id: "deserto-maom", nome: "Deserto de Maom" },
      { id: "deserto-zife", nome: "Deserto de Zife" },
    ]
  },
  {
    id: "planicies",
    nome: "Planícies e Regiões Costeiras",
    elementos: [
      { id: "planicie-sarom", nome: "Planície de Sarom" },
      { id: "planicie-filistia", nome: "Planície da Filístia" },
      { id: "planicie-sefelá", nome: "Sefelá (Planície Baixa)" },
      { id: "planicie-aco", nome: "Planície de Aco" },
      { id: "planicie-moabe", nome: "Planícies de Moabe" },
    ]
  },
  {
    id: "fontes-nascentes",
    nome: "Fontes e Nascentes",
    elementos: [
      { id: "fonte-giom", nome: "Fonte de Giom" },
      { id: "fonte-en-rogel", nome: "En-Rogel" },
      { id: "fonte-en-gedi", nome: "En-Gedi" },
      { id: "fonte-harod", nome: "Fonte de Harod" },
      { id: "fonte-bete-semes", nome: "Fonte de Bete-Semes" },
      { id: "nascentes-jordao", nome: "Nascentes do Jordão" },
    ]
  },
  {
    id: "colinas-outeiros",
    nome: "Colinas e Outeiros",
    elementos: [
      { id: "colina-ofel", nome: "Ofel" },
      { id: "colina-golgota", nome: "Gólgota (Calvário)" },
      { id: "colina-gabaom", nome: "Colina de Gabaom" },
      { id: "outeiro-more", nome: "Outeiro de Moré" },
      { id: "outeiro-haquila", nome: "Outeiro de Haquila" },
    ]
  }
];

export const getTotalElementos = (): number => {
  return orografiaHidrografia.reduce((total, categoria) => total + categoria.elementos.length, 0);
};

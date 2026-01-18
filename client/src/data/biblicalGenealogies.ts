// Dados das Genealogias Bíblicas
// Baseado no documento "Genealogias Bíblicas de Gênesis a Apocalipse"

export interface Genealogy {
  id: string;
  title: string;
  reference: string;
  description?: string;
}

export interface BiblicalBook {
  id: string;
  name: string;
  genealogies: Genealogy[];
}

export const biblicalGenealogies: BiblicalBook[] = [
  {
    id: 'genesis',
    name: 'Gênesis',
    genealogies: [
      { id: 'gen-1', title: 'Descendentes de Adão até Noé', reference: 'Gênesis 5:1-32' },
      { id: 'gen-2', title: 'Descendentes de Noé (Tabela das Nações)', reference: 'Gênesis 10:1-32' },
      { id: 'gen-3', title: 'Descendentes de Sem até Abraão', reference: 'Gênesis 11:10-26' },
      { id: 'gen-4', title: 'Descendentes de Terá', reference: 'Gênesis 11:27-32' },
      { id: 'gen-5', title: 'Descendentes de Ismael', reference: 'Gênesis 25:12-18' },
      { id: 'gen-6', title: 'Descendentes de Isaque (Esaú e Jacó)', reference: 'Gênesis 25:19-26' },
      { id: 'gen-7', title: 'Descendentes de Esaú (Edomitas)', reference: 'Gênesis 36:1-43' },
      { id: 'gen-8', title: 'Descendentes de Jacó (12 Tribos de Israel)', reference: 'Gênesis 35:22-26' },
      { id: 'gen-9', title: 'Descendentes de Judá', reference: 'Gênesis 38:1-30' },
      { id: 'gen-10', title: 'Descendentes de José', reference: 'Gênesis 46:20' },
      { id: 'gen-11', title: 'Família de Jacó que foi ao Egito', reference: 'Gênesis 46:8-27' },
    ],
  },
  {
    id: 'exodo',
    name: 'Êxodo',
    genealogies: [
      { id: 'exo-1', title: 'Genealogia de Moisés e Arão', reference: 'Êxodo 6:14-27' },
      { id: 'exo-2', title: 'Líderes das tribos de Israel', reference: 'Êxodo 1:1-5' },
    ],
  },
  {
    id: 'numeros',
    name: 'Números',
    genealogies: [
      { id: 'num-1', title: 'Censo das tribos de Israel', reference: 'Números 1:5-16' },
      { id: 'num-2', title: 'Líderes das tribos para espiar Canaã', reference: 'Números 13:4-15' },
      { id: 'num-3', title: 'Descendentes de Levi', reference: 'Números 3:17-39' },
      { id: 'num-4', title: 'Famílias de Coate', reference: 'Números 4:34-37' },
      { id: 'num-5', title: 'Segundo censo de Israel', reference: 'Números 26:1-51' },
      { id: 'num-6', title: 'Filhas de Zelofeade', reference: 'Números 27:1-11' },
    ],
  },
  {
    id: 'josue',
    name: 'Josué',
    genealogies: [
      { id: 'jos-1', title: 'Divisão da terra entre as tribos', reference: 'Josué 13-21' },
    ],
  },
  {
    id: 'rute',
    name: 'Rute',
    genealogies: [
      { id: 'rut-1', title: 'Genealogia de Davi (de Perez a Davi)', reference: 'Rute 4:18-22' },
    ],
  },
  {
    id: '1samuel',
    name: '1 Samuel',
    genealogies: [
      { id: '1sam-1', title: 'Genealogia de Samuel', reference: '1 Samuel 1:1' },
      { id: '1sam-2', title: 'Família de Saul', reference: '1 Samuel 9:1-2' },
    ],
  },
  {
    id: '2samuel',
    name: '2 Samuel',
    genealogies: [
      { id: '2sam-1', title: 'Filhos de Davi nascidos em Hebrom', reference: '2 Samuel 3:2-5' },
      { id: '2sam-2', title: 'Filhos de Davi nascidos em Jerusalém', reference: '2 Samuel 5:13-16' },
      { id: '2sam-3', title: 'Valentes de Davi', reference: '2 Samuel 23:8-39' },
    ],
  },
  {
    id: '1reis',
    name: '1 Reis',
    genealogies: [
      { id: '1rei-1', title: 'Oficiais de Salomão', reference: '1 Reis 4:1-19' },
    ],
  },
  {
    id: '1cronicas',
    name: '1 Crônicas',
    genealogies: [
      { id: '1cro-1', title: 'De Adão a Abraão', reference: '1 Crônicas 1:1-27' },
      { id: '1cro-2', title: 'Descendentes de Abraão', reference: '1 Crônicas 1:28-34' },
      { id: '1cro-3', title: 'Descendentes de Esaú', reference: '1 Crônicas 1:35-54' },
      { id: '1cro-4', title: 'Filhos de Israel (Jacó)', reference: '1 Crônicas 2:1-2' },
      { id: '1cro-5', title: 'Descendentes de Judá', reference: '1 Crônicas 2:3-55' },
      { id: '1cro-6', title: 'Filhos de Davi', reference: '1 Crônicas 3:1-9' },
      { id: '1cro-7', title: 'Reis de Judá (descendentes de Salomão)', reference: '1 Crônicas 3:10-24' },
      { id: '1cro-8', title: 'Descendentes de Judá (continuação)', reference: '1 Crônicas 4:1-23' },
      { id: '1cro-9', title: 'Descendentes de Simeão', reference: '1 Crônicas 4:24-43' },
      { id: '1cro-10', title: 'Descendentes de Rúben', reference: '1 Crônicas 5:1-10' },
      { id: '1cro-11', title: 'Descendentes de Gade', reference: '1 Crônicas 5:11-17' },
      { id: '1cro-12', title: 'Descendentes de Manassés (meia tribo)', reference: '1 Crônicas 5:23-26' },
      { id: '1cro-13', title: 'Descendentes de Levi', reference: '1 Crônicas 6:1-81' },
      { id: '1cro-14', title: 'Descendentes de Issacar', reference: '1 Crônicas 7:1-5' },
      { id: '1cro-15', title: 'Descendentes de Benjamim', reference: '1 Crônicas 7:6-12' },
      { id: '1cro-16', title: 'Descendentes de Naftali', reference: '1 Crônicas 7:13' },
      { id: '1cro-17', title: 'Descendentes de Manassés', reference: '1 Crônicas 7:14-19' },
      { id: '1cro-18', title: 'Descendentes de Efraim', reference: '1 Crônicas 7:20-29' },
      { id: '1cro-19', title: 'Descendentes de Aser', reference: '1 Crônicas 7:30-40' },
      { id: '1cro-20', title: 'Genealogia de Saul', reference: '1 Crônicas 8:1-40' },
      { id: '1cro-21', title: 'Habitantes de Jerusalém', reference: '1 Crônicas 9:1-34' },
      { id: '1cro-22', title: 'Genealogia de Saul (repetida)', reference: '1 Crônicas 9:35-44' },
      { id: '1cro-23', title: 'Valentes de Davi', reference: '1 Crônicas 11:10-47' },
      { id: '1cro-24', title: 'Guerreiros que se juntaram a Davi', reference: '1 Crônicas 12:1-40' },
      { id: '1cro-25', title: 'Levitas transportadores da Arca', reference: '1 Crônicas 15:4-24' },
      { id: '1cro-26', title: 'Músicos do Templo', reference: '1 Crônicas 16:4-6' },
      { id: '1cro-27', title: 'Filhos de Davi', reference: '1 Crônicas 14:3-7' },
      { id: '1cro-28', title: 'Divisões dos levitas', reference: '1 Crônicas 23:6-23' },
      { id: '1cro-29', title: 'Divisões dos sacerdotes', reference: '1 Crônicas 24:1-19' },
      { id: '1cro-30', title: 'Divisões dos levitas (continuação)', reference: '1 Crônicas 24:20-31' },
      { id: '1cro-31', title: 'Músicos do Templo (divisões)', reference: '1 Crônicas 25:1-31' },
      { id: '1cro-32', title: 'Porteiros do Templo', reference: '1 Crônicas 26:1-19' },
      { id: '1cro-33', title: 'Tesoureiros e oficiais', reference: '1 Crônicas 26:20-32' },
      { id: '1cro-34', title: 'Líderes das tribos', reference: '1 Crônicas 27:16-22' },
      { id: '1cro-35', title: 'Oficiais de Davi', reference: '1 Crônicas 27:25-34' },
      { id: '1cro-36', title: 'Comandantes das divisões', reference: '1 Crônicas 27:1-15' },
      { id: '1cro-37', title: 'Descendentes de Arão', reference: '1 Crônicas 6:49-53' },
      { id: '1cro-38', title: 'Cidades dos levitas', reference: '1 Crônicas 6:54-81' },
      { id: '1cro-39', title: 'Descendentes de Benjamim (detalhado)', reference: '1 Crônicas 8:1-40' },
      { id: '1cro-40', title: 'Sacerdotes e levitas retornados', reference: '1 Crônicas 9:10-13' },
      { id: '1cro-41', title: 'Porteiros retornados', reference: '1 Crônicas 9:17-27' },
      { id: '1cro-42', title: 'Levitas músicos', reference: '1 Crônicas 9:33-34' },
      { id: '1cro-43', title: 'Genealogia de Esdras', reference: '1 Crônicas 6:3-14' },
      { id: '1cro-44', title: 'Sumo sacerdotes de Arão a Azarias', reference: '1 Crônicas 6:4-10' },
      { id: '1cro-45', title: 'Descendentes de Coate', reference: '1 Crônicas 6:22-28' },
      { id: '1cro-46', title: 'Descendentes de Merari', reference: '1 Crônicas 6:29-30' },
      { id: '1cro-47', title: 'Descendentes de Gérson', reference: '1 Crônicas 6:17, 20-21' },
      { id: '1cro-48', title: 'Cantores do Templo', reference: '1 Crônicas 6:31-48' },
      { id: '1cro-49', title: 'Descendentes de Calebe', reference: '1 Crônicas 2:18-20, 42-55' },
      { id: '1cro-50', title: 'Descendentes de Jerameel', reference: '1 Crônicas 2:25-41' },
    ],
  },
  {
    id: '2cronicas',
    name: '2 Crônicas',
    genealogies: [
      { id: '2cro-1', title: 'Reis de Judá', reference: '2 Crônicas 10-36' },
    ],
  },
  {
    id: 'esdras',
    name: 'Esdras',
    genealogies: [
      { id: 'esd-1', title: 'Lista dos que retornaram com Zorobabel', reference: 'Esdras 2:1-70' },
      { id: 'esd-2', title: 'Genealogia de Esdras', reference: 'Esdras 7:1-5' },
      { id: 'esd-3', title: 'Lista dos que retornaram com Esdras', reference: 'Esdras 8:1-14' },
      { id: 'esd-4', title: 'Levitas recrutados por Esdras', reference: 'Esdras 8:15-20' },
      { id: 'esd-5', title: 'Homens que se casaram com estrangeiras', reference: 'Esdras 10:18-44' },
    ],
  },
  {
    id: 'neemias',
    name: 'Neemias',
    genealogies: [
      { id: 'nee-1', title: 'Lista dos que retornaram (repetição)', reference: 'Neemias 7:6-73' },
      { id: 'nee-2', title: 'Sacerdotes e levitas que selaram o pacto', reference: 'Neemias 10:1-27' },
      { id: 'nee-3', title: 'Habitantes de Jerusalém', reference: 'Neemias 11:1-36' },
      { id: 'nee-4', title: 'Sacerdotes e levitas do tempo de Zorobabel', reference: 'Neemias 12:1-26' },
    ],
  },
  {
    id: 'mateus',
    name: 'Mateus',
    genealogies: [
      { id: 'mat-1', title: 'Genealogia de Jesus Cristo (de Abraão a José)', reference: 'Mateus 1:1-17' },
    ],
  },
  {
    id: 'lucas',
    name: 'Lucas',
    genealogies: [
      { id: 'luc-1', title: 'Genealogia de Jesus Cristo (de José a Adão)', reference: 'Lucas 3:23-38' },
    ],
  },
];

// Função para buscar genealogias por termo
export function searchGenealogies(term: string): { book: BiblicalBook; genealogy: Genealogy }[] {
  const results: { book: BiblicalBook; genealogy: Genealogy }[] = [];
  const lowerTerm = term.toLowerCase();
  
  biblicalGenealogies.forEach(book => {
    book.genealogies.forEach(genealogy => {
      if (
        genealogy.title.toLowerCase().includes(lowerTerm) ||
        genealogy.reference.toLowerCase().includes(lowerTerm) ||
        book.name.toLowerCase().includes(lowerTerm)
      ) {
        results.push({ book, genealogy });
      }
    });
  });
  
  return results;
}

// Contagem total de genealogias
export const totalGenealogies = biblicalGenealogies.reduce(
  (acc, book) => acc + book.genealogies.length,
  0
);

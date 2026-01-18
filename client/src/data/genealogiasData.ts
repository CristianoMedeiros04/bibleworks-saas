// Dados consolidados das genealogias bíblicas
// Importados dos arquivos JSON

import genesis1 from './genealogias/genesis_parte1.json';
import genesis2 from './genealogias/genesis_parte2.json';
import genesis3 from './genealogias/genesis_parte3.json';
import genesis4 from './genealogias/genesis_parte4.json';
import genesis5 from './genealogias/genesis_parte5.json';
import genesis6 from './genealogias/genesis_parte6.json';
import genesis7 from './genealogias/genesis_parte7.json';
import exodo from './genealogias/exodo.json';
import numeros1 from './genealogias/numeros_parte1.json';
import numeros2 from './genealogias/numeros_parte2.json';
import numeros3 from './genealogias/numeros_parte3.json';
import josue from './genealogias/josue.json';
import rute from './genealogias/rute.json';
import samuel1 from './genealogias/1samuel.json';
import samuel2 from './genealogias/2samuel.json';
import reis1 from './genealogias/1reis.json';
import cronicas1_1 from './genealogias/1cronicas_cap1.json';
import cronicas1_2 from './genealogias/1cronicas_cap2.json';
import cronicas1_3 from './genealogias/1cronicas_cap3.json';
import cronicas1_4 from './genealogias/1cronicas_cap4-5.json';
import cronicas1_6 from './genealogias/1cronicas_cap6.json';
import cronicas1_7 from './genealogias/1cronicas_cap7-9.json';
import cronicas2 from './genealogias/2cronicas.json';
import esdras from './genealogias/esdras.json';
import neemias from './genealogias/neemias.json';
import mateus from './genealogias/mateus.json';

// Tipos para as genealogias
export interface Pessoa {
  nome: string;
  sexo?: 'M' | 'F';
  esposa?: string;
  esposas?: (string | { nome: string; pai?: string; mae?: string; nota?: string })[];
  mae?: string;
  pai?: string;
  nota?: string;
  titulo?: string;
  idade_ao_gerar?: number;
  anos_apos_gerar?: number;
  idade_total?: number;
  filhos?: Pessoa[];
  [key: string]: unknown; // Para campos adicionais
}

export interface Genealogia {
  id: string;
  titulo: string;
  referencia: string;
  tipo: string;
  perspectiva?: string;
  nota?: string;
  contexto?: string | Record<string, unknown>;
  arvore?: Pessoa;
  arvore_ascendente?: Pessoa[];
  arvore_descendente?: Pessoa;
  [key: string]: unknown; // Para campos adicionais
}

export interface LivroGenealogias {
  livro: string;
  genealogias: Genealogia[];
}

// Consolidar todos os dados
export const genealogiasData: LivroGenealogias[] = [
  // Gênesis
  genesis1 as LivroGenealogias,
  genesis2 as LivroGenealogias,
  genesis3 as LivroGenealogias,
  genesis4 as LivroGenealogias,
  genesis5 as LivroGenealogias,
  genesis6 as LivroGenealogias,
  genesis7 as LivroGenealogias,
  // Êxodo
  exodo as LivroGenealogias,
  // Números
  numeros1 as LivroGenealogias,
  numeros2 as LivroGenealogias,
  numeros3 as LivroGenealogias,
  // Josué
  josue as LivroGenealogias,
  // Rute
  rute as LivroGenealogias,
  // 1 Samuel
  samuel1 as LivroGenealogias,
  // 2 Samuel
  samuel2 as LivroGenealogias,
  // 1 Reis
  reis1 as LivroGenealogias,
  // 1 Crônicas
  cronicas1_1 as LivroGenealogias,
  cronicas1_2 as LivroGenealogias,
  cronicas1_3 as LivroGenealogias,
  cronicas1_4 as LivroGenealogias,
  cronicas1_6 as LivroGenealogias,
  cronicas1_7 as LivroGenealogias,
  // 2 Crônicas
  cronicas2 as LivroGenealogias,
  // Esdras
  esdras as LivroGenealogias,
  // Neemias
  neemias as LivroGenealogias,
  // Mateus
  mateus as LivroGenealogias,
];

// Função para obter todas as genealogias agrupadas por livro
export function getGenealogiasPorLivro(): Map<string, Genealogia[]> {
  const porLivro = new Map<string, Genealogia[]>();
  
  genealogiasData.forEach(livro => {
    const existing = porLivro.get(livro.livro) || [];
    porLivro.set(livro.livro, [...existing, ...livro.genealogias]);
  });
  
  return porLivro;
}

// Função para obter uma genealogia específica por ID
export function getGenealogiaById(id: string): Genealogia | undefined {
  for (const livro of genealogiasData) {
    const found = livro.genealogias.find(g => g.id === id);
    if (found) return found;
  }
  return undefined;
}

// Lista de livros na ordem bíblica
export const livrosOrdem = [
  'Gênesis',
  'Êxodo',
  'Números',
  'Josué',
  'Rute',
  '1 Samuel',
  '2 Samuel',
  '1 Reis',
  '1 Crônicas',
  '2 Crônicas',
  'Esdras',
  'Neemias',
  'Mateus',
  'Lucas',
];

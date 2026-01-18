/**
 * Tipos para a estrutura de outlines bíblicos
 */

export interface VerseReference {
  chapter: number;
  verse: number;
}

export interface ReferenceRange {
  start: VerseReference;
  end: VerseReference;
}

export interface OutlineSection {
  title: string;
  reference: ReferenceRange | null;
  subsections: OutlineSection[];
}

export interface BookOutline {
  name: string;
  sections: OutlineSection[];
}

export interface BibleOutlines {
  [bookName: string]: BookOutline;
}

/**
 * Resultado da busca de posição estrutural
 */
export interface StructuralPosition {
  book: string;
  chapter: number;
  verse: number;
  /** Caminho completo na hierarquia: [seção, subseção, perícope, ...] */
  path: OutlineSection[];
  /** Seção principal que contém o versículo */
  mainSection: OutlineSection | null;
  /** Menor unidade estrutural que contém o versículo */
  smallestUnit: OutlineSection | null;
}

/**
 * Verifica se um versículo está dentro de um intervalo de referência
 */
export function isVerseInRange(
  chapter: number,
  verse: number,
  range: ReferenceRange | null
): boolean {
  if (!range) return false;
  
  const { start, end } = range;
  
  // Converter para número absoluto para comparação
  const verseNum = chapter * 1000 + verse;
  const startNum = start.chapter * 1000 + start.verse;
  const endNum = end.chapter * 1000 + end.verse;
  
  return verseNum >= startNum && verseNum <= endNum;
}

/**
 * Encontra a posição estrutural de um versículo no outline
 */
export function findStructuralPosition(
  bookName: string,
  chapter: number,
  verse: number,
  outlines: BibleOutlines
): StructuralPosition | null {
  const bookOutline = outlines[bookName];
  if (!bookOutline) return null;
  
  const path: OutlineSection[] = [];
  let mainSection: OutlineSection | null = null;
  let smallestUnit: OutlineSection | null = null;
  
  function searchSection(section: OutlineSection, depth: number): boolean {
    if (isVerseInRange(chapter, verse, section.reference)) {
      path.push(section);
      
      if (depth === 0) {
        mainSection = section;
      }
      
      smallestUnit = section;
      
      // Continuar buscando em subseções para encontrar a menor unidade
      for (const subsection of section.subsections) {
        if (searchSection(subsection, depth + 1)) {
          return true;
        }
      }
      
      return true;
    }
    return false;
  }
  
  // Buscar em todas as seções principais
  for (const section of bookOutline.sections) {
    if (searchSection(section, 0)) {
      break;
    }
  }
  
  return {
    book: bookName,
    chapter,
    verse,
    path,
    mainSection,
    smallestUnit
  };
}

/**
 * Formata uma referência para exibição
 */
export function formatReference(range: ReferenceRange | null): string {
  if (!range) return '';
  
  const { start, end } = range;
  
  if (start.chapter === end.chapter) {
    if (start.verse === end.verse) {
      return `${start.chapter}:${start.verse}`;
    }
    return `${start.chapter}:${start.verse}-${end.verse}`;
  }
  
  return `${start.chapter}:${start.verse}–${end.chapter}:${end.verse}`;
}

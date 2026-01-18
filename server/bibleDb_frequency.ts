import { getBibleDb } from "./bibleDb";

export type FrequencyScope = "version" | "testament" | "book" | "chapter" | "verse" | "pericope";

export interface FrequencyResult {
  reference: string;
  bookCode: string;
  chapter: number;
  verse: number;
  text: string;
  versionCode: string;
}

export interface FrequencyStats {
  word: string;
  scope: FrequencyScope;
  scopeLabel: string;
  totalHits: number;
  versesWithHits: number;
  totalVerses: number;
  results: FrequencyResult[];
}

/**
 * Busca frequência de uma palavra em um escopo específico
 */
export function searchWordFrequency(
  word: string,
  versionCode: string,
  scope: FrequencyScope,
  bookCode?: string,
  chapter?: number,
  verse?: number
): FrequencyStats {
  const db = getBibleDb();
  
  // Normalizar palavra para busca (case-insensitive, sem acentos)
  const normalizedWord = word.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  
  let query = "";
  let params: any[] = [];
  let scopeLabel = "";
  let totalVersesQuery = "";
  let totalVersesParams: any[] = [];
  
  // Obter version_id
  const versionRow = db.prepare(`SELECT version_id FROM text_versions WHERE version_code = ?`).get(versionCode) as { version_id: number } | undefined;
  if (!versionRow) {
    return {
      word,
      scope,
      scopeLabel: "Versão não encontrada",
      totalHits: 0,
      versesWithHits: 0,
      totalVerses: 0,
      results: [],
    };
  }
  const versionId = versionRow.version_id;
  
  switch (scope) {
    case "version":
      scopeLabel = versionCode;
      query = `
        SELECT DISTINCT
          b.book_code as bookCode,
          c.chapter_number as chapter,
          v.verse_number as verse,
          vv.verse_text as text
        FROM version_verses vv
        JOIN verses v ON vv.verse_id = v.verse_id
        JOIN chapters c ON v.chapter_id = c.chapter_id
        JOIN books b ON c.book_id = b.book_id
        WHERE vv.version_id = ?
          AND LOWER(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(vv.verse_text, 'á', 'a'), 'é', 'e'), 'í', 'i'), 'ó', 'o'), 'ú', 'u')) LIKE ?
        ORDER BY b.book_order, c.chapter_number, v.verse_number
      `;
      params = [versionId, `%${normalizedWord}%`];
      
      totalVersesQuery = `
        SELECT COUNT(DISTINCT v.verse_id) as total
        FROM version_verses vv
        JOIN verses v ON vv.verse_id = v.verse_id
        WHERE vv.version_id = ?
      `;
      totalVersesParams = [versionId];
      break;
      
    case "testament":
      const testament = getTestamentFromBook(bookCode || "");
      scopeLabel = testament === 2 ? "Antigo Testamento" : "Novo Testamento";
      
      query = `
        SELECT DISTINCT
          b.book_code as bookCode,
          c.chapter_number as chapter,
          v.verse_number as verse,
          vv.verse_text as text
        FROM version_verses vv
        JOIN verses v ON vv.verse_id = v.verse_id
        JOIN chapters c ON v.chapter_id = c.chapter_id
        JOIN books b ON c.book_id = b.book_id
        WHERE vv.version_id = ?
          AND b.testament_id = ?
          AND LOWER(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(vv.verse_text, 'á', 'a'), 'é', 'e'), 'í', 'i'), 'ó', 'o'), 'ú', 'u')) LIKE ?
        ORDER BY b.book_order, c.chapter_number, v.verse_number
      `;
      params = [versionId, testament, `%${normalizedWord}%`];
      
      totalVersesQuery = `
        SELECT COUNT(DISTINCT v.verse_id) as total
        FROM version_verses vv
        JOIN verses v ON vv.verse_id = v.verse_id
        JOIN chapters c ON v.chapter_id = c.chapter_id
        JOIN books b ON c.book_id = b.book_id
        WHERE vv.version_id = ? AND b.testament_id = ?
      `;
      totalVersesParams = [versionId, testament];
      break;
      
    case "book":
      scopeLabel = bookCode || "";
      query = `
        SELECT DISTINCT
          b.book_code as bookCode,
          c.chapter_number as chapter,
          v.verse_number as verse,
          vv.verse_text as text
        FROM version_verses vv
        JOIN verses v ON vv.verse_id = v.verse_id
        JOIN chapters c ON v.chapter_id = c.chapter_id
        JOIN books b ON c.book_id = b.book_id
        WHERE vv.version_id = ?
          AND b.book_code = ?
          AND LOWER(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(vv.verse_text, 'á', 'a'), 'é', 'e'), 'í', 'i'), 'ó', 'o'), 'ú', 'u')) LIKE ?
        ORDER BY c.chapter_number, v.verse_number
      `;
      params = [versionId, bookCode, `%${normalizedWord}%`];
      
      totalVersesQuery = `
        SELECT COUNT(DISTINCT v.verse_id) as total
        FROM version_verses vv
        JOIN verses v ON vv.verse_id = v.verse_id
        JOIN chapters c ON v.chapter_id = c.chapter_id
        JOIN books b ON c.book_id = b.book_id
        WHERE vv.version_id = ? AND b.book_code = ?
      `;
      totalVersesParams = [versionId, bookCode];
      break;
      
    case "chapter":
      scopeLabel = `${bookCode} ${chapter}`;
      query = `
        SELECT DISTINCT
          b.book_code as bookCode,
          c.chapter_number as chapter,
          v.verse_number as verse,
          vv.verse_text as text
        FROM version_verses vv
        JOIN verses v ON vv.verse_id = v.verse_id
        JOIN chapters c ON v.chapter_id = c.chapter_id
        JOIN books b ON c.book_id = b.book_id
        WHERE vv.version_id = ?
          AND b.book_code = ?
          AND c.chapter_number = ?
          AND LOWER(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(vv.verse_text, 'á', 'a'), 'é', 'e'), 'í', 'i'), 'ó', 'o'), 'ú', 'u')) LIKE ?
        ORDER BY v.verse_number
      `;
      params = [versionId, bookCode, chapter, `%${normalizedWord}%`];
      
      totalVersesQuery = `
        SELECT COUNT(DISTINCT v.verse_id) as total
        FROM version_verses vv
        JOIN verses v ON vv.verse_id = v.verse_id
        JOIN chapters c ON v.chapter_id = c.chapter_id
        JOIN books b ON c.book_id = b.book_id
        WHERE vv.version_id = ? AND b.book_code = ? AND c.chapter_number = ?
      `;
      totalVersesParams = [versionId, bookCode, chapter];
      break;
      
    case "verse":
      scopeLabel = `${bookCode} ${chapter}:${verse}`;
      query = `
        SELECT DISTINCT
          b.book_code as bookCode,
          c.chapter_number as chapter,
          v.verse_number as verse,
          vv.verse_text as text
        FROM version_verses vv
        JOIN verses v ON vv.verse_id = v.verse_id
        JOIN chapters c ON v.chapter_id = c.chapter_id
        JOIN books b ON c.book_id = b.book_id
        WHERE vv.version_id = ?
          AND b.book_code = ?
          AND c.chapter_number = ?
          AND v.verse_number = ?
          AND LOWER(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(vv.verse_text, 'á', 'a'), 'é', 'e'), 'í', 'i'), 'ó', 'o'), 'ú', 'u')) LIKE ?
      `;
      params = [versionId, bookCode, chapter, verse, `%${normalizedWord}%`];
      
      totalVersesQuery = `SELECT 1 as total`;
      totalVersesParams = [];
      break;
      
    case "pericope":
      // Buscar perícope do versículo atual via outline
      const outline = db.prepare(`
        SELECT title, start_chapter, start_verse, end_chapter, end_verse
        FROM book_outlines
        WHERE book_code = ?
          AND (
            (start_chapter < ? OR (start_chapter = ? AND start_verse <= ?))
            AND (end_chapter > ? OR (end_chapter = ? AND end_verse >= ?))
          )
        ORDER BY level DESC
        LIMIT 1
      `).get(
        bookCode,
        chapter, chapter, verse,
        chapter, chapter, verse
      ) as { 
        title: string;
        start_chapter: number;
        start_verse: number;
        end_chapter: number;
        end_verse: number;
      } | undefined;
      
      if (!outline) {
        return {
          word,
          scope,
          scopeLabel: "Perícope não encontrada",
          totalHits: 0,
          versesWithHits: 0,
          totalVerses: 0,
          results: [],
        };
      }
      
      scopeLabel = `${outline.title} (${bookCode} ${outline.start_chapter}:${outline.start_verse}-${outline.end_chapter}:${outline.end_verse})`;
      
      query = `
        SELECT DISTINCT
          b.book_code as bookCode,
          c.chapter_number as chapter,
          v.verse_number as verse,
          vv.verse_text as text
        FROM version_verses vv
        JOIN verses v ON vv.verse_id = v.verse_id
        JOIN chapters c ON v.chapter_id = c.chapter_id
        JOIN books b ON c.book_id = b.book_id
        WHERE vv.version_id = ?
          AND b.book_code = ?
          AND (
            (c.chapter_number > ? OR (c.chapter_number = ? AND v.verse_number >= ?))
            AND (c.chapter_number < ? OR (c.chapter_number = ? AND v.verse_number <= ?))
          )
          AND LOWER(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(vv.verse_text, 'á', 'a'), 'é', 'e'), 'í', 'i'), 'ó', 'o'), 'ú', 'u')) LIKE ?
        ORDER BY c.chapter_number, v.verse_number
      `;
      params = [
        versionId,
        bookCode,
        outline.start_chapter, outline.start_chapter, outline.start_verse,
        outline.end_chapter, outline.end_chapter, outline.end_verse,
        `%${normalizedWord}%`
      ];
      
      totalVersesQuery = `
        SELECT COUNT(DISTINCT v.verse_id) as total
        FROM version_verses vv
        JOIN verses v ON vv.verse_id = v.verse_id
        JOIN chapters c ON v.chapter_id = c.chapter_id
        JOIN books b ON c.book_id = b.book_id
        WHERE vv.version_id = ?
          AND b.book_code = ?
          AND (
            (c.chapter_number > ? OR (c.chapter_number = ? AND v.verse_number >= ?))
            AND (c.chapter_number < ? OR (c.chapter_number = ? AND v.verse_number <= ?))
          )
      `;
      totalVersesParams = [
        versionId,
        bookCode,
        outline.start_chapter, outline.start_chapter, outline.start_verse,
        outline.end_chapter, outline.end_chapter, outline.end_verse
      ];
      break;
  }
  
  // Executar query principal
  const results = db.prepare(query).all(...params) as FrequencyResult[];
  
  // Adicionar versionCode e reference a cada resultado
  results.forEach(r => {
    r.versionCode = versionCode;
    r.reference = `${r.bookCode} ${r.chapter}:${r.verse}`;
  });
  
  // Contar total de versículos no escopo
  const totalVerses = (db.prepare(totalVersesQuery).get(...totalVersesParams) as { total: number }).total;
  
  // Contar hits (múltiplas ocorrências da palavra no mesmo versículo contam como múltiplos hits)
  let totalHits = 0;
  results.forEach(r => {
    const text = r.text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const matches = text.match(new RegExp(normalizedWord, "gi"));
    totalHits += matches ? matches.length : 0;
  });
  
  return {
    word,
    scope,
    scopeLabel,
    totalHits,
    versesWithHits: results.length,
    totalVerses,
    results,
  };
}

/**
 * Determina testamento a partir do código do livro
 */
function getTestamentFromBook(bookCode: string): number {
  const db = getBibleDb();
  const book = db.prepare(`
    SELECT testament_id FROM books WHERE book_code = ?
  `).get(bookCode) as { testament_id: number } | undefined;
  
  return book?.testament_id || 1;
}

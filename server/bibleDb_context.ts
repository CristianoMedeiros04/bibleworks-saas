import { getBibleDb } from './bibleDb';

export interface WordFrequency {
  word: string;
  count: number;
}

export interface ContextStats {
  title: string;
  reference: string;
  versionCode: string;
  totalVerses: number;
  totalWords: number;
  wordFrequencies: WordFrequency[];
}

/**
 * Analisa frequência de palavras em um range de versículos
 */
export function analyzeWordFrequency(
  versionCode: string,
  bookCode: string,
  startChapter: number,
  startVerse: number,
  endChapter: number,
  endVerse: number
): ContextStats {
  const db = getBibleDb();
  
  // Buscar version_id
  const versionResult = db.prepare(`
    SELECT version_id FROM text_versions WHERE version_code = ?
  `).get(versionCode) as { version_id: number } | undefined;

  if (!versionResult) {
    return {
      title: 'Context Analysis',
      reference: '',
      versionCode,
      totalVerses: 0,
      totalWords: 0,
      wordFrequencies: []
    };
  }

  const versionId = versionResult.version_id;

  // Buscar versículos no range
  const verses = db.prepare(`
    SELECT vv.verse_text, c.chapter_number, v.verse_number
    FROM version_verses vv
    JOIN verses v ON vv.verse_id = v.verse_id
    JOIN chapters c ON v.chapter_id = c.chapter_id
    JOIN books b ON c.book_id = b.book_id
    WHERE vv.version_id = ? 
      AND b.book_code = ?
      AND (
        (c.chapter_number = ? AND v.verse_number >= ?)
        OR (c.chapter_number > ? AND c.chapter_number < ?)
        OR (c.chapter_number = ? AND v.verse_number <= ?)
      )
    ORDER BY c.chapter_number, v.verse_number
  `).all(
    versionId,
    bookCode,
    startChapter, startVerse,
    startChapter, endChapter,
    endChapter, endVerse
  ) as Array<{ verse_text: string; chapter_number: number; verse_number: number }>;

  // Contar palavras
  const wordMap = new Map<string, number>();
  let totalWords = 0;

  for (const verse of verses) {
    // Extrair palavras (remover pontuação e normalizar)
    const words = verse.verse_text
      .toLowerCase()
      .replace(/[^\p{L}\s]/gu, '') // Remove pontuação, mantém letras Unicode
      .split(/\s+/)
      .filter(w => w.length > 0);

    for (const word of words) {
      totalWords++;
      wordMap.set(word, (wordMap.get(word) || 0) + 1);
    }
  }

  // Converter para array e ordenar por frequência
  const wordFrequencies = Array.from(wordMap.entries())
    .map(([word, count]) => ({ word, count }))
    .sort((a, b) => b.count - a.count);

  // Montar referência
  let reference = '';
  if (startChapter === endChapter && startVerse === endVerse) {
    reference = `${bookCode} ${startChapter}:${startVerse}`;
  } else if (startChapter === endChapter) {
    reference = `${bookCode} ${startChapter}:${startVerse}-${endVerse}`;
  } else {
    reference = `${bookCode} ${startChapter}:${startVerse} - ${endChapter}:${endVerse}`;
  }

  return {
    title: 'Context Analysis',
    reference,
    versionCode,
    totalVerses: verses.length,
    totalWords,
    wordFrequencies
  };
}

/**
 * Analisa perícope baseada no outline
 */
export function analyzePericopeContext(
  versionCode: string,
  bookCode: string,
  chapter: number,
  verse: number
): ContextStats | null {
  const db = getBibleDb();

  // Buscar outline que contém o versículo
  const outline = db.prepare(`
    SELECT 
      title,
      start_chapter,
      start_verse,
      end_chapter,
      end_verse
    FROM book_outlines
    WHERE book_code = ?
      AND (
        (start_chapter < ? OR (start_chapter = ? AND start_verse <= ?))
        AND (end_chapter > ? OR (end_chapter = ? AND end_verse >= ?))
      )
    ORDER BY level DESC, start_chapter, start_verse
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
    return null;
  }

  const stats = analyzeWordFrequency(
    versionCode,
    bookCode,
    outline.start_chapter,
    outline.start_verse,
    outline.end_chapter,
    outline.end_verse
  );

  stats.title = outline.title;
  return stats;
}

/**
 * Analisa livro inteiro
 */
export function analyzeBookContext(
  versionCode: string,
  bookCode: string
): ContextStats {
  const db = getBibleDb();

  // Buscar primeiro e último versículo do livro
  const range = db.prepare(`
    SELECT 
      MIN(c.chapter_number) as start_chapter,
      MIN(v.verse_number) as start_verse,
      MAX(c.chapter_number) as end_chapter,
      MAX(v.verse_number) as end_verse
    FROM verses v
    JOIN chapters c ON v.chapter_id = c.chapter_id
    JOIN books b ON c.book_id = b.book_id
    WHERE b.book_code = ?
  `).get(bookCode) as {
    start_chapter: number;
    start_verse: number;
    end_chapter: number;
    end_verse: number;
  };

  const stats = analyzeWordFrequency(
    versionCode,
    bookCode,
    range.start_chapter,
    range.start_verse,
    range.end_chapter,
    range.end_verse
  );

  stats.title = `Contexto do Livro de ${bookCode}`;
  return stats;
}

/**
 * Analisa capítulo inteiro
 */
export function analyzeChapterContext(
  versionCode: string,
  bookCode: string,
  chapter: number
): ContextStats {
  const db = getBibleDb();

  // Buscar primeiro e último versículo do capítulo
  const range = db.prepare(`
    SELECT 
      MIN(v.verse_number) as start_verse,
      MAX(v.verse_number) as end_verse
    FROM verses v
    JOIN chapters c ON v.chapter_id = c.chapter_id
    JOIN books b ON c.book_id = b.book_id
    WHERE b.book_code = ? AND c.chapter_number = ?
  `).get(bookCode, chapter) as {
    start_verse: number;
    end_verse: number;
  };

  const stats = analyzeWordFrequency(
    versionCode,
    bookCode,
    chapter,
    range.start_verse,
    chapter,
    range.end_verse
  );

  stats.title = `Contexto do Capítulo ${bookCode} ${chapter}`;
  return stats;
}

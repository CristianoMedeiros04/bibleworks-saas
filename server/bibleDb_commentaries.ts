import { getBibleDb } from "./bibleDb";

export interface Commentary {
  commentary_id: number;
  commentary_code: string;
  commentary_name: string;
  author: string | null;
  description: string | null;
  language: string;
  total_entries: number;
}

export interface CommentaryEntry {
  entry_id: number;
  commentary_id: number;
  commentary_code: string;
  commentary_name: string;
  author: string | null;
  verse_id: number;
  book_code: string;
  chapter: number;
  verse: number;
  content: string;
}

/**
 * Busca todos os comentários disponíveis
 */
export function getAllCommentaries(): Commentary[] {
  const db = getBibleDb();
  
  const stmt = db.prepare(`
    SELECT 
      commentary_id,
      commentary_code,
      commentary_name,
      author,
      description,
      language,
      total_entries
    FROM commentaries
    ORDER BY commentary_name
  `);
  
  return stmt.all() as Commentary[];
}

/**
 * Busca comentários para um versículo específico
 */
export function getCommentariesByVerse(verseId: number): CommentaryEntry[] {
  const db = getBibleDb();
  
  const stmt = db.prepare(`
    SELECT 
      ce.entry_id,
      ce.commentary_id,
      c.commentary_name,
      c.author,
      ce.verse_id,
      ce.book_code,
      ce.chapter,
      ce.verse,
      ce.content
    FROM commentary_entries ce
    JOIN commentaries c ON ce.commentary_id = c.commentary_id
    WHERE ce.verse_id = ?
    ORDER BY c.commentary_name
  `);
  
  return stmt.all(verseId) as CommentaryEntry[];
}

/**
 * Busca comentário de um comentarista específico para um versículo
 */
export function getCommentaryByVerseAndCode(
  verseId: number,
  commentaryCode: string
): CommentaryEntry | null {
  const db = getBibleDb();
  
  const stmt = db.prepare(`
    SELECT 
      ce.entry_id,
      ce.commentary_id,
      c.commentary_name,
      c.author,
      ce.verse_id,
      ce.book_code,
      ce.chapter,
      ce.verse,
      ce.content
    FROM commentary_entries ce
    JOIN commentaries c ON ce.commentary_id = c.commentary_id
    WHERE ce.verse_id = ? AND c.commentary_code = ?
  `);
  
  return stmt.get(verseId, commentaryCode) as CommentaryEntry | null;
}

/**
 * Busca comentários por referência bíblica (book_code + chapter + verse)
 */
export function getCommentariesByReference(
  bookCode: string,
  chapter: number,
  verse: number
): CommentaryEntry[] {
  const db = getBibleDb();
  
  const stmt = db.prepare(`
    SELECT 
      ce.entry_id,
      ce.commentary_id,
      c.commentary_code,
      c.commentary_name,
      c.author,
      ce.verse_id,
      ce.book_code,
      ce.chapter,
      ce.verse,
      ce.content
    FROM commentary_entries ce
    JOIN commentaries c ON ce.commentary_id = c.commentary_id
    WHERE ce.book_code = ? AND ce.chapter = ? AND ce.verse = ?
    ORDER BY c.commentary_name
  `);
  
  return stmt.all(bookCode, chapter, verse) as CommentaryEntry[];
}

/**
 * apologeticDb.ts
 * Funções de acesso ao banco SQLite3 para o Painel Apologético
 * Gerencia categorias e comentários apologéticos
 */

import Database from 'better-sqlite3';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'bibleworks_v27_minimal.db');

// ATENÇÃO: O banco de dados JÁ ESTÁ PADRONIZADO com códigos PT (2 letras)
// Não é mais necessário converter códigos
// Todos os book_code no banco já estão em português: Gn, Êx, Lv, Mt, Jo, etc.

// Interface para categorias
export interface ApologeticCategory {
  id: number;
  name: string;
  parent_id: number | null;
  order_index: number;
  description?: string;
  created_at: string;
}

// Interface para comentários
export interface ApologeticCommentary {
  id: number;
  category_id: number;
  book_code: string;
  chapter: number;
  verse_start: number;
  verse_end: number | null;
  title: string;
  problem: string;
  apologetic_response: string;
  bible_references: string | null;
  tag: string | null;
  created_at: string;
  updated_at: string;
}

// Interface para passagens (lista simplificada)
export interface ApologeticPassage {
  id: number;
  title: string;
  book_code: string;
  chapter: number;
  verse_start: number;
  verse_end: number | null;
  category_id: number;
  tag: string | null;
}

/**
 * Obter todas as categorias apologéticas
 */
export function getAllCategories(): ApologeticCategory[] {
  const db = new Database(DB_PATH, { readonly: true });
  try {
    const stmt = db.prepare(`
      SELECT id, name, parent_id, order_index, description, created_at
      FROM apologetic_categories
      ORDER BY order_index ASC
    `);
    return stmt.all() as ApologeticCategory[];
  } finally {
    db.close();
  }
}

/**
 * Obter passagens por categorias selecionadas
 */
export function getPassagesByCategories(categoryIds: number[]): ApologeticPassage[] {
  if (categoryIds.length === 0) return [];

  const db = new Database(DB_PATH, { readonly: true });
  try {
    const placeholders = categoryIds.map(() => '?').join(',');
    const stmt = db.prepare(`
      SELECT 
        id,
        title,
        book_code,
        chapter,
        verse_start,
        verse_end,
        category_id,
        tag
      FROM apologetic_commentaries
      WHERE category_id IN (${placeholders})
      ORDER BY book_code, chapter, verse_start
    `);
    return stmt.all(...categoryIds) as ApologeticPassage[];
  } finally {
    db.close();
  }
}

/**
 * Obter comentário completo por ID da passagem
 */
export function getCommentaryById(passageId: number): ApologeticCommentary | null {
  const db = new Database(DB_PATH, { readonly: true });
  try {
    const stmt = db.prepare(`
      SELECT 
        id,
        category_id,
        book_code,
        chapter,
        verse_start,
        verse_end,
        title,
        problem,
        apologetic_response,
        bible_references,
        tag,
        created_at,
        updated_at
      FROM apologetic_commentaries
      WHERE id = ?
    `);
    return stmt.get(passageId) as ApologeticCommentary | null;
  } finally {
    db.close();
  }
}

/**
 * Obter passagem por ID (sem comentário completo)
 */
export function getPassageById(passageId: number): ApologeticPassage | null {
  const db = new Database(DB_PATH, { readonly: true });
  try {
    const stmt = db.prepare(`
      SELECT 
        id,
        title,
        book_code,
        chapter,
        verse_start,
        verse_end,
        category_id,
        tag
      FROM apologetic_commentaries
      WHERE id = ?
    `);
    return stmt.get(passageId) as ApologeticPassage | null;
  } finally {
    db.close();
  }
}

/**
 * Criar novo comentário apologético
 */
export function createCommentary(data: {
  category_id: number;
  book_code: string;
  chapter: number;
  verse_start: number;
  verse_end: number | null;
  title: string;
  problem: string;
  apologetic_response: string;
  bible_references: string | null;
}): number {
  const db = new Database(DB_PATH);
  try {
    const stmt = db.prepare(`
      INSERT INTO apologetic_commentaries (
        category_id,
        book_code,
        chapter,
        verse_start,
        verse_end,
        title,
        problem,
        apologetic_response,
        bible_references
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const result = stmt.run(
      data.category_id,
      data.book_code,
      data.chapter,
      data.verse_start,
      data.verse_end,
      data.title,
      data.problem,
      data.apologetic_response,
      data.bible_references
    );
    return result.lastInsertRowid as number;
  } finally {
    db.close();
  }
}

/**
 * Atualizar comentário apologético
 */
export function updateCommentary(
  id: number,
  data: {
    title?: string;
    problem?: string;
    apologetic_response?: string;
    bible_references?: string | null;
  }
): boolean {
  const db = new Database(DB_PATH);
  try {
    const fields: string[] = [];
    const values: any[] = [];

    if (data.title !== undefined) {
      fields.push('title = ?');
      values.push(data.title);
    }
    if (data.problem !== undefined) {
      fields.push('problem = ?');
      values.push(data.problem);
    }
    if (data.apologetic_response !== undefined) {
      fields.push('apologetic_response = ?');
      values.push(data.apologetic_response);
    }
    if (data.bible_references !== undefined) {
      fields.push('bible_references = ?');
      values.push(data.bible_references);
    }

    if (fields.length === 0) return false;

    fields.push('updated_at = CURRENT_TIMESTAMP');
    values.push(id);

    const stmt = db.prepare(`
      UPDATE apologetic_commentaries
      SET ${fields.join(', ')}
      WHERE id = ?
    `);
    const result = stmt.run(...values);
    return result.changes > 0;
  } finally {
    db.close();
  }
}

/**
 * Deletar comentário apologético
 */
export function deleteCommentary(id: number): boolean {
  const db = new Database(DB_PATH);
  try {
    const stmt = db.prepare('DELETE FROM apologetic_commentaries WHERE id = ?');
    const result = stmt.run(id);
    return result.changes > 0;
  } finally {
    db.close();
  }
}

/**
 * Obter passagens com filtros (categorias + pesquisa)
 */
export function getPassagesFiltered(
  categoryIds?: number[],
  searchQuery?: string
): (ApologeticPassage & { verse_reference: string; verse_text: string; chapter_number: number })[] {
  const db = new Database(DB_PATH, { readonly: true });
  try {
    let sql = `
      SELECT 
        ac.id,
        ac.title,
        ac.book_code,
        ac.chapter as chapter_number,
        ac.verse_start,
        ac.verse_end,
        ac.category_id,
        ac.tag,
        CASE 
          WHEN ac.verse_end IS NOT NULL AND ac.verse_end != ac.verse_start 
          THEN b.book_name || ' ' || ac.chapter || ':' || ac.verse_start || '-' || ac.verse_end
          ELSE b.book_name || ' ' || ac.chapter || ':' || ac.verse_start
        END as verse_reference,
        vv.verse_text
      FROM apologetic_commentaries ac
      LEFT JOIN books b ON UPPER(b.book_code) = UPPER(ac.book_code)
      LEFT JOIN verses v ON v.verse_reference = (
        b.book_code || ' ' || ac.chapter || ':' || ac.verse_start
      )
      LEFT JOIN version_verses vv ON vv.verse_id = v.verse_id AND vv.version_id = 354
      WHERE 1=1
    `;
    
    const params: any[] = [];
    
    // Filtro por categorias
    if (categoryIds && categoryIds.length > 0) {
      const placeholders = categoryIds.map(() => '?').join(',');
      sql += ` AND ac.category_id IN (${placeholders})`;
      params.push(...categoryIds);
    }
    
    // Filtro por pesquisa (título, problema, resposta, passagens relacionadas ou texto do versículo)
    if (searchQuery && searchQuery.trim()) {
      sql += ` AND (ac.title LIKE ? OR ac.problem LIKE ? OR ac.apologetic_response LIKE ? OR ac.bible_references LIKE ? OR vv.verse_text LIKE ?)`;
      const searchPattern = `%${searchQuery.trim()}%`;
      params.push(searchPattern, searchPattern, searchPattern, searchPattern, searchPattern);
    }
    
    sql += ` ORDER BY b.book_order, ac.chapter, ac.verse_start`;
    
    const stmt = db.prepare(sql);
    return stmt.all(...params) as any[];
  } finally {
    db.close();
  }
}

/**
 * Obter comentário por referência bíblica
 */
export function getCommentaryByReference(
  bookCode: string,
  chapterNumber: number,
  verseNumber: number
): { 
  id: number;
  problem: string; 
  response: string; 
  related_passages: string[]; 
  tag: string | null;
  verse_start: number;
  verse_end: number | null;
  title: string;
} | null {
  const db = new Database(DB_PATH, { readonly: true });
  try {
    const stmt = db.prepare(`
      SELECT 
        id,
        problem,
        apologetic_response as response,
        bible_references,
        tag,
        verse_start,
        verse_end,
        title
      FROM apologetic_commentaries
      WHERE UPPER(book_code) = UPPER(?)
        AND chapter = ?
        AND verse_start <= ?
        AND (verse_end IS NULL OR verse_end >= ?)
      LIMIT 1
    `);
    
    const row = stmt.get(bookCode, chapterNumber, verseNumber, verseNumber) as any;
    
    if (!row) return null;
    
    return {
      id: row.id,
      problem: row.problem,
      response: row.response,
      related_passages: row.bible_references 
        ? row.bible_references.split(';').map((ref: string) => ref.trim())
        : [],
      tag: row.tag,
      verse_start: row.verse_start,
      verse_end: row.verse_end,
      title: row.title,
    };
  } finally {
    db.close();
  }
}

/**
 * Obter todos os comentários que abrangem um trecho de versículos
 * Útil para destacar múltiplos versículos no painel principal
 */
export function getCommentariesForVerseRange(
  bookCode: string,
  chapterNumber: number,
  verseStart: number,
  verseEnd: number
): Array<{
  id: number;
  verse_start: number;
  verse_end: number | null;
  tag: string | null;
  title: string;
}> {
  const db = new Database(DB_PATH, { readonly: true });
  try {
    const stmt = db.prepare(`
      SELECT 
        id,
        verse_start,
        verse_end,
        tag,
        title
      FROM apologetic_commentaries
      WHERE UPPER(book_code) = UPPER(?)
        AND chapter = ?
        AND (
          (verse_start >= ? AND verse_start <= ?)
          OR (verse_end IS NOT NULL AND verse_end >= ? AND verse_start <= ?)
          OR (verse_start <= ? AND (verse_end IS NULL OR verse_end >= ?))
        )
      ORDER BY verse_start
    `);
    
    return stmt.all(
      bookCode, 
      chapterNumber, 
      verseStart, verseEnd,
      verseStart, verseEnd,
      verseStart, verseEnd
    ) as any[];
  } finally {
    db.close();
  }
}

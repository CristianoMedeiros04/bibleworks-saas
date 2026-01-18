import Database from 'better-sqlite3';
import path from 'path';
import { transliterate } from './transliteration';

// Caminho para o banco de dados SQLite do BibleWorks
const DB_PATH = path.join(process.cwd(), 'bibleworks_v27_minimal.db');

let db: Database.Database | null = null;

export function getBibleDb(): Database.Database {
  if (!db) {
    db = new Database(DB_PATH, { readonly: false });
  }
  return db;
}

// Tipos para as tabelas do BibleWorks
export interface TextVersion {
  version_id: number;
  version_code: string;
  version_name: string;
  language_code: string;
  version_type: string;
  has_morphology: boolean;
  has_strong_codes: boolean;
  publication_year: number | null;
  encoding: string;
  copyright_info: string | null;
  category: string | null;
  subcategory: string | null;
  display_order: number | null;
}

export interface Book {
  book_id: number;
  book_code: string;
  book_name: string;
  book_name_english: string | null;
  testament_id: number;
  book_order: number;
  chapter_count: number;
  is_apocryphal: boolean;
}

export interface Chapter {
  chapter_id: number;
  book_id: number;
  chapter_number: number;
  verse_count: number;
}

export interface Verse {
  verse_id: number;
  chapter_id: number;
  verse_number: number;
  verse_reference: string;
  word_count: number;
}

export interface VersionVerse {
  version_verse_id: number;
  version_id: number;
  verse_id: number;
  verse_text: string;
  footnotes: string | null;
  cross_references: string | null;
}

// Funções de consulta

/**
 * Obtém todas as versões bíblicas disponíveis
 */
export function getAllVersions(): TextVersion[] {
  const db = getBibleDb();
  return db.prepare(`
    SELECT * FROM text_versions 
    ORDER BY 
      CASE language_code 
        WHEN 'pt' THEN 1
        WHEN 'grc' THEN 2
        WHEN 'heb' THEN 3
        ELSE 4
      END,
      category,
      subcategory,
      display_order,
      version_code
  `).all() as TextVersion[];
}

/**
 * Obtém todos os livros da Bíblia
 */
export function getAllBooks(): Book[] {
  const db = getBibleDb();
  return db.prepare('SELECT * FROM books ORDER BY book_order').all() as Book[];
}

/**
 * Obtém os capítulos de um livro
 */
export function getChaptersByBook(bookId: number): Chapter[] {
  const db = getBibleDb();
  return db.prepare('SELECT * FROM chapters WHERE book_id = ? ORDER BY chapter_number').all(bookId) as Chapter[];
}

/**
 * Obtém os capítulos de um livro pelo código do livro
 */
export function getChaptersByBookCode(bookCode: string): Chapter[] {
  const db = getBibleDb();
  const book = db.prepare('SELECT book_id FROM books WHERE UPPER(book_code) = UPPER(?)').get(bookCode) as { book_id: number } | undefined;
  if (!book) return [];
  return db.prepare('SELECT * FROM chapters WHERE book_id = ? ORDER BY chapter_number').all(book.book_id) as Chapter[];
}

/**
 * Obtém os versículos de um capítulo
 */
export function getVersesByChapter(chapterId: number): Verse[] {
  const db = getBibleDb();
  return db.prepare('SELECT * FROM verses WHERE chapter_id = ? ORDER BY verse_number').all(chapterId) as Verse[];
}

/**
 * Obtém os versículos de um capítulo pelo código do livro e número do capítulo
 */
export function getVersesByBookCodeAndChapter(bookCode: string, chapterNumber: number): Verse[] {
  const db = getBibleDb();
  const chapter = db.prepare(`
    SELECT c.chapter_id 
    FROM chapters c 
    JOIN books b ON c.book_id = b.book_id 
    WHERE UPPER(b.book_code) = UPPER(?) AND c.chapter_number = ?
  `).get(bookCode, chapterNumber) as { chapter_id: number } | undefined;
  if (!chapter) return [];
  return db.prepare('SELECT * FROM verses WHERE chapter_id = ? ORDER BY verse_number').all(chapter.chapter_id) as Verse[];
}

/**
 * Obtém o texto de um versículo em uma versão específica
 */
export function getVerseText(versionId: number, verseId: number): VersionVerse | null {
  const db = getBibleDb();
  return db.prepare(`
    SELECT * FROM version_verses 
    WHERE version_id = ? AND verse_id = ?
  `).get(versionId, verseId) as VersionVerse | null;
}

/**
 * Obtém os textos de um capítulo inteiro em uma versão específica
 */
export function getChapterTexts(versionId: number, bookCode: string, chapterNumber: number): Array<{
  verse_id: number;
  verse_number: number;
  verse_reference: string;
  verse_text: string;
}> {
  const db = getBibleDb();
  return db.prepare(`
    SELECT v.verse_id, v.verse_number, v.verse_reference, vv.verse_text
    FROM version_verses vv
    JOIN verses v ON vv.verse_id = v.verse_id
    JOIN chapters c ON v.chapter_id = c.chapter_id
    JOIN books b ON c.book_id = b.book_id
    WHERE vv.version_id = ? 
      AND UPPER(b.book_code) = UPPER(?) 
      AND c.chapter_number = ?
    ORDER BY v.verse_number
  `).all(versionId, bookCode, chapterNumber) as Array<{
    verse_id: number;
    verse_number: number;
    verse_reference: string;
    verse_text: string;
  }>;
}

/**
 * Obtém os textos de múltiplas versões para um capítulo
 */
export function getChapterTextsMultipleVersions(
  versionIds: number[], 
  bookCode: string, 
  chapterNumber: number
): Array<{
  verse_id: number;
  version_id: number;
  version_code: string;
  verse_number: number;
  verse_reference: string;
  verse_text: string;
}> {
  const db = getBibleDb();
  const placeholders = versionIds.map(() => '?').join(',');
  return db.prepare(`
    SELECT v.verse_id, vv.version_id, tv.version_code, v.verse_number, v.verse_reference, vv.verse_text
    FROM version_verses vv
    JOIN text_versions tv ON vv.version_id = tv.version_id
    JOIN verses v ON vv.verse_id = v.verse_id
    JOIN chapters c ON v.chapter_id = c.chapter_id
    JOIN books b ON c.book_id = b.book_id
    WHERE vv.version_id IN (${placeholders})
      AND UPPER(b.book_code) = UPPER(?)
      AND c.chapter_number = ?
    ORDER BY v.verse_number, vv.version_id
  `).all(...versionIds, bookCode, chapterNumber) as Array<{
    verse_id: number;
    version_id: number;
    version_code: string;
    verse_number: number;
    verse_reference: string;
    verse_text: string;
  }>;
}

/**
 * Obtém o chapter_id a partir do book_code e chapter_number
 */
export function getChapterId(bookCode: string, chapterNumber: number): number | null {
  const db = getBibleDb();
  const result = db.prepare(`
    SELECT c.chapter_id
    FROM chapters c
    JOIN books b ON c.book_id = b.book_id
    WHERE UPPER(b.book_code) = UPPER(?) AND c.chapter_number = ?
  `).get(bookCode, chapterNumber) as { chapter_id: number } | undefined;
  return result?.chapter_id ?? null;
}

/**
 * Obtém informações de um livro pelo código
 */
export function getBookByCode(bookCode: string): Book | null {
  const db = getBibleDb();
  return db.prepare('SELECT * FROM books WHERE UPPER(book_code) = UPPER(?)').get(bookCode) as Book | null;
}

/**
 * Obtém uma versão pelo código
 */
export function getVersionByCode(versionCode: string): TextVersion | null {
  const db = getBibleDb();
  return db.prepare('SELECT * FROM text_versions WHERE version_code = ?').get(versionCode) as TextVersion | null;
}

/**
 * Busca versículos por texto
 */
export function searchVerses(
  versionId: number, 
  searchText: string, 
  limit: number = 100
): Array<{
  verse_reference: string;
  verse_text: string;
}> {
  const db = getBibleDb();
  return db.prepare(`
    SELECT v.verse_reference, vv.verse_text
    FROM version_verses vv
    JOIN verses v ON vv.verse_id = v.verse_id
    WHERE vv.version_id = ? AND vv.verse_text LIKE ?
    ORDER BY v.verse_id
    LIMIT ?
  `).all(versionId, `%${searchText}%`, limit) as Array<{
    verse_reference: string;
    verse_text: string;
  }>;
}


/**
 * Busca versículos em múltiplas versões com suporte a diferentes tipos de busca
 */
export function searchVersesMultiple(
  versionIds: number[], 
  searchText: string, 
  searchType: string = 'and',
  bookCodes?: string[],
  limit: number = 500
): Array<{
  verse_reference: string;
  verse_text: string;
  book_code: string;
  chapter_number: number;
  verse_number: number;
}> {
  const db = getBibleDb();
  
  // Construir condição de busca baseada no tipo
  let searchCondition = '';
  const searchTerms = searchText.trim().split(/\s+/);
  
  switch (searchType) {
    case 'and':
      // Todos os termos precisam aparecer
      searchCondition = searchTerms.map(() => 'vv.verse_text LIKE ?').join(' AND ');
      break;
    case 'or':
      // Qualquer um dos termos pode aparecer
      searchCondition = searchTerms.map(() => 'vv.verse_text LIKE ?').join(' OR ');
      break;
    case 'phrase':
      // Frase exata
      searchCondition = 'vv.verse_text LIKE ?';
      break;
    default:
      // Padrão: AND
      searchCondition = searchTerms.map(() => 'vv.verse_text LIKE ?').join(' AND ');
  }
  
  // Construir filtro de livros
  let bookFilter = '';
  if (bookCodes && bookCodes.length > 0) {
    const placeholders = bookCodes.map(() => '?').join(',');
    bookFilter = `AND b.book_code IN (${placeholders})`;
  }
  
  // Construir placeholders para versões
  const versionPlaceholders = versionIds.map(() => '?').join(',');
  
  const query = `
    SELECT DISTINCT v.verse_reference, vv.verse_text, b.book_code, c.chapter_number, v.verse_number
    FROM version_verses vv
    JOIN verses v ON vv.verse_id = v.verse_id
    JOIN chapters c ON v.chapter_id = c.chapter_id
    JOIN books b ON c.book_id = b.book_id
    WHERE vv.version_id IN (${versionPlaceholders})
      AND (${searchCondition})
      ${bookFilter}
    ORDER BY b.book_order, c.chapter_number, v.verse_number
    LIMIT ?
  `;
  
  // Construir parâmetros
  const params: (string | number)[] = [...versionIds];
  
  if (searchType === 'phrase') {
    params.push(`%${searchText}%`);
  } else {
    searchTerms.forEach(term => params.push(`%${term}%`));
  }
  
  if (bookCodes && bookCodes.length > 0) {
    params.push(...bookCodes);
  }
  
  params.push(limit);
  
  return db.prepare(query).all(...params) as Array<{
    verse_reference: string;
    verse_text: string;
    book_code: string;
    chapter_number: number;
    verse_number: number;
  }>;
}


/**
 * Obtém todos os versículos de um livro inteiro em uma versão específica (para modo rolagem vertical)
 */
export function getBookTexts(versionId: number, bookCode: string): Array<{
  verse_id: number;
  chapter_number: number;
  verse_number: number;
  verse_reference: string;
  verse_text: string;
}> {
  const db = getBibleDb();
  return db.prepare(`
    SELECT v.verse_id, c.chapter_number, v.verse_number, v.verse_reference, vv.verse_text
    FROM version_verses vv
    JOIN verses v ON vv.verse_id = v.verse_id
    JOIN chapters c ON v.chapter_id = c.chapter_id
    JOIN books b ON c.book_id = b.book_id
    WHERE vv.version_id = ? 
      AND UPPER(b.book_code) = UPPER(?)
    ORDER BY c.chapter_number, v.verse_number
  `).all(versionId, bookCode) as Array<{
    verse_id: number;
    chapter_number: number;
    verse_number: number;
    verse_reference: string;
    verse_text: string;
  }>;
}


// ==========================================
// TIPOS PARA ANOTAÇÕES E DESTAQUES
// ==========================================

export interface UserAnnotation {
  annotation_id: number;
  user_id: number;
  verse_id: number;
  char_start: number;
  char_end: number;
  annotation_text: string;
  note_content: string | null;
  annotation_type: string;
  formatting_json: string | null;
  created_at: string;
  updated_at: string;
}

export interface UserHighlight {
  highlight_id: number;
  user_id: number;
  verse_id: number;
  char_start: number;
  char_end: number;
  highlight_text: string;
  color_id: number | null;
  created_at: string;
  updated_at: string;
}

// ==========================================
// FUNÇÕES CRUD PARA ANOTAÇÕES
// ==========================================

/**
 * Obtém o verse_id a partir da referência do versículo
 */
export function getVerseIdByReference(verseReference: string): number | null {
  const db = getBibleDb();
  const result = db.prepare(`
    SELECT verse_id FROM verses WHERE verse_reference = ?
  `).get(verseReference) as { verse_id: number } | undefined;
  return result?.verse_id ?? null;
}

/**
 * Cria uma nova anotação
 */
export function createAnnotation(
  userId: number,
  verseId: number,
  charStart: number,
  charEnd: number,
  annotationText: string,
  annotationType: string = 'note',
  formattingJson: string | null = null
): UserAnnotation {
  const db = getBibleDb();
  const now = new Date().toISOString();
  
  const stmt = db.prepare(`
    INSERT INTO user_annotations (
      user_id, verse_id, char_start, char_end, 
      annotation_text, annotation_type, formatting_json, 
      created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  
  const result = stmt.run(
    userId, verseId, charStart, charEnd,
    annotationText, annotationType, formattingJson,
    now, now
  );
  
  return {
    annotation_id: result.lastInsertRowid as number,
    user_id: userId,
    verse_id: verseId,
    char_start: charStart,
    char_end: charEnd,
    annotation_text: annotationText,
    note_content: null,
    annotation_type: annotationType,
    formatting_json: formattingJson,
    created_at: now,
    updated_at: now,
  };
}

/**
 * Obtém anotações de um versículo para um usuário
 */
export function getAnnotationsByVerse(userId: number, verseId: number): UserAnnotation[] {
  const db = getBibleDb();
  return db.prepare(`
    SELECT * FROM user_annotations 
    WHERE user_id = ? AND verse_id = ?
    ORDER BY char_start ASC
  `).all(userId, verseId) as UserAnnotation[];
}

/**
 * Obtém todas as anotações de um usuário
 */
export function getAllAnnotationsByUser(userId: number, limit: number = 100): UserAnnotation[] {
  const db = getBibleDb();
  return db.prepare(`
    SELECT * FROM user_annotations 
    WHERE user_id = ?
    ORDER BY updated_at DESC
    LIMIT ?
  `).all(userId, limit) as UserAnnotation[];
}

/**
 * Obtém anotações de um usuário com informações do versículo
 */
export function getAnnotationsWithVerseInfo(userId: number, limit: number = 100): Array<UserAnnotation & { verse_reference: string }> {
  const db = getBibleDb();
  return db.prepare(`
    SELECT ua.*, v.verse_reference
    FROM user_annotations ua
    JOIN verses v ON ua.verse_id = v.verse_id
    WHERE ua.user_id = ?
    ORDER BY ua.updated_at DESC
    LIMIT ?
  `).all(userId, limit) as Array<UserAnnotation & { verse_reference: string }>;
}

/**
 * Atualiza uma anotação
 */
export function updateAnnotation(
  annotationId: number,
  userId: number,
  formattingJson: string,
  annotationType?: string
): boolean {
  const db = getBibleDb();
  const now = new Date().toISOString();
  
  let query = `
    UPDATE user_annotations 
    SET formatting_json = ?, updated_at = ?
  `;
  const params: (string | number)[] = [formattingJson, now];
  
  if (annotationType) {
    query += `, annotation_type = ?`;
    params.push(annotationType);
  }
  
  query += ` WHERE annotation_id = ? AND user_id = ?`;
  params.push(annotationId, userId);
  
  const result = db.prepare(query).run(...params);
  return result.changes > 0;
}

/**
 * Deleta uma anotação
 */
export function deleteAnnotation(annotationId: number, userId: number): boolean {
  const db = getBibleDb();
  const result = db.prepare(`
    DELETE FROM user_annotations 
    WHERE annotation_id = ? AND user_id = ?
  `).run(annotationId, userId);
  return result.changes > 0;
}

// ==========================================
// FUNÇÕES CRUD PARA DESTAQUES
// ==========================================

/**
 * Cria um novo destaque
 */
export function createHighlight(
  userId: number,
  verseId: number,
  charStart: number,
  charEnd: number,
  highlightText: string,
  colorId: number | null = null
): UserHighlight {
  const db = getBibleDb();
  const now = new Date().toISOString();
  
  const stmt = db.prepare(`
    INSERT INTO user_highlights (
      user_id, verse_id, char_start, char_end, 
      highlight_text, color_id, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  
  const result = stmt.run(
    userId, verseId, charStart, charEnd,
    highlightText, colorId, now, now
  );
  
  return {
    highlight_id: result.lastInsertRowid as number,
    user_id: userId,
    verse_id: verseId,
    char_start: charStart,
    char_end: charEnd,
    highlight_text: highlightText,
    color_id: colorId,
    created_at: now,
    updated_at: now,
  };
}

/**
 * Obtém destaques de um versículo para um usuário
 */
export function getHighlightsByVerse(userId: number, verseId: number): UserHighlight[] {
  const db = getBibleDb();
  return db.prepare(`
    SELECT * FROM user_highlights 
    WHERE user_id = ? AND verse_id = ?
    ORDER BY char_start ASC
  `).all(userId, verseId) as UserHighlight[];
}

/**
 * Obtém todos os destaques de um usuário
 */
export function getAllHighlightsByUser(userId: number, limit: number = 500): UserHighlight[] {
  const db = getBibleDb();
  return db.prepare(`
    SELECT * FROM user_highlights 
    WHERE user_id = ?
    ORDER BY updated_at DESC
    LIMIT ?
  `).all(userId, limit) as UserHighlight[];
}

/**
 * Obtém destaques de um usuário com informações do versículo
 */
export function getHighlightsWithVerseInfo(userId: number, limit: number = 500): Array<UserHighlight & { verse_reference: string }> {
  const db = getBibleDb();
  return db.prepare(`
    SELECT uh.*, v.verse_reference
    FROM user_highlights uh
    JOIN verses v ON uh.verse_id = v.verse_id
    WHERE uh.user_id = ?
    ORDER BY uh.updated_at DESC
    LIMIT ?
  `).all(userId, limit) as Array<UserHighlight & { verse_reference: string }>;
}

/**
 * Atualiza um destaque
 */
export function updateHighlight(
  highlightId: number,
  userId: number,
  colorId: number | null
): boolean {
  const db = getBibleDb();
  const now = new Date().toISOString();
  
  const result = db.prepare(`
    UPDATE user_highlights 
    SET color_id = ?, updated_at = ?
    WHERE highlight_id = ? AND user_id = ?
  `).run(colorId, now, highlightId, userId);
  
  return result.changes > 0;
}

/**
 * Deleta um destaque
 */
export function deleteHighlight(highlightId: number, userId: number): boolean {
  const db = getBibleDb();
  const result = db.prepare(`
    DELETE FROM user_highlights 
    WHERE highlight_id = ? AND user_id = ?
  `).run(highlightId, userId);
  return result.changes > 0;
}

/**
 * Obtém destaques e anotações de múltiplos versículos para um usuário
 * Útil para carregar dados de um capítulo inteiro
 */
export function getHighlightsAndAnnotationsByVerseIds(
  userId: number,
  verseIds: number[]
): { highlights: UserHighlight[]; annotations: UserAnnotation[] } {
  if (verseIds.length === 0) {
    return { highlights: [], annotations: [] };
  }
  
  const db = getBibleDb();
  const placeholders = verseIds.map(() => '?').join(',');
  
  const highlights = db.prepare(`
    SELECT * FROM user_highlights 
    WHERE user_id = ? AND verse_id IN (${placeholders})
    ORDER BY verse_id, char_start ASC
  `).all(userId, ...verseIds) as UserHighlight[];
  
  const annotations = db.prepare(`
    SELECT * FROM user_annotations 
    WHERE user_id = ? AND verse_id IN (${placeholders})
    ORDER BY verse_id, char_start ASC
  `).all(userId, ...verseIds) as UserAnnotation[];
  
  return { highlights, annotations };
}


/**
 * Obtém o verse_id a partir de book_code, chapter_number e verse_number
 */
export function getVerseIdByBookChapterVerse(
  bookCode: string,
  chapterNumber: number,
  verseNumber: number
): number | null {
  const db = getBibleDb();
  const result = db.prepare(`
    SELECT v.verse_id 
    FROM verses v
    JOIN chapters c ON v.chapter_id = c.chapter_id
    JOIN books b ON c.book_id = b.book_id
    WHERE UPPER(b.book_code) = UPPER(?) AND c.chapter_number = ? AND v.verse_number = ?
  `).get(bookCode, chapterNumber, verseNumber) as { verse_id: number } | undefined;
  return result?.verse_id ?? null;
}

// ==========================================
// MORFOLOGIA
// ==========================================

export interface GreekMorphology {
  morph_id: number;
  verse_id: number;
  word_position: number;
  word_form: string;
  lemma: string | null;
  part_of_speech: string | null;
  case_value: string | null;
  gender: string | null;
  number_value: string | null;
  person: string | null;
  tense: string | null;
  voice: string | null;
  mood: string | null;
  morphology_code: string | null;
}

export interface HebrewMorphology {
  morph_id: number;
  verse_id: number;
  word_position: number;
  word_form: string;
  lemma: string | null;
  part_of_speech: string | null;
  person: string | null;
  gender: string | null;
  number_value: string | null;
  tense: string | null;
  voice: string | null;
  mood: string | null;
  stem: string | null;
  morphology_code: string | null;
}

/**
 * Obtém análise morfológica de uma palavra com transliteração e definição do Strong's
 */
export function getWordMorphology(
  verseId: number,
  position: number,
  language: 'grc' | 'heb'
): (GreekMorphology | HebrewMorphology) & { transliteration?: string; strongsDefinition?: string; strongsNumber?: number } | null {
  const db = getBibleDb();
  
  let morphData: GreekMorphology | HebrewMorphology | undefined;
  
  if (language === 'grc') {
    morphData = db.prepare(`
      SELECT * FROM greek_morphology
      WHERE verse_id = ? AND word_position = ?
      LIMIT 1
    `).get(verseId, position) as GreekMorphology | undefined;
  } else {
    morphData = db.prepare(`
      SELECT * FROM hebrew_morphology
      WHERE verse_id = ? AND word_position = ?
      LIMIT 1
    `).get(verseId, position) as HebrewMorphology | undefined;
  }
  
  if (!morphData) {
    return null;
  }
  
  // Adicionar transliteração
  const transliteration = transliterate(morphData.word_form, language);
  
  // Buscar definição do Strong's se for grego
  let strongsDefinition: string | undefined;
  let strongsNumber: number | undefined;
  
  if (language === 'grc' && morphData.lemma) {
    // Tentar buscar pelo lema (remover diacríticos para busca)
    const lemmaSearch = morphData.lemma.replace(/[\(\)\|\^\\]/g, '');
    
    const lexiconEntry = db.prepare(`
      SELECT strong_greek_id, definition 
      FROM lexicon_entries 
      WHERE entry_key LIKE ? 
      LIMIT 1
    `).get(`%${lemmaSearch}%`) as { strong_greek_id: number; definition: string } | undefined;
    
    if (lexiconEntry) {
      strongsNumber = lexiconEntry.strong_greek_id;
      strongsDefinition = lexiconEntry.definition;
    }
  }
  
  return {
    ...morphData,
    transliteration,
    strongsDefinition,
    strongsNumber
  };
}

// ============================================================================
// LEXICON FUNCTIONS
// ============================================================================

export interface LexiconMetadata {
  lexicon_id: number;
  lexicon_code: string;
  lexicon_name: string;
  format_type: string;
  language: string;
  author: string | null;
  publication_year: number | null;
  description: string | null;
  total_entries: number | null;
}

export interface LexiconEntry {
  entry_id: number;
  lexicon_id: number;
  entry_key: string;
  definition: string;
  language: string;
  source_format: string | null;
  strong_greek_id: number | null;
  strong_hebrew_id: number | null;
  etymology: string | null;
  usage_examples: string | null;
  created_at: string;
  updated_at: string;
}

/**
 * Busca entrada do léxico por número Strong's
 */
export function getLexiconEntryByStrongs(strongsNumber: string): LexiconEntry | null {
  const db = getBibleDb();
  
  // Determinar se é grego (G) ou hebraico (H)
  const isGreek = strongsNumber.toUpperCase().startsWith('G');
  const isHebrew = strongsNumber.toUpperCase().startsWith('H');
  
  if (!isGreek && !isHebrew) {
    return null;
  }
  
  // Extrair número
  const number = parseInt(strongsNumber.substring(1));
  
  if (isNaN(number)) {
    return null;
  }
  
  const column = isGreek ? 'strong_greek_id' : 'strong_hebrew_id';
  
  const entry = db.prepare(`
    SELECT * FROM lexicon_entries
    WHERE ${column} = ?
    LIMIT 1
  `).get(number) as LexiconEntry | undefined;
  
  return entry || null;
}

/**
 * Busca entrada do léxico por chave (entry_key)
 */
export function getLexiconEntryByKey(lexiconCode: string, entryKey: string): LexiconEntry | null {
  const db = getBibleDb();
  
  const entry = db.prepare(`
    SELECT le.* FROM lexicon_entries le
    JOIN lexicon_metadata lm ON le.lexicon_id = lm.lexicon_id
    WHERE lm.lexicon_code = ? AND le.entry_key = ?
    LIMIT 1
  `).get(lexiconCode, entryKey) as LexiconEntry | undefined;
  
  return entry || null;
}

/**
 * Busca entradas do léxico por termo de pesquisa
 */
export function searchLexiconEntries(
  searchTerm: string,
  lexiconCode?: string,
  limit: number = 50
): LexiconEntry[] {
  const db = getBibleDb();
  
  let query = `
    SELECT le.* FROM lexicon_entries le
    JOIN lexicon_metadata lm ON le.lexicon_id = lm.lexicon_id
    WHERE (
      le.entry_key LIKE ? OR
      le.definition LIKE ? OR
      le.etymology LIKE ?
    )
  `;
  
  const params: any[] = [
    `%${searchTerm}%`,
    `%${searchTerm}%`,
    `%${searchTerm}%`
  ];
  
  if (lexiconCode) {
    query += ` AND lm.lexicon_code = ?`;
    params.push(lexiconCode);
  }
  
  query += ` ORDER BY le.entry_key LIMIT ?`;
  params.push(limit);
  
  const entries = db.prepare(query).all(...params) as LexiconEntry[];
  
  return entries;
}

/**
 * Lista todos os léxicos disponíveis
 */
export function getAllLexicons(): LexiconMetadata[] {
  const db = getBibleDb();
  
  const lexicons = db.prepare(`
    SELECT * FROM lexicon_metadata
    ORDER BY lexicon_name
  `).all() as LexiconMetadata[];
  
  return lexicons;
}

/**
 * Busca metadados de um léxico específico
 */
export function getLexiconMetadata(lexiconCode: string): LexiconMetadata | null {
  const db = getBibleDb();
  
  const lexicon = db.prepare(`
    SELECT * FROM lexicon_metadata
    WHERE lexicon_code = ?
    LIMIT 1
  `).get(lexiconCode) as LexiconMetadata | undefined;
  
  return lexicon || null;
}

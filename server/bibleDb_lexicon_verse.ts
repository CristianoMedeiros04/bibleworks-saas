import { getBibleDb } from './bibleDb';

/**
 * Interface para entrada de léxico
 */
export interface LexiconEntry {
  source: string;
  entry_key: string;
  definition: string;
  strongs_number?: string;
}

export interface LexiconsByVerse {
  lexicons: LexiconEntry[];
  dictionaries: LexiconEntry[];
}

/**
 * Busca todas as entradas de léxicos e dicionários relacionadas a um versículo
 * usando números Strong's da tabela word_strongs_mapping
 */
export function getLexiconEntriesByVerse(verseId: number): LexiconsByVerse {
  const db = getBibleDb();
  
  console.log(`[getLexiconEntriesByVerse] Getting lexicons for verse_id: ${verseId}`);

  // Get all Strong's numbers for this verse
  const strongsRows = db.prepare(`
    SELECT DISTINCT strongs_numbers
    FROM word_strongs_mapping
    WHERE verse_id = ?
  `).all(verseId) as Array<{ strongs_numbers: string }>;

  console.log(`[getLexiconEntriesByVerse] Found ${strongsRows.length} words with Strong's`);

  // Extract all unique Strong's numbers with their prefixes
  const hebrewStrongs = new Set<number>();
  const greekStrongs = new Set<number>();
  
  for (const row of strongsRows) {
    const numbers = row.strongs_numbers.split(',');
    for (const num of numbers) {
      const trimmed = num.trim();
      // Extract prefix (H or G) and number
      const match = trimmed.match(/^([HG])(\d+)/);
      if (match) {
        const prefix = match[1];
        const strongNum = parseInt(match[2], 10);
        
        if (prefix === 'H') {
          hebrewStrongs.add(strongNum);
        } else if (prefix === 'G') {
          greekStrongs.add(strongNum);
        }
      }
    }
  }

  console.log(`[getLexiconEntriesByVerse] Hebrew Strong's: ${Array.from(hebrewStrongs).join(', ')}`);
  console.log(`[getLexiconEntriesByVerse] Greek Strong's: ${Array.from(greekStrongs).join(', ')}`);

  const lexicons: LexiconEntry[] = [];
  const dictionaries: LexiconEntry[] = [];

  // Search for Hebrew Strong's entries
  if (hebrewStrongs.size > 0) {
    const placeholders = Array.from(hebrewStrongs).map(() => '?').join(',');
    const query = `
      SELECT 
        le.entry_key,
        le.definition,
        le.strong_hebrew_id,
        lm.lexicon_name
      FROM lexicon_entries le
      JOIN lexicon_metadata lm ON le.lexicon_id = lm.lexicon_id
      WHERE le.strong_hebrew_id IN (${placeholders})
    `;
    
    const results = db.prepare(query).all(...Array.from(hebrewStrongs)) as Array<{
      entry_key: string;
      definition: string;
      strong_hebrew_id: number;
      lexicon_name: string;
    }>;

    console.log(`[getLexiconEntriesByVerse] Found ${results.length} Hebrew lexicon entries`);

    for (const row of results) {
      const entry: LexiconEntry = {
        source: row.lexicon_name,
        entry_key: `H${row.strong_hebrew_id}`,
        definition: row.definition,
        strongs_number: row.strong_hebrew_id.toString(),
      };

      // Classify as lexicon (Strong's) or dictionary
      if (row.lexicon_name.includes("Strong")) {
        lexicons.push(entry);
      } else {
        dictionaries.push(entry);
      }
    }
  }

  // Search for Greek Strong's entries
  if (greekStrongs.size > 0) {
    const placeholders = Array.from(greekStrongs).map(() => '?').join(',');
    const query = `
      SELECT 
        le.entry_key,
        le.definition,
        le.strong_greek_id,
        lm.lexicon_name
      FROM lexicon_entries le
      JOIN lexicon_metadata lm ON le.lexicon_id = lm.lexicon_id
      WHERE le.strong_greek_id IN (${placeholders})
    `;
    
    const results = db.prepare(query).all(...Array.from(greekStrongs)) as Array<{
      entry_key: string;
      definition: string;
      strong_greek_id: number;
      lexicon_name: string;
    }>;

    console.log(`[getLexiconEntriesByVerse] Found ${results.length} Greek lexicon entries`);

    for (const row of results) {
      const entry: LexiconEntry = {
        source: row.lexicon_name,
        entry_key: `G${row.strong_greek_id}`,
        definition: row.definition,
        strongs_number: row.strong_greek_id.toString(),
      };

      // Classify as lexicon (Strong's) or dictionary
      if (row.lexicon_name.includes("Strong")) {
        lexicons.push(entry);
      } else {
        dictionaries.push(entry);
      }
    }
  }

  console.log(`[getLexiconEntriesByVerse] Result: ${lexicons.length} lexicons, ${dictionaries.length} dictionaries`);

  return {
    lexicons,
    dictionaries,
  };
}

/**
 * Busca metadados de todos os léxicos disponíveis
 */
export function getAllLexicons() {
  const db = getBibleDb();
  
  return db.prepare(`
    SELECT * FROM lexicon_metadata
    ORDER BY 
      CASE lexicon_code
        WHEN 'StrongsGreek' THEN 1
        WHEN 'StrongsHebrew' THEN 2
        WHEN 'Easton' THEN 3
        WHEN 'Smith' THEN 4
        ELSE 5
      END
  `).all();
}

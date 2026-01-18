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

export interface LexiconsByWord {
  lexicons: LexiconEntry[];
  dictionaries: LexiconEntry[];
}

/**
 * Busca todas as entradas de léxicos e dicionários para uma palavra específica
 * usando números Strong's da tabela word_strongs_mapping
 */
export function getLexiconEntriesByWord(verseId: number, wordPosition: number): LexiconsByWord {
  const db = getBibleDb();
  
  console.log(`[getLexiconEntriesByWord] Getting lexicons for verse_id: ${verseId}, position: ${wordPosition}`);

  // Get Strong's numbers for this specific word
  const wordData = db.prepare(`
    SELECT strongs_numbers
    FROM word_strongs_mapping
    WHERE verse_id = ? AND word_position = ?
  `).get(verseId, wordPosition) as { strongs_numbers: string } | undefined;

  if (!wordData) {
    console.log(`[getLexiconEntriesByWord] No word data found`);
    return { lexicons: [], dictionaries: [] };
  }

  console.log(`[getLexiconEntriesByWord] Found Strong's: ${wordData.strongs_numbers}`);

  // Extract Strong's numbers with their prefixes
  const hebrewStrongs = new Set<number>();
  const greekStrongs = new Set<number>();
  
  const numbers = wordData.strongs_numbers.split(',');
  for (const num of numbers) {
    const trimmed = num.trim();
    // Extract prefix (H or G) and number, ignoring any suffix letters (like G in H7225G)
    const match = trimmed.match(/^([HG])(\d+)[A-Z]?/);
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

  console.log(`[getLexiconEntriesByWord] Hebrew Strong's: ${Array.from(hebrewStrongs).join(', ')}`);
  console.log(`[getLexiconEntriesByWord] Greek Strong's: ${Array.from(greekStrongs).join(', ')}`);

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

    console.log(`[getLexiconEntriesByWord] Found ${results.length} Hebrew lexicon entries`);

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

    console.log(`[getLexiconEntriesByWord] Found ${results.length} Greek lexicon entries`);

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

  console.log(`[getLexiconEntriesByWord] Result: ${lexicons.length} lexicons, ${dictionaries.length} dictionaries`);

  return {
    lexicons,
    dictionaries,
  };
}

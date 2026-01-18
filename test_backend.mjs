import Database from 'better-sqlite3';

const db = new Database('/home/ubuntu/bibleworks_saas/bibleworks_complete_v2.1.db', { readonly: true });

// Obter version_id da BHS
const version = db.prepare('SELECT version_id FROM text_versions WHERE version_code = ?').get('BHS');
console.log('BHS version_id:', version.version_id);

// Simular query do backend para Gen 1:1
const verses = db.prepare(`
  SELECT v.verse_number, v.verse_reference, vv.verse_text
  FROM version_verses vv
  JOIN verses v ON vv.verse_id = v.verse_id
  JOIN chapters c ON v.chapter_id = c.chapter_id
  JOIN books b ON c.book_id = b.book_id
  WHERE vv.version_id = ? 
    AND b.book_code = ? 
    AND c.chapter_number = ?
  ORDER BY v.verse_number
  LIMIT 3
`).all(version.version_id, 'Gen', 1);

console.log('\nPrimeiros 3 versículos de Gênesis 1 (BHS):');
verses.forEach(v => {
  console.log(`\n${v.verse_reference}:`);
  console.log(`  Texto: ${v.verse_text.substring(0, 100)}...`);
});

db.close();

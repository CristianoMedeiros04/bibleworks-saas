import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const SOURCE_DB = '/home/ubuntu/upload/v27_database.db';
const TARGET_DB = path.join(__dirname, 'bibleworks_v27_minimal.db');

console.log('📖 Iniciando cópia de versículos bíblicos...\n');

const sourceDb = new Database(SOURCE_DB, { readonly: true });
const targetDb = new Database(TARGET_DB);

try {
  // IDs das versões que queremos copiar
  const VERSION_IDS = {
    ARA: 354,
    NA28: 220,
    WTT: 450
  };

  console.log('🔍 Verificando versões no banco fonte:');
  const versions = sourceDb.prepare(`
    SELECT version_id, version_code, version_name, language_code
    FROM text_versions
    WHERE version_id IN (?, ?, ?)
  `).all(VERSION_IDS.ARA, VERSION_IDS.NA28, VERSION_IDS.WTT);
  
  versions.forEach(v => {
    console.log(`  ✓ ${v.version_code} - ${v.version_name} (${v.language_code})`);
  });
  console.log('');

  // Desabilitar foreign keys temporariamente
  console.log('⚙️  Desabilitando foreign keys...');
  targetDb.prepare('PRAGMA foreign_keys = OFF').run();
  
  // Limpar tabelas de destino
  console.log('🗑️  Limpando tabelas de destino...');
  targetDb.prepare('DELETE FROM version_verses').run();
  targetDb.prepare('DELETE FROM verses').run();
  console.log('  ✓ Tabelas limpas\n');

  // Copiar verses (referências únicas)
  console.log('📝 Copiando referências de versículos...');
  const versesQuery = sourceDb.prepare(`
    SELECT DISTINCT
      v.verse_id,
      v.chapter_id,
      v.verse_number,
      v.verse_reference,
      v.word_count
    FROM verses v
    JOIN version_verses vv ON v.verse_id = vv.verse_id
    WHERE vv.version_id IN (?, ?, ?)
    ORDER BY v.verse_id
  `);
  
  const verses = versesQuery.all(VERSION_IDS.ARA, VERSION_IDS.NA28, VERSION_IDS.WTT);
  
  const insertVerse = targetDb.prepare(`
    INSERT INTO verses (verse_id, chapter_id, verse_number, verse_reference, word_count)
    VALUES (?, ?, ?, ?, ?)
  `);
  
  const insertVerses = targetDb.transaction((verses) => {
    for (const verse of verses) {
      insertVerse.run(
        verse.verse_id,
        verse.chapter_id,
        verse.verse_number,
        verse.verse_reference,
        verse.word_count || 0
      );
    }
  });
  
  insertVerses(verses);
  console.log(`  ✓ ${verses.length} referências copiadas\n`);

  // Copiar version_verses para cada versão
  for (const [versionKey, versionId] of Object.entries(VERSION_IDS)) {
    console.log(`📚 Copiando versículos da versão ${versionKey}...`);
    
    const versionVersesQuery = sourceDb.prepare(`
      SELECT 
        vv.version_id,
        vv.verse_id,
        vv.verse_text
      FROM version_verses vv
      WHERE vv.version_id = ?
      ORDER BY vv.verse_id
    `);
    
    const versionVerses = versionVersesQuery.all(versionId);
    
    const insertVersionVerse = targetDb.prepare(`
      INSERT INTO version_verses (version_id, verse_id, verse_text)
      VALUES (?, ?, ?)
    `);
    
    const insertVersionVerses = targetDb.transaction((verses) => {
      for (const vv of verses) {
        insertVersionVerse.run(vv.version_id, vv.verse_id, vv.verse_text);
      }
    });
    
    insertVersionVerses(versionVerses);
    console.log(`  ✓ ${versionVerses.length} versículos copiados\n`);
  }

  // Verificar resultados
  console.log('✅ Verificando resultados no banco de destino:');
  const stats = targetDb.prepare(`
    SELECT 
      tv.version_code,
      tv.version_name,
      COUNT(vv.version_verse_id) as total
    FROM text_versions tv
    LEFT JOIN version_verses vv ON tv.version_id = vv.version_id
    WHERE tv.version_id IN (?, ?, ?)
    GROUP BY tv.version_id
  `).all(VERSION_IDS.ARA, VERSION_IDS.NA28, VERSION_IDS.WTT);
  
  stats.forEach(s => {
    console.log(`  ${s.version_code}: ${s.total.toLocaleString()} versículos`);
  });
  
  const totalVerses = targetDb.prepare('SELECT COUNT(*) as count FROM verses').get();
  console.log(`\n  Total de referências únicas: ${totalVerses.count.toLocaleString()}`);
  
  // Reabilitar foreign keys
  console.log('\n⚙️  Reabilitando foreign keys...');
  targetDb.prepare('PRAGMA foreign_keys = ON').run();
  
  console.log('🎉 Cópia concluída com sucesso!');

} catch (error) {
  console.error('❌ Erro durante a cópia:', error);
  throw error;
} finally {
  sourceDb.close();
  targetDb.close();
}

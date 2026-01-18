#!/usr/bin/env node
import Database from 'better-sqlite3';
// Usando mysql2 diretamente
import mysql from 'mysql2/promise';
// Schema não necessário para esta operação
import * as dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Carregar variáveis de ambiente
dotenv.config({ path: join(__dirname, '../.env') });

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.error('❌ DATABASE_URL não encontrada');
  process.exit(1);
}

async function importCrossReferences() {
  console.log('🔗 Conectando ao MySQL...');
  
  const connection = await mysql.createConnection(DATABASE_URL);
  
  console.log('✓ Conexão estabelecida\n');
  
  // Limpar tabela
  console.log('🗑️  Limpando tabela cross_references...');
  await connection.execute('TRUNCATE TABLE cross_references');
  console.log('✓ Tabela limpa\n');
  
  let totalImported = 0;
  const batchSize = 1000;
  
  // Processar cada arquivo
  for (let fileNum = 0; fileNum < 7; fileNum++) {
    const dbFile = `/home/ubuntu/cross_ref_${fileNum}.db`;
    console.log(`📖 Processando ${dbFile}...`);
    
    try {
      const sqlite = new Database(dbFile, { readonly: true });
      
      // Contar registros
      const countResult = sqlite.prepare('SELECT COUNT(*) as count FROM cross_references').get();
      const count = countResult.count;
      console.log(`  ${count.toLocaleString()} referências encontradas`);
      
      // Buscar todas as referências
      const stmt = sqlite.prepare(`
        SELECT from_book, from_chapter, from_verse, 
               to_book, to_chapter, to_verse_start, to_verse_end, votes
        FROM cross_references
      `);
      
      const rows = stmt.all();
      let batch = [];
      let processed = 0;
      
      for (const row of rows) {
        batch.push([
          row.from_book,
          row.from_chapter,
          row.from_verse,
          row.to_book,
          row.to_chapter,
          row.to_verse_start,
          row.to_verse_end,
          row.votes || 0
        ]);
        processed++;
        
        // Inserir em lotes
        if (batch.length >= batchSize) {
          await connection.query(`
            INSERT INTO cross_references 
            (from_book, from_chapter, from_verse, to_book, to_chapter, 
             to_verse_start, to_verse_end, votes)
            VALUES ?
          `, [batch]);
          
          totalImported += batch.length;
          batch = [];
          
          if (processed % 10000 === 0) {
            const percent = Math.floor((processed / count) * 100);
            console.log(`  Progresso: ${processed.toLocaleString()}/${count.toLocaleString()} (${percent}%)`);
          }
        }
      }
      
      // Inserir lote final
      if (batch.length > 0) {
        await connection.query(`
          INSERT INTO cross_references 
          (from_book, from_chapter, from_verse, to_book, to_chapter, 
           to_verse_start, to_verse_end, votes)
          VALUES ?
        `, [batch]);
        totalImported += batch.length;
      }
      
      console.log(`  ✓ Arquivo ${fileNum} concluído\n`);
      sqlite.close();
      
    } catch (error) {
      console.error(`  ❌ Erro ao processar arquivo ${fileNum}:`, error.message);
    }
  }
  
  // Criar índices
  console.log('📊 Criando índices...');
  try {
    await connection.execute(`
      CREATE INDEX IF NOT EXISTS idx_from_verse 
      ON cross_references(from_book, from_chapter, from_verse)
    `);
    console.log('  ✓ Índice idx_from_verse criado');
  } catch (e) {
    console.log('  ℹ️  Índice idx_from_verse já existe');
  }
  
  try {
    await connection.execute(`
      CREATE INDEX IF NOT EXISTS idx_to_verse 
      ON cross_references(to_book, to_chapter, to_verse_start)
    `);
    console.log('  ✓ Índice idx_to_verse criado');
  } catch (e) {
    console.log('  ℹ️  Índice idx_to_verse já existe');
  }
  
  // Verificar total
  const [result] = await connection.execute('SELECT COUNT(*) as count FROM cross_references');
  const finalCount = result[0].count;
  
  console.log('\n' + '='.repeat(60));
  console.log('✅ IMPORTAÇÃO CONCLUÍDA!');
  console.log(`Total de referências importadas: ${finalCount.toLocaleString()}`);
  console.log('='.repeat(60));
  
  await connection.end();
}

// Executar
importCrossReferences().catch(error => {
  console.error('\n❌ ERRO:', error);
  process.exit(1);
});

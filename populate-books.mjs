import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, 'bibleworks_v27_minimal.db');

const books = [
  // Antigo Testamento (testament_id: 1)
  { code: 'GEN', name: 'Gênesis', nameEn: 'Genesis', order: 1, testamentId: 1, chapterCount: 50 },
  { code: 'EXO', name: 'Êxodo', nameEn: 'Exodus', order: 2, testamentId: 1, chapterCount: 40 },
  { code: 'LEV', name: 'Levítico', nameEn: 'Leviticus', order: 3, testamentId: 1, chapterCount: 27 },
  { code: 'NUM', name: 'Números', nameEn: 'Numbers', order: 4, testamentId: 1, chapterCount: 36 },
  { code: 'DEU', name: 'Deuteronômio', nameEn: 'Deuteronomy', order: 5, testamentId: 1, chapterCount: 34 },
  { code: 'JOS', name: 'Josué', nameEn: 'Joshua', order: 6, testamentId: 1, chapterCount: 24 },
  { code: 'JDG', name: 'Juízes', nameEn: 'Judges', order: 7, testamentId: 1, chapterCount: 21 },
  { code: 'RUT', name: 'Rute', nameEn: 'Ruth', order: 8, testamentId: 1, chapterCount: 4 },
  { code: '1SA', name: '1 Samuel', nameEn: '1 Samuel', order: 9, testamentId: 1, chapterCount: 31 },
  { code: '2SA', name: '2 Samuel', nameEn: '2 Samuel', order: 10, testamentId: 1, chapterCount: 24 },
  { code: '1KI', name: '1 Reis', nameEn: '1 Kings', order: 11, testamentId: 1, chapterCount: 22 },
  { code: '2KI', name: '2 Reis', nameEn: '2 Kings', order: 12, testamentId: 1, chapterCount: 25 },
  { code: '1CH', name: '1 Crônicas', nameEn: '1 Chronicles', order: 13, testamentId: 1, chapterCount: 29 },
  { code: '2CH', name: '2 Crônicas', nameEn: '2 Chronicles', order: 14, testamentId: 1, chapterCount: 36 },
  { code: 'EZR', name: 'Esdras', nameEn: 'Ezra', order: 15, testamentId: 1, chapterCount: 10 },
  { code: 'NEH', name: 'Neemias', nameEn: 'Nehemiah', order: 16, testamentId: 1, chapterCount: 13 },
  { code: 'EST', name: 'Ester', nameEn: 'Esther', order: 17, testamentId: 1, chapterCount: 10 },
  { code: 'JOB', name: 'Jó', nameEn: 'Job', order: 18, testamentId: 1, chapterCount: 42 },
  { code: 'PSA', name: 'Salmos', nameEn: 'Psalms', order: 19, testamentId: 1, chapterCount: 150 },
  { code: 'PRO', name: 'Provérbios', nameEn: 'Proverbs', order: 20, testamentId: 1, chapterCount: 31 },
  { code: 'ECC', name: 'Eclesiastes', nameEn: 'Ecclesiastes', order: 21, testamentId: 1, chapterCount: 12 },
  { code: 'SNG', name: 'Cânticos', nameEn: 'Song of Solomon', order: 22, testamentId: 1, chapterCount: 8 },
  { code: 'ISA', name: 'Isaías', nameEn: 'Isaiah', order: 23, testamentId: 1, chapterCount: 66 },
  { code: 'JER', name: 'Jeremias', nameEn: 'Jeremiah', order: 24, testamentId: 1, chapterCount: 52 },
  { code: 'LAM', name: 'Lamentações', nameEn: 'Lamentations', order: 25, testamentId: 1, chapterCount: 5 },
  { code: 'EZK', name: 'Ezequiel', nameEn: 'Ezekiel', order: 26, testamentId: 1, chapterCount: 48 },
  { code: 'DAN', name: 'Daniel', nameEn: 'Daniel', order: 27, testamentId: 1, chapterCount: 12 },
  { code: 'HOS', name: 'Oséias', nameEn: 'Hosea', order: 28, testamentId: 1, chapterCount: 14 },
  { code: 'JOL', name: 'Joel', nameEn: 'Joel', order: 29, testamentId: 1, chapterCount: 3 },
  { code: 'AMO', name: 'Amós', nameEn: 'Amos', order: 30, testamentId: 1, chapterCount: 9 },
  { code: 'OBA', name: 'Obadias', nameEn: 'Obadiah', order: 31, testamentId: 1, chapterCount: 1 },
  { code: 'JON', name: 'Jonas', nameEn: 'Jonah', order: 32, testamentId: 1, chapterCount: 4 },
  { code: 'MIC', name: 'Miquéias', nameEn: 'Micah', order: 33, testamentId: 1, chapterCount: 7 },
  { code: 'NAM', name: 'Naum', nameEn: 'Nahum', order: 34, testamentId: 1, chapterCount: 3 },
  { code: 'HAB', name: 'Habacuque', nameEn: 'Habakkuk', order: 35, testamentId: 1, chapterCount: 3 },
  { code: 'ZEP', name: 'Sofonias', nameEn: 'Zephaniah', order: 36, testamentId: 1, chapterCount: 3 },
  { code: 'HAG', name: 'Ageu', nameEn: 'Haggai', order: 37, testamentId: 1, chapterCount: 2 },
  { code: 'ZEC', name: 'Zacarias', nameEn: 'Zechariah', order: 38, testamentId: 1, chapterCount: 14 },
  { code: 'MAL', name: 'Malaquias', nameEn: 'Malachi', order: 39, testamentId: 1, chapterCount: 4 },
  
  // Novo Testamento (testament_id: 2)
  { code: 'MAT', name: 'Mateus', nameEn: 'Matthew', order: 40, testamentId: 2, chapterCount: 28 },
  { code: 'MRK', name: 'Marcos', nameEn: 'Mark', order: 41, testamentId: 2, chapterCount: 16 },
  { code: 'LUK', name: 'Lucas', nameEn: 'Luke', order: 42, testamentId: 2, chapterCount: 24 },
  { code: 'JHN', name: 'João', nameEn: 'John', order: 43, testamentId: 2, chapterCount: 21 },
  { code: 'ACT', name: 'Atos', nameEn: 'Acts', order: 44, testamentId: 2, chapterCount: 28 },
  { code: 'ROM', name: 'Romanos', nameEn: 'Romans', order: 45, testamentId: 2, chapterCount: 16 },
  { code: '1CO', name: '1 Coríntios', nameEn: '1 Corinthians', order: 46, testamentId: 2, chapterCount: 16 },
  { code: '2CO', name: '2 Coríntios', nameEn: '2 Corinthians', order: 47, testamentId: 2, chapterCount: 13 },
  { code: 'GAL', name: 'Gálatas', nameEn: 'Galatians', order: 48, testamentId: 2, chapterCount: 6 },
  { code: 'EPH', name: 'Efésios', nameEn: 'Ephesians', order: 49, testamentId: 2, chapterCount: 6 },
  { code: 'PHP', name: 'Filipenses', nameEn: 'Philippians', order: 50, testamentId: 2, chapterCount: 4 },
  { code: 'COL', name: 'Colossenses', nameEn: 'Colossians', order: 51, testamentId: 2, chapterCount: 4 },
  { code: '1TH', name: '1 Tessalonicenses', nameEn: '1 Thessalonians', order: 52, testamentId: 2, chapterCount: 5 },
  { code: '2TH', name: '2 Tessalonicenses', nameEn: '2 Thessalonians', order: 53, testamentId: 2, chapterCount: 3 },
  { code: '1TI', name: '1 Timóteo', nameEn: '1 Timothy', order: 54, testamentId: 2, chapterCount: 6 },
  { code: '2TI', name: '2 Timóteo', nameEn: '2 Timothy', order: 55, testamentId: 2, chapterCount: 4 },
  { code: 'TIT', name: 'Tito', nameEn: 'Titus', order: 56, testamentId: 2, chapterCount: 3 },
  { code: 'PHM', name: 'Filemom', nameEn: 'Philemon', order: 57, testamentId: 2, chapterCount: 1 },
  { code: 'HEB', name: 'Hebreus', nameEn: 'Hebrews', order: 58, testamentId: 2, chapterCount: 13 },
  { code: 'JAS', name: 'Tiago', nameEn: 'James', order: 59, testamentId: 2, chapterCount: 5 },
  { code: '1PE', name: '1 Pedro', nameEn: '1 Peter', order: 60, testamentId: 2, chapterCount: 5 },
  { code: '2PE', name: '2 Pedro', nameEn: '2 Peter', order: 61, testamentId: 2, chapterCount: 3 },
  { code: '1JN', name: '1 João', nameEn: '1 John', order: 62, testamentId: 2, chapterCount: 5 },
  { code: '2JN', name: '2 João', nameEn: '2 John', order: 63, testamentId: 2, chapterCount: 1 },
  { code: '3JN', name: '3 João', nameEn: '3 John', order: 64, testamentId: 2, chapterCount: 1 },
  { code: 'JUD', name: 'Judas', nameEn: 'Jude', order: 65, testamentId: 2, chapterCount: 1 },
  { code: 'REV', name: 'Apocalipse', nameEn: 'Revelation', order: 66, testamentId: 2, chapterCount: 22 },
];

const db = new Database(DB_PATH);

try {
  console.log('🔄 Limpando tabela books...');
  db.prepare('DELETE FROM books').run();
  
  console.log('📚 Inserindo 66 livros da Bíblia...');
  const insert = db.prepare(`
    INSERT INTO books (book_code, book_name, book_name_english, testament_id, book_order, chapter_count, is_apocryphal)
    VALUES (@code, @name, @nameEn, @testamentId, @order, @chapterCount, 0)
  `);
  
  const insertMany = db.transaction((books) => {
    for (const book of books) {
      insert.run(book);
    }
  });
  
  insertMany(books);
  
  const count = db.prepare('SELECT COUNT(*) as count FROM books').get();
  console.log(`✅ ${count.count} livros inseridos com sucesso!`);
  
  // Verificar se Romanos foi inserido
  const romans = db.prepare('SELECT * FROM books WHERE book_code = ?').get('ROM');
  if (romans) {
    console.log(`✅ Romanos encontrado: ${romans.book_name} (ordem ${romans.book_order})`);
  }
  
} catch (error) {
  console.error('❌ Erro ao popular books:', error);
} finally {
  db.close();
}

import { readFileSync } from 'fs';

const jsonContent = readFileSync('client/src/data/bibleOutlines.json', 'utf8');
const bibleOutlines = JSON.parse(jsonContent);

console.log('=== TESTE DE ACESSO AO OUTLINE ===\n');

const testBooks = ['Genesis', 'Exodus', 'Matthew', 'John', 'Romans', 'Revelation'];

testBooks.forEach(book => {
  const bookData = bibleOutlines[book];
  if (bookData) {
    console.log(`✅ ${book}:`);
    console.log(`   - Nome: ${bookData.name}`);
    console.log(`   - Seções: ${bookData.sections?.length || 0}`);
    if (bookData.sections && bookData.sections.length > 0) {
      console.log(`   - Primeira seção: ${bookData.sections[0].title}`);
    }
  } else {
    console.log(`❌ ${book}: NÃO ENCONTRADO`);
  }
});

console.log('\n=== TESTE DE MAPEAMENTO ===\n');

const bookNameMapping = {
  "Gênesis": "Genesis",
  "Êxodo": "Exodus",
  "Mateus": "Matthew",
  "João": "John",
  "Romanos": "Romans",
  "Apocalipse": "Revelation"
};

Object.entries(bookNameMapping).forEach(([pt, en]) => {
  const bookData = bibleOutlines[en];
  if (bookData && bookData.sections) {
    console.log(`✅ ${pt} → ${en}: ${bookData.sections.length} seções`);
  } else {
    console.log(`❌ ${pt} → ${en}: FALHOU`);
  }
});


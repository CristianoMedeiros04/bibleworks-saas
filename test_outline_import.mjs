import { readFileSync } from 'fs';

const jsonContent = readFileSync('client/src/data/bibleOutlines.json', 'utf8');
const bibleOutlines = JSON.parse(jsonContent);

console.log('=== TESTE DE IMPORT DO BIBLE OUTLINES ===\n');

console.log('Total de livros no JSON:', Object.keys(bibleOutlines).length);
console.log('\nPrimeiros 10 livros:');
Object.keys(bibleOutlines).slice(0, 10).forEach((book, i) => {
  console.log(`  ${i+1}. ${book}`);
});

console.log('\n=== TESTE DE ACESSO ===');
console.log('Genesis existe?', 'Genesis' in bibleOutlines);
console.log('Exodus existe?', 'Exodus' in bibleOutlines);
console.log('Matthew existe?', 'Matthew' in bibleOutlines);

console.log('\n=== ESTRUTURA DE GENESIS ===');
if (bibleOutlines.Genesis) {
  console.log('Genesis tem', bibleOutlines.Genesis.length, 'seções principais');
  console.log('Primeira seção:', bibleOutlines.Genesis[0].title);
}

console.log('\n=== ESTRUTURA DE EXODUS ===');
if (bibleOutlines.Exodus) {
  console.log('Exodus tem', bibleOutlines.Exodus.length, 'seções principais');
  console.log('Primeira seção:', bibleOutlines.Exodus[0].title);
} else {
  console.log('❌ ERRO: Exodus não encontrado!');
}


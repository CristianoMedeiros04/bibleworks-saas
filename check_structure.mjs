import { readFileSync } from 'fs';

const jsonContent = readFileSync('client/src/data/bibleOutlines.json', 'utf8');
const bibleOutlines = JSON.parse(jsonContent);

console.log('=== ESTRUTURA DO JSON ===\n');

console.log('Tipo de bibleOutlines:', typeof bibleOutlines);
console.log('É array?', Array.isArray(bibleOutlines));
console.log('Keys:', Object.keys(bibleOutlines).slice(0, 5));

console.log('\n=== ESTRUTURA DE GENESIS ===');
console.log('Tipo de Genesis:', typeof bibleOutlines.Genesis);
console.log('É array?', Array.isArray(bibleOutlines.Genesis));
console.log('Keys de Genesis:', Object.keys(bibleOutlines.Genesis || {}).slice(0, 10));

console.log('\n=== CONTEÚDO DE GENESIS (primeiros 500 chars) ===');
console.log(JSON.stringify(bibleOutlines.Genesis, null, 2).substring(0, 500));


import { transliterateHebrew, transliterateGreek } from './server/transliteration.ts';

console.log('=== TESTES DE TRANSLITERAÇÃO ===');
console.log('');
console.log('Hebraico:');
console.log('בְּרֵאשִׁית ->', transliterateHebrew('בְּרֵאשִׁית'));
console.log('אֱלֹהִים ->', transliterateHebrew('אֱלֹהִים'));
console.log('');
console.log('Grego:');
console.log('λόγος ->', transliterateGreek('λόγος'));
console.log('Χριστός ->', transliterateGreek('Χριστός'));
console.log('ἀγάπη ->', transliterateGreek('ἀγάπη'));

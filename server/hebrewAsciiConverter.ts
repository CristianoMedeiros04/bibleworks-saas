/**
 * Conversor de transliteração hebraica ASCII para padrão acadêmico
 * Converte formato do banco (ex: B.: R")$IYT) para formato mais legível (bərēʾšîṯ)
 */

/**
 * Converte transliteração ASCII hebraica para formato acadêmico com diacríticos
 * @param asciiText Texto em formato ASCII (ex: "B.: R")$IYT")
 * @returns Texto em formato acadêmico (ex: "bərēʾšîṯ")
 */
export function convertHebrewAsciiToAcademic(asciiText: string): string {
  if (!asciiText || asciiText.trim().length === 0) {
    return '';
  }

  let result = asciiText;

  // Substituições diretas em ordem específica
  
  // 1. Vogais longas (letra + dois pontos)
  result = result.replace(/A:/gi, 'ā');
  result = result.replace(/E:/gi, 'ē');
  result = result.replace(/I:/gi, 'î');
  result = result.replace(/O:/gi, 'ō');
  result = result.replace(/U:/gi, 'ū');

  // 2. Consoantes especiais (escapar regex)
  const replacements: Array<[string, string]> = [
    ['\\)', 'ʾ'],  // aleph
    ["'", 'ʿ'],    // ayin
    ['X', 'ḥ'],    // chet
    ['C', 'ṣ'],    // tsade
    ['\\$', 'š'],  // shin (escapar $)
    ['Q', 'q'],    // qof
  ];

  for (const [pattern, replacement] of replacements) {
    result = result.replace(new RegExp(pattern, 'g'), replacement);
  }

  // 3. Shva (ponto após consoante)
  result = result.replace(/([bcdfghjklmnpqrstvwxyzḥṣšʾʿ])\./gi, '$1ə');

  // 4. Remover caracteres especiais
  result = result.replace(/"/g, '');  // aspas duplas
  result = result.replace(/\./g, '');  // pontos restantes
  result = result.replace(/:/g, '');   // dois pontos restantes
  result = result.replace(/[-_]/g, ''); // hífens e underscores

  // 5. Converter letras maiúsculas restantes para minúsculas
  // Consoantes comuns
  result = result.replace(/Y/g, 'y');
  result = result.replace(/W/g, 'w');
  result = result.replace(/H/g, 'h');
  result = result.replace(/M/g, 'm');
  result = result.replace(/N/g, 'n');
  result = result.replace(/P/g, 'p');
  result = result.replace(/R/g, 'r');
  result = result.replace(/G/g, 'g');
  result = result.replace(/D/g, 'd');
  result = result.replace(/B/g, 'b');
  result = result.replace(/L/g, 'l');
  result = result.replace(/Z/g, 'z');
  result = result.replace(/T/g, 'ṯ');
  result = result.replace(/K/g, 'k');
  result = result.replace(/S/g, 's');
  result = result.replace(/F/g, 'p');

  // Vogais curtas
  result = result.replace(/A/g, 'a');
  result = result.replace(/E/g, 'e');
  result = result.replace(/I/g, 'i');
  result = result.replace(/O/g, 'o');
  result = result.replace(/U/g, 'u');

  // 6. Remover espaços (unir morfemas)
  result = result.replace(/\s+/g, '');

  return result;
}

/**
 * Testa se o texto parece ser transliteração ASCII hebraica
 * @param text Texto a testar
 * @returns true se parece ser ASCII hebraico
 */
export function isHebrewAscii(text: string): boolean {
  if (!text) return false;
  
  // Verifica presença de caracteres típicos do formato ASCII hebraico
  const hebrewAsciiPattern = /[)X$"':.]|[A-Z]{2,}/;
  return hebrewAsciiPattern.test(text);
}

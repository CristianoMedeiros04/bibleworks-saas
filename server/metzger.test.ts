import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';

/**
 * Mapeamento de nomes de livros em português para códigos do Metzger
 */
const BOOK_CODE_MAP: Record<string, string> = {
  'Mateus': 'Mat',
  'Marcos': 'Mrk',
  'Lucas': 'Luk',
  'João': 'Joh',
  'Atos': 'Act',
  'Romanos': 'Rom',
  '1 Coríntios': '1Co',
  '2 Coríntios': '2Co',
  'Gálatas': 'Gal',
  'Efésios': 'Eph',
  'Filipenses': 'Php',
  'Colossenses': 'Col',
  '1 Tessalonicenses': '1Th',
  '2 Tessalonicenses': '2Th',
  '1 Timóteo': '1Ti',
  '2 Timóteo': '2Ti',
  'Tito': 'Tit',
  'Filemom': 'Phm',
  'Hebreus': 'Heb',
  'Tiago': 'Jas',
  '1 Pedro': '1Pe',
  '2 Pedro': '2Pe',
  '1 João': '1Jn',
  '2 João': '2Jn',
  '3 João': '3Jn',
  'Judas': 'Jud',
  'Apocalipse': 'Rev',
};

/**
 * Gera o caminho do arquivo HTML do aparato crítico do Metzger
 */
function getMetzgerFilePath(bookName: string, chapter: number, verse: number): string | null {
  const bookCode = BOOK_CODE_MAP[bookName];
  
  if (!bookCode) {
    return null;
  }
  
  const chapterPadded = chapter.toString().padStart(2, '0');
  const versePadded = verse.toString().padStart(2, '0');
  
  return `/aparatos/metzger/data2/${bookCode}${chapterPadded}.${versePadded}.htm`;
}

/**
 * Verifica se arquivo existe no sistema de arquivos
 */
function fileExists(relativePath: string): boolean {
  const fullPath = path.join(__dirname, '../client/public', relativePath);
  return fs.existsSync(fullPath);
}

describe('Metzger Apparatus - Mapeamento de Livros', () => {
  it('deve mapear Mateus corretamente', () => {
    expect(BOOK_CODE_MAP['Mateus']).toBe('Mat');
  });

  it('deve mapear João corretamente', () => {
    expect(BOOK_CODE_MAP['João']).toBe('Joh');
  });

  it('deve mapear Romanos corretamente', () => {
    expect(BOOK_CODE_MAP['Romanos']).toBe('Rom');
  });

  it('deve mapear Apocalipse corretamente', () => {
    expect(BOOK_CODE_MAP['Apocalipse']).toBe('Rev');
  });

  it('deve retornar undefined para livros do AT', () => {
    expect(BOOK_CODE_MAP['Gênesis']).toBeUndefined();
    expect(BOOK_CODE_MAP['Êxodo']).toBeUndefined();
    expect(BOOK_CODE_MAP['Salmos']).toBeUndefined();
  });

  it('deve ter todos os 27 livros do NT mapeados', () => {
    const bookCount = Object.keys(BOOK_CODE_MAP).length;
    expect(bookCount).toBe(27);
  });
});

describe('Metzger Apparatus - Geração de Caminhos', () => {
  it('deve gerar caminho correto para Mateus 1:16', () => {
    const path = getMetzgerFilePath('Mateus', 1, 16);
    expect(path).toBe('/aparatos/metzger/data2/Mat01.16.htm');
  });

  it('deve gerar caminho correto para João 3:16', () => {
    const path = getMetzgerFilePath('João', 3, 16);
    expect(path).toBe('/aparatos/metzger/data2/Joh03.16.htm');
  });

  it('deve gerar caminho correto para Romanos 5:8', () => {
    const path = getMetzgerFilePath('Romanos', 5, 8);
    expect(path).toBe('/aparatos/metzger/data2/Rom05.08.htm');
  });

  it('deve gerar caminho correto para Apocalipse 1:1', () => {
    const path = getMetzgerFilePath('Apocalipse', 1, 1);
    expect(path).toBe('/aparatos/metzger/data2/Rev01.01.htm');
  });

  it('deve retornar null para livros do AT', () => {
    const path = getMetzgerFilePath('Gênesis', 1, 1);
    expect(path).toBeNull();
  });

  it('deve formatar capítulos com dois dígitos', () => {
    const path = getMetzgerFilePath('Mateus', 5, 3);
    expect(path).toContain('Mat05.');
  });

  it('deve formatar versículos com dois dígitos', () => {
    const path = getMetzgerFilePath('Mateus', 1, 5);
    expect(path).toContain('.05.htm');
  });
});

describe('Metzger Apparatus - Existência de Arquivos', () => {
  it('deve existir arquivo para Mateus 1:16', () => {
    const path = getMetzgerFilePath('Mateus', 1, 16);
    expect(path).not.toBeNull();
    if (path) {
      expect(fileExists(path)).toBe(true);
    }
  });

  it('deve existir arquivo para João 1:1', () => {
    const path = getMetzgerFilePath('João', 1, 1);
    expect(path).not.toBeNull();
    if (path) {
      expect(fileExists(path)).toBe(true);
    }
  });

  it('deve existir arquivo para Romanos 5:8', () => {
    const path = getMetzgerFilePath('Romanos', 5, 8);
    expect(path).not.toBeNull();
    if (path) {
      expect(fileExists(path)).toBe(true);
    }
  });

  it('deve existir arquivo para Apocalipse 1:1', () => {
    const path = getMetzgerFilePath('Apocalipse', 1, 1);
    expect(path).not.toBeNull();
    if (path) {
      expect(fileExists(path)).toBe(true);
    }
  });
});

describe('Metzger Apparatus - Validação de Conteúdo', () => {
  it('deve conter texto grego Unicode em Mateus 1:16', () => {
    const filePath = getMetzgerFilePath('Mateus', 1, 16);
    expect(filePath).not.toBeNull();
    
    if (filePath) {
      const fullPath = path.join(__dirname, '../client/public', filePath);
      const content = fs.readFileSync(fullPath, 'utf-8');
      
      // Verificar presença de caracteres gregos Unicode
      expect(content).toMatch(/[Α-Ωα-ω]/); // Qualquer letra grega
      expect(content).toMatch(/Ιησους|Ιωσηφ|Μαριας/); // Palavras específicas
    }
  });

  it('deve ter charset UTF-8 em arquivos convertidos', () => {
    const filePath = getMetzgerFilePath('Mateus', 1, 16);
    expect(filePath).not.toBeNull();
    
    if (filePath) {
      const fullPath = path.join(__dirname, '../client/public', filePath);
      const content = fs.readFileSync(fullPath, 'utf-8');
      
      // Verificar charset UTF-8 no meta tag
      expect(content).toContain('charset=UTF-8');
    }
  });

  it('deve conter classe CSS "gk" para texto grego', () => {
    const filePath = getMetzgerFilePath('Mateus', 1, 16);
    expect(filePath).not.toBeNull();
    
    if (filePath) {
      const fullPath = path.join(__dirname, '../client/public', filePath);
      const content = fs.readFileSync(fullPath, 'utf-8');
      
      // Verificar presença de classe "gk"
      expect(content).toContain('class="gk"');
    }
  });
});

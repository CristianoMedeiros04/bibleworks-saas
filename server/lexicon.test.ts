import { describe, it, expect } from 'vitest';
import * as bibleDb from './bibleDb';

describe('Lexicon API', () => {
  describe('getLexiconEntryByStrongs', () => {
    it('deve buscar entrada grega por número Strong\'s', () => {
      const entry = bibleDb.getLexiconEntryByStrongs('G25');
      
      expect(entry).toBeTruthy();
      expect(entry?.strong_greek_id).toBe(25);
      expect(entry?.language).toBe('grc');
      expect(entry?.definition).toContain('love');
    });

    it('deve buscar entrada por número sem prefixo G', () => {
      const entry = bibleDb.getLexiconEntryByStrongs('G1');
      
      expect(entry).toBeTruthy();
      expect(entry?.strong_greek_id).toBe(1);
      expect(entry?.definition).toContain('Alpha');
    });

    it('deve retornar null para número inválido', () => {
      const entry = bibleDb.getLexiconEntryByStrongs('G99999');
      
      expect(entry).toBeNull();
    });

    it('deve retornar null para formato inválido', () => {
      const entry = bibleDb.getLexiconEntryByStrongs('invalid');
      
      expect(entry).toBeNull();
    });
  });

  describe('getLexiconEntryByKey', () => {
    it('deve buscar entrada por chave', () => {
      const entry = bibleDb.getLexiconEntryByKey('StrongsGreek', '25');
      
      expect(entry).toBeTruthy();
      expect(entry?.entry_key).toBe('25');
      expect(entry?.strong_greek_id).toBe(25);
    });

    it('deve retornar null para chave inexistente', () => {
      const entry = bibleDb.getLexiconEntryByKey('StrongsGreek', '99999');
      
      expect(entry).toBeNull();
    });
  });

  describe('searchLexiconEntries', () => {
    it('deve buscar entradas por termo', () => {
      const entries = bibleDb.searchLexiconEntries('love', 'StrongsGreek', 10);
      
      expect(entries).toBeInstanceOf(Array);
      expect(entries.length).toBeGreaterThan(0);
      expect(entries.length).toBeLessThanOrEqual(10);
      
      // Verificar se alguma entrada contém "love"
      const hasLove = entries.some(e => 
        e.definition.toLowerCase().includes('love') ||
        e.entry_key.includes('love')
      );
      expect(hasLove).toBe(true);
    });

    it('deve respeitar limite de resultados', () => {
      const entries = bibleDb.searchLexiconEntries('a', 'StrongsGreek', 5);
      
      expect(entries.length).toBeLessThanOrEqual(5);
    });

    it('deve buscar em todos os léxicos quando não especificado', () => {
      const entries = bibleDb.searchLexiconEntries('God', undefined, 20);
      
      expect(entries).toBeInstanceOf(Array);
      // Deve encontrar resultados
      expect(entries.length).toBeGreaterThan(0);
    });
  });

  describe('getAllLexicons', () => {
    it('deve listar todos os léxicos disponíveis', () => {
      const lexicons = bibleDb.getAllLexicons();
      
      expect(lexicons).toBeInstanceOf(Array);
      expect(lexicons.length).toBeGreaterThan(0);
      
      // Verificar se Strong's Greek está na lista
      const strongsGreek = lexicons.find(l => l.lexicon_code === 'StrongsGreek');
      expect(strongsGreek).toBeTruthy();
      expect(strongsGreek?.lexicon_name).toContain("Strong's");
      expect(strongsGreek?.language).toBe('grc');
    });
  });

  describe('getLexiconMetadata', () => {
    it('deve buscar metadados do Strong\'s Greek', () => {
      const metadata = bibleDb.getLexiconMetadata('StrongsGreek');
      
      expect(metadata).toBeTruthy();
      expect(metadata?.lexicon_code).toBe('StrongsGreek');
      expect(metadata?.lexicon_name).toContain("Strong's");
      expect(metadata?.language).toBe('grc');
      expect(metadata?.author).toBe('James Strong');
      expect(metadata?.publication_year).toBe(1890);
      expect(metadata?.total_entries).toBe(5741);
    });

    it('deve retornar null para léxico inexistente', () => {
      const metadata = bibleDb.getLexiconMetadata('NonExistent');
      
      expect(metadata).toBeNull();
    });
  });

  describe('Entradas específicas do Strong\'s Greek', () => {
    it('G1 - Alpha', () => {
      const entry = bibleDb.getLexiconEntryByStrongs('G1');
      
      expect(entry).toBeTruthy();
      expect(entry?.entry_key).toBe('1');
      expect(entry?.definition).toContain('first letter');
    });

    it('G25 - Agapao (amar)', () => {
      const entry = bibleDb.getLexiconEntryByStrongs('G25');
      
      expect(entry).toBeTruthy();
      expect(entry?.entry_key).toBe('25');
      expect(entry?.definition).toContain('love');
    });

    it('G2316 - Theos (Deus)', () => {
      const entry = bibleDb.getLexiconEntryByStrongs('G2316');
      
      expect(entry).toBeTruthy();
      expect(entry?.entry_key).toBe('2316');
      expect(entry?.definition).toContain('God');
    });

    it('G3056 - Logos (palavra)', () => {
      const entry = bibleDb.getLexiconEntryByStrongs('G3056');
      
      expect(entry).toBeTruthy();
      expect(entry?.entry_key).toBe('3056');
      expect(entry?.definition).toContain('word');
    });
  });
});

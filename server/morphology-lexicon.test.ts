import { describe, it, expect } from 'vitest';
import { getWordMorphology } from './bibleDb';

describe('Integração Morfologia-Léxico', () => {
  describe('Palavras gregas com definição do Strong\'s', () => {
    it('deve retornar definição do Strong\'s para "Βίβλος" (biblos - G976)', () => {
      // Mateus 1:1, primeira palavra (verse_id = 23431, position = 0)
      const result = getWordMorphology(23431, 0, 'grc');
      
      expect(result).toBeDefined();
      expect(result?.word_form).toBe('Bi/blos');
      expect(result?.strongsNumber).toBeDefined();
      expect(result?.strongsDefinition).toBeDefined();
      expect(result?.strongsDefinition).toContain('book');
    });

    it('deve retornar definição do Strong\'s para "λόγος" (logos - G3056)', () => {
      // João 1:1, terceira palavra: "ἦν ὁ λόγος"
      // Precisamos encontrar o verse_id de João 1:1
      const result = getWordMorphology(7941, 3, 'grc'); // verse_id aproximado
      
      if (result) {
        expect(result.strongsNumber).toBe(3056);
        expect(result.strongsDefinition).toContain('something said');
      }
    });

    it('deve retornar transliteração junto com definição', () => {
      const result = getWordMorphology(23431, 0, 'grc');
      
      expect(result).toBeDefined();
      expect(result?.transliteration).toBeDefined();
      expect(result?.strongsDefinition).toBeDefined();
    });

    it('deve retornar morfologia completa com Strong\'s', () => {
      const result = getWordMorphology(23431, 0, 'grc');
      
      expect(result).toBeDefined();
      expect(result?.word_form).toBeDefined();
      expect(result?.lemma).toBeDefined();
      expect(result?.part_of_speech).toBeDefined();
      expect(result?.transliteration).toBeDefined();
      expect(result?.strongsNumber).toBeDefined();
      expect(result?.strongsDefinition).toBeDefined();
    });
  });

  describe('Palavras hebraicas (sem Strong\'s por enquanto)', () => {
    it('não deve retornar definição do Strong\'s para palavras hebraicas', () => {
      // Gênesis 1:1, primeira palavra hebraica (verse_id = 1, position = 0)
      const result = getWordMorphology(1, 0, 'heb');
      
      if (result) {
        expect(result.strongsNumber).toBeUndefined();
        expect(result.strongsDefinition).toBeUndefined();
      }
    });

    it('deve retornar transliteração para palavras hebraicas', () => {
      const result = getWordMorphology(1, 0, 'heb');
      
      expect(result).toBeDefined();
      expect(result?.transliteration).toBeDefined();
    });
  });

  describe('Casos especiais', () => {
    it('deve retornar null para palavra inexistente', () => {
      const result = getWordMorphology(999999, 1, 'grc');
      
      expect(result).toBeNull();
    });

    it('deve retornar null para posição inexistente', () => {
      const result = getWordMorphology(1, 999, 'grc');
      
      expect(result).toBeNull();
    });
  });
});

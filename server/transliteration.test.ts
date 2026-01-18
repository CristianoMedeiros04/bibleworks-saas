import { describe, it, expect } from 'vitest';
import { transliterateHebrew, transliterateGreek, transliterate } from './transliteration';

describe('Transliteração', () => {
  describe('Hebraico', () => {
    it('deve transliterar בְּרֵאשִׁית (bereshit)', () => {
      const result = transliterateHebrew('בְּרֵאשִׁית');
      expect(result).toBeTruthy();
      expect(result.length).toBeGreaterThan(0);
      // Deve conter caracteres latinos
      expect(/[a-zA-Z]/.test(result)).toBe(true);
    });

    it('deve transliterar אֱלֹהִים (elohim)', () => {
      const result = transliterateHebrew('אֱלֹהִים');
      expect(result).toBeTruthy();
      expect(result.length).toBeGreaterThan(0);
      expect(/[a-zA-Z]/.test(result)).toBe(true);
    });

    it('deve retornar string vazia para entrada vazia', () => {
      const result = transliterateHebrew('');
      expect(result).toBe('');
    });
  });

  describe('Grego', () => {
    it('deve transliterar λόγος (logos)', () => {
      const result = transliterateGreek('λόγος');
      expect(result).toBeTruthy();
      expect(result.length).toBeGreaterThan(0);
      // Deve conter caracteres latinos
      expect(/[a-zA-Z]/.test(result)).toBe(true);
    });

    it('deve transliterar Χριστός (Christos)', () => {
      const result = transliterateGreek('Χριστός');
      expect(result).toBeTruthy();
      expect(result.length).toBeGreaterThan(0);
      expect(/[a-zA-Z]/.test(result)).toBe(true);
    });

    it('deve transliterar ἀγάπη (agape)', () => {
      const result = transliterateGreek('ἀγάπη');
      expect(result).toBeTruthy();
      expect(result.length).toBeGreaterThan(0);
      expect(/[a-zA-Z]/.test(result)).toBe(true);
    });

    it('deve retornar string vazia para entrada vazia', () => {
      const result = transliterateGreek('');
      expect(result).toBe('');
    });
  });

  describe('Função genérica transliterate', () => {
    it('deve transliterar hebraico quando language=heb', () => {
      const result = transliterate('בְּרֵאשִׁית', 'heb');
      expect(result).toBeTruthy();
      expect(/[a-zA-Z]/.test(result)).toBe(true);
    });

    it('deve transliterar grego quando language=grc', () => {
      const result = transliterate('λόγος', 'grc');
      expect(result).toBeTruthy();
      expect(/[a-zA-Z]/.test(result)).toBe(true);
    });

    it('deve retornar string vazia para entrada vazia', () => {
      expect(transliterate('', 'heb')).toBe('');
      expect(transliterate('', 'grc')).toBe('');
    });
  });
});

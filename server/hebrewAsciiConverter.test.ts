import { describe, it, expect } from 'vitest';
import { convertHebrewAsciiToAcademic, isHebrewAscii } from './hebrewAsciiConverter';

describe('Conversor ASCII Hebraico', () => {
  describe('convertHebrewAsciiToAcademic', () => {
    it('deve converter B.: R")$IYT para bərʾšiyṯ (bereshit)', () => {
      const result = convertHebrewAsciiToAcademic('B.: R")$IYT');
      console.log('bereshit:', result);
      expect(result).toBe('bərʾšiyṯ');
      // Verificar elementos chave
      expect(result).toContain('ə'); // shva
      expect(result).toContain('ʾ'); // aleph
      expect(result).toContain('š'); // shin
    });

    it('deve converter ):ELOHIYM para ʾelohiym (elohim)', () => {
      const result = convertHebrewAsciiToAcademic('):ELOHIYM');
      console.log('elohim:', result);
      expect(result).toBe('ʾelohiym');
      expect(result).toContain('ʾ'); // aleph
    });

    it('deve converter )"T para ʾṯ (partícula)', () => {
      const result = convertHebrewAsciiToAcademic(')"T');
      console.log('et:', result);
      expect(result).toBe('ʾṯ');
      expect(result).toContain('ʾ'); // aleph
      expect(result).toContain('ṯ'); // tav
    });

    it('deve converter HA $FMAYIM (os céus)', () => {
      const result = convertHebrewAsciiToAcademic('HA $FMAYIM');
      console.log('shamayim:', result);
      expect(result).toBeTruthy();
      expect(result).toContain('š'); // shin
      // Resultado esperado: hašpmayim (p de F)
    });

    it('deve converter W: HA )EREC (e a terra)', () => {
      const result = convertHebrewAsciiToAcademic('W: HA )EREC');
      console.log('we-ha-eretz:', result);
      expect(result).toBeTruthy();
      expect(result).toContain('ʾ'); // aleph
      expect(result).toContain('ṣ'); // tsade
    });

    it('deve retornar string vazia para entrada vazia', () => {
      expect(convertHebrewAsciiToAcademic('')).toBe('');
      expect(convertHebrewAsciiToAcademic('   ')).toBe('');
    });

    it('deve melhorar legibilidade comparado ao ASCII original', () => {
      const original = 'B.: R")$IYT';
      const converted = convertHebrewAsciiToAcademic(original);
      
      // Deve ter caracteres Unicode apropriados
      expect(converted).toMatch(/[əʾšṯḥṣ]/);
      
      // Não deve ter caracteres ASCII especiais
      expect(converted).not.toContain(')');
      expect(converted).not.toContain('$');
      expect(converted).not.toContain('"');
    });
  });

  describe('isHebrewAscii', () => {
    it('deve detectar formato ASCII hebraico', () => {
      expect(isHebrewAscii('B.: R")$IYT')).toBe(true);
      expect(isHebrewAscii('):ELOHIYM')).toBe(true);
      expect(isHebrewAscii('HA $FMAYIM')).toBe(true);
    });

    it('não deve detectar texto normal como ASCII hebraico', () => {
      expect(isHebrewAscii('hello world')).toBe(false);
      expect(isHebrewAscii('test')).toBe(false);
      expect(isHebrewAscii('')).toBe(false);
    });

    it('não deve detectar hebraico real como ASCII', () => {
      expect(isHebrewAscii('בְּרֵאשִׁית')).toBe(false);
      expect(isHebrewAscii('אֱלֹהִים')).toBe(false);
    });
  });
});

import { describe, it, expect } from 'vitest';
import * as bibleDb from './bibleDb';

describe('Morfologia', () => {
  it('deve buscar análise morfológica grega (NA28)', () => {
    // Mateus 1:1 - primeira palavra "Βίβλος"
    // verse_id para Mat 1:1 deve ser consultado primeiro
    const verseId = bibleDb.getVerseIdByBookChapterVerse('Mat', 1, 1);
    expect(verseId).toBeTruthy();
    
    if (!verseId) return;
    
    // Buscar morfologia da primeira palavra (position 0)
    const morphData = bibleDb.getWordMorphology(verseId, 0, 'grc');
    
    // Verificar se retornou dados
    expect(morphData).toBeTruthy();
    
    if (morphData) {
      // Verificar campos obrigatórios
      expect(morphData.verse_id).toBe(verseId);
      expect(morphData.word_position).toBe(0);
      expect(morphData.word_form).toBeTruthy();
      
      // Verificar se tem pelo menos um campo morfológico preenchido
      const hasMorphData = 
        morphData.part_of_speech ||
        morphData.case_value ||
        morphData.gender ||
        morphData.number_value ||
        morphData.person ||
        morphData.tense ||
        morphData.voice ||
        morphData.mood;
      
      expect(hasMorphData).toBeTruthy();
    }
  });

  it('deve buscar análise morfológica hebraica (WTM)', () => {
    // Gênesis 1:1 - primeira palavra "בְּרֵאשִׁית"
    const verseId = bibleDb.getVerseIdByBookChapterVerse('Gen', 1, 1);
    expect(verseId).toBeTruthy();
    
    if (!verseId) return;
    
    // Buscar morfologia da primeira palavra (position 1 para hebraico)
    const morphData = bibleDb.getWordMorphology(verseId, 1, 'heb');
    
    // Verificar se retornou dados
    expect(morphData).toBeTruthy();
    
    if (morphData) {
      // Verificar campos obrigatórios
      expect(morphData.verse_id).toBe(verseId);
      expect(morphData.word_position).toBe(1);
      expect(morphData.word_form).toBeTruthy();
      
      // Verificar se tem pelo menos um campo morfológico preenchido
      const hasMorphData = 
        morphData.part_of_speech ||
        morphData.gender ||
        morphData.number_value ||
        morphData.person ||
        ('stem' in morphData && morphData.stem);
      
      expect(hasMorphData).toBeTruthy();
    }
  });

  it('deve retornar null para palavra sem morfologia', () => {
    // Buscar morfologia em posição inexistente
    const morphData = bibleDb.getWordMorphology(1, 9999, 'grc');
    expect(morphData).toBeNull();
  });

  it('deve contar total de palavras com morfologia grega', () => {
    const db = bibleDb.getBibleDb();
    const result = db.prepare('SELECT COUNT(*) as count FROM greek_morphology').get() as { count: number };
    
    // Deve ter pelo menos 100.000 palavras (NA28 tem ~138.000)
    expect(result.count).toBeGreaterThan(100000);
  });

  it('deve contar total de palavras com morfologia hebraica', () => {
    const db = bibleDb.getBibleDb();
    const result = db.prepare('SELECT COUNT(*) as count FROM hebrew_morphology').get() as { count: number };
    
    // Deve ter pelo menos 100.000 palavras (WTM tem ~127.000)
    expect(result.count).toBeGreaterThan(100000);
  });
});

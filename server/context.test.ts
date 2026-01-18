import { describe, it, expect } from 'vitest';
import { 
  analyzeWordFrequency, 
  analyzePericopeContext, 
  analyzeBookContext, 
  analyzeChapterContext 
} from './bibleDb_context';

describe('Context Analysis System', () => {
  it('should analyze word frequency in a verse range', () => {
    const stats = analyzeWordFrequency('ARA', 'Gen', 1, 1, 1, 3);
    
    expect(stats).toBeDefined();
    expect(stats.totalVerses).toBeGreaterThan(0);
    expect(stats.totalWords).toBeGreaterThan(0);
    expect(stats.wordFrequencies.length).toBeGreaterThan(0);
    expect(stats.versionCode).toBe('ARA');
    
    // Verificar que palavras estão ordenadas por frequência
    for (let i = 0; i < stats.wordFrequencies.length - 1; i++) {
      expect(stats.wordFrequencies[i].count).toBeGreaterThanOrEqual(
        stats.wordFrequencies[i + 1].count
      );
    }
  });

  it('should analyze pericope context based on outline - Genesis 1:1', () => {
    // Gênesis 1:1 deve estar na perícope "The Creation of the Heavens and the Earth" (1:1-2:3)
    const stats = analyzePericopeContext('ARA', 'Gen', 1, 1);
    
    expect(stats).not.toBeNull();
    expect(stats?.title).toBe('The Creation of the Heavens and the Earth');
    expect(stats?.totalVerses).toBe(34); // Gen 1:1 - 2:3
    expect(stats?.totalWords).toBeGreaterThan(0);
    expect(stats?.wordFrequencies.length).toBeGreaterThan(0);
  });

  it('should analyze pericope context based on outline - Genesis 3:1', () => {
    // Gênesis 3:1 deve estar na perícope "The Fall of Man" (3:1-24)
    const stats = analyzePericopeContext('ARA', 'Gen', 3, 1);
    
    expect(stats).not.toBeNull();
    expect(stats?.title).toBe('The Fall of Man');
    expect(stats?.totalVerses).toBe(24); // Gen 3:1-24
    expect(stats?.totalWords).toBeGreaterThan(0);
  });

  it('should analyze entire book context', () => {
    const stats = analyzeBookContext('ARA', 'Jud');
    
    expect(stats).toBeDefined();
    expect(stats.title).toContain('Jud');
    expect(stats.totalVerses).toBeGreaterThan(0);
    expect(stats.totalWords).toBeGreaterThan(0);
    expect(stats.wordFrequencies.length).toBeGreaterThan(0);
  });

  it('should analyze chapter context', () => {
    const stats = analyzeChapterContext('ARA', 'Gen', 1);
    
    expect(stats).toBeDefined();
    expect(stats.title).toContain('Gen 1');
    expect(stats.totalVerses).toBeGreaterThan(0);
    expect(stats.totalWords).toBeGreaterThan(0);
    expect(stats.wordFrequencies.length).toBeGreaterThan(0);
  });

  it('should handle multiple chapters correctly', () => {
    const stats = analyzeWordFrequency('ARA', 'Gen', 1, 1, 2, 5);
    
    expect(stats).toBeDefined();
    expect(stats.reference).toContain('Gen 1:1 - 2:5');
    expect(stats.totalVerses).toBeGreaterThan(30); // Deve ter mais de 30 versículos
  });

  it('should return most frequent words first', () => {
    const stats = analyzeChapterContext('ARA', 'Gen', 1);
    
    // Verificar top 5 palavras
    expect(stats.wordFrequencies.length).toBeGreaterThanOrEqual(5);
    
    const top5 = stats.wordFrequencies.slice(0, 5);
    console.log('Top 5 palavras em Gênesis 1:', top5);
    
    // Palavras comuns esperadas em Gênesis 1: "deus", "e", "a", "o", "terra"
    const words = top5.map(w => w.word);
    expect(words.some(w => w === 'e' || w === 'a' || w === 'o')).toBe(true);
  });
});

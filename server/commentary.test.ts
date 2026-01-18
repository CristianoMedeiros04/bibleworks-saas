import { describe, it, expect } from 'vitest';
import { getCommentariesByReference } from './bibleDb_commentaries';

describe('Commentary System', () => {
  it('should retrieve Clarke commentary for Genesis 1:1', async () => {
    const commentaries = await getCommentariesByReference('Gen', 1, 1);
    
    expect(commentaries).toBeDefined();
    expect(commentaries.length).toBeGreaterThan(0);
    
    const clarke = commentaries.find(c => c.commentary_code === 'clarke');
    expect(clarke).toBeDefined();
    expect(clarke?.commentary_name).toBe("Adam Clarke's Commentary");
    expect(clarke?.content).toContain('beginning');
  });

  it('should retrieve multiple commentaries for John 3:16', async () => {
    const commentaries = await getCommentariesByReference('Joh', 3, 16);
    
    expect(commentaries).toBeDefined();
    expect(commentaries.length).toBeGreaterThanOrEqual(2);
    
    // Clarke's Commentary
    const clarke = commentaries.find(c => c.commentary_code === 'clarke');
    expect(clarke).toBeDefined();
    expect(clarke?.commentary_name).toBe("Adam Clarke's Commentary");
    expect(clarke?.content).toContain('God');
    
    // Barnes' Notes
    const barnes = commentaries.find(c => c.commentary_code === 'barnes');
    expect(barnes).toBeDefined();
    expect(barnes?.commentary_name).toBe("Barnes' Notes on the Bible");
    expect(barnes?.content).toContain('God');
  });

  it('should retrieve Barnes commentary for Matthew 5:3', async () => {
    const commentaries = await getCommentariesByReference('Mat', 5, 3);
    
    expect(commentaries).toBeDefined();
    const barnes = commentaries.find(c => c.commentary_code === 'barnes');
    expect(barnes).toBeDefined();
    expect(barnes?.content).toContain('Blessed');
  });

  it('should return empty array for non-existent verse', async () => {
    const commentaries = await getCommentariesByReference('Gen', 999, 999);
    expect(commentaries).toBeDefined();
    expect(commentaries.length).toBe(0);
  });

  it('should have Clarke covering whole Bible (AT+NT)', async () => {
    // Test Old Testament
    const otCommentary = await getCommentariesByReference('Gen', 1, 1);
    const clarkeOT = otCommentary.find(c => c.commentary_code === 'clarke');
    expect(clarkeOT).toBeDefined();
    
    // Test New Testament
    const ntCommentary = await getCommentariesByReference('Rev', 22, 21);
    const clarkeNT = ntCommentary.find(c => c.commentary_code === 'clarke');
    expect(clarkeNT).toBeDefined();
  });

  it('should have Barnes covering New Testament only', async () => {
    // Barnes should exist in NT (starts at Mat 1:2, not 1:1)
    const ntCommentary = await getCommentariesByReference('Mat', 1, 2);
    const barnesNT = ntCommentary.find(c => c.commentary_code === 'barnes');
    expect(barnesNT).toBeDefined();
    
    // Barnes should NOT exist in OT
    const otCommentary = await getCommentariesByReference('Gen', 1, 1);
    const barnesOT = otCommentary.find(c => c.commentary_code === 'barnes');
    expect(barnesOT).toBeUndefined();
  });
});

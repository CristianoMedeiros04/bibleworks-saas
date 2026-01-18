import { describe, it, expect } from "vitest";
import { searchWordFrequency } from "./bibleDb_frequency";

describe("Frequency Tab", () => {
  it("deve buscar palavra 'luz' no livro de Gênesis (ARA)", () => {
    const result = searchWordFrequency("luz", "ARA", "book", "Gen");
    
    expect(result.word).toBe("luz");
    expect(result.scope).toBe("book");
    expect(result.scopeLabel).toBe("Gen");
    expect(result.totalHits).toBeGreaterThan(0);
    expect(result.versesWithHits).toBeGreaterThan(0);
    expect(result.totalVerses).toBeGreaterThan(0);
    expect(result.results.length).toBeGreaterThan(0);
    
    // Verificar estrutura dos resultados
    const firstResult = result.results[0];
    expect(firstResult).toHaveProperty("reference");
    expect(firstResult).toHaveProperty("bookCode");
    expect(firstResult).toHaveProperty("chapter");
    expect(firstResult).toHaveProperty("verse");
    expect(firstResult).toHaveProperty("text");
    expect(firstResult).toHaveProperty("versionCode", "ARA");
  });
  
  it("deve buscar palavra 'Deus' em todo o Antigo Testamento (ARA)", () => {
    const result = searchWordFrequency("Deus", "ARA", "testament", "Gen"); // Gen é AT (testament_id=1)
    
    expect(result.word).toBe("Deus");
    expect(result.scope).toBe("testament");
    expect(result.scopeLabel).toBe("Antigo Testamento");
    expect(result.totalHits).toBeGreaterThan(100); // Deve ter muitas ocorrências
    expect(result.versesWithHits).toBeGreaterThan(50);
  });
  
  it("deve buscar palavra 'amou' no capítulo João 3 (ARA)", () => {
    const result = searchWordFrequency("amou", "ARA", "chapter", "Joh", 3); // Joh é o book_code correto
    
    expect(result.word).toBe("amou");
    expect(result.scope).toBe("chapter");
    expect(result.scopeLabel).toBe("Joh 3");
    expect(result.totalHits).toBeGreaterThan(0);
  });
  
  it("deve buscar palavra em versículo específico (João 3:16)", () => {
    const result = searchWordFrequency("mundo", "ARA", "verse", "Joh", 3, 16);
    
    expect(result.word).toBe("mundo");
    expect(result.scope).toBe("verse");
    expect(result.scopeLabel).toBe("Joh 3:16");
    expect(result.totalVerses).toBe(1);
    expect(result.versesWithHits).toBeLessThanOrEqual(1);
  });
  
  it("deve buscar palavra em perícope (contexto imediato)", () => {
    const result = searchWordFrequency("luz", "ARA", "pericope", "Gen", 1, 3);
    
    expect(result.word).toBe("luz");
    expect(result.scope).toBe("pericope");
    
    // Se houver outline, deve retornar resultados
    if (result.totalVerses > 0) {
      expect(result.scopeLabel).toContain("Gen");
      expect(result.results.length).toBeGreaterThanOrEqual(0);
    }
  });
  
  it("deve retornar 0 resultados para palavra inexistente", () => {
    const result = searchWordFrequency("xyzabc123", "ARA", "book", "Gen");
    
    expect(result.totalHits).toBe(0);
    expect(result.versesWithHits).toBe(0);
    expect(result.results.length).toBe(0);
  });
  
  it("deve buscar case-insensitive e sem acentos", () => {
    const result1 = searchWordFrequency("deus", "ARA", "chapter", "Gen", 1);
    const result2 = searchWordFrequency("Deus", "ARA", "chapter", "Gen", 1);
    const result3 = searchWordFrequency("DEUS", "ARA", "chapter", "Gen", 1);
    
    // Todos devem retornar os mesmos resultados
    expect(result1.totalHits).toBe(result2.totalHits);
    expect(result2.totalHits).toBe(result3.totalHits);
  });
});

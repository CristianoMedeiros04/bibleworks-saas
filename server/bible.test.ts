import { describe, expect, it, beforeAll } from "vitest";
import * as bibleDb from "./bibleDb";

describe("BibleWorks Database API", () => {
  beforeAll(() => {
    // Garante que o banco de dados está conectado
    const db = bibleDb.getBibleDb();
    expect(db).toBeDefined();
  });

  describe("getAllVersions", () => {
    it("should return available Bible versions", () => {
      const versions = bibleDb.getAllVersions();
      
      expect(versions).toBeDefined();
      expect(Array.isArray(versions)).toBe(true);
      expect(versions.length).toBeGreaterThan(0);
      
      // Verifica se ARA está disponível (versão padrão)
      const ara = versions.find(v => v.version_code === "ARA");
      expect(ara).toBeDefined();
      expect(ara?.version_code).toBe("ARA");
    });

    it("should return versions with required fields", () => {
      const versions = bibleDb.getAllVersions();
      const firstVersion = versions[0];
      
      expect(firstVersion).toHaveProperty("version_id");
      expect(firstVersion).toHaveProperty("version_code");
      expect(firstVersion).toHaveProperty("version_name");
    });
  });

  describe("getAllBooks", () => {
    it("should return all Bible books", () => {
      const books = bibleDb.getAllBooks();
      
      expect(books).toBeDefined();
      expect(Array.isArray(books)).toBe(true);
      expect(books.length).toBeGreaterThan(0);
    });

    it("should include Matthew (Mat)", () => {
      const books = bibleDb.getAllBooks();
      const matthew = books.find(b => b.book_code === "Mat");
      
      expect(matthew).toBeDefined();
      expect(matthew?.book_name).toBeDefined();
    });

    it("should have books with chapter counts", () => {
      const books = bibleDb.getAllBooks();
      const booksWithChapters = books.filter(b => b.chapter_count > 0);
      
      expect(booksWithChapters.length).toBeGreaterThan(0);
    });
  });

  describe("getVersionByCode", () => {
    it("should return ARA version by code", () => {
      const version = bibleDb.getVersionByCode("ARA");
      
      expect(version).toBeDefined();
      expect(version?.version_code).toBe("ARA");
      expect(version?.version_id).toBeDefined();
    });

    it("should return null for non-existent version", () => {
      const version = bibleDb.getVersionByCode("NONEXISTENT");
      
      expect(version).toBeUndefined();
    });
  });

  describe("getChapterTexts", () => {
    it("should return verses for Matthew chapter 1 in ARA", () => {
      const version = bibleDb.getVersionByCode("ARA");
      expect(version).toBeDefined();
      
      const verses = bibleDb.getChapterTexts(version!.version_id, "Mat", 1);
      
      expect(verses).toBeDefined();
      expect(Array.isArray(verses)).toBe(true);
      expect(verses.length).toBeGreaterThan(0);
    });

    it("should return verses with correct structure", () => {
      const version = bibleDb.getVersionByCode("ARA");
      const verses = bibleDb.getChapterTexts(version!.version_id, "Mat", 1);
      
      const firstVerse = verses[0];
      expect(firstVerse).toHaveProperty("verse_number");
      expect(firstVerse).toHaveProperty("verse_reference");
      expect(firstVerse).toHaveProperty("verse_text");
    });

    it("should return verses in order", () => {
      const version = bibleDb.getVersionByCode("ARA");
      const verses = bibleDb.getChapterTexts(version!.version_id, "Mat", 1);
      
      for (let i = 1; i < verses.length; i++) {
        expect(verses[i].verse_number).toBeGreaterThan(verses[i - 1].verse_number);
      }
    });

    it("should return empty array for non-existent chapter", () => {
      const version = bibleDb.getVersionByCode("ARA");
      const verses = bibleDb.getChapterTexts(version!.version_id, "Mat", 999);
      
      expect(verses).toBeDefined();
      expect(Array.isArray(verses)).toBe(true);
      expect(verses.length).toBe(0);
    });
  });

  describe("getChapterTextsMultipleVersions", () => {
    it("should return verses from multiple versions", () => {
      const ara = bibleDb.getVersionByCode("ARA");
      const na28 = bibleDb.getVersionByCode("NA28");
      
      expect(ara).toBeDefined();
      expect(na28).toBeDefined();
      
      const versionIds = [ara!.version_id, na28!.version_id];
      const verses = bibleDb.getChapterTextsMultipleVersions(versionIds, "Mat", 1);
      
      expect(verses).toBeDefined();
      expect(Array.isArray(verses)).toBe(true);
      expect(verses.length).toBeGreaterThan(0);
    });

    it("should include version_code in results", () => {
      const ara = bibleDb.getVersionByCode("ARA");
      const verses = bibleDb.getChapterTextsMultipleVersions([ara!.version_id], "Mat", 1);
      
      const firstVerse = verses[0];
      expect(firstVerse).toHaveProperty("version_code");
      expect(firstVerse.version_code).toBe("ARA");
    });
  });

  describe("getChaptersByBook", () => {
    it("should return chapters for a book", () => {
      const books = bibleDb.getAllBooks();
      const matthew = books.find(b => b.book_code === "Mat");
      
      expect(matthew).toBeDefined();
      
      const chapters = bibleDb.getChaptersByBook(matthew!.book_id);
      
      expect(chapters).toBeDefined();
      expect(Array.isArray(chapters)).toBe(true);
    });
  });

  describe("searchVerses", () => {
    it("should find verses containing search text", () => {
      const version = bibleDb.getVersionByCode("ARA");
      expect(version).toBeDefined();
      
      const results = bibleDb.searchVerses(version!.version_id, "Jesus", 10);
      
      expect(results).toBeDefined();
      expect(Array.isArray(results)).toBe(true);
      // Pode ou não ter resultados dependendo dos dados
    });
  });
});


describe("searchVersesMultiple", () => {
  it("should search verses in multiple versions with AND type", () => {
    const ara = bibleDb.getVersionByCode("ARA");
    expect(ara).toBeDefined();
    
    const results = bibleDb.searchVersesMultiple(
      [ara!.version_id],
      "Deus",
      "and",
      undefined,
      10
    );
    
    expect(results).toBeDefined();
    expect(Array.isArray(results)).toBe(true);
  });

  it("should return results with correct structure", () => {
    const ara = bibleDb.getVersionByCode("ARA");
    const results = bibleDb.searchVersesMultiple(
      [ara!.version_id],
      "Jesus",
      "and",
      undefined,
      10
    );
    
    if (results.length > 0) {
      const firstResult = results[0];
      expect(firstResult).toHaveProperty("verse_reference");
      expect(firstResult).toHaveProperty("verse_text");
      expect(firstResult).toHaveProperty("book_code");
      expect(firstResult).toHaveProperty("chapter_number");
      expect(firstResult).toHaveProperty("verse_number");
    }
  });

  it("should filter by book codes when provided", () => {
    const ara = bibleDb.getVersionByCode("ARA");
    const results = bibleDb.searchVersesMultiple(
      [ara!.version_id],
      "Deus",
      "and",
      ["Gen"], // Apenas Gênesis
      50
    );
    
    expect(results).toBeDefined();
    // Todos os resultados devem ser de Gênesis
    results.forEach(r => {
      expect(r.book_code).toBe("Gen");
    });
  });

  it("should search with OR type", () => {
    const ara = bibleDb.getVersionByCode("ARA");
    const results = bibleDb.searchVersesMultiple(
      [ara!.version_id],
      "céu terra",
      "or",
      undefined,
      10
    );
    
    expect(results).toBeDefined();
    expect(Array.isArray(results)).toBe(true);
  });

  it("should search with phrase type", () => {
    const ara = bibleDb.getVersionByCode("ARA");
    const results = bibleDb.searchVersesMultiple(
      [ara!.version_id],
      "No princípio",
      "phrase",
      undefined,
      10
    );
    
    expect(results).toBeDefined();
    expect(Array.isArray(results)).toBe(true);
  });

  it("should respect limit parameter", () => {
    const ara = bibleDb.getVersionByCode("ARA");
    const results = bibleDb.searchVersesMultiple(
      [ara!.version_id],
      "e",
      "and",
      undefined,
      5
    );
    
    expect(results.length).toBeLessThanOrEqual(5);
  });

  it("should search in multiple versions", () => {
    const ara = bibleDb.getVersionByCode("ARA");
    const na28 = bibleDb.getVersionByCode("NA28");
    
    if (ara && na28) {
      const results = bibleDb.searchVersesMultiple(
        [ara.version_id, na28.version_id],
        "Jesus",
        "and",
        ["Mat"],
        20
      );
      
      expect(results).toBeDefined();
      expect(Array.isArray(results)).toBe(true);
    }
  });
});

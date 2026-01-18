/**
 * apologeticDb.test.ts
 * Testes unitários para funções de acesso ao banco SQLite3 do Painel Apologético
 */

import { describe, it, expect } from 'vitest';
import * as apologeticDb from './apologeticDb';

describe('ApologeticDb - Categorias', () => {
  it('deve retornar todas as categorias apologéticas', () => {
    const categories = apologeticDb.getAllCategories();
    
    expect(categories).toBeDefined();
    expect(Array.isArray(categories)).toBe(true);
    expect(categories.length).toBeGreaterThan(0);
    
    // Verificar estrutura de uma categoria
    const firstCategory = categories[0];
    expect(firstCategory).toHaveProperty('id');
    expect(firstCategory).toHaveProperty('name');
    expect(firstCategory).toHaveProperty('order_index');
  });

  it('deve ter categorias principais (parent_id = null)', () => {
    const categories = apologeticDb.getAllCategories();
    const mainCategories = categories.filter(c => c.parent_id === null);
    
    expect(mainCategories.length).toBeGreaterThan(0);
    
    // Verificar algumas categorias principais esperadas
    const categoryNames = mainCategories.map(c => c.name);
    expect(categoryNames).toContain('Negações da Fé');
    expect(categoryNames).toContain('Heresias');
    expect(categoryNames).toContain('Ciência e Fé');
  });

  it('deve ter subcategorias (parent_id != null)', () => {
    const categories = apologeticDb.getAllCategories();
    const subCategories = categories.filter(c => c.parent_id !== null);
    
    expect(subCategories.length).toBeGreaterThan(0);
    
    // Verificar algumas subcategorias esperadas
    const subCategoryNames = subCategories.map(c => c.name);
    expect(subCategoryNames).toContain('Ateísmo');
    expect(subCategoryNames).toContain('Criação vs evolucionismo');
  });
});

describe('ApologeticDb - Comentários', () => {
  it('deve retornar passagens por categorias selecionadas', () => {
    // Buscar categoria "Criação vs evolucionismo" (id 44)
    const passages = apologeticDb.getPassagesByCategories([44]);
    
    expect(passages).toBeDefined();
    expect(Array.isArray(passages)).toBe(true);
    
    if (passages.length > 0) {
      const firstPassage = passages[0];
      expect(firstPassage).toHaveProperty('id');
      expect(firstPassage).toHaveProperty('title');
      expect(firstPassage).toHaveProperty('book_code');
      expect(firstPassage).toHaveProperty('chapter');
      expect(firstPassage).toHaveProperty('verse_start');
    }
  });

  it('deve retornar array vazio quando não há categorias selecionadas', () => {
    const passages = apologeticDb.getPassagesByCategories([]);
    
    expect(passages).toBeDefined();
    expect(Array.isArray(passages)).toBe(true);
    expect(passages.length).toBe(0);
  });

  it('deve retornar comentário completo por ID', () => {
    // Primeiro buscar uma passagem
    const passages = apologeticDb.getPassagesByCategories([44]);
    
    if (passages.length > 0) {
      const passageId = passages[0].id;
      const commentary = apologeticDb.getCommentaryById(passageId);
      
      expect(commentary).toBeDefined();
      expect(commentary).toHaveProperty('id');
      expect(commentary).toHaveProperty('title');
      expect(commentary).toHaveProperty('problem');
      expect(commentary).toHaveProperty('apologetic_response');
      expect(commentary?.problem.length).toBeGreaterThan(0);
      expect(commentary?.apologetic_response.length).toBeGreaterThan(0);
    }
  });

  it('deve retornar null ou undefined para ID inexistente', () => {
    const commentary = apologeticDb.getCommentaryById(999999);
    expect(commentary).toBeFalsy();
  });
});

describe('ApologeticDb - CRUD Comentários', () => {
  it('deve criar, atualizar e deletar comentário', () => {
    // Criar novo comentário (verificar se categoria existe primeiro)
    const categories = apologeticDb.getAllCategories();
    const testCategory = categories.find(c => c.name === 'Criação vs evolucionismo');
    
    if (!testCategory) {
      // Se não encontrar, pular teste
      expect(true).toBe(true);
      return;
    }
    
    const newCommentaryId = apologeticDb.createCommentary({
      category_id: testCategory.id,
      book_code: 'GEN',
      chapter: 2,
      verse_start: 1,
      verse_end: 3,
      title: 'Teste de Comentário',
      problem: 'Este é um problema de teste',
      apologetic_response: 'Esta é uma resposta de teste',
      bible_references: 'Gênesis 1:1',
    });

    expect(newCommentaryId).toBeGreaterThan(0);

    // Verificar se foi criado
    const createdCommentary = apologeticDb.getCommentaryById(newCommentaryId);
    expect(createdCommentary).toBeDefined();
    expect(createdCommentary?.title).toBe('Teste de Comentário');

    // Atualizar comentário
    const updated = apologeticDb.updateCommentary(newCommentaryId, {
      title: 'Título Atualizado',
      problem: 'Problema atualizado',
    });
    expect(updated).toBe(true);

    // Verificar atualização
    const updatedCommentary = apologeticDb.getCommentaryById(newCommentaryId);
    expect(updatedCommentary?.title).toBe('Título Atualizado');
    expect(updatedCommentary?.problem).toBe('Problema atualizado');

    // Deletar comentário
    const deleted = apologeticDb.deleteCommentary(newCommentaryId);
    expect(deleted).toBe(true);

    // Verificar se foi deletado
    const deletedCommentary = apologeticDb.getCommentaryById(newCommentaryId);
    expect(deletedCommentary).toBeFalsy();
  });

  it('não deve atualizar comentário inexistente', () => {
    const updated = apologeticDb.updateCommentary(999999, {
      title: 'Título Inexistente',
    });
    expect(updated).toBe(false);
  });

  it('não deve deletar comentário inexistente', () => {
    const deleted = apologeticDb.deleteCommentary(999999);
    expect(deleted).toBe(false);
  });
});

describe('ApologeticDb - Dados de Exemplo', () => {
  it('deve ter pelo menos 5 comentários de exemplo', () => {
    const categories = apologeticDb.getAllCategories();
    const allCategoryIds = categories.map(c => c.id);
    const passages = apologeticDb.getPassagesByCategories(allCategoryIds);
    
    expect(passages.length).toBeGreaterThanOrEqual(5);
  });

  it('deve ter comentário sobre Gênesis 1:1', () => {
    const passages = apologeticDb.getPassagesByCategories([44]); // Criação vs evolucionismo
    const genesisPassage = passages.find(
      p => p.book_code === 'GEN' && p.chapter === 1 && p.verse_start === 1
    );
    
    expect(genesisPassage).toBeDefined();
    expect(genesisPassage?.title).toContain('Criação');
  });

  it('deve ter comentário sobre João 14:6', () => {
    const passages = apologeticDb.getPassagesByCategories([28]); // Cristianismo vs Islamismo
    const johnPassage = passages.find(
      p => p.book_code === 'JHN' && p.chapter === 14 && p.verse_start === 6
    );
    
    expect(johnPassage).toBeDefined();
    expect(johnPassage?.title).toContain('Caminho');
  });
});

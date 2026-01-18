-- ============================================================================
-- SCHEMA PARA PAINEL APOLOGÉTICO
-- ============================================================================
-- Estrutura para gerenciar categorias hierárquicas e comentários apologéticos
-- Banco de dados: SQLite3
-- ============================================================================

-- Tabela de categorias apologéticas (estrutura hierárquica)
CREATE TABLE IF NOT EXISTS apologetic_categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    parent_id INTEGER,
    order_index INTEGER NOT NULL DEFAULT 0,
    description TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (parent_id) REFERENCES apologetic_categories(id) ON DELETE CASCADE
);

-- Índices para performance
CREATE INDEX IF NOT EXISTS idx_apologetic_categories_parent 
    ON apologetic_categories(parent_id);
CREATE INDEX IF NOT EXISTS idx_apologetic_categories_order 
    ON apologetic_categories(order_index);

-- Tabela de comentários apologéticos
CREATE TABLE IF NOT EXISTS apologetic_commentaries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    category_id INTEGER NOT NULL,
    book_code TEXT NOT NULL,
    chapter INTEGER NOT NULL,
    verse_start INTEGER NOT NULL,
    verse_end INTEGER,
    title TEXT NOT NULL,
    problem TEXT NOT NULL,
    apologetic_response TEXT NOT NULL,
    bible_references TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES apologetic_categories(id) ON DELETE CASCADE
);

-- Índices para performance
CREATE INDEX IF NOT EXISTS idx_apologetic_commentaries_category 
    ON apologetic_commentaries(category_id);
CREATE INDEX IF NOT EXISTS idx_apologetic_commentaries_book 
    ON apologetic_commentaries(book_code);
CREATE INDEX IF NOT EXISTS idx_apologetic_commentaries_reference 
    ON apologetic_commentaries(book_code, chapter, verse_start);

-- ============================================================================
-- FIM DO SCHEMA
-- ============================================================================

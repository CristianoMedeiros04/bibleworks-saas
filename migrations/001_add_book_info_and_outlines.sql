-- Migration: Adicionar tabelas book_info e book_outlines
-- Data: 22/12/2025
-- Descrição: Migrar dados mockup (JSON) para banco de dados real

-- ==========================================
-- Tabela: book_info
-- Descrição: Informações detalhadas dos livros bíblicos (11 seções)
-- ==========================================
CREATE TABLE IF NOT EXISTS book_info (
    book_info_id INTEGER PRIMARY KEY AUTOINCREMENT,
    book_code TEXT NOT NULL UNIQUE,
    
    -- A. Identidade do Livro
    name_portuguese TEXT NOT NULL,
    name_english TEXT NOT NULL,
    name_original TEXT,
    abbreviation TEXT NOT NULL,
    testament TEXT NOT NULL,
    canonical_category TEXT NOT NULL,
    primary_genre TEXT NOT NULL,
    secondary_genres TEXT, -- JSON array
    literary_form TEXT,
    
    -- B. Autoria e Origem
    traditional_author TEXT,
    authorship_evidence TEXT, -- JSON array
    date_composition TEXT,
    date_evidence TEXT,
    purpose TEXT,
    
    -- C. Contexto Histórico e Cultural
    historical_setting TEXT,
    political_context TEXT,
    social_context TEXT,
    religious_context TEXT,
    
    -- D. Estrutura do Livro
    macro_structure TEXT, -- JSON array
    structural_turns TEXT, -- JSON array
    keywords TEXT, -- JSON array
    literary_patterns TEXT, -- JSON array
    
    -- E. Teologia e Temas
    central_themes TEXT, -- JSON array
    secondary_themes TEXT, -- JSON array
    doctrines TEXT, -- JSON array
    christology TEXT, -- JSON array
    
    -- F. Personagens e Grupos
    main_characters TEXT, -- JSON array
    secondary_characters TEXT, -- JSON array
    nations_groups TEXT, -- JSON array
    
    -- G. Geografia e Lugares
    mentioned_places TEXT, -- JSON array
    routes_journeys TEXT, -- JSON array
    theological_places TEXT, -- JSON array
    
    -- H. Intertextualidade e Conexões
    typology TEXT, -- JSON array
    prophecies TEXT, -- JSON array
    covenants TEXT, -- JSON array
    nt_citations TEXT, -- JSON array
    
    -- I. Crítica Textual e Transmissão
    manuscripts TEXT, -- JSON array
    textual_variants TEXT, -- JSON array
    
    -- J. Passagens Difíceis e Debates
    difficult_texts TEXT, -- JSON array
    controversies TEXT, -- JSON array
    
    -- K. Aplicações e Síntese
    central_message TEXT,
    practical_applications TEXT, -- JSON array
    warnings TEXT, -- JSON array
    
    -- Metadados
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (book_code) REFERENCES books(book_code) ON DELETE CASCADE
);

-- Índices para book_info
CREATE INDEX IF NOT EXISTS idx_book_info_code ON book_info(book_code);
CREATE INDEX IF NOT EXISTS idx_book_info_testament ON book_info(testament);
CREATE INDEX IF NOT EXISTS idx_book_info_category ON book_info(canonical_category);

-- ==========================================
-- Tabela: book_outlines
-- Descrição: Estrutura hierárquica dos outlines dos livros bíblicos
-- ==========================================
CREATE TABLE IF NOT EXISTS book_outlines (
    outline_id INTEGER PRIMARY KEY AUTOINCREMENT,
    book_code TEXT NOT NULL,
    parent_id INTEGER, -- NULL para seções raiz
    level INTEGER NOT NULL DEFAULT 1, -- 1 = raiz, 2 = subseção, 3 = subsubseção, etc.
    order_index INTEGER NOT NULL DEFAULT 0, -- Ordem dentro do mesmo nível
    
    title TEXT NOT NULL,
    start_chapter INTEGER NOT NULL,
    start_verse INTEGER NOT NULL,
    end_chapter INTEGER NOT NULL,
    end_verse INTEGER NOT NULL,
    
    -- Metadados
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (book_code) REFERENCES books(book_code) ON DELETE CASCADE,
    FOREIGN KEY (parent_id) REFERENCES book_outlines(outline_id) ON DELETE CASCADE
);

-- Índices para book_outlines
CREATE INDEX IF NOT EXISTS idx_outlines_book ON book_outlines(book_code);
CREATE INDEX IF NOT EXISTS idx_outlines_parent ON book_outlines(parent_id);
CREATE INDEX IF NOT EXISTS idx_outlines_level ON book_outlines(level);
CREATE INDEX IF NOT EXISTS idx_outlines_order ON book_outlines(book_code, level, order_index);
CREATE INDEX IF NOT EXISTS idx_outlines_range ON book_outlines(book_code, start_chapter, start_verse, end_chapter, end_verse);

-- ==========================================
-- Comentários
-- ==========================================
-- book_info: Armazena todas as informações detalhadas de cada livro bíblico
--            Campos JSON permitem estruturas complexas (arrays, objetos)
--            Dados iniciais: Gênesis completo
--            Futuro: Preencher os outros 65 livros
--
-- book_outlines: Armazena a estrutura hierárquica dos outlines
--                parent_id permite árvore infinita de profundidade
--                level e order_index facilitam ordenação e renderização
--                start/end chapter/verse permitem busca por referência
--                Dados iniciais: Outline de Gênesis do BSB
--                Futuro: Preencher os outros 65 livros

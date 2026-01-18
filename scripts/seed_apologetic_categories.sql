-- Script SQL para popular categorias e subcategorias apologéticas
-- BibleWorks SaaS - Sistema de Comentários Apologéticos

-- Limpar tabelas existentes (se necessário)
-- DELETE FROM apologetic_commentaries;
-- DELETE FROM apologetic_subcategories;
-- DELETE FROM apologetic_categories;

-- ============================================
-- CATEGORIAS PRINCIPAIS (9)
-- ============================================

INSERT INTO apologetic_categories (name, description, order_index) VALUES
('Negações da Fé', 'Questões relacionadas à negação da existência de Deus e da fé cristã', 1),
('Heresias', 'Desvios doutrinários dentro do cristianismo', 2),
('Pseudo-cristãs', 'Movimentos que se apresentam como cristãos mas negam doutrinas fundamentais', 3),
('Inter-Religioso', 'Diálogo e apologética com outras religiões', 4),
('Intra-Cristã (Tradições)', 'Diferenças entre tradições cristãs ortodoxas', 5),
('Ciência e Fé', 'Relação entre ciência e fé cristã', 6),
('História', 'Questões históricas sobre o cristianismo', 7),
('Filosofia', 'Questões filosóficas sobre Deus e a fé', 8),
('Cultura e Vida Pública', 'Cristianismo e questões culturais contemporâneas', 9);

-- ============================================
-- SUBCATEGORIAS (60+)
-- ============================================

-- 1. Negações da Fé (4 subcategorias)
INSERT INTO apologetic_subcategories (category_id, name, description, order_index) VALUES
(1, 'Ateísmo', 'Negação da existência de Deus', 1),
(1, 'Agnosticismo', 'Posição de que a existência de Deus é desconhecida ou incognoscível', 2),
(1, 'Naturalismo', 'Visão de que apenas causas naturais existem', 3),
(1, 'Ceticismo Bíblico', 'Dúvidas sobre a confiabilidade da Bíblia', 4);

-- 2. Heresias (11 subcategorias)
INSERT INTO apologetic_subcategories (category_id, name, description, order_index) VALUES
(2, 'Heresias Cristológicas', 'Desvios sobre a pessoa de Cristo', 1),
(2, 'Heresias Trinitárias', 'Desvios sobre a doutrina da Trindade', 2),
(2, 'Teologia da prosperidade', 'Ensino de que Deus garante riqueza material aos fiéis', 3),
(2, 'Hipergraça', 'Distorção da doutrina da graça', 4),
(2, 'Determinismo espiritual', 'Negação do livre-arbítrio humano', 5),
(2, 'Confissão positiva', 'Ensino de que palavras criam realidade espiritual', 6),
(2, 'Legalismo', 'Salvação ou santificação por obras', 7),
(2, 'Antinomianismo', 'Rejeição da lei moral', 8),
(2, 'Espiritualização', 'Interpretação excessivamente alegórica da Escritura', 9),
(2, 'Psicologização do pecado', 'Redução do pecado a questões psicológicas', 10),
(2, 'Manipulação escatológica', 'Uso indevido de profecias para controle', 11);

-- 3. Pseudo-cristãs (8 subcategorias)
INSERT INTO apologetic_subcategories (category_id, name, description, order_index) VALUES
(3, 'Testemunhas de Jeová', 'Movimento que nega a divindade de Cristo', 1),
(3, 'Mormonismo', 'Igreja de Jesus Cristo dos Santos dos Últimos Dias', 2),
(3, 'Unicismo', 'Negação da Trindade (modalismo)', 3),
(3, 'Espiritismo Kardecista', 'Doutrina da reencarnação e comunicação com mortos', 4),
(3, 'Adventismo', 'Questões sobre Ellen White e doutrinas distintivas', 5),
(3, 'Maçonaria', 'Sincretismo religioso e simbolismo esotérico', 6),
(3, 'Gnosticismos', 'Dualismo matéria-espírito e conhecimento secreto', 7);

-- 4. Inter-Religioso (8 subcategorias)
INSERT INTO apologetic_subcategories (category_id, name, description, order_index) VALUES
(4, 'Cristianismo vs Judaísmo Rabínico', 'Jesus como Messias e cumprimento das profecias', 1),
(4, 'Cristianismo vs Islamismo', 'Divindade de Cristo, Trindade, e confiabilidade da Bíblia', 2),
(4, 'Cristianismo vs Hinduísmo (panteísmo)', 'Deus pessoal vs impessoal', 3),
(4, 'Cristianismo vs Budismo (não-teísmo)', 'Existência de Deus e salvação', 4),
(4, 'Cristianismo vs Afrobraliseiras', 'Sincretismo e culto aos orixás', 5),
(4, 'Cristianismo vs Taoismo', 'Conceito de Deus e caminho espiritual', 6),
(4, 'Cristianismo vs Confucionismo', 'Ética e transcendência', 7),
(4, 'Cristianismo vs Ocultismo', 'Práticas esotéricas e espiritualidade', 8);

-- 5. Intra-Cristã (Tradições) (7 subcategorias)
INSERT INTO apologetic_subcategories (category_id, name, description, order_index) VALUES
(5, 'Reformada', 'Teologia calvinista e soberania de Deus', 1),
(5, 'Luterana', 'Justificação pela fé e sacramentos', 2),
(5, 'Anglicana', 'Via média entre catolicismo e protestantismo', 3),
(5, 'Católica', 'Autoridade papal, tradição e sacramentos', 4),
(5, 'Ortodoxa', 'Teologia oriental e tradição apostólica', 5),
(5, 'Pentecostal', 'Dons espirituais e batismo no Espírito Santo', 6),
(5, 'Anabatista', 'Batismo de crentes e não-violência', 7);

-- 6. Ciência e Fé (9 subcategorias)
INSERT INTO apologetic_subcategories (category_id, name, description, order_index) VALUES
(6, 'Criação vs evolucionismo', 'Origens da vida e do universo', 1),
(6, 'Origem do universo', 'Big Bang e argumento cosmológico', 2),
(6, 'Ajuste fino', 'Constantes físicas e design inteligente', 3),
(6, 'Consciência', 'Mente, cérebro e alma', 4),
(6, 'Livre-arbítrio', 'Determinismo vs liberdade humana', 5),
(6, 'Milagres', 'Possibilidade de intervenção divina', 6),
(6, 'Ressurreição', 'Evidências históricas e científicas', 7),
(6, 'História da ciência', 'Contribuição cristã para a ciência', 8),
(6, 'Limites do método científico', 'O que a ciência pode e não pode explicar', 9);

-- 7. História (6 subcategorias)
INSERT INTO apologetic_subcategories (category_id, name, description, order_index) VALUES
(7, 'Historicidade de Jesus', 'Evidências extra-bíblicas da existência de Jesus', 1),
(7, 'Confiabilidade dos Evangelhos', 'Transmissão textual e testemunho ocular', 2),
(7, 'Ressurreição', 'Evidências históricas da ressurreição de Cristo', 3),
(7, 'Fontes extra-bíblicas', 'Josefo, Tácito, Plínio e outros', 4),
(7, 'Martírio dos apóstolos', 'Testemunho histórico dos primeiros cristãos', 5),
(7, 'Formação do cânon', 'Como a Bíblia foi compilada', 6);

-- 8. Filosofia (7 subcategorias)
INSERT INTO apologetic_subcategories (category_id, name, description, order_index) VALUES
(8, 'Existência de Deus', 'Argumentos filosóficos para a existência de Deus', 1),
(8, 'Problema do mal', 'Teodiceia e sofrimento', 2),
(8, 'Argumentos cosmológicos', 'Causa primeira e contingência', 3),
(8, 'Argumentos morais', 'Fundamento objetivo da moralidade', 4),
(8, 'Argumentos ontológicos', 'Deus como ser necessário', 5),
(8, 'Sentido da vida', 'Propósito e significado existencial', 6),
(8, 'Verdade objetiva', 'Relativismo vs verdade absoluta', 7);

-- 9. Cultura e Vida Pública (13 subcategorias)
INSERT INTO apologetic_subcategories (category_id, name, description, order_index) VALUES
(9, 'Pós-modernidade', 'Relativismo e desconstrução', 1),
(9, 'Relativismo moral', 'Fundamento da ética cristã', 2),
(9, 'Identidade', 'Identidade em Cristo vs identidades culturais', 3),
(9, 'Sexualidade', 'Ética sexual cristã', 4),
(9, 'Corpo e gênero', 'Antropologia bíblica', 5),
(9, 'Poder e opressão', 'Justiça social e evangelho', 6),
(9, 'Narrativas culturais', 'Cosmovisão cristã vs secular', 7),
(9, 'Fé e Estado', 'Relação entre Igreja e Estado', 8),
(9, 'Laicidade', 'Secularismo e espaço público', 9),
(9, 'Justiça social', 'Evangelho e transformação social', 10),
(9, 'Autoridade', 'Submissão e autoridade bíblica', 11),
(9, 'Resistência civil', 'Quando desobedecer autoridades', 12),
(9, 'Idolatria política', 'Nacionalismo e messianismo político', 13);

-- ============================================
-- VERIFICAÇÃO
-- ============================================

-- Contar categorias (deve retornar 9)
SELECT COUNT(*) as total_categorias FROM apologetic_categories;

-- Contar subcategorias (deve retornar 76)
SELECT COUNT(*) as total_subcategorias FROM apologetic_subcategories;

-- Listar categorias com contagem de subcategorias
SELECT 
    c.name as categoria,
    COUNT(s.id) as num_subcategorias
FROM apologetic_categories c
LEFT JOIN apologetic_subcategories s ON c.id = s.category_id
GROUP BY c.id, c.name
ORDER BY c.order_index;

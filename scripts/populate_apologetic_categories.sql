-- ============================================================================
-- SEED DATA PARA CATEGORIAS APOLOGÉTICAS
-- ============================================================================
-- Popula a estrutura hierárquica de categorias conforme especificação
-- Estrutura: parent_id aponta para a categoria pai (NULL = categoria principal)
-- ============================================================================

-- Limpar dados existentes
DELETE FROM apologetic_commentaries;
DELETE FROM apologetic_categories;

-- Categoria principal 1: Negações da Fé
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (1, 'Negações da Fé', NULL, 1);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (2, 'Ateísmo', 1, 1);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (3, 'Agnosticismo', 1, 2);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (4, 'Naturalismo', 1, 3);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (5, 'Ceticismo Bíblico', 1, 4);

-- Categoria principal 2: Heresias
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (6, 'Heresias', NULL, 2);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (7, 'Heresias Cristológicas', 6, 1);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (8, 'Heresias Trinitárias', 6, 2);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (9, 'Teologia da prosperidade', 6, 3);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (10, 'Hipergraça', 6, 4);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (11, 'Determinismo espiritual', 6, 5);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (12, 'Confissão positiva', 6, 6);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (13, 'Legalismo', 6, 7);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (14, 'Antinomianismo', 6, 8);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (15, 'Espiritualização', 6, 9);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (16, 'Psicologização do pecado', 6, 10);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (17, 'Manipulação escatológica', 6, 11);

-- Categoria principal 3: Pseudo-cristãs
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (18, 'Pseudo-cristãs', NULL, 3);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (19, 'Testemunhas de Jeová', 18, 1);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (20, 'Mormonismo', 18, 2);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (21, 'Unicismo', 18, 3);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (22, 'Espiritismo Kardecista', 18, 4);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (23, 'Adventismo', 18, 5);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (24, 'Maçonaria', 18, 6);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (25, 'Gnosticismos', 18, 7);

-- Categoria principal 4: Inter-Religioso
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (26, 'Inter-Religioso', NULL, 4);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (27, 'Cristianismo vs Judaísmo Rabínico', 26, 1);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (28, 'Cristianismo vs Islamismo', 26, 2);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (29, 'Cristianismo vs Hinduísmo (panteísmo)', 26, 3);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (30, 'Cristianismo vs Budismo (não-teísmo)', 26, 4);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (31, 'Cristianismo vs Afrobraliseiras', 26, 5);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (32, 'Cristianismo vs Taoismo', 26, 6);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (33, 'Cristianismo vs Confucionismo', 26, 7);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (34, 'Cristianismo vs Ocultismo', 26, 8);

-- Categoria principal 5: Intra-Cristã (Tradições)
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (35, 'Intra-Cristã (Tradições)', NULL, 5);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (36, 'Reformada', 35, 1);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (37, 'Luterana', 35, 2);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (38, 'Anglicana', 35, 3);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (39, 'Católica', 35, 4);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (40, 'Ortodoxa', 35, 5);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (41, 'Pentecostal', 35, 6);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (42, 'Anabatista', 35, 7);

-- Categoria principal 6: Ciência e Fé
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (43, 'Ciência e Fé', NULL, 6);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (44, 'Criação vs evolucionismo', 43, 1);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (45, 'Origem do universo', 43, 2);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (46, 'Ajuste fino', 43, 3);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (47, 'Consciência', 43, 4);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (48, 'Livre-arbítrio', 43, 5);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (49, 'Milagres', 43, 6);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (50, 'Ressurreição', 43, 7);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (51, 'História da ciência', 43, 8);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (52, 'Limites do método científico', 43, 9);

-- Categoria principal 7: História
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (53, 'História', NULL, 7);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (54, 'Historicidade de Jesus', 53, 1);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (55, 'Confiabilidade dos Evangelhos', 53, 2);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (56, 'Ressurreição', 53, 3);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (57, 'Fontes extra-bíblicas', 53, 4);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (58, 'Martírio dos apóstolos', 53, 5);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (59, 'Formação do cânon', 53, 6);

-- Categoria principal 8: Filosofia
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (60, 'Filosofia', NULL, 8);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (61, 'Existência de Deus', 60, 1);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (62, 'Problema do mal', 60, 2);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (63, 'Argumentos cosmológicos', 60, 3);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (64, 'Argumentos morais', 60, 4);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (65, 'Argumentos ontológicos', 60, 5);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (66, 'Sentido da vida', 60, 6);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (67, 'Verdade objetiva', 60, 7);

-- Categoria principal 9: Cultura e Vida Pública
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (68, 'Cultura e Vida Pública', NULL, 9);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (69, 'Pós-modernidade', 68, 1);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (70, 'Relativismo moral', 68, 2);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (71, 'Identidade', 68, 3);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (72, 'Sexualidade', 68, 4);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (73, 'Corpo e gênero', 68, 5);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (74, 'Poder e opressão', 68, 6);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (75, 'Narrativas culturais', 68, 7);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (76, 'Fé e Estado', 68, 8);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (77, 'Laicidade', 68, 9);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (78, 'Justiça social', 68, 10);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (79, 'Autoridade', 68, 11);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (80, 'Resistência civil', 68, 12);
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (81, 'Idolatria política', 68, 13);

-- Categoria principal 10: Hard Questions
INSERT INTO apologetic_categories (id, name, parent_id, order_index) VALUES (82, 'Hard Questions', NULL, 10);

-- Verificação
SELECT 'Total de categorias principais:' as info, COUNT(*) as total FROM apologetic_categories WHERE parent_id IS NULL;
SELECT 'Total de subcategorias:' as info, COUNT(*) as total FROM apologetic_categories WHERE parent_id IS NOT NULL;
SELECT 'Total geral:' as info, COUNT(*) as total FROM apologetic_categories;

-- ============================================================================
-- FIM DO SEED
-- ============================================================================

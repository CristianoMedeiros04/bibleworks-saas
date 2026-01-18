-- Popular tabela books com os 66 livros bíblicos
-- IMPORTANTE: Preservar book_id = 1 para Gênesis e book_id = 43 para João (já existem chapters)
-- Testament IDs: 2 = Antigo Testamento, 2 = Novo Testamento (conforme banco atual)

DELETE FROM books;

-- ANTIGO TESTAMENTO (39 livros)
-- book_id = 1 para Gênesis (já tem 50 chapters)
INSERT INTO books (book_id, book_code, book_name, testament_id, book_order, chapter_count) VALUES
(1, 'Gen', 'Gênesis', 2, 1, 50),
(2, 'Exo', 'Êxodo', 2, 2, 40),
(3, 'Lev', 'Levítico', 2, 3, 27),
(4, 'Num', 'Números', 2, 4, 36),
(5, 'Deu', 'Deuteronômio', 2, 5, 34),
(6, 'Jos', 'Josué', 2, 6, 24),
(7, 'Jdg', 'Juízes', 2, 7, 21),
(8, 'Rut', 'Rute', 2, 8, 4),
(9, '1Sa', '1 Samuel', 2, 9, 31),
(10, '2Sa', '2 Samuel', 2, 10, 24),
(11, '1Ki', '1 Reis', 2, 11, 22),
(12, '2Ki', '2 Reis', 2, 12, 25),
(13, '1Ch', '1 Crônicas', 2, 13, 29),
(14, '2Ch', '2 Crônicas', 2, 14, 36),
(15, 'Ezr', 'Esdras', 2, 15, 10),
(16, 'Neh', 'Neemias', 2, 16, 13),
(17, 'Est', 'Ester', 2, 17, 10),
(18, 'Job', 'Jó', 2, 18, 42),
(19, 'Psa', 'Salmos', 2, 19, 150),
(20, 'Pro', 'Provérbios', 2, 20, 31),
(21, 'Ecc', 'Eclesiastes', 2, 21, 12),
(22, 'Son', 'Cântico dos Cânticos', 2, 22, 8),
(23, 'Isa', 'Isaías', 2, 23, 66),
(24, 'Jer', 'Jeremias', 2, 24, 52),
(25, 'Lam', 'Lamentações', 2, 25, 5),
(26, 'Eze', 'Ezequiel', 2, 26, 48),
(27, 'Dan', 'Daniel', 2, 27, 12),
(28, 'Hos', 'Oséias', 2, 28, 14),
(29, 'Joe', 'Joel', 2, 29, 3),
(30, 'Amo', 'Amós', 2, 30, 9),
(31, 'Oba', 'Obadias', 2, 31, 1),
(32, 'Jon', 'Jonas', 2, 32, 4),
(33, 'Mic', 'Miqueias', 2, 33, 7),
(34, 'Nah', 'Naum', 2, 34, 3),
(35, 'Hab', 'Habacuque', 2, 35, 3),
(36, 'Zep', 'Sofonias', 2, 36, 3),
(37, 'Hag', 'Ageu', 2, 37, 2),
(38, 'Zac', 'Zacarias', 2, 38, 14),
(39, 'Mal', 'Malaquias', 2, 39, 4);

-- NOVO TESTAMENTO (27 livros)
-- book_id = 43 para João (já tem 21 chapters)
INSERT INTO books (book_id, book_code, book_name, testament_id, book_order, chapter_count) VALUES
(40, 'Mat', 'Mateus', 2, 40, 28),
(41, 'Mar', 'Marcos', 2, 41, 16),
(42, 'Luk', 'Lucas', 2, 42, 24),
(43, 'Joh', 'João', 2, 43, 21),
(44, 'Act', 'Atos', 2, 44, 28),
(45, 'Rom', 'Romanos', 2, 45, 16),
(46, '1Co', '1 Coríntios', 2, 46, 16),
(47, '2Co', '2 Coríntios', 2, 47, 13),
(48, 'Gal', 'Gálatas', 2, 48, 6),
(49, 'Eph', 'Efésios', 2, 49, 6),
(50, 'Phi', 'Filipenses', 2, 50, 4),
(51, 'Col', 'Colossenses', 2, 51, 4),
(52, '1Th', '1 Tessalonicenses', 2, 52, 5),
(53, '2Th', '2 Tessalonicenses', 2, 53, 3),
(54, '1Ti', '1 Timóteo', 2, 54, 6),
(55, '2Ti', '2 Timóteo', 2, 55, 4),
(56, 'Tit', 'Tito', 2, 56, 3),
(57, 'Phm', 'Filemom', 2, 57, 1),
(58, 'Heb', 'Hebreus', 2, 58, 13),
(59, 'Jam', 'Tiago', 2, 59, 5),
(60, '1Pe', '1 Pedro', 2, 60, 5),
(61, '2Pe', '2 Pedro', 2, 61, 3),
(62, '1Jo', '1 João', 2, 62, 5),
(63, '2Jo', '2 João', 2, 63, 1),
(64, '3Jo', '3 João', 2, 64, 1),
(65, 'Jud', 'Judas', 2, 65, 1),
(66, 'Rev', 'Apocalipse', 2, 66, 22);

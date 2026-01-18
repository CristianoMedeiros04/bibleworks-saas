-- ============================================================================
-- DADOS DE EXEMPLO PARA TESTE DO PAINEL APOLOGÉTICO
-- ============================================================================
-- Insere alguns comentários apologéticos de exemplo para teste
-- ============================================================================

-- Exemplo 1: Gênesis 1:1 - Criação vs Evolucionismo
INSERT INTO apologetic_commentaries (
  category_id,
  book_code,
  chapter,
  verse_start,
  verse_end,
  title,
  problem,
  apologetic_response,
  bible_references
) VALUES (
  44, -- Criação vs evolucionismo
  'GEN',
  1,
  1,
  1,
  'A Criação do Universo',
  'Céticos argumentam que a narrativa da criação em Gênesis 1:1 contradiz a ciência moderna, especialmente a teoria do Big Bang e a evolução. Como podemos reconciliar a fé cristã com o conhecimento científico sobre as origens do universo?',
  'A afirmação "No princípio, criou Deus os céus e a terra" (Gênesis 1:1) não contradiz necessariamente a ciência moderna. Muitos teólogos e cientistas cristãos veem o Big Bang como compatível com a criação divina, onde Deus é a causa primeira que iniciou o universo. O texto bíblico afirma QUE Deus criou, não necessariamente COMO Ele criou em termos de processos naturais. A Bíblia não é um tratado científico, mas uma revelação teológica sobre quem é Deus e qual é o propósito da criação. O ajuste fino das constantes físicas do universo aponta para um Designer inteligente, não para o acaso.',
  'Salmos 19:1; Romanos 1:20; Colossenses 1:16-17; Hebreus 11:3'
);

-- Exemplo 2: João 14:6 - Cristianismo vs Outras Religiões
INSERT INTO apologetic_commentaries (
  category_id,
  book_code,
  chapter,
  verse_start,
  verse_end,
  title,
  problem,
  apologetic_response,
  bible_references
) VALUES (
  28, -- Cristianismo vs Islamismo
  'JHN',
  14,
  6,
  6,
  'Jesus, o Único Caminho',
  'A afirmação de Jesus em João 14:6 de que Ele é "o caminho, a verdade e a vida" e que "ninguém vem ao Pai senão por mim" é vista como exclusivista e intolerante por outras religiões, especialmente o Islamismo. Como defender essa posição sem parecer arrogante?',
  'A exclusividade de Cristo não é arrogância, mas verdade revelada. Jesus não apenas ensinou um caminho, Ele É o caminho. Sua ressurreição histórica valida Suas reivindicações únicas de divindade. Enquanto outras religiões oferecem sistemas de mérito humano, o cristianismo oferece graça divina através do sacrifício de Cristo. A questão não é qual religião é mais tolerante, mas qual é verdadeira. Se Jesus realmente ressuscitou dos mortos (um fato histórico bem documentado), então Suas reivindicações devem ser levadas a sério. A exclusividade de Cristo é fundamentada em Sua identidade única como Deus encarnado.',
  'Atos 4:12; 1 Timóteo 2:5; Filipenses 2:9-11; 1 Coríntios 15:14-19'
);

-- Exemplo 3: Romanos 3:23 - Problema do Pecado
INSERT INTO apologetic_commentaries (
  category_id,
  book_code,
  chapter,
  verse_start,
  verse_end,
  title,
  problem,
  apologetic_response,
  bible_references
) VALUES (
  16, -- Psicologização do pecado
  'ROM',
  3,
  23,
  23,
  'Todos Pecaram',
  'A cultura contemporânea tende a psicologizar o pecado, reduzindo-o a traumas, condicionamentos ou doenças mentais. Como manter a doutrina bíblica do pecado sem negar a realidade do sofrimento psicológico?',
  'A Bíblia reconhece tanto a realidade do pecado moral quanto do sofrimento humano. Romanos 3:23 afirma que "todos pecaram e carecem da glória de Deus", estabelecendo a responsabilidade moral universal. Isso não nega que traumas e condições psicológicas existam, mas afirma que há uma dimensão moral na condição humana que não pode ser reduzida apenas a fatores psicológicos. O pecado é uma rebelião contra Deus, não apenas um problema de saúde mental. Reconhecer isso não significa ignorar a necessidade de cuidado psicológico, mas sim entender que a cura completa requer tanto tratamento profissional quanto reconciliação espiritual com Deus através de Cristo.',
  'Jeremias 17:9; Marcos 7:21-23; Tiago 1:14-15; 1 João 1:8-10'
);

-- Exemplo 4: Mateus 28:19 - Trindade
INSERT INTO apologetic_commentaries (
  category_id,
  book_code,
  chapter,
  verse_start,
  verse_end,
  title,
  problem,
  apologetic_response,
  bible_references
) VALUES (
  8, -- Heresias Trinitárias
  'MAT',
  28,
  19,
  19,
  'A Fórmula Batismal Trinitária',
  'Grupos como Testemunhas de Jeová e Unicistas rejeitam a doutrina da Trindade, argumentando que ela não está explicitamente na Bíblia e foi inventada pela igreja primitiva. Como defender a Trindade biblicamente?',
  'Mateus 28:19 apresenta a fórmula batismal "em nome do Pai, do Filho e do Espírito Santo", usando o singular "nome" (não "nomes") para as três Pessoas, indicando unidade de essência. A doutrina da Trindade não foi inventada, mas formulada para expressar o que a Escritura revela: há um só Deus (Deuteronômio 6:4) que existe eternamente em três Pessoas distintas. O Pai é Deus (João 6:27), o Filho é Deus (João 1:1; 20:28), o Espírito Santo é Deus (Atos 5:3-4), e há um só Deus (1 Coríntios 8:6). A Trindade é um mistério, mas não uma contradição. É a melhor explicação para todos os dados bíblicos sobre a natureza de Deus.',
  'João 1:1; 2 Coríntios 13:13; Efésios 4:4-6; 1 Pedro 1:2'
);

-- Exemplo 5: Jó 1:1-22 - Problema do Mal
INSERT INTO apologetic_commentaries (
  category_id,
  book_code,
  chapter,
  verse_start,
  verse_end,
  title,
  problem,
  apologetic_response,
  bible_references
) VALUES (
  62, -- Problema do mal
  'JOB',
  1,
  1,
  22,
  'O Sofrimento do Justo',
  'O sofrimento de Jó levanta a questão clássica: se Deus é bom e todo-poderoso, por que permite o sofrimento de pessoas inocentes? Isso não contradiz a bondade de Deus?',
  'O livro de Jó não oferece uma resposta simples ao problema do mal, mas revela verdades profundas. Primeiro, o sofrimento nem sempre é resultado direto do pecado pessoal (Jó era íntegro). Segundo, há uma dimensão espiritual invisível no conflito cósmico entre Deus e Satanás. Terceiro, Deus é soberano mesmo sobre o mal, usando-o para propósitos que transcendem nossa compreensão imediata. Quarto, a resposta final de Deus a Jó (capítulos 38-41) não é uma explicação filosófica, mas um encontro pessoal que restaura a confiança. O cristianismo não nega o mal, mas oferece esperança: Deus entrou no sofrimento humano através de Cristo na cruz e promete redenção final.',
  'Salmos 73:1-28; Romanos 8:28; 2 Coríntios 4:17; Apocalipse 21:4'
);

-- Verificação
SELECT 'Total de comentários inseridos:' as info, COUNT(*) as total FROM apologetic_commentaries;

-- Listar comentários por categoria
SELECT 
  c.name as categoria,
  COUNT(ac.id) as num_comentarios
FROM apologetic_categories c
LEFT JOIN apologetic_commentaries ac ON c.id = ac.category_id
WHERE ac.id IS NOT NULL
GROUP BY c.id, c.name
ORDER BY num_comentarios DESC;

-- ============================================================================
-- FIM DO SEED DE DADOS DE EXEMPLO
-- ============================================================================

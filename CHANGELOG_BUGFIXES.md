# CHANGELOG - Correções Críticas do Sistema (27/12/2024)

## 🐛 BUGS CORRIGIDOS NESTA SESSÃO

### 1. ✅ Textos Bíblicos Não Apareciam
**Problema:** Ao navegar para qualquer versículo, o painel central não exibia o texto bíblico.

**Causa Raiz:** A tabela `chapters` no banco de dados SQLite estava completamente vazia (0 registros), causando falha nos JOINs das queries SQL.

**Solução:**
- Populada a tabela `chapters` extraindo dados da tabela `verses` (1.069 capítulos criados)
- Query SQL utilizada:
  ```sql
  INSERT INTO chapters (chapter_id, book_id, chapter_number, verse_count)
  SELECT DISTINCT
      v.chapter_id,
      b.book_id,
      CAST(SUBSTR(v.verse_reference, INSTR(v.verse_reference, ' ') + 1, 
           INSTR(v.verse_reference, ':') - INSTR(v.verse_reference, ' ') - 1) AS INTEGER),
      (SELECT COUNT(*) FROM verses v2 WHERE v2.chapter_id = v.chapter_id)
  FROM verses v
  JOIN books b ON UPPER(SUBSTR(v.verse_reference, 1, INSTR(v.verse_reference, ' ') - 1)) = UPPER(b.book_code)
  WHERE v.chapter_id IS NOT NULL
  GROUP BY v.chapter_id, b.book_id;
  ```

**Resultado:** ✅ Textos bíblicos agora carregam corretamente em todas as 3 versões (ARA, NA28, WTM).

---

### 2. ✅ Abreviações em Inglês no Sidebar
**Problema:** O sidebar de navegação exibia abreviações em inglês (GEN, MAT, ROM) ao invés de português (Gn, Mt, Rm).

**Causa Raiz:** O mapeamento `BOOK_ABBREV_PT` em `VerseNavigationSidebar.tsx` usava códigos com primeira letra maiúscula ("Gen", "Mat"), mas o banco usa códigos TOTALMENTE MAIÚSCULOS ("GEN", "MAT").

**Solução:**
- Atualizado o mapeamento `BOOK_ABBREV_PT` para usar códigos em MAIÚSCULAS
- Arquivo: `client/src/components/VerseNavigationSidebar.tsx` (linhas 22-41)

**Resultado:** ✅ Todas as abreviações agora aparecem em português.

---

### 3. ✅ Apenas Livros do Antigo Testamento no Sidebar
**Problema:** O sidebar de navegação mostrava apenas os 39 livros do AT, faltando os 27 livros do NT.

**Causa Raiz:** Filtro incorreto que buscava apenas `testament_id === 2` (NT), excluindo `testament_id === 1` (AT).

**Solução:**
- Corrigido filtro para incluir ambos testamentos: `(b.testament_id === 1 || b.testament_id === 2)`
- Arquivo: `client/src/components/VerseNavigationSidebar.tsx` (linha 144)

**Resultado:** ✅ Sidebar agora exibe todos os 66 livros canônicos (39 AT + 27 NT).

---

### 4. ✅ Textos de Questões Apologéticas Não Apareciam
**Problema:** Ao clicar em uma referência no Painel Apologético, o texto bíblico abria corretamente, mas os dados apologéticos não apareciam.

**Causa Raiz:** 
1. Códigos de livros inconsistentes na tabela `apologetic_commentaries`
2. Mapeamento incorreto de códigos de livros

**Solução:**
- Normalização: `UPDATE apologetic_commentaries SET book_code = UPPER(book_code);` (84 registros)
- Mapeamento corrigido:
  - `1JO` → `1JN` (1 João)
  - `FIL` → `PHP` (Filipenses)
  - `JMS` → `JAS` (Tiago)
  - `JOH` → `JHN` (João)
  - `LUC` → `LUK` (Lucas)
  - `COR` → `1CO` (1 Coríntios)
- Query case-insensitive: `WHERE UPPER(book_code) = UPPER(?)`
- Arquivo: `server/apologeticDb.ts` (linha 326)

**Resultado:** ✅ Dados apologéticos agora carregam corretamente.

---

### 5. ✅ Sintaxe Markdown Aparecendo como Texto Puro
**Problema:** Textos apologéticos mostravam `**negrito**` ao invés de renderizar formatação.

**Solução:**
- Instalada biblioteca `react-markdown`
- Implementado componente `ReactMarkdown` em:
  - `ApologeticCommentaryWindow.tsx`
  - `ApologeticAnalysisWindow.tsx`

**Resultado:** ✅ Textos apologéticos renderizam Markdown corretamente.

---

### 6. ✅ Scroll Não Funcionava em Algumas Telas
**Problema:** Algumas telas não tinham rolagem funcional.

**Solução:**
- Adicionado `overflow-y-auto` nos containers principais
- Garantida hierarquia de flex containers

**Resultado:** ✅ Todas as telas agora têm rolagem funcional.

---

### 7. ✅ Painel Esquerdo Carregava Dados Automaticamente
**Problema:** Painel esquerdo do Painel Apologético carregava dados ao abrir.

**Solução:**
- Removida busca automática de passagens
- Adicionada mensagem "Selecione uma categoria..."
- Arquivo: `client/src/components/panels/ApologeticSearchWindow.tsx`

**Resultado:** ✅ Painel esquerdo inicia vazio até seleção de categoria.

---

## 📊 ESTATÍSTICAS DO BANCO DE DADOS

**Banco:** `bibleworks_v27_minimal.db` (26 MB)

| Tabela | Registros | Status |
|--------|-----------|--------|
| `books` | 66 | ✅ Completo |
| `chapters` | 1.069 | ✅ Populado nesta correção |
| `verses` | 32.780 | ✅ Completo |
| `version_verses` | 85.088 | ✅ Completo (3 versões) |
| `text_versions` | 3 | ✅ ARA, NA28, WTM |
| `apologetic_categories` | 85 | ✅ Completo |
| `apologetic_commentaries` | 84 | ✅ Normalizado |

---

## 🎯 COMPARAÇÃO ANTES/DEPOIS

| Aspecto | ❌ Antes | ✅ Depois |
|---------|----------|-----------|
| Textos bíblicos | Não carregavam | Funcionando (3 versões) |
| Abreviações | Em inglês (GEN, MAT) | Em português (Gn, Mt) |
| Livros no sidebar | Apenas 27 (NT) | Todos 66 (AT + NT) |
| Dados apologéticos | Não apareciam | Funcionando |
| Markdown | Texto puro | Renderizado |
| Scroll | Parcial | Funcional |
| Tabela chapters | Vazia (0) | Populada (1.069) |
| book_code | Inconsistente | Normalizado (MAIÚSCULAS) |

---

## 📝 ARQUIVOS MODIFICADOS

### Frontend:
1. `client/src/components/VerseNavigationSidebar.tsx`
   - Mapeamento BOOK_ABBREV_PT (linhas 22-41)
   - Filtro de livros (linha 144)

2. `client/src/components/panels/ApologeticCommentaryWindow.tsx`
   - Renderização Markdown

3. `client/src/components/panels/ApologeticAnalysisWindow.tsx`
   - Renderização Markdown

4. `client/src/components/panels/ApologeticSearchWindow.tsx`
   - Painel vazio por padrão

### Backend:
1. `server/apologeticDb.ts`
   - Query case-insensitive (linha 326)

### Banco de Dados:
1. `bibleworks_v27_minimal.db`
   - Tabela `chapters` populada (1.069 registros)
   - Tabela `apologetic_commentaries` normalizada (84 registros)

---

## ⚠️ NOTAS TÉCNICAS

- **SQLite3 Puro:** Sistema usa exclusivamente SQLite3 (não Drizzle ORM)
- **Banco Único:** Todos os dados em `bibleworks_v27_minimal.db`
- **Versões Bíblicas:** 3 versões (ARA português, NA28 grego, WTM hebraico)
- **Encoding:** UTF-8 em todas as tabelas
- **Persistência:** Mudanças no banco são permanentes

---

## 🚀 PRÓXIMOS PASSOS RECOMENDADOS

1. **Backup:** Implementar backup automático do banco SQLite
2. **Índices:** Adicionar índices em `book_code`, `chapter`, `verse_start`
3. **Testes:** Criar testes unitários para queries críticas
4. **Documentação:** Documentar estrutura completa do banco

---

**Data:** 27 de dezembro de 2024  
**Responsável:** Manus AI  
**Status:** ✅ Todas as correções aplicadas e testadas

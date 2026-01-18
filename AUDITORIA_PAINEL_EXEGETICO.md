# Auditoria do Painel Exegético (Analysis Window)

## Data: 22/12/2025

## Objetivo
Identificar quais abas estão usando banco de dados real vs dados mockup/JSON, e planejar migração completa para banco de dados.

---

## Abas Implementadas

### 1. **Aba "Livro"** (BookInfoTab)
**Status Atual:** ❌ **MOCKUP (JSON)**
- **Fonte de dados:** `/client/src/data/booksInfo.json`
- **Componente:** `BookInfoTab.tsx`
- **Dados:** Informações detalhadas de Gênesis (11 seções)
- **Outline:** `BookOutlineTab.tsx` usa `/client/src/data/bibleOutlines.json`

**Precisa migrar para banco:**
- Tabela `book_info` (identidade, autoria, contexto, estrutura, teologia, personagens, geografia, intertextualidade, crítica textual, passagens difíceis, aplicações)
- Tabela `book_outlines` (estrutura hierárquica dos outlines)

---

### 2. **Aba "Capítulo"** (ChapterOutlineTab)
**Status Atual:** ❌ **MOCKUP (JSON)**
- **Fonte de dados:** `/client/src/data/bibleOutlines.json`
- **Componente:** `ChapterOutlineTab.tsx`
- **Dados:** Outline estrutural por capítulo

**Precisa migrar para banco:**
- Mesma tabela `book_outlines` da aba Livro

---

### 3. **Aba "Notas Pessoais"**
**Status Atual:** ✅ **BANCO DE DADOS REAL**
- **Tabela:** `notes` (já existe no schema)
- **Procedure tRPC:** `notes.getByReference`, `notes.create`, `notes.update`, `notes.delete`
- **Componente:** Usa `trpc.notes.*` corretamente

**Ação:** ✅ Nenhuma - já está correto

---

### 4. **Outras abas** (Analysis, Resources, Context, X-Refs, Words, Stats, Version, Browse, Mss, Use, Forms, Agnt, UserLex, Notas Compartilhadas, Insights Teológicos, Assistente Inteligente)
**Status Atual:** ⚠️ **EM DESENVOLVIMENTO**
- **Componente:** Mostram `<InDevelopment />`
- **Dados:** Nenhum

**Ação:** ⏸️ Deixar como está (em desenvolvimento)

---

## Resumo da Auditoria

| Aba | Status Atual | Precisa Migrar | Prioridade |
|-----|--------------|----------------|------------|
| Livro (BookInfoTab) | ❌ JSON mockup | ✅ Sim | 🔴 Alta |
| Livro (BookOutlineTab) | ❌ JSON mockup | ✅ Sim | 🔴 Alta |
| Capítulo | ❌ JSON mockup | ✅ Sim | 🔴 Alta |
| Notas Pessoais | ✅ Banco real | ❌ Não | ✅ OK |
| Outras 16 abas | ⚠️ Em desenvolvimento | ❌ Não | ⏸️ Futuro |

---

## Plano de Migração

### Fase 1: Schema do Banco de Dados
Criar tabelas:
1. `book_info` - Informações detalhadas dos livros (11 seções)
2. `book_outlines` - Estrutura hierárquica dos outlines

### Fase 2: Migrations
- Criar migration Drizzle para adicionar as novas tabelas
- Aplicar migration: `pnpm db:push`

### Fase 3: Procedures tRPC
Criar procedures:
- `books.getInfo` - Buscar informações detalhadas de um livro
- `books.getOutline` - Buscar outline estrutural de um livro

### Fase 4: Popular Banco
- Script para inserir dados de Gênesis no banco
- Validar dados inseridos

### Fase 5: Migrar Componentes
- `BookInfoTab.tsx` - Trocar `import booksInfo from JSON` por `trpc.books.getInfo.useQuery()`
- `BookOutlineTab.tsx` - Trocar `import outlines from JSON` por `trpc.books.getOutline.useQuery()`
- `ChapterOutlineTab.tsx` - Trocar `import outlines from JSON` por `trpc.books.getOutline.useQuery()`

### Fase 6: Testar
- Testar aba Livro completa
- Testar aba Capítulo completa
- Garantir que Notas Pessoais ainda funciona

### Fase 7: Exportar SQLite3
- Copiar banco de dados do projeto
- Validar estrutura e dados
- Incluir no ZIP final

---

## Riscos e Mitigações

### Risco 1: Perder dados mockup durante migração
**Mitigação:** Manter arquivos JSON como backup até confirmar que banco funciona

### Risco 2: Quebrar funcionalidades existentes
**Mitigação:** Fazer mudanças incrementais, testar cada etapa

### Risco 3: Schema incorreto
**Mitigação:** Revisar schema 2x antes de aplicar migration

---

## Checklist de Validação Final

- [ ] Aba "Livro" mostra informações de Gênesis do banco
- [ ] Aba "Livro" mostra outline estrutural do banco
- [ ] Aba "Capítulo" mostra outline do banco
- [ ] Aba "Notas Pessoais" ainda funciona (não quebrou)
- [ ] Banco SQLite3 exportado contém todas as tabelas
- [ ] Banco SQLite3 exportado contém dados de Gênesis
- [ ] Projeto roda sem erros
- [ ] Checkpoint salvo com sucesso


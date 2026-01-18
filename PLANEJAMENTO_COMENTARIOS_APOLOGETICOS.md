# Planejamento: Sistema de Comentários Apologéticos

## 📋 Visão Geral

Este documento detalha o planejamento completo para implementação do sistema de comentários apologéticos no **Painel Apologético** do BibleWorks SaaS.

---

## 🎯 Objetivo

Criar um sistema completo de comentários apologéticos que permita:
1. **Categorização hierárquica** de questões apologéticas (9 categorias principais, 60+ subcategorias)
2. **Seleção múltipla** de categorias/subcategorias para filtrar passagens bíblicas
3. **Visualização estruturada** de comentários com Problema + Resposta Apologética
4. **Navegação integrada** entre lista de passagens, texto bíblico e comentários
5. **Importação facilitada** de comentários via script Python

---

## 📐 Estrutura de Categorias

### 9 Categorias Principais

1. **Negações da Fé**
   - Ateísmo
   - Agnosticismo
   - Naturalismo
   - Ceticismo Bíblico

2. **Heresias**
   - Heresias Cristológicas
   - Heresias Trinitárias
   - Teologia da prosperidade
   - Hipergraça
   - Determinismo espiritual
   - Confissão positiva
   - Legalismo
   - Antinomianismo
   - Espiritualização
   - Psicologização do pecado
   - Manipulação escatológica

3. **Pseudo-cristãs**
   - Testemunhas de Jeová
   - Mormonismo
   - Unicismo
   - Espiritismo Kardecista
   - Adventismo
   - Maçonaria
   - Gnosticismos

4. **Inter-Religioso**
   - Cristianismo vs Judaísmo Rabínico
   - Cristianismo vs Islamismo
   - Cristianismo vs Hinduísmo (panteísmo)
   - Cristianismo vs Budismo (não-teísmo)
   - Cristianismo vs Afrobraliseiras
   - Cristianismo vs Taoismo
   - Cristianismo vs Confucionismo
   - Cristianismo vs Ocultismo

5. **Intra-Cristã (Tradições)**
   - Reformada
   - Luterana
   - Anglicana
   - Católica
   - Ortodoxa
   - Pentecostal
   - Anabatista

6. **Ciência e Fé**
   - Criação vs evolucionismo
   - Origem do universo
   - Ajuste fino
   - Consciência
   - Livre-arbítrio
   - Milagres
   - Ressurreição
   - História da ciência
   - Limites do método científico

7. **História**
   - Historicidade de Jesus
   - Confiabilidade dos Evangelhos
   - Ressurreição
   - Fontes extra-bíblicas
   - Martírio dos apóstolos
   - Formação do cânon

8. **Filosofia**
   - Existência de Deus
   - Problema do mal
   - Argumentos cosmológicos
   - Argumentos morais
   - Argumentos ontológicos
   - Sentido da vida
   - Verdade objetiva

9. **Cultura e Vida Pública**
   - Pós-modernidade
   - Relativismo moral
   - Identidade
   - Sexualidade
   - Corpo e gênero
   - Poder e opressão
   - Narrativas culturais
   - Fé e Estado
   - Laicidade
   - Justiça social
   - Autoridade
   - Resistência civil
   - Idolatria política

---

## 🗄️ Schema de Banco de Dados

### Tabela: `apologetic_categories`

```sql
CREATE TABLE apologetic_categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    description TEXT,
    order_index INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

**Campos:**
- `id`: Identificador único da categoria
- `name`: Nome da categoria (ex: "Negações da Fé", "Heresias")
- `description`: Descrição opcional da categoria
- `order_index`: Ordem de exibição (1-9)
- `created_at`: Data de criação

---

### Tabela: `apologetic_subcategories`

```sql
CREATE TABLE apologetic_subcategories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    category_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    order_index INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES apologetic_categories(id) ON DELETE CASCADE
);
```

**Campos:**
- `id`: Identificador único da subcategoria
- `category_id`: Referência à categoria pai
- `name`: Nome da subcategoria (ex: "Ateísmo", "Heresias Cristológicas")
- `description`: Descrição opcional
- `order_index`: Ordem de exibição dentro da categoria
- `created_at`: Data de criação

---

### Tabela: `apologetic_commentaries`

```sql
CREATE TABLE apologetic_commentaries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    subcategory_id INTEGER NOT NULL,
    book_code TEXT NOT NULL,
    chapter INTEGER NOT NULL,
    verse_start INTEGER NOT NULL,
    verse_end INTEGER,
    problem TEXT NOT NULL,
    response TEXT NOT NULL,
    tags TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (subcategory_id) REFERENCES apologetic_subcategories(id) ON DELETE CASCADE
);

CREATE INDEX idx_commentaries_subcategory ON apologetic_commentaries(subcategory_id);
CREATE INDEX idx_commentaries_reference ON apologetic_commentaries(book_code, chapter, verse_start);
```

**Campos:**
- `id`: Identificador único do comentário
- `subcategory_id`: Referência à subcategoria
- `book_code`: Código do livro bíblico (ex: "Gen", "Mat")
- `chapter`: Número do capítulo
- `verse_start`: Versículo inicial da perícope
- `verse_end`: Versículo final da perícope (NULL se for apenas 1 versículo)
- `problem`: Texto descrevendo o problema apologético
- `response`: Texto com a resposta apologética
- `tags`: Tags adicionais separadas por vírgula (opcional)
- `created_at`: Data de criação
- `updated_at`: Data da última atualização

---

## 🖥️ Interface do Usuário

### Painel Esquerdo: Seleção de Categorias

**Componente:** `ApologeticCategorySelector.tsx`

**Funcionalidades:**
1. **Caixa seletora** (estilo dropdown) no lugar do campo de pesquisa
2. **Árvore de categorias** expansível/recolhível
3. **Checkboxes** para seleção múltipla de categorias/subcategorias
4. **Contador** de passagens por categoria
5. **Lista de passagens** filtradas abaixo da árvore

**Estrutura Visual:**
```
┌─────────────────────────────────────┐
│ [Selecionar Categorias ▼]          │
├─────────────────────────────────────┤
│ ☑ Negações da Fé (12)               │
│   ├─ ☑ Ateísmo (5)                  │
│   ├─ ☐ Agnosticismo (3)             │
│   └─ ☑ Naturalismo (4)              │
│ ☐ Heresias (23)                     │
│   ├─ ☐ Heresias Cristológicas (8)  │
│   └─ ☐ Teologia da prosperidade (7)│
├─────────────────────────────────────┤
│ Passagens Filtradas (9):           │
│ • Gn 1:1 - Origem do universo       │
│ • Sl 14:1 - Ateísmo prático         │
│ • Rm 1:20 - Evidências de Deus      │
│ ...                                 │
└─────────────────────────────────────┘
```

---

### Painel Central: Texto Bíblico com Destaque

**Componente:** `BrowseWindow.tsx` (adaptado)

**Funcionalidades:**
1. **Destaque em cinza claro** (`bg-gray-100`) para versículos da perícope selecionada
2. **Suporte a perícopes múltiplas** (ex: Gn 1:1-3 destaca versículos 1, 2 e 3)
3. **Sincronização automática** ao clicar em passagem no painel esquerdo
4. **Navegação normal** mantida (setas, dropdown, modo rolagem)

**Exemplo Visual:**
```
┌─────────────────────────────────────┐
│ ARA · Gn 1:1-3                      │
├─────────────────────────────────────┤
│ ╔═══════════════════════════════════╗
│ ║ ¹ No princípio, criou Deus os    ║ ← Cinza claro
│ ║ céus e a terra.                   ║
│ ╠═══════════════════════════════════╣
│ ║ ² A terra, porém, estava sem      ║ ← Cinza claro
│ ║ forma e vazia...                  ║
│ ╠═══════════════════════════════════╣
│ ║ ³ Disse Deus: Haja luz; e houve   ║ ← Cinza claro
│ ║ luz.                              ║
│ ╚═══════════════════════════════════╝
│ ⁴ E viu Deus que a luz era boa...   │ ← Normal
└─────────────────────────────────────┘
```

---

### Painel Direito: Visualização de Comentários

**Componente:** `ApologeticCommentaryView.tsx`

**Funcionalidades:**
1. **Remover todas as abas** (interface limpa e focada)
2. **Layout estruturado** com dois tópicos principais
3. **Ícones elegantes** antes de cada tópico
4. **Formatação rica** (negrito, itálico, listas, citações bíblicas)
5. **Scroll suave** para comentários longos

**Estrutura Visual:**
```
┌─────────────────────────────────────┐
│ Gênesis 1:1-3                       │
│ Origem do Universo                  │
├─────────────────────────────────────┤
│                                     │
│ 🔴 PROBLEMA                         │
│                                     │
│ Ateus argumentam que o universo    │
│ surgiu do nada por processos       │
│ naturais, sem necessidade de um    │
│ Criador. Como responder?           │
│                                     │
│ ─────────────────────────────────  │
│                                     │
│ ✅ RESPOSTA APOLOGÉTICA             │
│                                     │
│ 1. Argumento Cosmológico Kalam:    │
│    • Tudo que começa a existir     │
│      tem uma causa                 │
│    • O universo começou a existir  │
│    • Logo, o universo tem uma      │
│      causa                         │
│                                     │
│ 2. Evidências científicas:         │
│    • Big Bang confirma início      │
│    • 2ª Lei da Termodinâmica       │
│    • Ajuste fino das constantes    │
│                                     │
│ 3. Referências bíblicas:           │
│    • Sl 19:1 - "Os céus declaram"  │
│    • Rm 1:20 - "Atributos          │
│      invisíveis"                   │
│                                     │
└─────────────────────────────────────┘
```

---

## 📥 Formato de Importação de Dados

### Arquivo JSON de Exemplo

```json
{
  "categories": [
    {
      "name": "Negações da Fé",
      "description": "Questões relacionadas a negação da existência de Deus",
      "order_index": 1,
      "subcategories": [
        {
          "name": "Ateísmo",
          "description": "Negação da existência de Deus",
          "order_index": 1,
          "commentaries": [
            {
              "reference": "Gn 1:1-3",
              "problem": "Ateus argumentam que o universo surgiu do nada por processos naturais, sem necessidade de um Criador. Como responder a essa objeção?",
              "response": "**1. Argumento Cosmológico Kalam:**\n\n- Tudo que começa a existir tem uma causa\n- O universo começou a existir (Big Bang)\n- Logo, o universo tem uma causa\n\n**2. Evidências científicas:**\n\n- Big Bang confirma início do universo\n- 2ª Lei da Termodinâmica indica que o universo não é eterno\n- Ajuste fino das constantes físicas sugere design inteligente\n\n**3. Referências bíblicas:**\n\n- Salmos 19:1 - \"Os céus declaram a glória de Deus\"\n- Romanos 1:20 - \"Seus atributos invisíveis são claramente vistos\"\n- Hebreus 11:3 - \"Pela fé entendemos que o universo foi formado pela palavra de Deus\"",
              "tags": "criação, big bang, cosmologia, argumento kalam"
            }
          ]
        }
      ]
    }
  ]
}
```

---

## 🐍 Script de Importação

### Arquivo: `scripts/import_apologetic_commentaries.py`

```python
#!/usr/bin/env python3
"""
Script de importação de comentários apologéticos para o BibleWorks SaaS
"""

import json
import sqlite3
import re
from pathlib import Path
from datetime import datetime

# Mapeamento de livros bíblicos (português → código)
BOOK_CODES = {
    "Gênesis": "Gen", "Gn": "Gen",
    "Êxodo": "Exo", "Êx": "Exo",
    "Mateus": "Mat", "Mt": "Mat",
    "João": "Joh", "Jo": "Joh",
    # ... (adicionar todos os 66 livros)
}

def parse_reference(reference: str) -> dict:
    """
    Parse referência bíblica (ex: "Gn 1:1-3" → {"book": "Gen", "chapter": 1, "verse_start": 1, "verse_end": 3})
    """
    # Regex: (Livro) (Cap):(Vers) ou (Livro) (Cap):(Vers)-(Vers)
    pattern = r"(\w+)\s+(\d+):(\d+)(?:-(\d+))?"
    match = re.match(pattern, reference)
    
    if not match:
        raise ValueError(f"Referência inválida: {reference}")
    
    book_abbrev, chapter, verse_start, verse_end = match.groups()
    
    return {
        "book_code": BOOK_CODES.get(book_abbrev, book_abbrev),
        "chapter": int(chapter),
        "verse_start": int(verse_start),
        "verse_end": int(verse_end) if verse_end else None
    }

def import_commentaries(json_file: str, db_file: str):
    """
    Importa comentários apologéticos de arquivo JSON para banco SQLite
    """
    print(f"📖 Lendo arquivo JSON: {json_file}")
    with open(json_file, 'r', encoding='utf-8') as f:
        data = json.load(f)
    
    print(f"🗄️ Conectando ao banco de dados: {db_file}")
    conn = sqlite3.connect(db_file)
    cursor = conn.cursor()
    
    # Estatísticas
    stats = {
        "categories": 0,
        "subcategories": 0,
        "commentaries": 0,
        "errors": []
    }
    
    # Processar categorias
    for category_data in data.get("categories", []):
        try:
            # Inserir categoria
            cursor.execute("""
                INSERT INTO apologetic_categories (name, description, order_index)
                VALUES (?, ?, ?)
            """, (
                category_data["name"],
                category_data.get("description"),
                category_data["order_index"]
            ))
            category_id = cursor.lastrowid
            stats["categories"] += 1
            
            # Processar subcategorias
            for subcat_data in category_data.get("subcategories", []):
                cursor.execute("""
                    INSERT INTO apologetic_subcategories (category_id, name, description, order_index)
                    VALUES (?, ?, ?, ?)
                """, (
                    category_id,
                    subcat_data["name"],
                    subcat_data.get("description"),
                    subcat_data["order_index"]
                ))
                subcategory_id = cursor.lastrowid
                stats["subcategories"] += 1
                
                # Processar comentários
                for commentary_data in subcat_data.get("commentaries", []):
                    try:
                        ref = parse_reference(commentary_data["reference"])
                        
                        cursor.execute("""
                            INSERT INTO apologetic_commentaries 
                            (subcategory_id, book_code, chapter, verse_start, verse_end, problem, response, tags)
                            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                        """, (
                            subcategory_id,
                            ref["book_code"],
                            ref["chapter"],
                            ref["verse_start"],
                            ref["verse_end"],
                            commentary_data["problem"],
                            commentary_data["response"],
                            commentary_data.get("tags")
                        ))
                        stats["commentaries"] += 1
                        
                    except Exception as e:
                        error_msg = f"Erro ao importar comentário {commentary_data.get('reference')}: {e}"
                        stats["errors"].append(error_msg)
                        print(f"⚠️ {error_msg}")
        
        except Exception as e:
            error_msg = f"Erro ao importar categoria {category_data.get('name')}: {e}"
            stats["errors"].append(error_msg)
            print(f"❌ {error_msg}")
    
    # Commit e fechar conexão
    conn.commit()
    conn.close()
    
    # Relatório final
    print("\n" + "="*60)
    print("📊 RELATÓRIO DE IMPORTAÇÃO")
    print("="*60)
    print(f"✅ Categorias importadas: {stats['categories']}")
    print(f"✅ Subcategorias importadas: {stats['subcategories']}")
    print(f"✅ Comentários importados: {stats['commentaries']}")
    print(f"❌ Erros: {len(stats['errors'])}")
    
    if stats['errors']:
        print("\n⚠️ Lista de erros:")
        for error in stats['errors']:
            print(f"  - {error}")
    
    print("="*60)
    print(f"✅ Importação concluída!")

if __name__ == "__main__":
    import sys
    
    if len(sys.argv) != 3:
        print("Uso: python import_apologetic_commentaries.py <arquivo.json> <banco.db>")
        sys.exit(1)
    
    json_file = sys.argv[1]
    db_file = sys.argv[2]
    
    import_commentaries(json_file, db_file)
```

---

## 📝 Template de Comentário para o Usuário

### Arquivo: `templates/comentario_apologetico_template.json`

```json
{
  "categories": [
    {
      "name": "Nome da Categoria",
      "description": "Descrição opcional da categoria",
      "order_index": 1,
      "subcategories": [
        {
          "name": "Nome da Subcategoria",
          "description": "Descrição opcional",
          "order_index": 1,
          "commentaries": [
            {
              "reference": "Gn 1:1",
              "problem": "Descreva aqui o problema apologético ou a objeção que precisa ser respondida. Seja claro e objetivo.",
              "response": "**1. Primeiro ponto da resposta:**\n\n- Argumento 1\n- Argumento 2\n- Argumento 3\n\n**2. Segundo ponto:**\n\n- Evidência 1\n- Evidência 2\n\n**3. Referências bíblicas:**\n\n- Passagem 1 - \"Citação\"\n- Passagem 2 - \"Citação\"",
              "tags": "tag1, tag2, tag3"
            }
          ]
        }
      ]
    }
  ]
}
```

---

## 🔄 Fluxo de Trabalho Completo

### 1. Preparação dos Dados
1. Usuário preenche template JSON com comentários
2. Valida estrutura de categorias (9 principais + subcategorias)
3. Valida referências bíblicas (formato correto)

### 2. Importação
1. Executar script Python: `python import_apologetic_commentaries.py comentarios.json bibleworks_v27_minimal.db`
2. Verificar relatório de importação
3. Corrigir erros se houver

### 3. Uso no Sistema
1. Usuário abre **Painel Apologético**
2. Clica na caixa seletora no painel esquerdo
3. Seleciona categorias/subcategorias de interesse
4. Visualiza lista de passagens filtradas
5. Clica em uma passagem
6. Painel central destaca perícope em cinza
7. Painel direito exibe comentário estruturado (Problema + Resposta)

---

## ✅ Checklist de Implementação

### Banco de Dados
- [ ] Criar tabela `apologetic_categories`
- [ ] Criar tabela `apologetic_subcategories`
- [ ] Criar tabela `apologetic_commentaries`
- [ ] Criar índices otimizados
- [ ] Popular tabela de categorias (9 principais)
- [ ] Popular tabela de subcategorias (60+)

### Backend (tRPC)
- [ ] Criar rota `apologetic.getCategories`
- [ ] Criar rota `apologetic.getSubcategories`
- [ ] Criar rota `apologetic.getCommentariesBySubcategory`
- [ ] Criar rota `apologetic.getCommentaryByReference`
- [ ] Criar rota `apologetic.searchCommentaries`

### Frontend - Painel Esquerdo
- [ ] Criar componente `ApologeticCategorySelector.tsx`
- [ ] Implementar caixa seletora (dropdown)
- [ ] Implementar árvore de categorias
- [ ] Implementar seleção múltipla (checkboxes)
- [ ] Implementar contador de passagens
- [ ] Implementar lista de passagens filtradas

### Frontend - Painel Central
- [ ] Adaptar `BrowseWindow.tsx` para modo apologético
- [ ] Implementar destaque de perícopes (bg-gray-100)
- [ ] Implementar sincronização com painel esquerdo
- [ ] Testar perícopes de 1 versículo
- [ ] Testar perícopes de múltiplos versículos

### Frontend - Painel Direito
- [ ] Criar componente `ApologeticCommentaryView.tsx`
- [ ] Remover sistema de abas (interface limpa)
- [ ] Implementar layout Problema + Resposta
- [ ] Adicionar ícones elegantes (🔴 Problema, ✅ Resposta)
- [ ] Implementar formatação rica (Markdown/HTML)
- [ ] Adicionar scroll suave

### Script de Importação
- [ ] Criar `import_apologetic_commentaries.py`
- [ ] Implementar parser de referências bíblicas
- [ ] Implementar validação de dados
- [ ] Implementar logging e relatório
- [ ] Testar com dados de exemplo

### Documentação
- [ ] Criar `GUIA_COMENTARIOS_APOLOGETICOS.md`
- [ ] Documentar estrutura de categorias
- [ ] Documentar formato de importação
- [ ] Criar template de comentário
- [ ] Criar exemplos práticos

---

## 📚 Próximos Passos

1. **Criar schema de banco de dados** (Fase 2)
2. **Implementar backend tRPC** (rotas de consulta)
3. **Implementar painel esquerdo** (seleção de categorias)
4. **Adaptar painel central** (destaque de perícopes)
5. **Implementar painel direito** (visualização de comentários)
6. **Criar script de importação** (Python)
7. **Testar fluxo completo** (seleção → visualização → navegação)
8. **Documentar e entregar** ao usuário

---

**Data de criação:** 27/12/2025  
**Status:** Planejamento completo ✅  
**Próxima fase:** Implementação do schema de banco de dados

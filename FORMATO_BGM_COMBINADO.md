# Formato BGM Combinado (NA28 + LXX) - Documentação Técnica

**Versão:** 1.0  
**Data:** 23 de dezembro de 2024  
**Autor:** Análise técnica do arquivo `bgm_na28+lxx(rahlfs)_Morfologia.cat`

---

## 1. Visão Geral

O arquivo **BGM (Biblical Greek Morphology)** é um formato combinado que contém:

- **Texto grego do Novo Testamento** (NA28 - Nestle-Aland 28ª edição)
- **Texto grego do Antigo Testamento** (LXX - Septuaginta de Rahlfs-Hanhart)
- **Análise morfológica completa** palavra por palavra

**Características:**
- Total de linhas: **38.883 versículos**
- Cobertura: Gênesis 1:1 até Apocalipse 22:21
- Encoding: Beta Code com morfologia integrada
- Estrutura: Cada palavra aparece **duas vezes** (display + morfologia)

---

## 2. Estrutura do Formato

### 2.1 Anatomia de uma Linha

```
<REFERÊNCIA> <PALAVRA_DISPLAY_1> <PALAVRA_MORFOLOGIA_1> <PALAVRA_DISPLAY_2> <PALAVRA_MORFOLOGIA_2> ...
```

**Exemplo real (Gênesis 1:1):**
```
Gen 1:1 e)n e)n@pd a)rxh^| a)rxh/@ndfsc e)poi/hsen poie/w@viaa3s o( o(@dnms qeo\s qeo/s@nnmsc to\n o(@dams ou)rano\n ou)rano/s@namsc kai\ kai/@cc th\n o(@dafs gh^n gh^@nafsc
```

### 2.2 Padrão de Duplicação

Cada palavra segue o padrão:

```
<PALAVRA_DISPLAY> <PALAVRA_MORFOLOGIA>
```

Onde:
- **PALAVRA_DISPLAY**: Forma flexionada em Beta Code (como aparece no texto)
- **PALAVRA_MORFOLOGIA**: Forma lematizada + código morfológico (separados por `@`)

**Estrutura da palavra com morfologia:**
```
<LEMA_BETA_CODE>@<CÓDIGO_MORFOLÓGICO>
```

---

## 3. Posições das Palavras

### 3.1 Índices Par e Ímpar

Ao dividir a linha por espaços (após remover a referência):

- **Posições PARES** (0, 2, 4, 6...): Palavras de **display** (forma flexionada)
- **Posições ÍMPARES** (1, 3, 5, 7...): Palavras com **morfologia** (lema + código)

**Exemplo analisado:**

```python
texto = "e)n e)n@pd a)rxh^| a)rxh/@ndfsc e)poi/hsen poie/w@viaa3s"
palavras = texto.split()

# Posições PARES (display):
palavras[0] = "e)n"           # ἐν (preposição)
palavras[2] = "a)rxh^|"       # ἀρχῇ (substantivo flexionado)
palavras[4] = "e)poi/hsen"    # ἐποίησεν (verbo flexionado)

# Posições ÍMPARES (morfologia):
palavras[1] = "e)n@pd"                    # ἐν + código "pd" (preposição dativa)
palavras[3] = "a)rxh/@ndfsc"              # ἀρχή + código "ndfsc" (substantivo dat. fem. sing.)
palavras[5] = "poie/w@viaa3s"             # ποιέω + código "viaa3s" (verbo aor. ativo 3ª sing.)
```

### 3.2 Por Que Duplicar?

A duplicação permite:

1. **Leitura fluente**: Usar palavras de display (posições pares) para exibir o texto
2. **Análise profunda**: Usar palavras com morfologia (posições ímpares) para estudo gramatical
3. **Busca por lema**: Encontrar todas as ocorrências de um lema independente da flexão

---

## 4. Código Morfológico (13 caracteres)

### 4.1 Estrutura Geral

O código morfológico tem **até 13 caracteres** divididos em posições fixas:

```
[1-2][3-4][5-6][7-8][9][10-13]
```

| Posições | Significado | Exemplos |
|----------|-------------|----------|
| 1-2 | Tipo de palavra | `nn` (substantivo), `vi` (verbo indicativo), `da` (artigo definido), `cc` (conjunção), `rp` (pronome), `pg` (preposição) |
| 3-4 | Pessoa/Gênero | `m` (masculino), `f` (feminino), `n` (neutro), `1/2/3` (pessoa) |
| 5-6 | Número/Caso | `s` (singular), `p` (plural), `n` (nominativo), `g` (genitivo), `d` (dativo), `a` (acusativo), `v` (vocativo) |
| 7-8 | Tempo/Voz/Modo | `p` (presente), `i` (imperfeito), `a` (aoristo), `a` (ativo), `m` (médio), `p` (passivo), `i` (indicativo), `s` (subjuntivo) |
| 9 | Grau | `c` (comparativo), `s` (superlativo), `-` (positivo) |
| 10-13 | Extras | Sufixos, partículas, variantes textuais |

### 4.2 Exemplos Detalhados

#### Exemplo 1: Substantivo
```
gh^@nafsc
```
- `n` = substantivo (noun)
- `a` = acusativo (accusative)
- `f` = feminino (feminine)
- `s` = singular
- `c` = comum (não comparativo/superlativo)

**Tradução:** γῆν (terra) - substantivo acusativo feminino singular

---

#### Exemplo 2: Verbo
```
poie/w@viaa3s
```
- `v` = verbo (verb)
- `i` = indicativo (indicative)
- `a` = aoristo (aorist)
- `a` = ativo (active)
- `3` = terceira pessoa
- `s` = singular

**Tradução:** ἐποίησεν (fez) - verbo indicativo aoristo ativo 3ª pessoa singular

---

#### Exemplo 3: Artigo Definido
```
o(@dnms
```
- `d` = artigo definido (definite article)
- `n` = nominativo (nominative)
- `m` = masculino (masculine)
- `s` = singular

**Tradução:** ὁ (o) - artigo definido nominativo masculino singular

---

#### Exemplo 4: Preposição
```
e)n@pd
```
- `p` = preposição (preposition)
- `d` = rege dativo (governs dative)

**Tradução:** ἐν (em) - preposição que rege caso dativo

---

#### Exemplo 5: Conjunção
```
kai/@cc
```
- `c` = conjunção (conjunction)
- `c` = coordenativa (coordinating)

**Tradução:** καί (e) - conjunção coordenativa

---

#### Exemplo 6: Pronome
```
au)to/s@rpgms
```
- `r` = pronome (pronoun)
- `p` = pessoal (personal)
- `g` = genitivo (genitive)
- `m` = masculino (masculine)
- `s` = singular

**Tradução:** αὐτοῦ (dele) - pronome pessoal genitivo masculino singular

---

## 5. Algoritmo de Extração

### 5.1 Pseudocódigo

```python
def processar_linha_bgm(linha):
    # 1. Separar referência e texto
    partes = linha.split(' ', 1)
    referencia = partes[0]
    texto = partes[1]
    
    # 2. Dividir texto em palavras
    palavras = texto.split()
    
    # 3. Extrair apenas posições ÍMPARES (com morfologia)
    palavras_morfologia = []
    for i in range(1, len(palavras), 2):  # 1, 3, 5, 7...
        palavra_morph = palavras[i]
        
        # 4. Separar lema e código morfológico
        if '@' in palavra_morph:
            lema_beta, codigo_morph = palavra_morph.split('@', 1)
        else:
            lema_beta = palavra_morph
            codigo_morph = None
        
        # 5. Converter Beta Code para Unicode
        lema_unicode = beta_to_unicode(lema_beta)
        
        # 6. Armazenar dados
        palavras_morfologia.append({
            'lema': lema_unicode,
            'morfologia': codigo_morph
        })
    
    return referencia, palavras_morfologia
```

### 5.2 Implementação Python Completa

```python
def processar_arquivo_bgm(input_path, output_text, output_morphology):
    """
    Processa arquivo BGM combinado e gera:
    1. Arquivo de texto limpo (apenas lemas em Unicode)
    2. Arquivo JSON com morfologia completa
    """
    import json
    
    morphology_data = []
    
    with open(input_path, 'r', encoding='utf-8') as f_in:
        with open(output_text, 'w', encoding='utf-8') as f_out:
            for line in f_in:
                # Separar referência e texto
                parts = line.strip().split(' ', 1)
                if len(parts) < 2:
                    continue
                
                reference = parts[0]
                text = parts[1]
                
                # Dividir em palavras
                words = text.split()
                
                # Processar apenas posições ímpares (morfologia)
                unicode_words = []
                for i in range(1, len(words), 2):
                    morph_word = words[i]
                    
                    # Separar lema e código
                    if '@' in morph_word:
                        lemma_beta, morphology = morph_word.split('@', 1)
                    else:
                        lemma_beta = morph_word
                        morphology = None
                    
                    # Converter para Unicode
                    lemma_unicode = beta_to_unicode(lemma_beta)
                    unicode_words.append(lemma_unicode)
                    
                    # Salvar morfologia
                    if morphology:
                        morphology_data.append({
                            'reference': reference,
                            'word_index': i // 2,  # Índice da palavra (0, 1, 2...)
                            'lemma': lemma_unicode,
                            'morphology': morphology,
                            'display_form': beta_to_unicode(words[i-1])  # Forma flexionada
                        })
                
                # Escrever linha de texto limpo
                f_out.write(f"{reference} {' '.join(unicode_words)}\n")
    
    # Salvar morfologia em JSON
    with open(output_morphology, 'w', encoding='utf-8') as f_morph:
        json.dump(morphology_data, f_morph, ensure_ascii=False, indent=2)
```

---

## 6. Diferenças Entre Formatos

### 6.1 BGM vs. Arquivo Simples

| Característica | Arquivo Simples (.cat) | BGM Combinado |
|----------------|------------------------|---------------|
| Palavras por versículo | N | 2N (duplicadas) |
| Morfologia | Opcional (após @) | Sempre presente |
| Lema | Apenas em palavras com @ | Todas as palavras ímpares |
| Uso de espaço | Menor | 2x maior |
| Complexidade | Baixa | Média |

### 6.2 Quando Usar BGM?

**Use BGM quando:**
- Precisar de análise morfológica completa
- Quiser buscar por lemas (formas base)
- Estiver construindo ferramentas de estudo avançado
- Precisar de concordância lematizada

**Use arquivo simples quando:**
- Apenas quer o texto corrido
- Não precisa de análise gramatical
- Quer economizar espaço de armazenamento

---

## 7. Exemplos Práticos

### 7.1 Gênesis 1:1 Completo

**Linha original:**
```
Gen 1:1 e)n e)n@pd a)rxh^| a)rxh/@ndfsc e)poi/hsen poie/w@viaa3s o( o(@dnms qeo\s qeo/s@nnmsc to\n o(@dams ou)rano\n ou)rano/s@namsc kai\ kai/@cc th\n o(@dafs gh^n gh^@nafsc
```

**Análise palavra por palavra:**

| # | Display (Beta) | Display (Unicode) | Lema (Beta) | Lema (Unicode) | Morfologia | Tradução |
|---|----------------|-------------------|-------------|----------------|------------|----------|
| 1 | e)n | ἐν | e)n | ἐν | pd | em (prep. dativa) |
| 2 | a)rxh^| | ἀρχῇ | a)rxh/ | ἀρχή | ndfsc | princípio (subst. dat. fem. sing.) |
| 3 | e)poi/hsen | ἐποίησεν | poie/w | ποιέω | viaa3s | fez (verbo ind. aor. ativo 3ª sing.) |
| 4 | o( | ὁ | o( | ὁ | dnms | o (artigo nom. masc. sing.) |
| 5 | qeo\s | θεός | qeo/s | θεός | nnmsc | Deus (subst. nom. masc. sing.) |
| 6 | to\n | τόν | o( | ὁ | dams | o (artigo acus. masc. sing.) |
| 7 | ou)rano\n | οὐρανόν | ou)rano/s | οὐρανός | namsc | céu (subst. acus. masc. sing.) |
| 8 | kai\ | καί | kai/ | καί | cc | e (conjunção coord.) |
| 9 | th\n | τήν | o( | ὁ | dafs | a (artigo acus. fem. sing.) |
| 10 | gh^n | γῆν | gh^ | γῆ | nafsc | terra (subst. acus. fem. sing.) |

**Texto final em Unicode:**
```
Ἐν ἀρχῇ ἐποίησεν ὁ θεὸς τὸν οὐρανὸν καὶ τὴν γῆν
```

**Tradução:**
"No princípio, Deus fez o céu e a terra"

---

### 7.2 João 1:1 (Novo Testamento)

**Linha original:**
```
Joh 1:1 *)en *)en@pd a)rxh^| a)rxh/@ndfsc h)^n ei)mi/@viia3s o( o(@dnms lo/gos lo/gos@nnmsc kai\ kai/@cc o( o(@dnms lo/gos lo/gos@nnmsc h)^n ei)mi/@viia3s pro\s pro/s@pa to\n o(@dams qeo/n qeo/s@namsc kai\ kai/@cc qeo\s qeo/s@nnmsc h)^n ei)mi/@viia3s o( o(@dnms lo/gos lo/gos@nnmsc
```

**Análise:**

| # | Display | Lema | Morfologia | Tradução |
|---|---------|------|------------|----------|
| 1 | Ἐν | ἐν | pd | em |
| 2 | ἀρχῇ | ἀρχή | ndfsc | princípio |
| 3 | ἦν | εἰμί | viia3s | era |
| 4 | ὁ | ὁ | dnms | o |
| 5 | λόγος | λόγος | nnmsc | Verbo |
| 6 | καί | καί | cc | e |
| 7 | ὁ | ὁ | dnms | o |
| 8 | λόγος | λόγος | nnmsc | Verbo |
| 9 | ἦν | εἰμί | viia3s | era |
| 10 | πρός | πρός | pa | com |
| 11 | τόν | ὁ | dams | o |
| 12 | θεόν | θεός | namsc | Deus |
| 13 | καί | καί | cc | e |
| 14 | θεός | θεός | nnmsc | Deus |
| 15 | ἦν | εἰμί | viia3s | era |
| 16 | ὁ | ὁ | dnms | o |
| 17 | λόγος | λόγος | nnmsc | Verbo |

**Texto final:**
```
Ἐν ἀρχῇ ἦν ὁ λόγος καὶ ὁ λόγος ἦν πρὸς τὸν θεὸν καὶ θεὸς ἦν ὁ λόγος
```

**Tradução:**
"No princípio era o Verbo, e o Verbo estava com Deus, e o Verbo era Deus"

---

## 8. Casos Especiais

### 8.1 Palavras Compostas

Algumas palavras podem ter códigos morfológicos mais longos:

```
e(autou^@rxdns
```
- `r` = pronome
- `x` = reflexivo
- `d` = dativo
- `n` = neutro
- `s` = singular

### 8.2 Advérbios

```
prwi+/@b
```
- `b` = advérbio (adverb)

### 8.3 Interjeições

```
i)dou/@i
```
- `i` = interjeição (interjection)

### 8.4 Partículas

```
a)mh/n@t
```
- `t` = partícula (particle)

---

## 9. Validação de Dados

### 9.1 Checklist de Validação

Ao processar arquivo BGM, verificar:

- [ ] Número de palavras é **par** (display + morfologia)
- [ ] Todas as posições ímpares contêm `@`
- [ ] Códigos morfológicos têm entre 1 e 13 caracteres
- [ ] Referências bíblicas estão no formato correto (Livro Cap:Vers)
- [ ] Beta Code é válido (caracteres permitidos: a-z, A-Z, /, \, (, ), =, |, +, *)

### 9.2 Script de Validação

```python
def validar_linha_bgm(linha):
    """Valida uma linha do formato BGM"""
    parts = linha.strip().split(' ', 1)
    if len(parts) < 2:
        return False, "Linha sem texto"
    
    reference, text = parts
    words = text.split()
    
    # Verificar se número de palavras é par
    if len(words) % 2 != 0:
        return False, f"Número ímpar de palavras: {len(words)}"
    
    # Verificar posições ímpares
    for i in range(1, len(words), 2):
        if '@' not in words[i]:
            return False, f"Palavra {i} sem morfologia: {words[i]}"
        
        lemma, morph = words[i].split('@', 1)
        if len(morph) < 1 or len(morph) > 13:
            return False, f"Código morfológico inválido: {morph}"
    
    return True, "OK"
```

---

## 10. Importação para Banco de Dados

### 10.1 Schema Sugerido

```sql
-- Tabela de versículos (texto limpo)
CREATE TABLE bgm_verses (
    id INTEGER PRIMARY KEY,
    book_code TEXT NOT NULL,
    chapter INTEGER NOT NULL,
    verse INTEGER NOT NULL,
    text_unicode TEXT NOT NULL,
    UNIQUE(book_code, chapter, verse)
);

-- Tabela de morfologia (análise palavra por palavra)
CREATE TABLE bgm_morphology (
    id INTEGER PRIMARY KEY,
    verse_id INTEGER NOT NULL,
    word_index INTEGER NOT NULL,
    display_form TEXT NOT NULL,
    lemma TEXT NOT NULL,
    morphology_code TEXT NOT NULL,
    FOREIGN KEY (verse_id) REFERENCES bgm_verses(id),
    UNIQUE(verse_id, word_index)
);

-- Índices para busca rápida
CREATE INDEX idx_bgm_lemma ON bgm_morphology(lemma);
CREATE INDEX idx_bgm_morph ON bgm_morphology(morphology_code);
CREATE INDEX idx_bgm_verse ON bgm_verses(book_code, chapter, verse);
```

### 10.2 Script de Importação

```python
def importar_bgm_para_db(cat_file, db_path):
    """Importa arquivo BGM para banco SQLite"""
    import sqlite3
    
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    
    with open(cat_file, 'r', encoding='utf-8') as f:
        for line in f:
            parts = line.strip().split(' ', 1)
            if len(parts) < 2:
                continue
            
            # Parsear referência
            reference = parts[0]
            book_code, chapter_verse = reference.split(' ')
            chapter, verse = map(int, chapter_verse.split(':'))
            
            # Processar palavras
            words = parts[1].split()
            unicode_words = []
            
            # Inserir versículo
            cursor.execute("""
                INSERT OR REPLACE INTO bgm_verses (book_code, chapter, verse, text_unicode)
                VALUES (?, ?, ?, ?)
            """, (book_code, chapter, verse, ''))  # Temporário
            
            verse_id = cursor.lastrowid
            
            # Processar morfologia
            for i in range(1, len(words), 2):
                display_beta = words[i-1]
                morph_word = words[i]
                
                if '@' in morph_word:
                    lemma_beta, morphology = morph_word.split('@', 1)
                else:
                    lemma_beta = morph_word
                    morphology = ''
                
                display_unicode = beta_to_unicode(display_beta)
                lemma_unicode = beta_to_unicode(lemma_beta)
                unicode_words.append(lemma_unicode)
                
                # Inserir morfologia
                cursor.execute("""
                    INSERT INTO bgm_morphology 
                    (verse_id, word_index, display_form, lemma, morphology_code)
                    VALUES (?, ?, ?, ?, ?)
                """, (verse_id, i // 2, display_unicode, lemma_unicode, morphology))
            
            # Atualizar texto do versículo
            text_unicode = ' '.join(unicode_words)
            cursor.execute("""
                UPDATE bgm_verses SET text_unicode = ? WHERE id = ?
            """, (text_unicode, verse_id))
    
    conn.commit()
    conn.close()
```

---

## 11. Casos de Uso

### 11.1 Busca por Lema

Encontrar todas as ocorrências de "λόγος" (palavra/verbo):

```sql
SELECT 
    v.book_code,
    v.chapter,
    v.verse,
    m.display_form,
    m.morphology_code
FROM bgm_morphology m
JOIN bgm_verses v ON m.verse_id = v.id
WHERE m.lemma = 'λόγος'
ORDER BY v.book_code, v.chapter, v.verse;
```

### 11.2 Análise Morfológica

Encontrar todos os verbos no aoristo ativo:

```sql
SELECT 
    v.book_code,
    v.chapter,
    v.verse,
    m.display_form,
    m.lemma
FROM bgm_morphology m
JOIN bgm_verses v ON m.verse_id = v.id
WHERE m.morphology_code LIKE 'viaa%'
LIMIT 100;
```

### 11.3 Concordância Lematizada

Gerar concordância de "θεός" (Deus):

```sql
SELECT 
    v.book_code || ' ' || v.chapter || ':' || v.verse AS reference,
    v.text_unicode
FROM bgm_morphology m
JOIN bgm_verses v ON m.verse_id = v.id
WHERE m.lemma = 'θεός'
ORDER BY v.book_code, v.chapter, v.verse;
```

---

## 12. Conclusão

O formato BGM combinado é uma **ferramenta poderosa** para estudo bíblico avançado, oferecendo:

✅ **Texto completo** do AT (LXX) e NT (NA28) em grego  
✅ **Análise morfológica** palavra por palavra  
✅ **Lematização** para buscas precisas  
✅ **Estrutura padronizada** fácil de processar  

**Próximos passos:**
1. Implementar conversor Beta Code → Unicode
2. Criar script de importação para banco de dados
3. Desenvolver interface de busca morfológica
4. Integrar com sistema de notas e anotações

---

**Referências:**
- Nestle-Aland 28th Edition (NA28)
- Rahlfs-Hanhart Septuagint (LXX)
- Beta Code Standard for Ancient Greek
- BibleWorks Morphological Tagging System

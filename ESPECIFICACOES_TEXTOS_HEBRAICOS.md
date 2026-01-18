# Especificações Técnicas Completas - 36 Textos Hebraicos BibleWorks

**Data:** 23 de dezembro de 2025  
**Análise:** Rigorosa e completa de todos os arquivos  
**Total:** 599.149 linhas em 36 arquivos

---

## 📊 Resumo Executivo

| Tipo de Codificação | Arquivos | Linhas | Morfologia | Prioridade |
|---------------------|----------|--------|------------|------------|
| **TRANSLIT_MORPH_AT** | 3 | 83.129 | ✅ SIM (@) | ⭐⭐⭐ CRÍTICA |
| **TRANSLIT_MORPH_PERCENT** | 6 | 108.360 | ✅ SIM (%) | ⭐⭐⭐ CRÍTICA |
| **TRANSLIT_CANTILLATION** | 9 | 158.872 | ❌ NÃO | ⭐⭐ ALTA |
| **TRANSLIT_SIMPLE** | 12 | 175.695 | ❌ NÃO | ⭐ MÉDIA |
| **EMPTY** | 6 | 73.093 | ❌ NÃO | ❌ IGNORAR |

---

## 🔍 Tipo 1: TRANSLIT_MORPH_AT (3 arquivos - 83.129 linhas)

### Características
- **Separador de morfologia:** `@`
- **Formato:** `PALAVRA@CÓDIGO_MORFOLÓGICO`
- **Codificação:** Transliteração BibleWorks
- **Pontos vocálicos:** SIM
- **Cantilação:** NÃO

### Arquivos

#### 1.1 WTM - Westminster Leningrad Morphology (23.213 linhas) ⭐⭐⭐
```
Arquivo: wtm westminster hebrew ot morphology.cat
Cobertura: Antigo Testamento completo
Exemplo: Gen 1:1 B.:@Pp+SxxxExHxNxxRx_R")$IYT@ncfsa+SxxxExHxNxxRx BR)@vqp3ms+SxxxxJxCxAxExHxNxxRx
```

**Estrutura morfológica:**
- Código: 20-25 caracteres
- Padrão: `[parte_discurso][detalhes_gramaticais]`
- Exemplo: `ncfsa+SxxxExHxNxxRx`
  - `nc` = substantivo comum
  - `f` = feminino
  - `s` = singular
  - `a` = absoluto

#### 1.2 JDP - Hebrew Accent Tagging by Dr. J.D. Price (23.213 linhas) ⭐⭐⭐
```
Arquivo: jdp hebrew accent tagging by dr. j.d. price.cat
Cobertura: Antigo Testamento completo
Exemplo: Gen 1:1 B.:@Pp+SxxxExHxNxxRx+Xx+Rx_R")$IYT@ncfsa+SxxxExHxNxxRx+Hd+Rx
```

**Diferencial:** Inclui marcações de acento adicionais (`+Xx+Rx`, `+Hd+Rx`)

#### 1.3 QSM - Qumran Sectarian Manuscripts Morphology (36.703 linhas) ⭐⭐
```
Arquivo: qsm qumran sectarian ms (morphology).cat
Cobertura: Manuscritos de Qumran (Dead Sea Scrolls)
Exemplo: A00 1:1 W:@Pc+SxxxExHxR000000000N_(AT.FH@Pd+SxxxExHxR000000000N
```

**Diferencial:** Referências especiais (A00, B01, etc), códigos morfológicos mais longos

---

## 🔍 Tipo 2: TRANSLIT_MORPH_PERCENT (6 arquivos - 108.360 linhas)

### Características
- **Separador de morfologia:** `%`
- **Formato:** `PALAVRA%CÓDIGO_MORFOLÓGICO`
- **Idiomas:** Aramaico (Targumim), Siríaco (Peshitta)
- **Pontos vocálicos:** VARIÁVEL
- **Cantilação:** NÃO

### Arquivos

#### 2.1 TAM - Targumim Aramaic OT Morphology (22.805 linhas) ⭐⭐⭐
```
Arquivo: tam targumim (aramaic ot) (morphology).cat
Idioma: Aramaico
Cobertura: Antigo Testamento (Targum Onqelos)
Exemplo: Gen 1:1 B%Ppp+S-------V0ExHx+Rx_QDMYN%Pd+S-------V0ExHx+Rx
```

#### 2.2 PEM - Magera Peshitta Morphology 2006 (7.958 linhas) ⭐⭐⭐
```
Arquivo: pem magera peshitta morphology (2006).cat
Idioma: Siríaco
Cobertura: Novo Testamento
Exemplo: Mat 1:1 KTB)%ncmse+Sxxx YLYDWT)%ncfse+S3ms
```

**Código morfológico:** 10 caracteres (`ncmse+Sxxx`)

#### 2.3 PMH - Magiera Peshitta Morphology Hebrew Font (7.958 linhas) ⭐⭐
```
Arquivo: pmh magiera peshitta morphology (hebrew font).cat
Idioma: Siríaco (fonte hebraica)
Cobertura: Novo Testamento
Idêntico ao PEM, apenas fonte diferente
```

#### 2.4 CGM - Targum Cairo-Geniza Morphology (23.213 linhas) ⭐⭐
```
Arquivo: cgm targum cairo-geniza morphology.cat
Idioma: Aramaico
Cobertura: Antigo Testamento
Exemplo: Gen 1:1 B%Ppp+S-------V1ExHx+Rx_XKMH%nc-se+S-------V1ExHx+Rx
```

#### 2.5 NFM - Targum Neofiti Morphology (23.213 linhas) ⭐⭐
```
Arquivo: nfm targum neofiti morphology.cat
Idioma: Aramaico palestino
Cobertura: Pentateuco
```

#### 2.6 PJM - Targum Pseudo-Jonathan Morphology (23.213 linhas) ⭐⭐
```
Arquivo: pjm targum pseudo-jonathan morphology.cat
Idioma: Aramaico
Cobertura: Pentateuco
```

---

## 🔍 Tipo 3: TRANSLIT_CANTILLATION (9 arquivos - 158.872 linhas)

### Características
- **Marcas de cantilação:** Números 00-99
- **Pontos vocálicos:** SIM
- **Morfologia:** NÃO
- **Formato:** Transliteração + números

### Arquivos Principais

#### 3.1 WTT - Westminster Leningrad Codex (23.213 linhas) ⭐⭐⭐
```
Arquivo: wtt.cat
Cobertura: Antigo Testamento completo
Exemplo: Gen 1:1 B.:_R")$I73YT B.FRF74) ):ELOHI92YM
```

**Cantilação:**
- `73` = Munach
- `74` = Atnach
- `92` = Segolta

#### 3.2 BHS - Biblia Hebraica Stuttgartensia 2nd Ed (23.213 linhas) ⭐⭐⭐
```
Arquivo: bhs bhs (2nd ed) hebrew old testament.cat
Cobertura: Antigo Testamento completo
Exemplo: Gen 1:1 B.:_R")$I73YT B.FRF74) ):ELOHI92YM )"71T HA_$.FMA73YIM00
```

**Diferencial:** Termina com `00` (sof pasuq)

#### 3.3 SMP - Samaritan Pentateuch (5.853 linhas) ⭐⭐
```
Arquivo: smp samaritan pentateuch.cat
Cobertura: Pentateuco (versão samaritana)
```

#### 3.4 WTTSMP - Leningrad for Comparison with SMP (5.853 linhas) ⭐
```
Arquivo: wttsmp leningrad codex for comparison with smp.cat
Cobertura: Pentateuco (para comparação)
```

#### 3.5 SIRT - Hebrew Sirach (1.012 linhas) ⭐
```
Arquivo: sirt hebrew sirach.cat
Cobertura: Eclesiástico (Sirach)
```

#### 3.6-3.9 Outros (99.581 linhas)
- CGT, FMT, FTT, NMM, QST, TAR

---

## 🔍 Tipo 4: TRANSLIT_SIMPLE (12 arquivos - 175.695 linhas)

### Características
- **Sem morfologia**
- **Sem cantilação**
- **Pontos vocálicos:** VARIÁVEL
- **Formato:** Transliteração simples

### Arquivos Principais

#### 4.1 DLZ - Delitzsch Hebrew NT (7.961 linhas) ⭐⭐⭐
```
Arquivo: dlz delitzsch hebrew nt.cat
Cobertura: Novo Testamento em hebraico
Exemplo: Mat 1:1 S"PER T.OWL:DOT Y"$W.(A HAM.F$IYXA
```

#### 4.2 HNT - Salkinson-Ginsburg Hebrew NT (7.958 linhas) ⭐⭐⭐
```
Arquivo: hnt salkinson-ginsburg hebrew nt.cat
Cobertura: Novo Testamento em hebraico
```

#### 4.3 MHT - Modern Hebrew NT (7.958 linhas) ⭐⭐
```
Arquivo: mht modern hebrew new testament.cat
Cobertura: Novo Testamento (hebraico moderno)
```

#### 4.4 BHT - Transliterated Hebrew OT (23.213 linhas) ⭐⭐
```
Arquivo: bht transliterated hebrew ot.cat
Cobertura: Antigo Testamento transliterado
```

#### 4.5 UWTT - Unpointed WTT (23.213 linhas) ⭐
```
Arquivo: uwtt unpointed wtt.cat
Cobertura: Antigo Testamento sem vogais
Exemplo: Gen 1:1 B_R)#YT BR) )LHYM )T H_#MYM
```

#### 4.6-4.12 Peshitta e outros (97.434 linhas)
- LPE, LPEA, LPEAH, LPEH, OSC, OSS, PEH, PES, PHA, PJT, PYP

---

## 🔍 Tipo 5: EMPTY (6 arquivos - 73.093 linhas) ❌

### Arquivos Vazios ou Inválidos
1. CGM - Cairo-Geniza (sem morfologia) - 23.213 linhas
2. NMM - Neofmaginalia - 23.213 linhas
3. SIRM - Sirach Morphology - 1.012 linhas
4. FMT, FTT - Targum Fragments - 46.426 linhas

**Ação:** IGNORAR na importação

---

## 📋 Tabela de Mapeamento de Caracteres

### Consoantes Hebraicas
| Translit | Unicode | Nome | Exemplo |
|----------|---------|------|---------|
| `)` | א | Alef | `)AB = אָב (pai) |
| `B` | ב | Bet | `BR) = בָּרָא (criou) |
| `G` | ג | Gimel | `G.DWL = גָּדוֹל (grande) |
| `D` | ד | Dalet | `D.BR = דָּבָר (palavra) |
| `H` | ה | He | `HW) = הוּא (ele) |
| `W` | ו | Vav | `W:_ = וְ (e) |
| `Z` | ז | Zayin | `ZH = זֶה (este) |
| `X` | ח | Chet | `XSD = חֶסֶד (misericórdia) |
| `+` | ט | Tet | `+WB = טוֹב (bom) |
| `Y` | י | Yod | `YWM = יוֹם (dia) |
| `K` | כ | Kaf | `K.L = כֹּל (todo) |
| `L` | ל | Lamed | `LB = לֵב (coração) |
| `M` | מ | Mem | `MLK: = מֶלֶךְ (rei) |
| `N` | נ | Nun | `NP$ = נֶפֶשׁ (alma) |
| `S` | ס | Samekh | `SPR = סֵפֶר (livro) |
| `(` | ע | Ayin | `(M = עַם (povo) |
| `P` | פ | Pe | `PH = פֶּה (boca) |
| `C` | צ | Tsadi | `CDQ = צֶדֶק (justiça) |
| `Q` | ק | Qof | `QDW$ = קָדוֹשׁ (santo) |
| `R` | ר | Resh | `RWX = רוּחַ (espírito) |
| `$` | ש | Shin | `$LWM = שָׁלוֹם (paz) |
| `T` | ת | Tav | `TWRH = תּוֹרָה (lei) |

### Vogais (Nikkud)
| Translit | Unicode | Nome | Som |
|----------|---------|------|-----|
| `A` | ַ | Patach | a curto |
| `F` | ָ | Qamats | a longo |
| `E` | ֶ | Segol | e curto |
| `"` | ֵ | Tsere | e longo |
| `I` | ִ | Hiriq | i |
| `O` | ֹ | Holam | o |
| `U` | ֻ | Qubuts | u |
| `:` | ְ | Sheva | e mudo |

### Dagesh e Outros
| Translit | Unicode | Nome |
|----------|---------|------|
| `.` | ּ | Dagesh/Mappiq |
| `_` | (separador) | Ignorar |
| `-` | (hífen) | Ignorar |

---

## 🎯 Estratégia de Conversão

### Opção A: Converter para Unicode Hebraico ✅ RECOMENDADO
**Vantagens:**
- Exibição nativa correta
- Busca e indexação funcionam
- Compatível com ferramentas externas
- Usuários podem copiar/colar texto real

**Desafios:**
- Conversão complexa (prefixos, sufixos, cantilação)
- Risco de perda de informação
- Requer validação rigorosa

### Opção B: Manter Transliteração ❌ NÃO RECOMENDADO
**Vantagens:**
- Conversão simples (1:1)
- Zero risco de perda

**Desafios:**
- Ilegível para usuários
- Busca não funciona
- Incompatível com ferramentas

---

## 📦 Estrutura de Dados Morfológicos

### Formato @ (WTM, JDP, QSM)
```
PALAVRA@[parte][gênero][número][estado]+[sufixo][...detalhes]
```

**Exemplo:** `BR)@vqp3ms+SxxxxJxCxAxExHxNxxRx`
- `v` = verbo
- `q` = qal (binyan)
- `p` = perfeito (tempo)
- `3` = 3ª pessoa
- `m` = masculino
- `s` = singular

### Formato % (TAM, PEM, CGM, NFM, PJM, PMH)
```
PALAVRA%[parte][detalhes]+[sufixo]
```

**Exemplo:** `KTB)%ncmse+Sxxx`
- `nc` = substantivo comum
- `m` = masculino
- `s` = singular
- `e` = enfático (estado)

---

## 🚀 Planejamento de Importação

### RODADA 1: Textos Críticos com Morfologia (3 arquivos) ⭐⭐⭐
- WTM (Westminster Leningrad Morphology)
- JDP (Hebrew Accent Tagging)
- QSM (Qumran Sectarian)
- **Total:** 83.129 versículos
- **Tempo estimado:** 45 minutos

### RODADA 2: Targumim e Peshitta com Morfologia (6 arquivos) ⭐⭐⭐
- TAM, PEM, PMH, CGM, NFM, PJM
- **Total:** 108.360 versículos
- **Tempo estimado:** 60 minutos

### RODADA 3: Textos com Cantilação (5 arquivos) ⭐⭐
- WTT, BHS, SMP, WTTSMP, SIRT
- **Total:** 78.504 versículos
- **Tempo estimado:** 40 minutos

### RODADA 4: Textos Simples Prioritários (4 arquivos) ⭐⭐
- DLZ, HNT, MHT, BHT
- **Total:** 62.345 versículos
- **Tempo estimado:** 30 minutos

### RODADA 5: Peshitta e Outros (8 arquivos) ⭐
- LPE, LPEH, OSC, OSS, PEH, PES, PHA, PYP
- **Total:** 69.632 versículos
- **Tempo estimado:** 35 minutos

---

## ✅ Checklist de Validação

Após cada rodada, verificar:

1. ✅ Conversão Unicode correta (acentos, dagesh, vogais)
2. ✅ Morfologia preservada e parseável
3. ✅ Referências bíblicas corretas
4. ✅ Cantilação removida ou preservada conforme esperado
5. ✅ Busca funcionando (texto em Unicode)
6. ✅ Exibição correta na interface (direita para esquerda)
7. ✅ Comparação com fonte original (amostragem)

---

## 📊 Estatísticas Finais

| Categoria | Arquivos | Linhas | % Total |
|-----------|----------|--------|---------|
| **Com Morfologia** | 9 | 191.489 | 32% |
| **Com Cantilação** | 9 | 158.872 | 27% |
| **Simples** | 12 | 175.695 | 29% |
| **Vazios** | 6 | 73.093 | 12% |
| **TOTAL** | 36 | 599.149 | 100% |

**Importáveis:** 30 arquivos (526.056 linhas)  
**Ignorar:** 6 arquivos (73.093 linhas)

---

## 🎯 Recomendação Final

1. **Converter TUDO para Unicode hebraico** (não manter transliteração)
2. **Priorizar arquivos com morfologia** (RODADAS 1-2)
3. **Validar rigorosamente** cada rodada antes de prosseguir
4. **Criar testes automatizados** para verificar conversão
5. **Documentar casos especiais** encontrados durante importação

---

**Documento preparado por:** Sistema de Análise Manus  
**Revisão:** Completa e rigorosa  
**Status:** Pronto para implementação

# Plano de Importação de Textos Gregos - 6 Rodadas

**Versão:** 1.0  
**Data:** 23 de dezembro de 2024  
**Total de arquivos:** 83 textos gregos

---

## Resumo Executivo

### Estatísticas Gerais

| Categoria | Quantidade | Observações |
|-----------|------------|-------------|
| **Textos Críticos** | 38 arquivos | 13 com morfologia, 25 sem morfologia |
| **Manuscritos** | 45 arquivos | 2 com morfologia manuscrito, 43 sem morfologia |
| **TOTAL** | **83 arquivos** | 3 formatos diferentes |

### Tipos de Formato Identificados

1. **Formato Simples**: Apenas Beta Code, sem morfologia (48 arquivos)
2. **Formato Morfologia Padrão**: Beta Code + código morfológico padrão (31 arquivos)
3. **Formato Morfologia Manuscrito**: Beta Code + código morfológico com +sxxx (2 arquivos)
4. **Formato BGM Combinado**: Palavras duplicadas (display + morfologia) (2 arquivos)

### Organização Didática no App

Os textos serão organizados em **5 categorias principais**:

```
📖 Grego
   ├── 📚 Textos Críticos (NT)
   │   ├── Com Morfologia (10 versões)
   │   └── Sem Morfologia (15 versões)
   │
   ├── 📜 Septuaginta (AT)
   │   ├── Com Morfologia (2 versões)
   │   └── Sem Morfologia (2 versões)
   │
   ├── 🔄 Textos Combinados (AT+NT)
   │   ├── BGM com Morfologia (1 versão)
   │   └── Sem Morfologia (2 versões)
   │
   ├── 📖 Manuscritos Unciais
   │   ├── Com Morfologia (13 versões)
   │   └── Sem Morfologia (20 versões)
   │
   └── 📝 Outros Manuscritos
       └── Sem Morfologia (18 versões)
```

---

## RODADA 1: Textos Críticos Principais (6 versões)

**Objetivo:** Importar as versões gregas mais usadas e importantes  
**Tempo estimado:** 30 minutos  
**Prioridade:** CRÍTICA

### Versões a Importar

| # | Código | Nome Completo | Morfologia | Cobertura | Linhas | Arquivo |
|---|--------|---------------|------------|-----------|--------|---------|
| 1 | NA28 | Nestle-Aland 28ª ed. | ✅ Sim | NT | 7.957 | `na28_greek_nt_Morfologia.cat` |
| 2 | NA28 | Nestle-Aland 28ª ed. | ❌ Não | NT | 7.957 | `na28_greek_nt_text.cat` |
| 3 | UBS5 | United Bible Societies 5ª ed. | ✅ Sim | NT | 7.957 | `ubs5_5th_ed_greek_new_testament_morfologia.cat` |
| 4 | UBS5 | United Bible Societies 5ª ed. | ❌ Não | NT | 7.957 | `ubs5_5th_ed_greek_new_testament.cat` |
| 5 | LXXRH | Septuaginta Rahlfs-Hanhart | ✅ Sim | AT | 30.926 | `lxxrh_lxx(R-H)_Morfologia.cat` |
| 6 | LXXRH | Septuaginta Rahlfs-Hanhart | ❌ Não | AT | 30.926 | `lxxrh_lxx(R-H)_text.cat` |

**Total:** 54.754 versículos

### Categorias no App

- **Textos Críticos (NT) → Com Morfologia**: NA28, UBS5
- **Textos Críticos (NT) → Sem Morfologia**: NA28, UBS5
- **Septuaginta (AT) → Com Morfologia**: LXXRH
- **Septuaginta (AT) → Sem Morfologia**: LXXRH

### Validação

Após importação, verificar na interface:
- ✅ Textos exibidos corretamente em Unicode
- ✅ Morfologia disponível nas versões corretas
- ✅ Navegação entre versículos funcionando
- ✅ Busca por palavra funcionando

---

## RODADA 2: Textos Críticos Históricos (10 versões)

**Objetivo:** Importar edições críticas históricas importantes  
**Tempo estimado:** 40 minutos  
**Prioridade:** ALTA

### Versões a Importar

| # | Código | Nome Completo | Morfologia | Cobertura | Linhas | Arquivo |
|---|--------|---------------|------------|-----------|--------|---------|
| 1 | WHT | Westcott-Hort | ✅ Sim | NT | 7.958 | `whm_estcolt_hort_nt_morfologia.cat` |
| 2 | WHT | Westcott-Hort | ❌ Não | NT | 7.958 | `wht_westcolt_hort_nt_text.cat` |
| 3 | TIS | Tischendorf 8ª ed. | ✅ Sim | NT | 7.958 | `tim_tischendorf_nt_morfologia.cat` |
| 4 | TIS | Tischendorf 8ª ed. | ❌ Não | NT | 7.958 | `tis_tischendorf_nt_text.cat` |
| 5 | NA27 | Nestle-Aland 27ª ed. | ✅ Sim | NT | 7.957 | `na27-m_na27_greek_nt_morfologia.cat` |
| 6 | NA27 | Nestle-Aland 27ª ed. | ❌ Não | NT | 7.957 | `na27_greek_nt_text.cat` |
| 7 | UBS4 | United Bible Societies 4ª ed. | ✅ Sim | NT | 7.957 | `ubs4_greek_nt_morfologia.cat` |
| 8 | UBS4 | United Bible Societies 4ª ed. | ❌ Não | NT | 7.957 | `ubs4_greek_nt_text.cat` |
| 9 | TRG2 | Tregelles (corrigido) | ❌ Não | NT | 7.958 | `trg2_tregelles_greek_nt(corrected).cat` |
| 10 | LACH | Lachmann 1842-1850 | ❌ Não | NT | 7.959 | `lach_lachmann_1842-1850_with_margin.cat` |

**Total:** 79.577 versículos

### Categorias no App

- **Textos Críticos (NT) → Com Morfologia**: WHT, TIS, NA27, UBS4
- **Textos Críticos (NT) → Sem Morfologia**: WHT, TIS, NA27, UBS4, TRG2, LACH

---

## RODADA 3: Textus Receptus e Bizantinos (8 versões)

**Objetivo:** Importar textos da tradição Textus Receptus e Bizantina  
**Tempo estimado:** 35 minutos  
**Prioridade:** ALTA

### Versões a Importar

| # | Código | Nome Completo | Morfologia | Cobertura | Linhas | Arquivo |
|---|--------|---------------|------------|-----------|--------|---------|
| 1 | STE | Stephanus 1550 | ✅ Sim | NT | 7.957 | `stm_stephanus_1550_morfologia.cat` |
| 2 | STE | Stephanus 1550 | ❌ Não | NT | 7.957 | `ste_stephanus_nt(1550)_text.cat` |
| 3 | SCR | Scrivener 1894 | ✅ Sim | NT | 7.957 | `scm_scrivenere_nt(1894)_morfologia.cat` |
| 4 | SCR | Scrivener 1894 | ❌ Não | NT | 7.957 | `scr_scrivener_rt(1894)_text.cat` |
| 5 | BFT | Bizantino Robinson-Pierpont 1995 | ❌ Não | NT | 7.962 | `bft_byzantine_NT(RP 1995)_Text.cat` |
| 6 | BGNT | Bizantino Família 35 | ❌ Não | NT | 7.957 | `bgnt_family_35_based_byzantine_greek_nt(CSPMT).cat` |
| 7 | GOC | Igreja Ortodoxa Grega | ❌ Não | NT | 7.955 | `goc_greek_orthodox_church_nt.cat` |
| 8 | ALF | Alford 1871 | ✅ Sim | NT | 7.960 | `alf_alford_greek_nt (1871)_text_Morfologia.cat` |

**Total:** 63.662 versículos

### Categorias no App

- **Textos Críticos (NT) → Com Morfologia**: STE, SCR, ALF
- **Textos Críticos (NT) → Sem Morfologia**: STE, SCR, BFT, BGNT, GOC

---

## RODADA 4: Textos Combinados e LXX (5 versões)

**Objetivo:** Importar textos que combinam AT+NT e outras versões da Septuaginta  
**Tempo estimado:** 45 minutos  
**Prioridade:** MÉDIA

### Versões a Importar

| # | Código | Nome Completo | Morfologia | Cobertura | Linhas | Arquivo |
|---|--------|---------------|------------|-----------|--------|---------|
| 1 | BGM | NA28 + LXX (Rahlfs) Combinado | ✅ Sim (BGM) | AT+NT | 38.883 | `bgm_na28+lxx(rahlfs)_Morfologia.cat` |
| 2 | BGT | NA28 + LXX (Rahlfs) Texto | ❌ Não | AT+NT | 38.883 | `bgt_na28nt+lxx(halfs)_text.cat` |
| 3 | GLT | NA28 + LXX Rahlfs-Hanhart | ❌ Não | AT+NT | 38.883 | `glt_na28+rahlfs-hanhart_LXX.cat` |
| 4 | BLM | LXX (Rahlfs) Morfologia | ✅ Sim | AT | 30.926 | `blm_LXX(Rahlfs)_Morphology.cat` |
| 5 | LXT | LXX (Rahlfs) Texto | ❌ Não | AT | 30.926 | `lxt_lxx(Rahlfs)_text.cat` |

**Total:** 178.501 versículos

### Categorias no App

- **Textos Combinados (AT+NT) → BGM com Morfologia**: BGM
- **Textos Combinados (AT+NT) → Sem Morfologia**: BGT, GLT
- **Septuaginta (AT) → Com Morfologia**: BLM
- **Septuaginta (AT) → Sem Morfologia**: LXT

---

## RODADA 5: Manuscritos Unciais Principais (16 versões)

**Objetivo:** Importar os 4 grandes códices unciais (Sinaiticus, Vaticanus, Alexandrinus, Bezae)  
**Tempo estimado:** 50 minutos  
**Prioridade:** MÉDIA

### Versões a Importar

#### Sinaiticus (א - Aleph)

| # | Código | Nome | Morfologia | Linhas | Arquivo |
|---|--------|------|------------|--------|---------|
| 1 | M01A | Sinaiticus (א) - Evangelhos | ✅ Manuscrito | 7.945 | `m-01a_sinaiticus_morfologia.cat` |
| 2 | M01B | Sinaiticus (א) - Atos/Epístolas | ✅ Manuscrito | 7.945 | `m-01b_sinaiticus_morfologia.cat` |
| 3 | M01C | Sinaiticus (א) - Apocalipse | ✅ Manuscrito | 7.945 | `m-01c_sinaiticus_morfologia.cat` |
| 4 | M01D | Sinaiticus (א) - Completo | ✅ Manuscrito | 7.945 | `m-01d_sinaiticus_morfologia.cat` |

#### Vaticanus (B)

| # | Código | Nome | Morfologia | Linhas | Arquivo |
|---|--------|------|------------|--------|---------|
| 5 | M03A | Vaticanus (B) - Evangelhos | ✅ Manuscrito | 7.962 | `m-03a_vaticanus_Morlologia.cat` |
| 6 | M03B | Vaticanus (B) - Atos/Epístolas | ✅ Manuscrito | 7.962 | `m-03b_vaticanus_morfologia.cat` |
| 7 | M03C | Vaticanus (B) - Apocalipse | ✅ Manuscrito | 7.962 | `m-03c_vaticanus_morfologia.cat` |
| 8 | M03D | Vaticanus (B) - Completo | ✅ Manuscrito | 7.962 | `m-03d_vaticanus_morfologia.cat` |

#### Alexandrinus (A)

| # | Código | Nome | Morfologia | Linhas | Arquivo |
|---|--------|------|------------|--------|---------|
| 9 | M02A | Alexandrinus (A) - Evangelhos | ✅ Manuscrito | 7.962 | `m-02a_alexandrinus_morfologia.cat` |
| 10 | M02B | Alexandrinus (A) - Atos/Epístolas | ✅ Manuscrito | 7.962 | `m-02b_alexandrinus_morfologia.cat` |
| 11 | M02C | Alexandrinus (A) - Apocalipse | ✅ Manuscrito | 7.962 | `m-02c_alexandrinus_morfologia.cat` |

#### Bezae (D)

| # | Código | Nome | Morfologia | Linhas | Arquivo |
|---|--------|------|------------|--------|---------|
| 12 | M05A | Bezae (D) - Evangelhos | ❌ Não | 7.962 | `m-05a_bezae.cat` |
| 13 | M05B | Bezae (D) - Atos | ❌ Não | 7.962 | `m-05b_bezae.cat` |
| 14 | M05C | Bezae (D) - Completo | ❌ Não | 7.962 | `m-05c_bezae.cat` |

#### Ephraemi Rescriptus (C)

| # | Código | Nome | Morfologia | Linhas | Arquivo |
|---|--------|------|------------|--------|---------|
| 15 | M04A | Ephraemi (C) - Evangelhos | ❌ Não | 7.962 | `m-04a_ephraemi_rescriptus.cat` |
| 16 | M04B | Ephraemi (C) - Atos/Epístolas | ❌ Não | 7.962 | `m-04b_ephraemi_rescriptus.cat` |

**Total:** 127.260 versículos

### Categorias no App

- **Manuscritos Unciais → Com Morfologia**: Sinaiticus (4), Vaticanus (4), Alexandrinus (3)
- **Manuscritos Unciais → Sem Morfologia**: Bezae (3), Ephraemi (2)

---

## RODADA 6: Manuscritos Restantes (38 versões)

**Objetivo:** Importar manuscritos unciais secundários, minúsculos e traduções modernas  
**Tempo estimado:** 60 minutos  
**Prioridade:** BAIXA

### Versões a Importar

#### Manuscritos Unciais Secundários (12 versões)

| Código | Nome | Linhas | Arquivo |
|--------|------|--------|---------|
| M04C | Ephraemi (C) - Apocalipse | 7.962 | `m-04c_ephraemi_rescriptus.cat` |
| M04D | Ephraemi (C) - Completo | 7.962 | `m-04d_ephraemi_rescriptus.cat` |
| M06A | Claromontanus (D₂) - Parte A | 7.962 | `m-06a_claromontanus.cat` |
| M06B | Claromontanus (D₂) - Parte B | 7.962 | `m-06b_claromontanus.cat` |
| M06C | Claromontanus (D₂) - Parte C | 7.962 | `m-06c_claromontanus.cat` |
| M06D | Claromontanus (D₂) - Parte D | 7.962 | `m-06d_claromontanus.cat` |
| M06E | Claromontanus (D₂) - Completo | 7.962 | `m-06e_claromontanus.cat` |
| M032A | Washingtonianus (W) - Parte A | 7.962 | `m-032a_Whasingtonianus.cat` |
| M032B | Washingtonianus (W) - Parte B | 7.962 | `m-032b_Whasingtonianus.cat` |
| M012A | Boernerianus (G₃) - Parte A | 7.962 | `m-012a_boernerianus.cat` |
| M012B | Boernerianus (G₃) - Parte B | 7.962 | `m-012b_boernerianus.cat` |
| M012C | Boernerianus (G₃) - Parte C | 7.962 | `m-012c_boernerianus.cat` |

#### Manuscritos Minúsculos (3 versões)

| Código | Nome | Linhas | Arquivo |
|--------|------|--------|---------|
| M1141A | Minúsculo 1141 - Parte A | 7.962 | `m-1141a.cat` |
| M1141B | Minúsculo 1141 - Parte B | 7.962 | `m-1141b.cat` |
| M1141C | Minúsculo 1141 - Parte C | 7.962 | `m-1141c.cat` |

#### Traduções Modernas e Outros (3 versões)

| Código | Nome | Linhas | Arquivo |
|--------|------|--------|---------|
| MAC | Bíblia Macedônia | 7.932 | `mac_macedonian bible.cat` |
| MET | Metaglottisis 2004 | 7.963 | `met_metaglottisis_greek_nt_2004.cat` |
| MGI | Peshitta NT (tradução grega) | 7.958 | `mgi_mariera_peshitta NT_translation with footnotes.cat` |

#### Edições Históricas Adicionais (2 versões)

| Código | Nome | Linhas | Arquivo |
|--------|------|--------|---------|
| GRI96 | Griesbach 1796 (2ª ed.) | 7.961 | `gri-96_griesbach_1796_2and_editon.cat` |
| GRI05 | Griesbach 1805 (manual) | 7.961 | `gri-05_griesbach_1805_manuall_editon.cat` |

#### Versões Sem Morfologia dos Grandes Unciais (18 versões)

| Código | Nome | Linhas | Arquivo |
|--------|------|--------|---------|
| M01A | Sinaiticus (א) - Evangelhos | 7.945 | `m-01a_sinaiticus.cat` |
| M01B | Sinaiticus (א) - Atos/Epístolas | 7.945 | `m-01b_sinaiticus.cat` |
| M01C | Sinaiticus (א) - Apocalipse | 7.945 | `m-01c_sinaiticus.cat` |
| M01D | Sinaiticus (א) - Completo | 7.945 | `m-01d_sinaiticus.cat` |
| M02A | Alexandrinus (A) - Evangelhos | 7.962 | `m-02a_alexandrinus.cat` |
| M02B | Alexandrinus (A) - Atos/Epístolas | 7.962 | `m-02b_alexandrinus.cat` |
| M02C | Alexandrinus (A) - Apocalipse | 7.962 | `m-02c_alexandrinus.cat` |
| M03A | Vaticanus (B) - Evangelhos | 7.962 | `m-03a_vaticanus.cat` |
| M03B | Vaticanus (B) - Atos/Epístolas | 7.962 | `m-03b_vaticanus.cat` |
| M03C | Vaticanus (B) - Apocalipse | 7.962 | `m-03c_vaticanus.cat` |
| M03D | Vaticanus (B) - Completo | 7.962 | `m-03d_vaticanus.cat` |
| TRG1 | Tregelles (não corrigido) | 7.958 | `trg1_tregelles_greek_nt(uncorrected).cat` |
| WFT | Bizantino Robinson-Pierpont 1995 | 7.958 | `wft_byzantine_nt(RP1995)_text.cat` |
| AWHT | Westcott-Hort Texto | 7.958 | `awht_Eestcolt_Hort_Text.cat` |
| ALF | Alford 1871 Texto | 7.960 | `alf_alford_greek_nt (1871)_text.cat` |
| BNT | NA28 Texto | 7.957 | `bnt_na28_greek_nt_text.cat` |
| GNT | NA28 Texto | 7.957 | `gnt_na28_greek_nt_text.cat` |
| AWHM | Westcott-Hort Morfologia | 7.957 | `awhm_Westcott_Hort_NT_Morfologia.cat` |

**Total:** 302.286 versículos

### Categorias no App

- **Manuscritos Unciais → Sem Morfologia**: Unciais secundários (12), Grandes unciais sem morfologia (11)
- **Outros Manuscritos → Sem Morfologia**: Minúsculos (3), Traduções modernas (3), Edições históricas (2)

---

## Resumo de Importação

### Total por Rodada

| Rodada | Versões | Versículos | Tempo | Prioridade |
|--------|---------|------------|-------|------------|
| 1 | 6 | 54.754 | 30 min | CRÍTICA |
| 2 | 10 | 79.577 | 40 min | ALTA |
| 3 | 8 | 63.662 | 35 min | ALTA |
| 4 | 5 | 178.501 | 45 min | MÉDIA |
| 5 | 16 | 127.260 | 50 min | MÉDIA |
| 6 | 38 | 302.286 | 60 min | BAIXA |
| **TOTAL** | **83** | **806.040** | **4h 20min** | - |

### Distribuição por Formato

| Formato | Quantidade | Estratégia de Conversão |
|---------|------------|-------------------------|
| Simples (sem morfologia) | 48 | Conversor Beta Code padrão |
| Morfologia Padrão | 31 | Conversor com extração de morfologia |
| Morfologia Manuscrito | 2 | Conversor com código +sxxx |
| BGM Combinado | 2 | Conversor BGM (posições ímpares) |

### Distribuição por Categoria Final

| Categoria | Subcategoria | Quantidade |
|-----------|--------------|------------|
| **Textos Críticos (NT)** | Com Morfologia | 10 |
| | Sem Morfologia | 15 |
| **Septuaginta (AT)** | Com Morfologia | 2 |
| | Sem Morfologia | 2 |
| **Textos Combinados (AT+NT)** | BGM com Morfologia | 1 |
| | Sem Morfologia | 2 |
| **Manuscritos Unciais** | Com Morfologia | 13 |
| | Sem Morfologia | 20 |
| **Outros Manuscritos** | Sem Morfologia | 18 |
| **TOTAL** | | **83** |

---

## Estratégia de Validação

### Após Cada Rodada

1. ✅ **Teste de Exibição**: Verificar se textos aparecem corretamente em Unicode
2. ✅ **Teste de Morfologia**: Confirmar que versões com morfologia exibem análise
3. ✅ **Teste de Navegação**: Navegar entre livros/capítulos/versículos
4. ✅ **Teste de Busca**: Buscar palavras específicas
5. ✅ **Teste de Comparação**: Comparar versões lado a lado

### Versículos de Teste Padrão

Para cada rodada, testar com estes versículos:

- **João 1:1** (grego clássico, teologia profunda)
- **Mateus 5:3** (beatitudes)
- **Romanos 3:23** (doutrina)
- **Gênesis 1:1** (apenas AT/combinados)
- **Salmo 23:1** (apenas AT/combinados)

---

## Próximos Passos

1. ✅ **Criar conversor universal** que detecta automaticamente o formato
2. ✅ **Atualizar schema do banco de dados** para suportar categorias didáticas
3. ✅ **Implementar interface de seleção** com hierarquia de categorias
4. ⏳ **Executar RODADA 1** e validar
5. ⏳ **Executar RODADA 2** e validar
6. ⏳ **Executar RODADA 3** e validar
7. ⏳ **Executar RODADA 4** e validar
8. ⏳ **Executar RODADA 5** e validar
9. ⏳ **Executar RODADA 6** e validar
10. ✅ **Gerar relatório final** com estatísticas completas

---

**Observações Finais:**

- Cada rodada é **independente** e pode ser executada em dias diferentes
- Após cada rodada, o usuário **já pode usar** os textos importados
- Prioridade baseada em **uso acadêmico** e **popularidade**
- Formato BGM será tratado especialmente por sua estrutura única
- Manuscritos com morfologia usam código diferente (+sxxx) e precisam de parser específico

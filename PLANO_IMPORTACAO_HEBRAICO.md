# Plano de Importação - 36 Textos Hebraicos

**Data:** 23 de dezembro de 2025  
**Total de arquivos:** 30 importáveis (6 vazios serão ignorados)  
**Total de linhas:** 526.056 versículos  
**Tempo estimado total:** 3h 30min

---

## 🎯 Estratégia Geral

1. **Conversão para Unicode hebraico** em TODOS os textos
2. **Validação rigorosa** após cada rodada
3. **Testes na interface** antes de prosseguir
4. **Organização didática** em categorias hierárquicas

---

## 📂 Organização no App

```
📖 Hebraico
   ├── 📚 Textos Massoréticos (AT)
   │   ├── Com Morfologia (2 versões: WTM, JDP)
   │   ├── Com Cantilação (3 versões: WTT, BHS, SMP)
   │   └── Sem Pontuação (1 versão: UWTT)
   │
   ├── 📜 Manuscritos Históricos
   │   ├── Qumran (2 versões: QSM com morfologia, QST texto)
   │   └── Samaritano (2 versões: SMP, WTTSMP)
   │
   ├── 📖 Novo Testamento Hebraico
   │   └── Traduções Modernas (3 versões: DLZ, HNT, MHT)
   │
   ├── 🔄 Targumim (Aramaico)
   │   ├── Com Morfologia (4 versões: TAM, CGM, NFM, PJM)
   │   └── Sem Morfologia (2 versões: CGT, PJT)
   │
   ├── 📜 Peshitta (Siríaco)
   │   ├── Com Morfologia (2 versões: PEM, PMH)
   │   └── Sem Morfologia (8 versões: LPE, PES, PHA, etc)
   │
   └── 📚 Outros Textos
       ├── Sirach Hebraico (1 versão: SIRT)
       └── Siríaco Antigo (2 versões: OSC, OSS)
```

---

## 🚀 RODADA 1: Textos Massoréticos com Morfologia

**Prioridade:** ⭐⭐⭐ CRÍTICA  
**Tempo estimado:** 45 minutos  
**Arquivos:** 2  
**Versículos:** 46.426

### Arquivos

| Código | Nome | Linhas | Categoria | Subcategoria |
|--------|------|--------|-----------|--------------|
| WTM | Westminster Leningrad Morphology | 23.213 | Textos Massoréticos (AT) | Com Morfologia |
| JDP | Hebrew Accent Tagging (Dr. Price) | 23.213 | Textos Massoréticos (AT) | Com Morfologia |

### Características Técnicas
- **Formato:** `PALAVRA@CÓDIGO_MORFOLÓGICO`
- **Conversão:** Transliteração → Unicode hebraico
- **Morfologia:** Preservar em campo separado
- **Cantilação:** Remover números (00-99)

### Exemplo de Conversão
```
Entrada:  B.:@Pp+SxxxExHxNxxRx_R")$IYT@ncfsa+SxxxExHxNxxRx BR)@vqp3ms+SxxxxJxCxAxExHxNxxRx
Saída:    בְּרֵאשִׁית בָּרָא
Morfologia: [
  {palavra: "בְּרֵאשִׁית", lema: "רֵאשִׁית", morph: "Pp+SxxxExHxNxxRx", pos: "preposição"},
  {palavra: "בָּרָא", lema: "בָּרָא", morph: "vqp3ms+SxxxxJxCxAxExHxNxxRx", pos: "verbo"}
]
```

### Validação
- ✅ Gênesis 1:1 exibe: **בְּרֵאשִׁית בָּרָא אֱלֹהִים**
- ✅ Morfologia acessível ao clicar
- ✅ Busca por palavra funciona
- ✅ Direção RTL (direita para esquerda) correta

---

## 🚀 RODADA 2: Targumim e Peshitta com Morfologia

**Prioridade:** ⭐⭐⭐ CRÍTICA  
**Tempo estimado:** 60 minutos  
**Arquivos:** 6  
**Versículos:** 108.360

### Arquivos

| Código | Nome | Linhas | Idioma | Categoria | Subcategoria |
|--------|------|--------|--------|-----------|--------------|
| TAM | Targumim Aramaic OT Morphology | 22.805 | Aramaico | Targumim | Com Morfologia |
| CGM | Targum Cairo-Geniza Morphology | 23.213 | Aramaico | Targumim | Com Morfologia |
| NFM | Targum Neofiti Morphology | 23.213 | Aramaico | Targumim | Com Morfologia |
| PJM | Targum Pseudo-Jonathan Morphology | 23.213 | Aramaico | Targumim | Com Morfologia |
| PEM | Magera Peshitta Morphology (2006) | 7.958 | Siríaco | Peshitta | Com Morfologia |
| PMH | Magiera Peshitta Morphology (Hebrew Font) | 7.958 | Siríaco | Peshitta | Com Morfologia |

### Características Técnicas
- **Formato:** `PALAVRA%CÓDIGO_MORFOLÓGICO`
- **Conversão:** Transliteração → Unicode (hebraico/siríaco conforme idioma)
- **Morfologia:** Código mais curto (10-23 caracteres)

### Exemplo de Conversão (Targum)
```
Entrada:  B%Ppp+S-------V0ExHx+Rx_QDMYN%Pd+S-------V0ExHx+Rx BRY%vN+S-------V0ExHx+Rx
Saída:    בְקַדְמִין בְּרָא
```

### Exemplo de Conversão (Peshitta)
```
Entrada:  KTB)%ncmse+Sxxx YLYDWT)%ncfse+S3ms Y$W(%npxx-+Sxxx
Saída:    ܟܬܒܐ ܝܠܝܕܘܬܐ ܝܫܘܥ
```

### Validação
- ✅ Gênesis 1:1 (Targum): **בְקַדְמִין בְּרָא יְיָ**
- ✅ Mateus 1:1 (Peshitta): **ܟܬܒܐ ܕܝܠܝܕܘܬܗ ܕܝܫܘܥ**
- ✅ Morfologia preservada
- ✅ Seletor mostra idioma correto

---

## 🚀 RODADA 3: Textos com Cantilação

**Prioridade:** ⭐⭐ ALTA  
**Tempo estimado:** 40 minutos  
**Arquivos:** 5  
**Versículos:** 78.504

### Arquivos

| Código | Nome | Linhas | Categoria | Subcategoria |
|--------|------|--------|-----------|--------------|
| WTT | Westminster Leningrad Codex | 23.213 | Textos Massoréticos (AT) | Com Cantilação |
| BHS | Biblia Hebraica Stuttgartensia 2nd Ed | 23.213 | Textos Massoréticos (AT) | Com Cantilação |
| SMP | Samaritan Pentateuch | 5.853 | Manuscritos Históricos | Samaritano |
| WTTSMP | Leningrad for Comparison with SMP | 5.853 | Manuscritos Históricos | Samaritano |
| SIRT | Hebrew Sirach | 1.012 | Outros Textos | Sirach Hebraico |

### Características Técnicas
- **Formato:** Transliteração + números de cantilação (00-99)
- **Conversão:** Remover números, converter para Unicode
- **Cantilação:** Opcional - preservar em campo separado para estudos avançados

### Exemplo de Conversão
```
Entrada:  B.:_R")$I73YT B.FRF74) ):ELOHI92YM )"71T HA_$.FMA73YIM W:_)"71T HF_)F75REC
Saída:    בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ
```

### Validação
- ✅ Gênesis 1:1 idêntico ao WTM (sem morfologia)
- ✅ Sem números visíveis no texto
- ✅ Comparação WTT vs SMP funciona

---

## 🚀 RODADA 4: Novo Testamento Hebraico

**Prioridade:** ⭐⭐ ALTA  
**Tempo estimado:** 30 minutos  
**Arquivos:** 4  
**Versículos:** 62.345

### Arquivos

| Código | Nome | Linhas | Categoria |
|--------|------|--------|-----------|
| DLZ | Delitzsch Hebrew NT | 7.961 | Novo Testamento Hebraico |
| HNT | Salkinson-Ginsburg Hebrew NT | 7.958 | Novo Testamento Hebraico |
| MHT | Modern Hebrew NT | 7.958 | Novo Testamento Hebraico |
| BHT | Transliterated Hebrew OT | 23.213 | Textos Massoréticos (AT) |
| UWTT | Unpointed WTT | 23.213 | Textos Massoréticos (AT) |
| WTTSMP | Leningrad for SMP Comparison | 5.853 | Manuscritos Históricos |

### Características Técnicas
- **Formato:** Transliteração simples (sem morfologia, sem cantilação)
- **Conversão:** Direta para Unicode
- **Pontuação:** Variável (alguns sem nikkud)

### Exemplo de Conversão
```
Entrada:  S"PER T.OWL:DOT Y"$W.(A HAM.F$IYXA B.EN-D.FWID
Saída:    סֵפֶר תּוֹלְדוֹת יֵשׁוּעַ הַמָּשִׁיחַ בֶּן־דָּוִד
```

### Validação
- ✅ Mateus 1:1: **סֵפֶר תּוֹלְדוֹת יֵשׁוּעַ הַמָּשִׁיחַ**
- ✅ Comparação entre DLZ, HNT, MHT funciona
- ✅ UWTT sem vogais: **בראשית ברא אלהים**

---

## 🚀 RODADA 5: Peshitta e Textos Diversos

**Prioridade:** ⭐ MÉDIA  
**Tempo estimado:** 35 minutos  
**Arquivos:** 13  
**Versículos:** 230.421

### Arquivos

| Código | Nome | Linhas | Idioma | Categoria |
|--------|------|--------|--------|-----------|
| LPE | Leiden Peshitta | 30.664 | Siríaco | Peshitta |
| LPEA | Leiden Peshitta Alt Texts | 30.664 | Siríaco | Peshitta |
| LPEAH | Leiden Peshitta Alt (Hebrew Font) | 30.664 | Siríaco | Peshitta |
| LPEH | Leiden Peshitta (Hebrew Font) | 30.664 | Siríaco | Peshitta |
| PEH | Peshitta (Hebrew Letters) | 7.958 | Siríaco | Peshitta |
| PES | Peshitta | 7.958 | Siríaco | Peshitta |
| PHA | 1905 BFBS Peshitta | 7.958 | Siríaco | Peshitta |
| PYP | Paul Younan Peshitta | 7.440 | Siríaco | Peshitta |
| OSC | Old Syriac (Curetonian) | 3.779 | Siríaco | Outros Textos |
| OSS | Old Syriac (Sinaiticus) | 3.779 | Siríaco | Outros Textos |
| CGT | Targum Cairo-Geniza Text | 23.213 | Aramaico | Targumim |
| PJT | Targum Pseudo-Jonathan Text | 23.213 | Aramaico | Targumim |
| QST | Qumran Sectarian MS (Text) | 36.703 | Hebraico | Manuscritos Históricos |

### Características Técnicas
- **Formato:** Transliteração simples
- **Conversão:** Unicode siríaco (U+0700-074F) ou hebraico conforme idioma
- **Sem morfologia**

### Validação
- ✅ Múltiplas versões Peshitta comparáveis
- ✅ Siríaco antigo (OSC, OSS) legível
- ✅ Qumran (QST) sem morfologia funciona

---

## 📊 Resumo das Rodadas

| Rodada | Arquivos | Versículos | Tempo | Prioridade | Status |
|--------|----------|------------|-------|------------|--------|
| 1 | 2 | 46.426 | 45 min | ⭐⭐⭐ | ⏳ Aguardando |
| 2 | 6 | 108.360 | 60 min | ⭐⭐⭐ | ⏳ Aguardando |
| 3 | 5 | 78.504 | 40 min | ⭐⭐ | ⏳ Aguardando |
| 4 | 4 | 62.345 | 30 min | ⭐⭐ | ⏳ Aguardando |
| 5 | 13 | 230.421 | 35 min | ⭐ | ⏳ Aguardando |
| **TOTAL** | **30** | **526.056** | **3h 30min** | - | - |

---

## ✅ Checklist de Validação (Após Cada Rodada)

### 1. Conversão Unicode
- [ ] Caracteres hebraicos/siríacos corretos
- [ ] Vogais (nikkud) preservadas
- [ ] Dagesh/mappiq corretos
- [ ] Sem resíduos de transliteração

### 2. Morfologia (se aplicável)
- [ ] Códigos morfológicos preservados
- [ ] Parseáveis e acessíveis
- [ ] Vinculados às palavras corretas

### 3. Referências Bíblicas
- [ ] Todas as referências reconhecidas
- [ ] Mapeamento correto para verse_id
- [ ] Sem versículos perdidos

### 4. Interface Web
- [ ] Texto exibido da direita para esquerda (RTL)
- [ ] Fonte adequada (Noto Sans Hebrew / Syriac)
- [ ] Seletor de versões atualizado
- [ ] Categorias hierárquicas corretas

### 5. Funcionalidades
- [ ] Busca por palavra funciona
- [ ] Comparação entre versões funciona
- [ ] Navegação entre capítulos/versículos
- [ ] Performance aceitável

### 6. Qualidade dos Dados
- [ ] Amostragem manual (10 versículos aleatórios)
- [ ] Comparação com fonte original
- [ ] Sem caracteres estranhos ou corrompidos

---

## 🛠️ Ferramentas Necessárias

### 1. Conversor Hebraico Universal
```python
# /home/ubuntu/bibleworks_saas/scripts/hebrew_converter.py
- Detecta formato automaticamente (@, %, cantilação, simples)
- Converte transliteração → Unicode
- Extrai e preserva morfologia
- Remove cantilação
- Trata prefixos e sufixos
```

### 2. Script de Importação por Rodada
```python
# /home/ubuntu/bibleworks_saas/scripts/import_hebrew_rodada{N}.py
- Lista de arquivos da rodada
- Conversão + validação
- Inserção no banco de dados
- Relatório de estatísticas
```

### 3. Script de Validação
```python
# /home/ubuntu/bibleworks_saas/scripts/validate_hebrew.py
- Verifica Unicode correto
- Testa busca
- Compara com original
- Gera relatório
```

---

## 🎯 Próximos Passos

1. ✅ **Análise completa** - CONCLUÍDA
2. ✅ **Especificações técnicas** - CONCLUÍDAS
3. ✅ **Planejamento de rodadas** - CONCLUÍDO
4. ⏳ **Criar conversor hebraico universal**
5. ⏳ **Executar RODADA 1**
6. ⏳ **Validar e testar na interface**
7. ⏳ **Prosseguir com rodadas 2-5**

---

## 📝 Notas Importantes

### Arquivos Ignorados (6 arquivos - 73.093 linhas)
- CGM (sem morfologia - vazio)
- NMM (Neofmaginalia - vazio)
- SIRM (Sirach Morphology - vazio)
- FMT, FTT (Targum Fragments - vazios)

### Casos Especiais
- **QSM (Qumran):** Referências especiais (A00, B01), requer tratamento customizado
- **SMP (Samaritano):** Alfabeto samaritano pode precisar fonte especial
- **Peshitta:** Múltiplas versões idênticas (consolidar?)

### Performance
- **Banco de dados:** Indexar campos de busca (texto, lema)
- **Interface:** Lazy loading para textos longos
- **Cache:** Versículos frequentes em memória

---

**Documento preparado por:** Sistema de Planejamento Manus  
**Status:** Pronto para execução  
**Aprovação:** Aguardando confirmação do usuário

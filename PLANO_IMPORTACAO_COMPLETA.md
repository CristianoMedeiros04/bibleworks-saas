# Plano de Importação Completa - Textos Gregos e Hebraicos

## 📊 Inventário Total

**Total de arquivos válidos:** 101 arquivos JSON
- **Textos Gregos:** 78 arquivos
  - Textos Críticos: 37 arquivos
  - Manuscritos: 41 arquivos
- **Textos Hebraicos:** 23 arquivos
  - Textos Críticos: 14 arquivos
  - Manuscritos: 9 arquivos

---

## 🎯 Objetivos

1. **Importar 100% dos textos** gregos e hebraicos disponíveis
2. **Normalizar estruturas diferentes** (text vs full_text, words, morphology)
3. **Sistema de versículos ausentes** - marcar claramente quando uma versão não possui determinado versículo
4. **Validação rigorosa** - verificar integridade de cada importação
5. **Organização por idioma** - ignorar estrutura de pastas, agrupar por Greek/Hebrew

---

## 🔧 Sistema de Normalização

### Estruturas Identificadas

1. **Formato Padrão** (maioria dos textos críticos)
   ```json
   {
     "reference": "Mat 1:1",
     "text": "Βίβλος γενέσεως..."
   }
   ```

2. **Formato com full_text** (BHS, alguns manuscritos)
   ```json
   {
     "reference": "Gen 1:1",
     "full_text": "בְּרֵאשִׁית...",
     "words": [...]
   }
   ```

3. **Formato com morfologia** (textos _Morph)
   ```json
   {
     "reference": "Mat 1:1",
     "text": "Βίβλος γενέσεως...",
     "morphology": [...]
   }
   ```

### Sistema de Versículos Ausentes

**Estratégia:** Quando uma versão não possui um versículo:
- **Não inserir** registro vazio em `version_verses`
- **Marcar no frontend** com indicador visual "Versículo não disponível nesta versão"
- **Criar tabela auxiliar** `version_coverage` para rastrear cobertura:
  ```sql
  CREATE TABLE version_coverage (
    version_id INTEGER,
    book_code TEXT,
    has_complete_book BOOLEAN,
    missing_chapters TEXT,  -- JSON array
    verse_count INTEGER
  );
  ```

---

## 📅 Cronograma em Fases

### **FASE 1: Textos Críticos Gregos Prioritários** (8 versões)
**Rodada:** 8 arquivos | **Tempo estimado:** 1-2 horas

Versões já importadas (verificar e corrigir se necessário):
1. ✅ NA28 (Nestle-Aland 28) - 6.633 versículos
2. ✅ UBS5 (UBS 5th Edition) - 6.633 versículos
3. ✅ WHT (Westcott-Hort) - 6.634 versículos

Novas a importar:
4. NA27 (Nestle-Aland 27) - 6.633 versículos
5. UBS4 (UBS 4th Edition) - 6.633 versículos
6. Tischendorf (TIS) - 6.634 versículos
7. Stephanus 1550 (STE) - 6.633 versículos
8. Scrivener 1881 (SCR) - 6.633 versículos

**Ações:**
- Analisar estrutura de cada JSON individualmente
- Identificar campos de texto (text, full_text, etc.)
- Verificar encoding e códigos morfológicos
- Importar e validar versículo por versículo
- Gerar relatório de cobertura

---

### **FASE 2: Textos Críticos Hebraicos Prioritários** (6 versões)
**Rodada:** 6 arquivos | **Tempo estimado:** 1-2 horas

Versões já importadas (corrigir):
1. ✅ WTT (Westminster Leningrad Codex) - 22.922 versículos
2. ⚠️ BHS (Biblia Hebraica Stuttgartensia) - 22.922 versículos (corrigir full_text)
3. ⚠️ DHE (Delitzsch Hebrew NT) - 7.960 versículos (corrigir full_text)

Novas a importar:
4. WTM (Westminster Leningrad Codex Morphology)
5. Aleppo Codex (se disponível)
6. Outros textos massoréticos

**Ações:**
- Corrigir importação de BHS e DHE (usar full_text)
- Analisar estrutura de textos com morfologia
- Validar pontuação massorética (nikud, te'amim)
- Testar direção RTL em todos
- Gerar relatório de cobertura

---

### **FASE 3: Septuaginta e Textos Gregos do AT** (5 versões)
**Rodada:** 5 arquivos | **Tempo estimado:** 2-3 horas

Versões já importadas:
1. ✅ LXX (Septuaginta Rahlfs) - 19.004 versículos

Novas a importar:
2. LXX Morphology (se disponível)
3. Brenton LXX
4. Outros textos da Septuaginta

**Ações:**
- Verificar cobertura parcial (AT grego)
- Mapear livros deuterocanônicos
- Validar referências de versículos
- Comparar com LXX já importada

---

### **FASE 4: Manuscritos Gregos Unciais** (10 versões)
**Rodada:** 10 arquivos | **Tempo estimado:** 3-4 horas

Manuscritos prioritários:
1. Codex Sinaiticus (01/א) - múltiplas seções
2. Codex Alexandrinus (02/A) - múltiplas seções
3. Codex Vaticanus (03/B) - múltiplas seções
4. Codex Ephraemi (04/C)
5. Codex Bezae (05/D)

**Ações:**
- Entender estrutura de manuscritos (podem ter lacunas)
- Mapear seções disponíveis (A=Gospels, B=Acts, C=Paul, D=Rev)
- Criar sistema de marcação de lacunas
- Validar paleografia (caracteres unciais)

---

### **FASE 5: Manuscritos Hebraicos** (9 versões)
**Rodada:** 9 arquivos | **Tempo estimado:** 2-3 horas

Manuscritos disponíveis:
1. Manuscritos do Mar Morto (Dead Sea Scrolls)
2. Códices medievais
3. Outros fragmentos

**Ações:**
- Identificar cobertura (geralmente parcial)
- Validar ortografia antiga
- Mapear diferenças textuais
- Documentar lacunas

---

### **FASE 6: Textos Bizantinos e Variantes** (15 versões)
**Rodada:** 15 arquivos | **Tempo estimado:** 3-4 horas

Textos bizantinos:
1. Byzantine Majority Text
2. Textus Receptus variantes
3. Família 35
4. Outros textos bizantinos

**Ações:**
- Comparar com textos críticos
- Documentar variantes textuais
- Validar referências

---

### **FASE 7: Textos com Morfologia Completa** (20 versões)
**Rodada:** 20 arquivos | **Tempo estimado:** 4-5 horas

Textos _Morph e _Morphology:
- NA28-M, UBS5-M, Sinaiticus_Morph, etc.

**Ações:**
- Extrair apenas texto (ignorar morfologia por enquanto)
- Planejar estrutura futura para análise morfológica
- Validar que texto base está correto

---

### **FASE 8: Textos Restantes e Validação Final** (27 versões)
**Rodada:** 27 arquivos | **Tempo estimado:** 5-6 horas

Todos os arquivos restantes não categorizados

**Ações:**
- Importar textos menores
- Validação cruzada entre versões
- Relatório final de cobertura
- Testes de integridade

---

## 🛠️ Melhorias Técnicas Necessárias

### 1. Script de Importação Aprimorado

```python
# Funcionalidades a adicionar:
- Detecção automática de estrutura (text vs full_text vs words)
- Limpeza adaptativa de códigos morfológicos
- Validação de encoding (UTF-8, caracteres especiais)
- Relatório detalhado por versão (versículos importados, pulados, erros)
- Sistema de rollback por versão
- Modo dry-run (simular sem importar)
```

### 2. Tabela de Cobertura

```sql
CREATE TABLE IF NOT EXISTS version_coverage (
  coverage_id INTEGER PRIMARY KEY AUTOINCREMENT,
  version_id INTEGER NOT NULL,
  book_code TEXT NOT NULL,
  chapter_number INTEGER,
  total_verses INTEGER,
  imported_verses INTEGER,
  missing_verses TEXT,  -- JSON: [1, 5, 12]
  coverage_percentage REAL,
  FOREIGN KEY (version_id) REFERENCES text_versions(version_id)
);
```

### 3. Sistema de Marcação no Frontend

```typescript
// Quando versículo não existe:
if (!verseText) {
  return (
    <div className="text-muted-foreground italic text-sm">
      [Versículo não disponível nesta versão]
    </div>
  );
}
```

---

## 📋 Checklist por Rodada

Para cada rodada, seguir este processo:

### Antes da Importação
- [ ] Listar arquivos da rodada
- [ ] Analisar estrutura de cada JSON (campos, encoding)
- [ ] Identificar padrões comuns e exceções
- [ ] Preparar mapeamento de campos
- [ ] Configurar script de importação

### Durante a Importação
- [ ] Executar em modo dry-run primeiro
- [ ] Importar versão por versão
- [ ] Validar amostra de versículos (início, meio, fim)
- [ ] Verificar caracteres especiais
- [ ] Gerar log detalhado

### Após a Importação
- [ ] Consultar versículos no banco
- [ ] Testar exibição no Browse Window
- [ ] Verificar direção de texto (RTL para hebraico)
- [ ] Validar fontes e rendering
- [ ] Gerar relatório de cobertura
- [ ] Atualizar documentação

---

## 📊 Métricas de Sucesso

- **100% dos arquivos processados** (101/101)
- **Cobertura documentada** para cada versão
- **Zero erros de encoding** (caracteres corrompidos)
- **Sistema de versículos ausentes** funcionando
- **Performance aceitável** (< 2s para carregar capítulo)
- **Testes automatizados** para validação

---

## 🚀 Próximos Passos Imediatos

1. **Aprovar este plano** com o usuário
2. **Iniciar FASE 1** - Textos Críticos Gregos (8 versões)
3. **Criar script aprimorado** com detecção automática de estrutura
4. **Implementar tabela de cobertura** no banco
5. **Executar primeira rodada** com validação rigorosa

---

## 📝 Notas Importantes

- **Prioridade:** Textos críticos > Manuscritos > Variantes
- **Qualidade > Velocidade:** Melhor importar devagar e corretamente
- **Documentação:** Registrar todas as decisões e exceções
- **Rollback:** Manter checkpoints antes de cada fase
- **Comunicação:** Reportar progresso após cada rodada

---

**Estimativa total:** 20-30 horas de trabalho distribuídas em 8 fases
**Prazo sugerido:** 2-3 semanas (com validação cuidadosa)

# Problemas Identificados na Timeline v2

## Análise da Screenshot (930 a.C. - Reino Dividido)

### O que está funcionando:
1. **Headers de impérios/períodos estão corretos**:
   - Império Egípcio (3000 a.C. - 30 a.C.) - AZUL - Esquerda
   - Império Assírio (1200 a.C. - 612 a.C.) - AZUL - Centro-esquerda
   - Reino Dividido - Israel (Norte) - VERDE - Centro
   - Reino Dividido - Judá (Sul) - VERDE - Direita
   - AT (Antigo Testamento) - LARANJA - Extrema direita

2. **Eventos estão aparecendo** - Jeroboão I, Roboão, Nadabe, Baasa, etc.

### O que NÃO está funcionando:
1. **Eventos do Reino Dividido NÃO estão separados em colunas esquerda/direita**:
   - Jeroboão I (Norte) e Roboão (Sul) aparecem lado a lado na MESMA área central
   - Deveria ser: Jeroboão I na ESQUERDA (coluna Israel) e Roboão na DIREITA (coluna Judá)

2. **Eventos dos Impérios também não estão divididos**:
   - Quando há Império Egípcio + Assírio, os eventos deveriam estar em colunas separadas
   - Atualmente ficam todos centralizados

3. **Eventos como Elá, Omri, Zimri, Acabe** - estão todos centralizados ao invés de estarem na coluna ESQUERDA (Israel/Norte)

4. **Eventos como Josafá, Asa, Abias** - estão todos centralizados ao invés de estarem na coluna DIREITA (Judá/Sul)

## Problema Raiz
A lógica de renderização não está respeitando a propriedade `column` dos eventos. Os eventos estão sendo renderizados em uma única área central ao invés de serem divididos em duas colunas (50%/50%).

## Solução Necessária
1. Quando há dois períodos/impérios ativos simultaneamente, dividir a área de eventos em DUAS COLUNAS EXATAS (50%/50%)
2. Eventos com `column: 0` devem ir para a ESQUERDA
3. Eventos com `column: 1` devem ir para a DIREITA
4. Remover datas entre parênteses dos chips de eventos
5. Reduzir tamanho da fonte dos eventos
6. Remover lógica de recolher/expandir - mostrar todos os eventos sempre

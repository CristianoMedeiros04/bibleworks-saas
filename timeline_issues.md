# Problemas Identificados na Timeline

## Período do Reino Dividido (930 a.C. - 722 a.C.)

### Observações da Screenshot:
- **Cabeçalho**: Mostra corretamente "Reino Dividido - Israel (Norte)" e "Reino Dividido - Judá (Sul)"
- **Problema**: Os eventos NÃO estão sendo divididos em colunas esquerda/direita
- Todos os eventos aparecem centralizados ou misturados

### Eventos que deveriam estar na ESQUERDA (Israel - Norte):
- Jeroboão I (931 a.C.)
- Nadabe (910 a.C.)
- Baasa (909 a.C.)
- Elá (886 a.C.)
- Omri (885 a.C.)
- Zimri, Tibni (884 a.C.)
- Acabe (874 a.C.)
- Acazias (853 a.C.)
- Jorão (854 a.C.)
- Jeú (841 a.C.)
- Jeoacaz (814 a.C.)
- Jeoás (798 a.C.)
- Jeroboão II (793 a.C.)
- Zacarias (753 a.C.)
- Menaém (752 a.C.)
- Salum (752 a.C.)
- Pecáias (741 a.C.)
- Pecá (740 a.C.)
- Oseias, último rei de Israel (732 a.C.)

### Eventos que deveriam estar na DIREITA (Judá - Sul):
- Roboão, filho (931 a.C.)
- Abias (913 a.C.)
- Asa (911 a.C.)
- Josafá (873 a.C.)
- Jorão (Judá) (854 a.C.)
- Acazias (Judá) (841 a.C.)
- Rainha Atalia (841 a.C.)
- Joás (835 a.C.)
- Amazias (796 a.C.)
- Azarias (Uzias) (792 a.C.)
- Jotão (750 a.C.)
- Acaz (743 a.C.)
- Ezequias (728 a.C.)
- Manassés (697 a.C.)

## Período dos Impérios Concomitantes (1200 a.C. - 612 a.C.)

### Observações:
- **Cabeçalho**: Mostra "Império Egípcio" e "Império Assírio" lado a lado
- **Problema**: Os eventos também não estão sendo divididos corretamente

### Solução Necessária:
1. Criar mapeamento explícito de cada evento para sua coluna (0 = esquerda, 1 = direita)
2. Garantir que a lógica de renderização respeite esse mapeamento
3. Remover datas entre parênteses dos chips de eventos
4. Reduzir tamanho da fonte dos eventos
5. Remover lógica de recolher/expandir - sempre mostrar todos

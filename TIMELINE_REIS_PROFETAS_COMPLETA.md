# Timeline Reis x Profetas - Implementação Completa

A timeline "Reis x Profetas" foi implementada com sucesso e está funcionando corretamente. Este documento resume a implementação e os dados incluídos.

## Estrutura Visual

A timeline possui 5 colunas principais conforme a imagem de referência fornecida pelo usuário:

| Coluna | Descrição | Cor de Fundo |
|--------|-----------|--------------|
| ANO | Anos de 1050 a.C. a 400 a.C. | Cinza |
| REIS DE JUDÁ (SUL) | Reis do Reino do Sul | Azul escuro (#1E40AF) |
| MSG P/ JUDÁ | Profetas com mensagem para Judá | Verde escuro (#166534) |
| MSG P/ OUTRAS NAÇÕES | Profetas para outras nações | Verde limão (#84CC16) |
| MSG P/ O ISRAEL | Profetas com mensagem para Israel | Verde médio (#22C55E) |
| REIS DE ISRAEL (NORTE) | Reis do Reino do Norte | Azul ardósia (#475569) |

## Períodos Históricos

A timeline cobre os seguintes períodos:

**Reino Unificado (1050-931 a.C.):** Saul, Davi e Salomão governaram todo Israel.

**Reino Dividido (931-722 a.C.):** Após a morte de Salomão, o reino se dividiu em Judá (Sul) e Israel (Norte).

**Cativeiro Assírio (722 a.C.):** O Reino do Norte (Israel) foi conquistado pela Assíria.

**Período Pós-Exílio (538-400 a.C.):** Retorno dos judeus e reconstrução do templo.

## Dados Incluídos

### Reis do Reino Unificado
- Saul (1050-1010 a.C.)
- Davi (1010-970 a.C.)
- Salomão (970-931 a.C.)

### Reis de Judá (Sul) - 20 reis
Roboão, Abias, Asa, Josafá, Jorão, Acazias, Atalia, Jeoás, Amazias, Uzias, Jotão, Acaz, Ezequias, Manassés, Amom, Josias, Jeoacaz, Jeoiaquim, Joaquim, Zedequias

### Reis de Israel (Norte) - 19 reis
Jeroboão I, Nadabe, Baasa, Elá, Zinri, Tibni, Onri, Acabe, Acazias, Jeorão, Jeú, Jeoacaz, Joás, Jeroboão II, Zacarias, Salum, Menaém, Pecaías, Peca, Oséias

### Profetas para Judá (Sul)
Joel, Isaías, Miqueias, Sofonias, Jeremias, Habacuque, Ezequiel, Daniel, Ageu, Zacarias, Malaquias

### Profetas para Outras Nações
- Jonas (Nínive/Assíria) - 780-760 a.C.
- Naum (Nínive/Assíria) - 660-612 a.C.
- Obadias (Edom) - 586-583 a.C.

### Profetas para Israel (Norte)
Elias, Eliseu, Amós, Oséias

## Legenda de Avaliação Moral

A timeline inclui ícones para indicar a avaliação moral de cada rei:
- Thumbs Up (azul): Fez o que era bom aos olhos do Senhor
- Thumbs Down (roxo): Apostatou/fez o que era mau
- Refresh (verde): Arrependeu-se
- Skull (vermelho): Foi assassinado

## Arquivos Criados

- `/client/src/data/reisProfetasData.ts` - Dados completos de reis e profetas
- `/client/src/components/ReisProfetasTimeline.tsx` - Componente visual da timeline
- Integração no `/client/src/components/Timelines.tsx` - Seleção via dropdown

## Fontes de Dados

Os dados foram compilados a partir de:
1. Documento "Reis e Profetas - Linha do Tempo" de Cristiano Medeiros
2. Imagens de referência cronológica fornecidas pelo usuário
3. Referências bíblicas (1 e 2 Reis, 1 e 2 Crônicas, livros proféticos)

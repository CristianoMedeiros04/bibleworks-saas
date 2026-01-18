# Planejamento do Atlas Bíblico Interativo

**Projeto:** BibleWorks SaaS - Módulo Atlas Interativo  
**Data:** 18 de Dezembro de 2025  
**Autor:** Manus AI  
**Versão:** 1.0

---

## 1. Visão do Produto

O Atlas Bíblico Interativo será uma ferramenta acadêmica de exploração geográfica do mundo bíblico, permitindo aos usuários visualizar lugares, regiões, rotas e eventos mencionados nas Escrituras com precisão histórica e validação acadêmica. O módulo seguirá o padrão de qualidade do DARMC (Digital Atlas of Roman and Medieval Civilizations) de Harvard, adaptado para o contexto bíblico.

### 1.1 Funcionalidades Principais

O usuário poderá explorar o mapa livremente com zoom e pan, ativar e desativar camadas temáticas (lugares, regiões, rotas, eventos), pesquisar com precisão por cidade, monte, rio, território, povo, evento ou pessoa, utilizar um painel em árvore com categorias e subcategorias para filtrar o conteúdo visível, passar o mouse sobre elementos para ver tooltips curtos e clicar para abrir painéis com conteúdo completo, alternar entre períodos históricos (Patriarcas, Êxodo, Monarquia, Exílio, Interbíblico, Novo Testamento), acessar dados acadêmicos com fontes citadas e níveis de certeza para lugares ambíguos, e navegar sem travamentos mesmo com múltiplas camadas ativas.

---

## 2. Mapa de Funcionalidades

A tabela a seguir apresenta todas as funcionalidades planejadas, organizadas por prioridade, dependência de dados e nível de risco.

| ID | Funcionalidade | Prioridade | Dependência de Dados | Risco | Fase |
|----|----------------|------------|---------------------|-------|------|
| F01 | Mapa base com múltiplos estilos de tiles | Alta | Nenhuma (já implementado) | Baixo | MVP |
| F02 | Camada de cidades e povoados bíblicos | Alta | OpenBible.info [1] | Baixo | MVP |
| F03 | Camada de montes e colinas | Alta | OpenBible.info [1] | Baixo | MVP |
| F04 | Camada de rios e mares | Alta | AWMC [2] | Baixo | MVP |
| F05 | Tooltip no hover com nome e tipo | Alta | Nenhuma | Baixo | MVP |
| F06 | Painel de detalhes no clique | Alta | Nenhuma | Baixo | MVP |
| F07 | Busca por nome de lugar | Alta | Nenhuma | Baixo | MVP |
| F08 | Painel de camadas em árvore | Alta | Nenhuma | Médio | MVP |
| F09 | Níveis de certeza para lugares | Alta | OpenBible.info [1] | Baixo | MVP |
| F10 | Referências bíblicas por lugar | Alta | OpenBible.info [1] | Baixo | MVP |
| F11 | Rota do Êxodo | Média | UBS MARBLE [3] | Baixo | Fase 2 |
| F12 | Viagens de Paulo (1ª, 2ª, 3ª, Roma) | Média | UBS MARBLE [3] | Baixo | Fase 2 |
| F13 | Viagens de Abraão | Média | UBS MARBLE [3] | Baixo | Fase 2 |
| F14 | Ministério de Jesus | Média | UBS MARBLE [3] | Baixo | Fase 2 |
| F15 | Filtro por período histórico | Média | Dados próprios | Médio | Fase 2 |
| F16 | Slider temporal interativo | Média | Nenhuma | Médio | Fase 2 |
| F17 | Divisão tribal de Israel (12 tribos) | Média | Manual/QGIS | Alto | Fase 3 |
| F18 | Reinos de Israel e Judá | Média | Manual/QGIS | Alto | Fase 3 |
| F19 | Províncias romanas (NT) | Média | AWMC [2] / DARE [4] | Médio | Fase 3 |
| F20 | Impérios bíblicos (polígonos) | Baixa | Manual/QGIS | Alto | Fase 3 |
| F21 | Camada de pessoas (trajetórias) | Baixa | Dados próprios | Médio | Fase 4 |
| F22 | Eventos e locais-chave (hotspots) | Baixa | Dados próprios | Médio | Fase 4 |
| F23 | Mapa de calor por período | Baixa | Nenhuma | Médio | Fase 4 |
| F24 | Camada por livro bíblico | Baixa | OpenBible.info [1] | Baixo | Fase 4 |
| F25 | Clustering de marcadores | Média | Nenhuma | Baixo | MVP |
| F26 | Carregamento por bbox | Média | Nenhuma | Médio | Fase 2 |
| F27 | Exportação de mapa (screenshot) | Baixa | Nenhuma | Baixo | Fase 4 |

---

## 3. Fontes de Dados e Licenças

A tabela a seguir documenta todas as fontes de dados abertas identificadas para o projeto, com seus respectivos formatos, licenças e URLs de download.

| Fonte | Descrição | Formato | Licença | URL |
|-------|-----------|---------|---------|-----|
| OpenBible.info [1] | Geocodificação de todos os lugares bíblicos com níveis de certeza | JSON Lines | CC-BY-4.0 | https://github.com/openbibleinfo/Bible-Geocoding-Data |
| Pleiades [5] | Gazetteer de lugares do mundo antigo | JSON, CSV, KML | CC-BY-3.0 | https://pleiades.stoa.org/downloads |
| AWMC [2] | Dados geoespaciais do mundo antigo (estradas, costas) | GeoJSON, Shapefile | ODbL-1.0 | https://github.com/AWMC/geodata |
| UBS MARBLE [3] | ~200 rotas bíblicas (Êxodo, Paulo, etc.) | SVG, GeoJSON | CC-BY-SA-4.0 | https://github.com/ubsicap/ubs-open-license |
| DARE [4] | Atlas digital do Império Romano | Web API | Livre | https://imperium.ahlfeldt.se/ |
| GeoNames | Nomes modernos de lugares | CSV, API | CC-BY-4.0 | https://www.geonames.org/ |

### 3.1 Análise das Fontes

O **OpenBible.info Bible Geocoding Data** é a fonte mais completa para lugares bíblicos, cobrindo todos os lugares identificáveis mencionados na Bíblia Protestante. O projeto utiliza mais de 70 fontes modernas (comentários, dicionários, enciclopédias e atlas bíblicos) e inclui um sofisticado sistema de votação para níveis de certeza. Os dados incluem coordenadas, múltiplas hipóteses de localização, referências bíblicas por versículo e links para Pleiades, Wikidata e DARE.

O **Pleiades Gazetteer** complementa o OpenBible.info com dados acadêmicos do mundo greco-romano, incluindo a região bíblica. É especialmente útil para lugares do período do Novo Testamento e para validação cruzada de coordenadas.

O **AWMC GeoData** fornece dados físicos (linhas costeiras, rios) e culturais (estradas romanas) derivados do Barrington Atlas, a referência padrão para geografia do mundo antigo. Esses dados são essenciais para o contexto geográfico do mapa.

O **UBS Bible Routes** oferece quase 200 rotas bíblicas em formato GeoJSON, criadas pelo Dr. Leen Ritmeyer. Esta é a fonte mais completa para trajetos como o Êxodo e as viagens missionárias de Paulo.

---

## 4. Plano de Fases

### Fase 1: MVP (Minimum Viable Product)

**Duração estimada:** 2-3 semanas  
**Objetivo:** Mapa funcional com lugares bíblicos essenciais, busca e detalhes

#### Entregáveis
1. Importação de dados do OpenBible.info (ancient.jsonl, modern.jsonl)
2. Camada de cidades e povoados (pontos)
3. Camada de montes e colinas (pontos)
4. Camada de rios e mares (linhas/polígonos do AWMC)
5. Tooltip no hover com nome e tipo
6. Painel de detalhes no clique com descrição, coordenadas, certeza e referências
7. Busca por nome com autocomplete
8. Painel de camadas em árvore com toggle liga/desliga
9. Clustering de marcadores em zoom baixo

#### Critérios de Aceitação
- Pelo menos 500 lugares bíblicos exibidos corretamente no mapa
- Busca retorna resultados em menos de 500ms
- Níveis de certeza visíveis (high, medium, low)
- Referências bíblicas clicáveis
- Performance aceitável com todas as camadas ativas

#### Riscos e Mitigação
- **Risco:** Dados do OpenBible.info podem ter formato complexo → **Mitigação:** Criar script de transformação para formato interno
- **Risco:** Performance com muitos pontos → **Mitigação:** Implementar clustering desde o início

---

### Fase 2: Rotas e Períodos

**Duração estimada:** 2-3 semanas  
**Objetivo:** Adicionar rotas bíblicas e filtros temporais

#### Entregáveis
1. Importação de rotas do UBS MARBLE
2. Rota do Êxodo com pontos intermediários
3. Viagens missionárias de Paulo (1ª, 2ª, 3ª, Roma)
4. Viagens de Abraão (Ur → Harã → Canaã → Egito)
5. Ministério de Jesus (Galileia/Judeia)
6. Filtro por período histórico (dropdown)
7. Slider temporal interativo
8. Carregamento por bbox (viewport)

#### Critérios de Aceitação
- Rotas exibidas como linhas com setas de direção
- Pontos intermediários clicáveis com informações
- Filtro de período oculta/exibe lugares corretamente
- Slider permite navegação temporal fluida
- Carregamento por bbox reduz tempo de renderização em 50%

#### Riscos e Mitigação
- **Risco:** Rotas do UBS podem não cobrir todas as viagens → **Mitigação:** Criar rotas adicionais manualmente
- **Risco:** Definição de períodos pode ser controversa → **Mitigação:** Usar períodos acadêmicos padrão com flexibilidade

---

### Fase 3: Territórios e Fronteiras

**Duração estimada:** 3-4 semanas  
**Objetivo:** Adicionar polígonos de territórios históricos

#### Entregáveis
1. Divisão tribal de Israel (12 tribos)
2. Reinos de Israel (Norte) e Judá (Sul)
3. Reinos vizinhos (Edom, Moabe, Amom, Filístia, Fenícia)
4. Províncias romanas relevantes (Judeia, Síria, Ásia)
5. Impérios por período (Egípcio, Assírio, Babilônico, Persa, Helenista, Romano)
6. Alternância de polígonos por período selecionado

#### Critérios de Aceitação
- Polígonos com cores distintas por território
- Fronteiras com nível de incerteza indicado
- Alternância suave entre períodos
- Documentação de fontes para cada polígono

#### Riscos e Mitigação
- **Risco:** Fronteiras históricas são incertas → **Mitigação:** Usar polígonos aproximados com nota de incerteza
- **Risco:** Não há shapefiles prontos para tribos de Israel → **Mitigação:** Criar manualmente no QGIS com base em mapas acadêmicos

---

### Fase 4: Funcionalidades Avançadas

**Duração estimada:** 3-4 semanas  
**Objetivo:** Recursos analíticos e integração profunda

#### Entregáveis
1. Camada de pessoas (trajetórias de Abraão, Moisés, Davi, Jesus, Paulo)
2. Eventos e locais-chave (Templo, Túmulo, Concílios)
3. Mapa de calor por densidade de eventos/lugares
4. Camada por livro bíblico (lugares citados em Mateus, Atos, etc.)
5. Exportação de mapa como imagem
6. Persistência de preferências do usuário

#### Critérios de Aceitação
- Trajetórias de pessoas animadas opcionalmente
- Mapa de calor renderizado em tempo real
- Filtro por livro funcional
- Exportação gera imagem de alta resolução

#### Riscos e Mitigação
- **Risco:** Mapa de calor pode ser pesado → **Mitigação:** Usar biblioteca otimizada (Leaflet.heat)
- **Risco:** Trajetórias de pessoas requerem pesquisa → **Mitigação:** Começar com personagens bem documentados

---

## 5. Schema de Dados

### 5.1 Entidade: Lugar (Place)

```typescript
interface Place {
  id: string;                    // Identificador único
  name: string;                  // Nome principal
  names: {                       // Nomes alternativos
    name: string;
    language: string;            // "hebrew", "greek", "latin", "modern"
  }[];
  type: PlaceType;               // Tipo do lugar
  coordinates: {
    lat: number;
    lng: number;
  };
  certainty: "high" | "medium" | "low";  // Nível de certeza
  certaintyNotes?: string;       // Explicação da incerteza
  alternativeLocations?: {       // Hipóteses alternativas
    coordinates: { lat: number; lng: number };
    source: string;
    certainty: "high" | "medium" | "low";
  }[];
  description: string;           // Descrição acadêmica
  periods: Period[];             // Períodos em que o lugar existiu
  biblicalReferences: {          // Referências bíblicas
    book: string;
    chapter: number;
    verse: number;
    text?: string;
  }[];
  sources: {                     // Fontes acadêmicas
    name: string;
    url?: string;
    citation?: string;
  }[];
  linkedData: {                  // Links para bases externas
    pleiades?: string;
    wikidata?: string;
    dare?: string;
    openbible?: string;
  };
  geometry?: GeoJSON.Geometry;   // Geometria complexa (regiões)
  thumbnailUrl?: string;         // Imagem do local
  createdAt: Date;
  updatedAt: Date;
}

type PlaceType = 
  | "settlement"      // Cidade, vila, povoado
  | "mountain"        // Monte, colina
  | "valley"          // Vale
  | "river"           // Rio
  | "sea"             // Mar, lago
  | "desert"          // Deserto
  | "region"          // Região geográfica
  | "spring"          // Fonte, poço
  | "road"            // Estrada
  | "structure"       // Templo, palácio, muro
  | "special";        // Lugares especiais (Éden, etc.)

type Period =
  | "patriarchs"      // ~2000-1500 a.C.
  | "exodus"          // ~1500-1400 a.C.
  | "conquest"        // ~1400-1200 a.C.
  | "judges"          // ~1200-1050 a.C.
  | "united_monarchy" // ~1050-930 a.C.
  | "divided_monarchy"// ~930-586 a.C.
  | "exile"           // ~586-538 a.C.
  | "persian"         // ~538-332 a.C.
  | "hellenistic"     // ~332-63 a.C.
  | "roman_nt"        // ~63 a.C.-100 d.C.
  | "all";            // Todos os períodos
```

### 5.2 Entidade: Rota (Route)

```typescript
interface Route {
  id: string;
  name: string;
  description: string;
  person?: string;               // Pessoa associada (Paulo, Abraão)
  period: Period;
  coordinates: [number, number][]; // Array de [lng, lat]
  waypoints: {                   // Pontos intermediários
    placeId: string;
    order: number;
    event?: string;              // Evento que ocorreu neste ponto
  }[];
  biblicalReferences: {
    book: string;
    chapter: number;
    verses: string;              // "1-15" ou "1,5,10"
  }[];
  sources: {
    name: string;
    url?: string;
  }[];
  color?: string;                // Cor da linha no mapa
}
```

### 5.3 Entidade: Território (Territory)

```typescript
interface Territory {
  id: string;
  name: string;
  type: "tribe" | "kingdom" | "empire" | "province" | "region";
  period: Period;
  startYear?: number;            // Ano de início (negativo para a.C.)
  endYear?: number;              // Ano de fim
  geometry: GeoJSON.Polygon | GeoJSON.MultiPolygon;
  certainty: "high" | "medium" | "low";
  description: string;
  biblicalReferences: {
    book: string;
    chapter: number;
    verses: string;
  }[];
  sources: {
    name: string;
    url?: string;
  }[];
  color: string;                 // Cor do polígono
  borderStyle?: "solid" | "dashed" | "dotted";
}
```

---

## 6. Estrutura de Navegação em Árvore (UX)

A estrutura do painel de filtros seguirá uma hierarquia em árvore com checkboxes para ativar/desativar camadas:

```
📍 Lugares
  ├── 🏛️ Cidades e Povoados
  │   ├── [✓] Marcar todas
  │   ├── [✓] Jerusalém
  │   ├── [✓] Belém
  │   ├── [✓] Nazaré
  │   └── ...
  ├── ⛰️ Montes e Colinas
  │   ├── [✓] Monte Sinai
  │   ├── [✓] Monte das Oliveiras
  │   └── ...
  ├── 🌊 Rios e Mares
  │   ├── [✓] Rio Jordão
  │   ├── [✓] Mar da Galileia
  │   └── ...
  ├── 🏜️ Desertos
  └── 🌿 Vales e Planícies

🗺️ Regiões e Territórios
  ├── 🔷 Tribos de Israel
  ├── 👑 Reinos
  │   ├── [ ] Israel (Norte)
  │   ├── [ ] Judá (Sul)
  │   └── [ ] Reinos Vizinhos
  └── 🏛️ Impérios (por período)

👤 Pessoas
  ├── 📜 Patriarcas
  ├── 📖 Profetas
  └── ✝️ Jesus e Apóstolos

🛤️ Rotas
  ├── 🚶 Êxodo
  ├── ⛵ Viagens de Paulo
  └── 🐪 Peregrinações

📌 Eventos
  ├── 📖 Antigo Testamento
  └── ✝️ Novo Testamento
```

### Requisitos de UX
- Botões "Marcar todos" e "Desmarcar todos" em cada nó
- Campo de busca dentro da árvore
- Persistência de seleção (localStorage)
- Indicador de quantidade de itens por categoria
- Ícones coloridos por tipo de camada

---

## 7. Estratégia de Performance

### 7.1 Carregamento por Viewport (bbox)
Carregar apenas os dados visíveis na área atual do mapa, com margem de 20% para pré-carregamento durante pan.

### 7.2 Clustering de Marcadores
Usar Leaflet.markercluster para agrupar pontos em zoom baixo, expandindo conforme o usuário aproxima.

### 7.3 Simplificação de Geometria
Aplicar algoritmo Douglas-Peucker para simplificar polígonos e linhas conforme o nível de zoom.

### 7.4 Cache Local
Implementar cache em IndexedDB para dados já carregados, com invalidação por versão.

### 7.5 Divisão de Datasets
Separar dados por camada e período, carregando sob demanda.

### 7.6 Modo Pesado
Exibir aviso quando o usuário tentar ativar muitas camadas simultaneamente, sugerindo filtrar por período.

---

## 8. Checklist de Testes por Fase

### Fase 1 (MVP)
- [ ] Todos os lugares do OpenBible.info carregam corretamente
- [ ] Coordenadas estão precisas (validar 10 lugares conhecidos)
- [ ] Níveis de certeza são exibidos corretamente
- [ ] Referências bíblicas são clicáveis e corretas
- [ ] Busca encontra lugares por nome parcial
- [ ] Clustering funciona em zoom < 10
- [ ] Performance: < 3s para carregar camada de cidades
- [ ] Tooltip aparece no hover
- [ ] Painel de detalhes abre no clique

### Fase 2 (Rotas)
- [ ] Rotas do UBS MARBLE são exibidas como linhas
- [ ] Setas indicam direção do trajeto
- [ ] Pontos intermediários são clicáveis
- [ ] Filtro de período oculta/exibe corretamente
- [ ] Slider temporal funciona suavemente
- [ ] Carregamento por bbox reduz dados transferidos

### Fase 3 (Territórios)
- [ ] Polígonos de tribos não se sobrepõem incorretamente
- [ ] Fronteiras têm indicação de incerteza
- [ ] Alternância de período muda polígonos
- [ ] Cores são distintas e acessíveis

### Fase 4 (Avançado)
- [ ] Trajetórias de pessoas são animáveis
- [ ] Mapa de calor renderiza em < 2s
- [ ] Filtro por livro funciona
- [ ] Exportação gera imagem legível

---

## 9. Itens de Backlog (Fase Posterior)

Os seguintes itens foram identificados como importantes, mas requerem dados difíceis de obter ou têm alta incerteza histórica:

1. **Fronteiras exatas dos impérios por ano** - Requer pesquisa acadêmica extensiva
2. **Localização do Jardim do Éden** - Múltiplas teorias, nenhuma consensual
3. **Rota exata do Êxodo** - Debate acadêmico em andamento
4. **Localização do Monte Sinai** - Pelo menos 4 hipóteses principais
5. **Túmulo de Jesus** - Duas localizações principais (Santo Sepulcro vs. Jardim)
6. **Camada de batalhas** - Requer pesquisa de coordenadas específicas

Para cada item de backlog, a estratégia é apresentar múltiplas hipóteses ao usuário, permitindo que ele escolha qual visualizar, sempre com documentação das fontes e níveis de certeza.

---

## 10. Referências

[1] OpenBible.info Bible Geocoding Data. GitHub. https://github.com/openbibleinfo/Bible-Geocoding-Data

[2] Ancient World Mapping Center (AWMC) GeoData. GitHub. https://github.com/AWMC/geodata

[3] United Bible Societies - Bible Routes from Project MARBLE. GitHub. https://github.com/ubsicap/ubs-open-license

[4] Digital Atlas of the Roman Empire (DARE). https://imperium.ahlfeldt.se/

[5] Pleiades Gazetteer of Ancient Places. https://pleiades.stoa.org/downloads

---

*Documento gerado em 18 de Dezembro de 2025 por Manus AI para o projeto BibleWorks SaaS.*

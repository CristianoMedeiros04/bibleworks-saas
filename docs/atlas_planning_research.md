# Pesquisa de Fontes de Dados - Atlas Bíblico

## 1. Pleiades Gazetteer (pleiades.stoa.org)

### Descrição
Pleiades é um gazetteer comunitário de lugares antigos, com cobertura extensiva do mundo grego e romano, incluindo a região bíblica (Israel, Palestina, Mesopotâmia, Egito).

### Formatos Disponíveis
- **JSON**: https://atlantides.org/downloads/pleiades/json/
- **CSV (GIS-ready)**: https://atlantides.org/downloads/pleiades/dumps/
- **KML**: https://atlantides.org/downloads/pleiades/kml/
- **RDF**: https://atlantides.org/downloads/pleiades/rdf/
- **GeoJSON**: Derivado do JSON principal

### Licença
**Creative Commons Attribution 3.0 (CC-BY)** - Uso livre com atribuição

### Versão Atual
4.1 (28 de Maio de 2025)

### API Individual
- JSON por lugar: `http://pleiades.stoa.org/places/{pid}/json`
- KML por lugar: `http://pleiades.stoa.org/places/{pid}/kml`
- Turtle por lugar: `http://pleiades.stoa.org/places/{pid}/turtle`

### Exemplo de Lugar Bíblico
- Iudaea (região): https://pleiades.stoa.org/places/687934

### Campos Disponíveis
- Coordenadas (lat/lon)
- Nome(s) antigo(s) e moderno(s)
- Descrição
- Tipo de lugar (cidade, monte, rio, região, etc.)
- Período temporal
- Conexões com outros lugares
- Referências bibliográficas
- Nível de certeza

### Riscos
- Nem todos os lugares bíblicos estão mapeados
- Alguns lugares têm múltiplas hipóteses de localização
- Cobertura mais forte para período greco-romano

---

## 2. Fontes a Pesquisar

- [ ] Pelagios Network (pelagios.org)
- [ ] DARMC (Digital Atlas of Roman and Medieval Civilizations)
- [ ] Ancient World Mapping Center
- [ ] Bible Mapper / OpenBible.info
- [ ] Wikidata (enriquecimento secundário)
- [ ] GeoNames (nomes modernos)


## 2. OpenBible.info Bible Geocoding Data (GitHub)

### Descrição
Projeto que cataloga a localização de **todos os lugares identificáveis mencionados na Bíblia Protestante**. Utiliza mais de 70 fontes modernas (comentários, dicionários, enciclopédias e atlas bíblicos), com mais de 400 fontes únicas citadas.

### Repositório
https://github.com/openbibleinfo/Bible-Geocoding-Data

### Licença
**Creative Commons Attribution 4.0 (CC-BY-4.0)** - Uso livre com atribuição

### Arquivos Disponíveis
1. **ancient.jsonl** - Dados sobre lugares como mencionados no texto bíblico
2. **modern.jsonl** - Dados sobre localizações modernas identificáveis com lugares antigos
3. **geometry.jsonl** - Metadados sobre objetos complexos (rios, regiões)
4. **image.jsonl** - Metadados para imagens
5. **source.jsonl** - Dados sobre as fontes usadas
6. **thumbnails.zip** (180 MB) - Imagens 512x512 para cada localização
7. **all.kml** - Representação parcial para Google Earth
8. **GeoJSON e KML** - Milhares de arquivos de geometria

### Campos Principais (ancient.jsonl)
- **id**: Identificador único
- **name**: Nome do lugar
- **identifications**: Array de identificações possíveis
  - **id_source**: "ancient", "modern", ou "special"
  - **class**: "human" (assentamento), "natural" (montanha), etc.
  - **types**: altar, settlement, mountain, river, valley, etc.
  - **confidence**: yes, likely, possible, unlikely, no
  - **geometry_id**: Referência à geometria
  - **geometry_radius_meters**: Raio aproximado
- **resolutions**: Localizações resolvidas com coordenadas
- **sources**: Array de fontes que contribuíram
- **linked_data**: Links para Pleiades, Wikidata, DARE, etc.

### Sistema de Votação/Confiança
O projeto usa um sistema sofisticado de votação baseado em:
- **confidence_yes**: Sem dúvida substancial
- **confidence_likely**: Identificação provável
- **confidence_possible**: Identificação possível/tentativa
- **confidence_unlikely**: Identificação improvável
- **confidence_no**: Identificação errada

### Tipos de Lugares Suportados
- altar, body of water, campsite, canal, cliff, district, field, ford, forest, fortification, garden, gate, hall, hill, island, mine, mountain, mountain pass, mountain range, mountain ridge, natural area, people group, pool, promontory, region, river, road, rock, room, settlement, spring, stone heap, structure, tree, valley, wadi, well

### Linked Data (Conexões)
- Biblemapper.com
- Digital Atlas of the Roman Empire (DARE)
- Pleiades
- Tyndale House StepBible
- Wikidata

### Vantagens para o Projeto
- **Cobertura completa** de todos os lugares bíblicos
- **Níveis de certeza** já implementados
- **Múltiplas hipóteses** para lugares ambíguos
- **Referências bíblicas** por versículo
- **Geometrias complexas** (regiões, rios, rotas)
- **Imagens** para cada localização
- **Formato JSON Lines** fácil de processar

---


## 3. UBS Bible Routes (United Bible Societies - Project MARBLE)

### Descrição
Coleção de quase **200 arquivos** em formatos SVG e GeoJSON contendo coordenadas geográficas de rotas ligadas a histórias bíblicas. Criado pelo Dr. Leen Ritmeyer para a UBS.

### Repositório
https://github.com/ubsicap/ubs-open-license/tree/main/ubs-bible-routes

### Licença
**Creative Commons Attribution-ShareAlike 4.0 (CC-BY-SA-4.0)** - Uso livre com atribuição e compartilhamento igual

### Conteúdo
- Rotas de viagens de personagens bíblicos
- Coordenadas geográficas precisas
- Formatos: SVG e GeoJSON
- Podem ser sobrepostas em mapas bíblicos

### Rotas Prováveis Incluídas
- Êxodo (Egito → Canaã)
- Viagens missionárias de Paulo (1ª, 2ª, 3ª, Roma)
- Viagens de Abraão
- Ministério de Jesus
- Outras jornadas bíblicas

### Recursos Adicionais do UBS Open License
1. **UBS Dictionary of Biblical Hebrew** - Dicionário semântico do hebraico bíblico (XML/JSON)
2. **UBS Dictionary of Greek NT** - Dicionário semântico do grego do NT (XML/JSON)
3. **Web Image Collection** - 1000+ imagens do mundo bíblico
4. **Parallel Passages Database** - Passagens paralelas AT/NT
5. **HOTTP** - Análise textual do AT com variantes

---


## 4. AWMC - Ancient World Mapping Center (UNC Chapel Hill)

### Descrição
O Ancient World Mapping Center (AWMC) fornece dados geoespaciais altamente precisos e gratuitos para o mundo antigo. Derivados do Barrington Atlas of the Greek and Roman World.

### Repositório
https://github.com/AWMC/geodata

### Licença
**ODC Open Database License (ODbL-1.0)** - Uso livre com atribuição

### Dados Disponíveis

#### Cultural Data (Dados Culturais)
- Aquedutos
- Estradas romanas
- Nomes regionais
- Outras características humanas

#### Physical Data (Dados Físicos)
- Linhas costeiras
- Águas interiores
- Linhas de rios
- Outras características naturais

### Formatos
- **GeoJSON** (dados mais atualizados)
- **Shapefiles** (zip para uso em ArcGIS/QGIS)

### Vantagens para o Projeto
- Dados de alta precisão acadêmica
- Baseado no Barrington Atlas (referência padrão)
- Formato GeoJSON pronto para uso
- Inclui estradas romanas (útil para viagens de Paulo)
- Inclui linhas costeiras históricas

---

## 5. Digital Atlas of the Roman Empire (DARE)

### URL
https://imperium.ahlfeldt.se/

### Descrição
Atlas digital interativo do Império Romano com mais de 200 sítios compilados com evidências.

### Uso
- Pode ser usado como referência para províncias romanas
- Útil para período do Novo Testamento
- Conectado ao Pleiades via Linked Data

---

## 6. Roman Empire GeoJSON (GitHub)

### Repositório
https://github.com/siriusbontea/roman-empire

### Descrição
Visualização interativa da expansão territorial romana de 500 a.C. a 200 d.C. Foco em estradas romanas.

### Formato
GeoJSON

---


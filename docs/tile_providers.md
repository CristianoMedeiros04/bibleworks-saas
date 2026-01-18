# Tile Providers para Mapa Bíblico

## Estilos Limpos Identificados (sem labels/delimitações modernas)

### 1. CartoDB.PositronNoLabels
- URL: `https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png`
- Estilo: Claro minimalista sem labels
- Ideal para: Overlay de dados próprios

### 2. CartoDB.DarkMatterNoLabels  
- URL: `https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png`
- Estilo: Escuro minimalista sem labels
- Ideal para: Visual elegante noturno

### 3. Stadia.StamenTonerBackground
- URL: `https://tiles.stadiamaps.com/tiles/stamen_toner_background/{z}/{x}/{y}{r}.png`
- Estilo: Preto e branco, apenas contornos
- Ideal para: Mapas de contorno simples

### 4. Stadia.StamenTerrainBackground
- URL: `https://tiles.stadiamaps.com/tiles/stamen_terrain_background/{z}/{x}/{y}{r}.png`
- Estilo: Terreno com relevo sem labels
- Ideal para: Visualização de geografia física

### 5. Esri.WorldImagery
- URL: `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}`
- Estilo: Satélite sem labels
- Ideal para: Visualização realista

### 6. Esri.WorldShadedRelief
- URL: `https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}`
- Estilo: Relevo sombreado
- Ideal para: Visualização de montanhas e vales

### 7. Esri.WorldPhysical
- URL: `https://server.arcgisonline.com/ArcGIS/rest/services/World_Physical_Map/MapServer/tile/{z}/{y}/{x}`
- Estilo: Mapa físico com cores naturais
- Ideal para: Visualização geográfica

### 8. Esri.WorldTerrain
- URL: `https://server.arcgisonline.com/ArcGIS/rest/services/World_Terrain_Base/MapServer/tile/{z}/{y}/{x}`
- Estilo: Terreno base
- Ideal para: Base neutra

### 9. USGS.USImagery
- URL: `https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/tile/{z}/{y}/{x}`
- Estilo: Imagem de satélite (apenas EUA)

### 10. Stadia.AlidadeSatellite
- URL: `https://tiles.stadiamaps.com/tiles/alidade_satellite/{z}/{x}/{y}{r}.jpg`
- Estilo: Satélite global
- Ideal para: Visualização realista

## Estilos Recomendados para Mundo Bíblico Antigo

1. **Padrão**: Esri.WorldPhysical - cores naturais sem fronteiras modernas
2. **Satélite**: Esri.WorldImagery - sem labels
3. **Escuro**: CartoDB.DarkMatterNoLabels - elegante e minimalista
4. **Contorno**: Stadia.StamenTonerBackground - apenas linhas de costa
5. **Relevo**: Esri.WorldShadedRelief - montanhas e vales destacados
6. **Terreno**: Stadia.StamenTerrainBackground - relevo com cores

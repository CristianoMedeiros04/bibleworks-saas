import { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, ZoomControl, ScaleControl, CircleMarker, Polyline, Polygon } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet.markercluster/dist/MarkerCluster.css';
import 'leaflet.markercluster/dist/MarkerCluster.Default.css';
import { Search, Layers, ChevronLeft, ChevronRight, ChevronDown, X, MapPin, Building2, Mountain, Waves, Droplets, TreePine, Sun, Map, Droplet, Palmtree, Landmark, Route, Info, ZoomIn, ZoomOut, LocateFixed, Download, Settings, Swords, Flag, ScrollText, Users, Footprints, Flame, BookOpen, Calendar, SplitSquareHorizontal, Play, Pause, Move, GripVertical, Wheat, Grape, Beef, Apple, Sparkles } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';
import { biblicalPlaces, placeCategories, type BiblicalPlace } from '@/data/biblicalPlacesData';
import { rotasBiblicas, type RotaBiblica, type CategoriaRota } from '@/data/rotasBiblicas';
import { imperiosBiblicosGeo, type ImperioGeo, type CategoriaImperio, getTimelineRange, getImperiosPorPeriodo, getTodosImperios, eventosHistoricos, type EventoHistorico, categoriasEventos, getEventosPorPeriodo, coresEventos } from '@/data/imperiosBiblicosGeo';
import { productionZones, productionTypes, type ProductionZone, type ProductionType } from '@/data/agropecuariaCanaa';
import { productionMarkers, productionRegions, productionTypesMarkers, getRegionById, type ProductionMarker, type ProductionRegion, type ProductionType as ProductionTypeMarker } from '@/data/agropecuariaMarkers';
import { createProductionIcon, productionColors, ProductionLegendIcon, productionLegendInfo } from '@/components/AgropecuariaIcons';
import { tradeRoutes, routeColors, getRouteById, type TradeRoute } from '@/data/rotasComerciais';
import { Slider } from '@/components/ui/slider';

// Fix for default marker icons in Leaflet with Vite
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// @ts-ignore
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// Ícones por categoria
const categoryIcons: Record<string, React.ElementType> = {
  cidade: Building2,
  monte: Mountain,
  rio: Waves,
  mar: Droplets,
  vale: TreePine,
  deserto: Sun,
  regiao: Map,
  fonte: Droplet,
  ilha: Palmtree,
  estrutura: Landmark,
  estrada: Route,
  outro: MapPin,
};

// Cores por categoria
const categoryColors: Record<string, string> = {
  cidade: '#3b82f6',    // blue
  monte: '#84cc16',     // lime
  rio: '#06b6d4',       // cyan
  mar: '#0ea5e9',       // sky
  vale: '#22c55e',      // green
  deserto: '#f59e0b',   // amber
  regiao: '#8b5cf6',    // violet
  fonte: '#14b8a6',     // teal
  ilha: '#10b981',      // emerald
  estrutura: '#f97316', // orange
  estrada: '#6366f1',   // indigo
  outro: '#64748b',     // slate
};

// Cores por nível de certeza
const certaintyColors: Record<string, string> = {
  high: '#22c55e',    // green
  medium: '#f59e0b',  // amber
  low: '#ef4444',     // red
};

// Estilos de mapa base (limpos, sem elementos modernos)
const mapStyles = [
  { id: 'physical', name: 'Mapa Físico', url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Physical_Map/MapServer/tile/{z}/{y}/{x}', attribution: 'Esri' },
  { id: 'satellite', name: 'Satélite', url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', attribution: 'Esri' },
  { id: 'shaded', name: 'Relevo', url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}', attribution: 'Esri' },
  { id: 'terrain', name: 'Terreno', url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Terrain_Base/MapServer/tile/{z}/{y}/{x}', attribution: 'Esri' },
  { id: 'dark', name: 'Escuro', url: 'https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png', attribution: 'CartoDB' },
  { id: 'light', name: 'Claro', url: 'https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png', attribution: 'CartoDB' },
  { id: 'ocean', name: 'Oceano', url: 'https://server.arcgisonline.com/ArcGIS/rest/services/Ocean/World_Ocean_Base/MapServer/tile/{z}/{y}/{x}', attribution: 'Esri' },
  { id: 'natgeo', name: 'Nat Geo', url: 'https://server.arcgisonline.com/ArcGIS/rest/services/NatGeo_World_Map/MapServer/tile/{z}/{y}/{x}', attribution: 'Esri, National Geographic' },
];

// Componente para controlar o mapa
function MapController({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap();
  
  useEffect(() => {
    map.setView(center, zoom, { animate: true });
  }, [center, zoom, map]);
  
  return null;
}

// SVG paths para ícones de marcadores no mapa
const iconSvgPaths: Record<string, string> = {
  cidade: 'M3 21h18M5 21V7l8-4v18M13 21V3l6 3v15M9 9h1M9 13h1M9 17h1M15 9h1M15 13h1M15 17h1', // Building
  monte: 'M8 21l4-10 4 10M12 11l4-8 4 8M2 21h20', // Mountain
  rio: 'M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2s2.4 2 5 2c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2s2.4 2 5 2c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1', // Waves
  mar: 'M12 2v6m0 12v2M4.93 4.93l4.24 4.24m5.66 5.66l4.24 4.24M2 12h6m8 0h6M4.93 19.07l4.24-4.24m5.66-5.66l4.24-4.24', // Droplets (sun-like for sea)
  vale: 'M17 14v6m-3-3h6M6 10H4a2 2 0 01-2-2V4a2 2 0 012-2h16a2 2 0 012 2v4a2 2 0 01-2 2h-2M6 10v10a2 2 0 002 2h8a2 2 0 002-2V10M6 10h12', // Valley/box
  deserto: 'M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z', // Sun
  regiao: 'M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l5.447 2.724A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7', // Map
  fonte: 'M12 2.69l5.66 5.66a8 8 0 11-11.31 0z', // Droplet
  ilha: 'M13 10V3L4 14h7v7l9-11h-7z', // Palm/lightning
  estrutura: 'M3 21h18M3 10h18M3 7l9-4 9 4M4 10v11M8 10v11M12 10v11M16 10v11M20 10v11', // Landmark
  estrada: 'M12 19V5M5 12l7-7 7 7', // Route/arrow
  outro: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z M12 7a3 3 0 100 6 3 3 0 000-6z', // MapPin
};

// Componente de marcador usando CircleMarker (mais performático para muitos pontos)
function PlaceMarker({ place, onClick, isSelected }: { place: BiblicalPlace; onClick: (place: BiblicalPlace) => void; isSelected: boolean }) {
  const color = categoryColors[place.category] || '#64748b';
  const certaintyColor = certaintyColors[place.certainty] || certaintyColors.medium;
  
  // Tamanhos diferentes por categoria para distinção visual
  const categoryRadius: Record<string, number> = {
    cidade: 6,
    monte: 8,
    rio: 5,
    mar: 10,
    vale: 7,
    deserto: 9,
    regiao: 8,
    fonte: 5,
    ilha: 7,
    estrutura: 6,
    estrada: 5,
    outro: 6,
  };
  
  const baseRadius = categoryRadius[place.category] || 6;
  const radius = isSelected ? baseRadius * 1.5 : baseRadius;
  
  return (
    <CircleMarker
      center={[place.lat, place.lng]}
      radius={radius}
      pathOptions={{
        fillColor: color,
        fillOpacity: isSelected ? 1 : 0.8,
        color: isSelected ? '#ffffff' : certaintyColor,
        weight: isSelected ? 3 : 2,
        opacity: 1,
      }}
      eventHandlers={{
        click: () => onClick(place),
      }}
    >
      <Popup>
        <div className="min-w-[200px]">
          <h3 className="font-bold text-lg">{place.name}</h3>
          <p className="text-xs text-muted-foreground capitalize">{place.types.join(', ')}</p>
          {place.description && (
            <p className="text-sm mt-1">{place.description}</p>
          )}
          {place.bibleRefs.length > 0 && (
            <p className="text-xs text-blue-600 mt-2">
              {place.bibleRefs.slice(0, 3).join(', ')}
            </p>
          )}
        </div>
      </Popup>
    </CircleMarker>
  );
}

// Componente de item de categoria na árvore
function CategoryTreeItem({ 
  category, 
  isExpanded, 
  isVisible, 
  onToggleExpand, 
  onToggleVisible,
  selectedPlaceId,
  onPlaceClick,
  visiblePlaceIds,
  onTogglePlaceVisible
}: { 
  category: typeof placeCategories[0]; 
  isExpanded: boolean;
  isVisible: boolean;
  onToggleExpand: () => void;
  onToggleVisible: () => void;
  selectedPlaceId: string | null;
  onPlaceClick: (place: BiblicalPlace) => void;
  visiblePlaceIds: Set<string>;
  onTogglePlaceVisible: (placeId: string) => void;
}) {
  const Icon = categoryIcons[category.id] || MapPin;
  const color = categoryColors[category.id] || '#64748b';
  
  // Calcular quantos lugares estão visíveis na categoria
  const visibleCount = category.places.filter(p => visiblePlaceIds.has(p.id)).length;
  const allVisible = visibleCount === category.places.length;
  const someVisible = visibleCount > 0 && visibleCount < category.places.length;
  
  return (
    <div className="select-none">
      {/* Cabeçalho da categoria */}
      <div 
        className="flex items-center gap-2 py-2 px-2 hover:bg-accent/50 rounded cursor-pointer"
        onClick={onToggleExpand}
      >
        <ChevronDown className={cn(
          "w-4 h-4 text-muted-foreground transition-transform",
          !isExpanded && "-rotate-90"
        )} />
        <Checkbox 
          checked={allVisible}
          className={cn(
            "data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500",
            someVisible && "data-[state=unchecked]:bg-blue-200 data-[state=unchecked]:border-blue-300"
          )}
          onCheckedChange={() => onToggleVisible()}
          onClick={(e) => e.stopPropagation()}
        />
        <Icon className="w-4 h-4" style={{ color }} />
        <span className="flex-1 text-sm font-medium">{category.name}</span>
        <span className="text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
          {visibleCount}/{category.places.length}
        </span>
      </div>
      
      {/* Lista de lugares - clique para ativar/desativar */}
      {isExpanded && (
        <div className="ml-6 border-l border-border pl-2">
          {category.places.slice(0, 100).map(place => {
            const isVisible = visiblePlaceIds.has(place.id);
            const PlaceIcon = categoryIcons[place.category] || MapPin;
            return (
              <div 
                key={place.id}
                className={cn(
                  "flex items-center gap-2 py-1.5 px-2 text-sm rounded cursor-pointer transition-all",
                  isVisible ? "hover:bg-accent/50" : "hover:bg-accent/30",
                  selectedPlaceId === place.id && "bg-blue-500/10 ring-1 ring-blue-500/30",
                  !isVisible && "opacity-40"
                )}
                onClick={() => onTogglePlaceVisible(place.id)}
              >
                <PlaceIcon 
                  className={cn(
                    "w-4 h-4 flex-shrink-0 transition-all",
                    !isVisible && "grayscale"
                  )}
                  style={{ color: isVisible ? color : '#9ca3af' }}
                />
                <span 
                  className={cn(
                    "truncate flex-1 transition-all",
                    !isVisible && "line-through text-muted-foreground",
                    selectedPlaceId === place.id && isVisible && "text-blue-600 font-medium"
                  )}
                >
                  {place.name}
                </span>
                <div 
                  className={cn(
                    "w-2 h-2 rounded-full flex-shrink-0 transition-all",
                    !isVisible && "opacity-50"
                  )}
                  style={{ backgroundColor: certaintyColors[place.certainty] }}
                  title={`Certeza: ${place.certainty}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onPlaceClick(place);
                  }}
                />
              </div>
            );
          })}
          {category.places.length > 100 && (
            <div className="text-xs text-muted-foreground py-1 px-2">
              +{category.places.length - 100} lugares...
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function MapaInterativo() {
  const [selectedPlace, setSelectedPlace] = useState<BiblicalPlace | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showLayersPanel, setShowLayersPanel] = useState(true);
  const [showDetailsPanel, setShowDetailsPanel] = useState(false);
  const [mapCenter, setMapCenter] = useState<[number, number]>([31.7683, 35.2137]); // Jerusalém
  const [mapZoom, setMapZoom] = useState(6);
  const [activeMapStyle, setActiveMapStyle] = useState('physical');
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());
  const [visibleCategories, setVisibleCategories] = useState<Set<string>>(new Set());
  const mapRef = useRef<L.Map | null>(null);
  
  // Estados para rotas bíblicas
  const [visibleRouteCategories, setVisibleRouteCategories] = useState<Set<string>>(new Set());
  const [expandedRouteCategories, setExpandedRouteCategories] = useState<Set<string>>(new Set());
  const [selectedRoute, setSelectedRoute] = useState<RotaBiblica | null>(null);
  const [showRoutesSection, setShowRoutesSection] = useState(false);
  
  // Estados para seleção individual de lugares e rotas
  const [visiblePlaceIds, setVisiblePlaceIds] = useState<Set<string>>(new Set());
  const [visibleRouteIds, setVisibleRouteIds] = useState<Set<string>>(new Set());
  
  // Estado para controles recoláveis
  const [showMapControls, setShowMapControls] = useState(false);
  
  // Estado para seção de lugares
  const [showPlacesSection, setShowPlacesSection] = useState(false);
  
  // Estado para grade do mapa
  const [showMapGrid, setShowMapGrid] = useState(false);
  
  // Estado para modo de tour (manual ou automático)
  const [tourAutoMode, setTourAutoMode] = useState(false);
  
  // Estados para impérios bíblicos
  const [visibleImperioCategories, setVisibleImperioCategories] = useState<Set<string>>(new Set());
  const [expandedImperioCategories, setExpandedImperioCategories] = useState<Set<string>>(new Set());
  const [visibleImperioIds, setVisibleImperioIds] = useState<Set<string>>(new Set());
  const [selectedImperio, setSelectedImperio] = useState<ImperioGeo | null>(null);
  const [showImperiosSection, setShowImperiosSection] = useState(false);
  
  // Estados para timeline de impérios
  const timelineRange = useMemo(() => getTimelineRange(), []);
  const [timelineYear, setTimelineYear] = useState<number>(-700); // Padrão: 700 a.C.
  const [useTimeline, setUseTimeline] = useState(false);
  
  // Estados para eventos históricos
  const [showEventos, setShowEventos] = useState(true);
  const [visibleEventoIds, setVisibleEventoIds] = useState<Set<string>>(new Set());
  const [selectedEvento, setSelectedEvento] = useState<EventoHistorico | null>(null);
  const [expandedEventoCategories, setExpandedEventoCategories] = useState<Set<string>>(new Set());
  const [showEventosSection, setShowEventosSection] = useState(false);
  const [eventSearchTerm, setEventSearchTerm] = useState('');
  
  // Estados para produção agropecuária
  const [showAgropecuariaSection, setShowAgropecuariaSection] = useState(false);
  const [visibleProductionTypes, setVisibleProductionTypes] = useState<Set<ProductionType>>(new Set());
  const [selectedProductionZone, setSelectedProductionZone] = useState<ProductionZone | null>(null);
  const [expandedProductionTypes, setExpandedProductionTypes] = useState<Set<ProductionType>>(new Set());
  // Novos estados para marcadores
  const [visibleProductionTypesMarkers, setVisibleProductionTypesMarkers] = useState<Set<ProductionTypeMarker>>(new Set());
  const [selectedProductionRegion, setSelectedProductionRegion] = useState<ProductionRegion | null>(null);
  const [showAgropecuariaLegend, setShowAgropecuariaLegend] = useState(true);
  
  // Estados para rotas comerciais
  const [visibleTradeRoutes, setVisibleTradeRoutes] = useState<Set<string>>(new Set());
  const [selectedTradeRoute, setSelectedTradeRoute] = useState<TradeRoute | null>(null);
  const [showTradeRoutesLegend, setShowTradeRoutesLegend] = useState(true);
  const [expandedTradeRoutes, setExpandedTradeRoutes] = useState(false);
  
  // Estados para modo de comparação de mapas (até 3 telas)
  const [mapComparisonMode, setMapComparisonMode] = useState(false);
  const [numComparisonPanels, setNumComparisonPanels] = useState(2); // 2 ou 3 paineis
  const [activeMapTab, setActiveMapTab] = useState(1); // Aba ativa: 1, 2 ou 3
  
  // Estados para configuração de cada mapa (Mapa 1, 2 e 3)
  const [map2VisiblePlaceIds, setMap2VisiblePlaceIds] = useState<Set<string>>(new Set());
  const [map2VisibleImperioIds, setMap2VisibleImperioIds] = useState<Set<string>>(new Set());
  const [map2VisibleRouteIds, setMap2VisibleRouteIds] = useState<Set<string>>(new Set());
  const [map2VisibleEventoIds, setMap2VisibleEventoIds] = useState<Set<string>>(new Set());
  const [map2MapStyle, setMap2MapStyle] = useState('physical');
  const [map2Center, setMap2Center] = useState<[number, number]>([31.7683, 35.2137]);
  const [map2Zoom, setMap2Zoom] = useState(6);
  
  const [map3VisiblePlaceIds, setMap3VisiblePlaceIds] = useState<Set<string>>(new Set());
  const [map3VisibleImperioIds, setMap3VisibleImperioIds] = useState<Set<string>>(new Set());
  const [map3VisibleRouteIds, setMap3VisibleRouteIds] = useState<Set<string>>(new Set());
  const [map3VisibleEventoIds, setMap3VisibleEventoIds] = useState<Set<string>>(new Set());
  const [map3MapStyle, setMap3MapStyle] = useState('physical');
  const [map3Center, setMap3Center] = useState<[number, number]>([31.7683, 35.2137]);
  const [map3Zoom, setMap3Zoom] = useState(6);
  
  // Estados para elementos flutuantes (posições)
  const [floatingComparePos, setFloatingComparePos] = useState({ x: 50, y: 50 }); // Porcentagem
  const [floatingTourPos, setFloatingTourPos] = useState({ x: 50, y: 85 }); // Porcentagem
  const [floatingComparisonPanelPos, setFloatingComparisonPanelPos] = useState({ x: 50, y: 5 }); // Porcentagem - painel de comparação ativo
  const [isDraggingFloating, setIsDraggingFloating] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  
  // Estados para redimensionamento flexível dos mapas
  const [mapWidths, setMapWidths] = useState<[number, number, number]>([33.33, 33.33, 33.34]); // Porcentagens
  const [isResizingMap, setIsResizingMap] = useState<number | null>(null); // 1 = entre mapa 1 e 2, 2 = entre mapa 2 e 3
  
  // Estados para tour guiado
  const [tourActive, setTourActive] = useState(false);
  const [tourCurrentIndex, setTourCurrentIndex] = useState(0);
  const [tourPlaying, setTourPlaying] = useState(false);
  const [tourSpeed, setTourSpeed] = useState(5000); // 5 segundos por evento
  const tourIntervalRef = useRef<NodeJS.Timeout | null>(null);
  
  // Tipos de tours disponíveis
  const [selectedTourType, setSelectedTourType] = useState('cronologico');
  const tourTypes = [
    { id: 'cronologico', nome: 'Tour Cronológico', descricao: 'Todos os eventos em ordem cronológica', icon: 'Clock' },
    { id: 'vida-jesus', nome: 'Vida de Jesus', descricao: 'Nascimento, ministério, morte e ressurreição', icon: 'Crown', emBreve: true },
    { id: 'exodo', nome: 'Êxodo', descricao: 'Da escravidão no Egito à Terra Prometida', icon: 'Map', emBreve: true },
    { id: 'viagens-paulo', nome: 'Viagens de Paulo', descricao: 'As três viagens missionárias do apóstolo', icon: 'Route', emBreve: true },
    { id: 'patriarcas', nome: 'Patriarcas', descricao: 'Abraão, Isaque, Jacó e José', icon: 'Users', emBreve: true },
    { id: 'reis', nome: 'Reis de Israel', descricao: 'De Saul a Zedequias', icon: 'Crown', emBreve: true },
  ];
  
  // Estados para modo de comparação
  const [comparisonMode, setComparisonMode] = useState(false);
  const [comparisonYear, setComparisonYear] = useState<number>(-500); // Segundo período para comparação
  
  // Estados para animação de timeline
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationSpeed, setAnimationSpeed] = useState(100); // Anos por segundo
  const animationRef = useRef<NodeJS.Timeout | null>(null);
  
  // Opacidade animada para impérios (transição suave)
  const [imperioOpacities, setImperioOpacities] = useState<Record<string, number>>({});
  
  // Estados para redimensionamento do painel lateral
  const [panelWidth, setPanelWidth] = useState(320); // Largura padrão: 320px
  const [isResizing, setIsResizing] = useState(false);
  const minPanelWidth = 280;
  const maxPanelWidth = 500;
  
  // Funções para redimensionamento
  const startResizing = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);
  }, []);
  
  const resize = useCallback((e: MouseEvent) => {
    if (isResizing) {
      const newWidth = e.clientX;
      if (newWidth >= minPanelWidth && newWidth <= maxPanelWidth) {
        setPanelWidth(newWidth);
      }
    }
  }, [isResizing]);
  
  const stopResizing = useCallback(() => {
    setIsResizing(false);
  }, []);
  
  // Efeito para redimensionamento
  useEffect(() => {
    if (isResizing) {
      window.addEventListener('mousemove', resize);
      window.addEventListener('mouseup', stopResizing);
    }
    return () => {
      window.removeEventListener('mousemove', resize);
      window.removeEventListener('mouseup', stopResizing);
    };
  }, [isResizing, resize, stopResizing]);
  
  // Efeito para arrastar elementos flutuantes
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDraggingFloating) {
        const mapContainer = document.querySelector('.flex-1.h-full.transition-all');
        if (mapContainer) {
          const rect = mapContainer.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          const y = ((e.clientY - rect.top) / rect.height) * 100;
          // Limitar entre 5% e 95%
          const clampedX = Math.max(5, Math.min(95, x));
          const clampedY = Math.max(5, Math.min(95, y));
          
          if (isDraggingFloating === 'compare') {
            setFloatingComparePos({ x: clampedX, y: clampedY });
          } else if (isDraggingFloating === 'tour') {
            setFloatingTourPos({ x: clampedX, y: clampedY });
          } else if (isDraggingFloating === 'comparisonPanel') {
            setFloatingComparisonPanelPos({ x: clampedX, y: clampedY });
          }
        }
      }
    };
    
    const handleMouseUp = () => {
      setIsDraggingFloating(null);
    };
    
    if (isDraggingFloating) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDraggingFloating]);
  
  // Efeito para redimensionamento dos mapas
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isResizingMap !== null) {
        const mapContainer = document.querySelector('.map-comparison-container');
        if (mapContainer) {
          const rect = mapContainer.getBoundingClientRect();
          const mouseX = e.clientX - rect.left;
          const totalWidth = rect.width;
          const percentage = (mouseX / totalWidth) * 100;
          
          if (isResizingMap === 1) {
            // Redimensionando entre mapa 1 e 2
            const newWidth1 = Math.max(20, Math.min(60, percentage));
            const remaining = 100 - newWidth1;
            if (numComparisonPanels === 2) {
              setMapWidths([newWidth1, remaining, 0]);
            } else {
              // Manter proporção entre mapa 2 e 3
              const ratio = mapWidths[1] / (mapWidths[1] + mapWidths[2]);
              setMapWidths([newWidth1, remaining * ratio, remaining * (1 - ratio)]);
            }
          } else if (isResizingMap === 2 && numComparisonPanels === 3) {
            // Redimensionando entre mapa 2 e 3
            const newWidth2 = Math.max(20, Math.min(60, percentage - mapWidths[0]));
            const newWidth3 = 100 - mapWidths[0] - newWidth2;
            if (newWidth3 >= 20) {
              setMapWidths([mapWidths[0], newWidth2, newWidth3]);
            }
          }
        }
      }
    };
    
    const handleMouseUp = () => {
      setIsResizingMap(null);
    };
    
    if (isResizingMap !== null) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
    }
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };
  }, [isResizingMap, mapWidths, numComparisonPanels]);

  // Lugares visíveis baseado apenas na seleção individual
  const visiblePlaces = useMemo(() => {
    return biblicalPlaces.filter(p => visiblePlaceIds.has(p.id));
  }, [visiblePlaceIds]);

  // Buscar lugares
  const searchResults = useMemo(() => {
    if (!searchTerm || searchTerm.length < 2) return [];
    const term = searchTerm.toLowerCase();
    return biblicalPlaces
      .filter(p => p.name.toLowerCase().includes(term))
      .slice(0, 15);
  }, [searchTerm]);

  // Toggle expansão de categoria
  const toggleCategoryExpand = useCallback((categoryId: string) => {
    setExpandedCategories(prev => {
      const next = new Set(prev);
      if (next.has(categoryId)) {
        next.delete(categoryId);
      } else {
        next.add(categoryId);
      }
      return next;
    });
  }, []);

  // Toggle visibilidade de categoria (também atualiza lugares individuais)
  // Usa o estado correto baseado na aba ativa (Mapa 1, 2 ou 3)
  const toggleCategoryVisible = useCallback((categoryId: string) => {
    // Selecionar o setter correto baseado na aba ativa
    const setPlaceIds = activeMapTab === 1 ? setVisiblePlaceIds : 
                        activeMapTab === 2 ? setMap2VisiblePlaceIds : 
                        setMap3VisiblePlaceIds;
    
    setVisibleCategories(prev => {
      const next = new Set(prev);
      const isCurrentlyVisible = next.has(categoryId);
      
      if (isCurrentlyVisible) {
        next.delete(categoryId);
        // Desmarcar todos os lugares da categoria
        const categoryPlaces = placeCategories.find(c => c.id === categoryId)?.places || [];
        setPlaceIds(prevIds => {
          const newIds = new Set(prevIds);
          categoryPlaces.forEach(p => newIds.delete(p.id));
          return newIds;
        });
      } else {
        next.add(categoryId);
        // Marcar todos os lugares da categoria
        const categoryPlaces = placeCategories.find(c => c.id === categoryId)?.places || [];
        setPlaceIds(prevIds => {
          const newIds = new Set(prevIds);
          categoryPlaces.forEach(p => newIds.add(p.id));
          return newIds;
        });
      }
      return next;
    });
  }, [activeMapTab]);

  // Toggle visibilidade de lugar individual
  // Usa o estado correto baseado na aba ativa (Mapa 1, 2 ou 3)
  const togglePlaceVisible = useCallback((placeId: string) => {
    const setPlaceIds = activeMapTab === 1 ? setVisiblePlaceIds : 
                        activeMapTab === 2 ? setMap2VisiblePlaceIds : 
                        setMap3VisiblePlaceIds;
    
    setPlaceIds(prev => {
      const next = new Set(prev);
      if (next.has(placeId)) {
        next.delete(placeId);
      } else {
        next.add(placeId);
      }
      return next;
    });
  }, [activeMapTab]);

  // Selecionar lugar
  const handlePlaceClick = useCallback((place: BiblicalPlace) => {
    setSelectedPlace(place);
    setShowDetailsPanel(true);
    setMapCenter([place.lat, place.lng]);
    setMapZoom(12);
    setSearchTerm('');
  }, []);

  // Selecionar resultado da busca
  const handleSearchSelect = useCallback((place: BiblicalPlace) => {
    handlePlaceClick(place);
  }, [handlePlaceClick]);

  // Resetar visualização
  const resetView = useCallback(() => {
    setMapCenter([31.7683, 35.2137]);
    setMapZoom(6);
  }, []);

  // Toggle expansão de categoria de rotas
  const toggleRouteCategoryExpand = useCallback((categoryId: string) => {
    setExpandedRouteCategories(prev => {
      const next = new Set(prev);
      if (next.has(categoryId)) {
        next.delete(categoryId);
      } else {
        next.add(categoryId);
      }
      return next;
    });
  }, []);

  // Toggle visibilidade de categoria de rotas (também atualiza rotas individuais)
  // Usa o estado correto baseado na aba ativa (Mapa 1, 2 ou 3)
  const toggleRouteCategoryVisible = useCallback((categoryId: string) => {
    const setRouteIds = activeMapTab === 1 ? setVisibleRouteIds : 
                        activeMapTab === 2 ? setMap2VisibleRouteIds : 
                        setMap3VisibleRouteIds;
    
    setVisibleRouteCategories(prev => {
      const next = new Set(prev);
      const isCurrentlyVisible = next.has(categoryId);
      
      if (isCurrentlyVisible) {
        next.delete(categoryId);
        // Desmarcar todas as rotas da categoria
        const categoryRoutes = rotasBiblicas.find(c => c.id === categoryId)?.rotas || [];
        setRouteIds(prevIds => {
          const newIds = new Set(prevIds);
          categoryRoutes.forEach(r => newIds.delete(r.id));
          return newIds;
        });
      } else {
        next.add(categoryId);
        // Marcar todas as rotas da categoria
        const categoryRoutes = rotasBiblicas.find(c => c.id === categoryId)?.rotas || [];
        setRouteIds(prevIds => {
          const newIds = new Set(prevIds);
          categoryRoutes.forEach(r => newIds.add(r.id));
          return newIds;
        });
      }
      return next;
    });
  }, [activeMapTab]);

  // Toggle visibilidade de rota individual
  // Usa o estado correto baseado na aba ativa (Mapa 1, 2 ou 3)
  const toggleRouteVisible = useCallback((routeId: string) => {
    const setRouteIds = activeMapTab === 1 ? setVisibleRouteIds : 
                        activeMapTab === 2 ? setMap2VisibleRouteIds : 
                        setMap3VisibleRouteIds;
    
    setRouteIds(prev => {
      const next = new Set(prev);
      if (next.has(routeId)) {
        next.delete(routeId);
      } else {
        next.add(routeId);
      }
      return next;
    });
  }, [activeMapTab]);

  // Selecionar rota
  const handleRouteClick = useCallback((rota: RotaBiblica) => {
    setSelectedRoute(rota);
    setSelectedPlace(null);
    setShowDetailsPanel(true);
    // Centralizar no meio da rota
    if (rota.coordenadas.length > 0) {
      const midIndex = Math.floor(rota.coordenadas.length / 2);
      const [lng, lat] = rota.coordenadas[midIndex];
      setMapCenter([lat, lng]);
      setMapZoom(6);
    }
  }, []);

  // Rotas visíveis baseado nas categorias E seleção individual
  const visibleRoutes = useMemo(() => {
    return rotasBiblicas
      .filter(cat => visibleRouteCategories.has(cat.id))
      .flatMap(cat => cat.rotas)
      .filter(rota => visibleRouteIds.has(rota.id));
  }, [visibleRouteCategories, visibleRouteIds]);

  // Toggle expansão de categoria de impérios
  const toggleImperioCategoryExpand = useCallback((categoryId: string) => {
    setExpandedImperioCategories(prev => {
      const next = new Set(prev);
      if (next.has(categoryId)) {
        next.delete(categoryId);
      } else {
        next.add(categoryId);
      }
      return next;
    });
  }, []);

  // Toggle visibilidade de categoria de impérios (também atualiza impérios individuais)
  // Usa o estado correto baseado na aba ativa (Mapa 1, 2 ou 3)
  const toggleImperioCategoryVisible = useCallback((categoryId: string) => {
    const setImperioIds = activeMapTab === 1 ? setVisibleImperioIds : 
                          activeMapTab === 2 ? setMap2VisibleImperioIds : 
                          setMap3VisibleImperioIds;
    
    setVisibleImperioCategories(prev => {
      const next = new Set(prev);
      const isCurrentlyVisible = next.has(categoryId);
      
      if (isCurrentlyVisible) {
        next.delete(categoryId);
        // Desmarcar todos os impérios da categoria
        const categoryImperios = imperiosBiblicosGeo.find(c => c.id === categoryId)?.imperios || [];
        setImperioIds(prevIds => {
          const newIds = new Set(prevIds);
          categoryImperios.forEach(i => newIds.delete(i.id));
          return newIds;
        });
      } else {
        next.add(categoryId);
        // Marcar todos os impérios da categoria
        const categoryImperios = imperiosBiblicosGeo.find(c => c.id === categoryId)?.imperios || [];
        setImperioIds(prevIds => {
          const newIds = new Set(prevIds);
          categoryImperios.forEach(i => newIds.add(i.id));
          return newIds;
        });
      }
      return next;
    });
  }, [activeMapTab]);

  // Toggle visibilidade de império individual
  // Usa o estado correto baseado na aba ativa (Mapa 1, 2 ou 3)
  const toggleImperioVisible = useCallback((imperioId: string) => {
    const setImperioIds = activeMapTab === 1 ? setVisibleImperioIds : 
                          activeMapTab === 2 ? setMap2VisibleImperioIds : 
                          setMap3VisibleImperioIds;
    
    setImperioIds(prev => {
      const next = new Set(prev);
      if (next.has(imperioId)) {
        next.delete(imperioId);
      } else {
        next.add(imperioId);
      }
      return next;
    });
  }, [activeMapTab]);

  // Selecionar império
  const handleImperioClick = useCallback((imperio: ImperioGeo) => {
    setSelectedImperio(imperio);
    setSelectedPlace(null);
    setSelectedRoute(null);
    setShowDetailsPanel(true);
    // Centralizar no centro do polígono
    if (imperio.coordenadas.length > 0) {
      const coords = imperio.coordenadas;
      const lngs = coords.map(c => c[0]);
      const lats = coords.map(c => c[1]);
      const centerLat = (Math.max(...lats) + Math.min(...lats)) / 2;
      const centerLng = (Math.max(...lngs) + Math.min(...lngs)) / 2;
      setMapCenter([centerLat, centerLng]);
      setMapZoom(5);
    }
  }, []);

  // Impérios visíveis baseado nas categorias, seleção individual E timeline
  const visibleImperios = useMemo(() => {
    let imperios = imperiosBiblicosGeo
      .filter(cat => visibleImperioCategories.has(cat.id))
      .flatMap(cat => cat.imperios)
      .filter(imperio => visibleImperioIds.has(imperio.id));
    
    // Filtrar por timeline se ativado
    if (useTimeline) {
      imperios = imperios.filter(imperio => 
        timelineYear >= imperio.anoInicio && timelineYear <= imperio.anoFim
      );
    }
    
    return imperios;
  }, [visibleImperioCategories, visibleImperioIds, useTimeline, timelineYear]);

  // Formatar ano para exibição
  const formatYear = (year: number): string => {
    if (year < 0) return `${Math.abs(year)} a.C.`;
    if (year === 0) return '1 a.C.';
    return `${year} d.C.`;
  };
  
  // Eventos visíveis baseado no timeline, seleção e busca
  const visibleEventos = useMemo(() => {
    let eventos = eventosHistoricos.filter(e => visibleEventoIds.has(e.id));
    
    // Filtrar por busca de eventos
    if (eventSearchTerm.trim()) {
      const term = eventSearchTerm.toLowerCase();
      eventos = eventos.filter(e => 
        e.nome.toLowerCase().includes(term) ||
        e.descricao.toLowerCase().includes(term) ||
        formatYear(e.ano).toLowerCase().includes(term)
      );
    }
    
    // Filtrar por timeline se ativado (mostrar eventos próximos ao ano atual)
    if (useTimeline) {
      eventos = eventos.filter(e => Math.abs(e.ano - timelineYear) <= 100);
    }
    
    return eventos;
  }, [visibleEventoIds, useTimeline, timelineYear, eventSearchTerm]);
  
  // Zonas de produção visíveis baseado nos tipos selecionados
  const visibleProductionZones = useMemo(() => {
    return productionZones.filter(zone => visibleProductionTypes.has(zone.type));
  }, [visibleProductionTypes]);

  // Marcadores de produção visíveis baseado nos tipos selecionados
  const visibleMarkers = useMemo(() => {
    return productionMarkers.filter(marker => visibleProductionTypesMarkers.has(marker.type));
  }, [visibleProductionTypesMarkers]);
  
  // Lista de eventos para o tour guiado (ordenados cronologicamente)
  const tourEventos = useMemo(() => {
    return [...eventosHistoricos].sort((a, b) => a.ano - b.ano);
  }, []);
  
  // Evento atual do tour
  const currentTourEvento = useMemo(() => {
    return tourEventos[tourCurrentIndex] || null;
  }, [tourEventos, tourCurrentIndex]);
  
  // Funções do tour guiado
  const startTour = useCallback(() => {
    setTourActive(true);
    setTourCurrentIndex(0);
    // Só inicia em modo automático se tourAutoMode estiver ativo
    setTourPlaying(tourAutoMode);
    // Centralizar no primeiro evento
    if (tourEventos.length > 0) {
      const evento = tourEventos[0];
      setMapCenter([evento.coordenadas[1], evento.coordenadas[0]]);
      setMapZoom(8);
      setSelectedEvento(evento);
    }
  }, [tourEventos, tourAutoMode]);
  
  const stopTour = useCallback(() => {
    setTourActive(false);
    setTourPlaying(false);
    setTourCurrentIndex(0);
    if (tourIntervalRef.current) {
      clearInterval(tourIntervalRef.current);
      tourIntervalRef.current = null;
    }
  }, []);
  
  const pauseTour = useCallback(() => {
    setTourPlaying(false);
    if (tourIntervalRef.current) {
      clearInterval(tourIntervalRef.current);
      tourIntervalRef.current = null;
    }
  }, []);
  
  const resumeTour = useCallback(() => {
    setTourPlaying(true);
  }, []);
  
  const nextTourEvent = useCallback(() => {
    if (tourCurrentIndex < tourEventos.length - 1) {
      const nextIndex = tourCurrentIndex + 1;
      setTourCurrentIndex(nextIndex);
      const evento = tourEventos[nextIndex];
      setMapCenter([evento.coordenadas[1], evento.coordenadas[0]]);
      setMapZoom(8);
      setSelectedEvento(evento);
    } else {
      // Fim do tour
      stopTour();
    }
  }, [tourCurrentIndex, tourEventos, stopTour]);
  
  const prevTourEvent = useCallback(() => {
    if (tourCurrentIndex > 0) {
      const prevIndex = tourCurrentIndex - 1;
      setTourCurrentIndex(prevIndex);
      const evento = tourEventos[prevIndex];
      setMapCenter([evento.coordenadas[1], evento.coordenadas[0]]);
      setMapZoom(8);
      setSelectedEvento(evento);
    }
  }, [tourCurrentIndex, tourEventos]);
  
  const goToTourEvent = useCallback((index: number) => {
    if (index >= 0 && index < tourEventos.length) {
      setTourCurrentIndex(index);
      const evento = tourEventos[index];
      setMapCenter([evento.coordenadas[1], evento.coordenadas[0]]);
      setMapZoom(8);
      setSelectedEvento(evento);
    }
  }, [tourEventos]);
  
  // Efeito para avançar automaticamente no tour
  useEffect(() => {
    if (tourActive && tourPlaying) {
      tourIntervalRef.current = setInterval(() => {
        nextTourEvent();
      }, tourSpeed);
    }
    return () => {
      if (tourIntervalRef.current) {
        clearInterval(tourIntervalRef.current);
        tourIntervalRef.current = null;
      }
    };
  }, [tourActive, tourPlaying, tourSpeed, nextTourEvent]);
  
  // Impérios para o modo de comparação (segundo período)
  const comparisonImperios = useMemo(() => {
    if (!comparisonMode) return [];
    
    return imperiosBiblicosGeo
      .filter(cat => visibleImperioCategories.has(cat.id))
      .flatMap(cat => cat.imperios)
      .filter(imperio => visibleImperioIds.has(imperio.id))
      .filter(imperio => comparisonYear >= imperio.anoInicio && comparisonYear <= imperio.anoFim);
  }, [comparisonMode, comparisonYear, visibleImperioCategories, visibleImperioIds]);
  
  // Efeito para atualizar opacidades dos impérios (animação suave)
  useEffect(() => {
    const allImperios = getTodosImperios();
    const newOpacities: Record<string, number> = {};
    
    allImperios.forEach(imperio => {
      const isVisible = visibleImperios.some(v => v.id === imperio.id);
      newOpacities[imperio.id] = isVisible ? 1 : 0;
    });
    
    setImperioOpacities(newOpacities);
  }, [visibleImperios]);
  
  // Função para iniciar/parar animação do timeline
  const toggleAnimation = useCallback(() => {
    if (isAnimating) {
      if (animationRef.current) {
        clearInterval(animationRef.current);
        animationRef.current = null;
      }
      setIsAnimating(false);
    } else {
      setIsAnimating(true);
      animationRef.current = setInterval(() => {
        setTimelineYear(prev => {
          const next = prev + 10;
          if (next > timelineRange.max) {
            clearInterval(animationRef.current!);
            animationRef.current = null;
            setIsAnimating(false);
            return timelineRange.max;
          }
          return next;
        });
      }, 1000 / (animationSpeed / 10));
    }
  }, [isAnimating, animationSpeed, timelineRange.max]);
  
  // Limpar animação ao desmontar
  useEffect(() => {
    return () => {
      if (animationRef.current) {
        clearInterval(animationRef.current);
      }
    };
  }, []);
  
  // Toggle visibilidade de evento
  const toggleEventoVisible = useCallback((eventoId: string) => {
    setVisibleEventoIds(prev => {
      const next = new Set(prev);
      if (next.has(eventoId)) {
        next.delete(eventoId);
      } else {
        next.add(eventoId);
      }
      return next;
    });
  }, []);
  
  // Toggle expansão de categoria de eventos
  const toggleEventoCategoryExpand = useCallback((categoryId: string) => {
    setExpandedEventoCategories(prev => {
      const next = new Set(prev);
      if (next.has(categoryId)) {
        next.delete(categoryId);
      } else {
        next.add(categoryId);
      }
      return next;
    });
  }, []);
  
  // Selecionar evento
  const handleEventoClick = useCallback((evento: EventoHistorico) => {
    setSelectedEvento(evento);
    setSelectedPlace(null);
    setSelectedRoute(null);
    setSelectedImperio(null);
    setSelectedProductionZone(null);
    setShowDetailsPanel(true);
    setMapCenter([evento.coordenadas[1], evento.coordenadas[0]]);
    setMapZoom(8);
  }, []);
  
  // Toggle visibilidade de tipo de produção
  const toggleProductionTypeVisible = useCallback((type: ProductionType) => {
    setVisibleProductionTypes(prev => {
      const next = new Set(prev);
      if (next.has(type)) {
        next.delete(type);
      } else {
        next.add(type);
      }
      return next;
    });
  }, []);
  
  // Toggle expansão de tipo de produção
  const toggleProductionTypeExpand = useCallback((type: ProductionType) => {
    setExpandedProductionTypes(prev => {
      const next = new Set(prev);
      if (next.has(type)) {
        next.delete(type);
      } else {
        next.add(type);
      }
      return next;
    });
  }, []);
  
  // Selecionar zona de produção
  const handleProductionZoneClick = useCallback((zone: ProductionZone) => {
    setSelectedProductionZone(zone);
    setSelectedPlace(null);
    setSelectedRoute(null);
    setSelectedImperio(null);
    setSelectedEvento(null);
    setShowDetailsPanel(true);
    // Centralizar no centro do polígono
    if (zone.coordinates.length > 0) {
      const lngs = zone.coordinates.map(c => c[0]);
      const lats = zone.coordinates.map(c => c[1]);
      const centerLat = (Math.max(...lats) + Math.min(...lats)) / 2;
      const centerLng = (Math.max(...lngs) + Math.min(...lngs)) / 2;
      setMapCenter([centerLat, centerLng]);
      setMapZoom(8);
    }
  }, []);
  
  // Selecionar/desselecionar todos os tipos de produção
  const selectAllProductionTypes = useCallback(() => {
    setVisibleProductionTypes(new Set(productionTypes.map(t => t.id)));
  }, []);
  
  const clearAllProductionTypes = useCallback(() => {
    setVisibleProductionTypes(new Set());
  }, []);

  // Funções para marcadores de produção (nova abordagem)
  const toggleProductionTypeMarkerVisible = useCallback((type: ProductionTypeMarker) => {
    setVisibleProductionTypesMarkers(prev => {
      const next = new Set(prev);
      if (next.has(type)) {
        next.delete(type);
      } else {
        next.add(type);
      }
      return next;
    });
  }, []);

  const selectAllProductionTypeMarkers = useCallback(() => {
    setVisibleProductionTypesMarkers(new Set(productionTypesMarkers.map(t => t.id)));
  }, []);

  const clearAllProductionTypeMarkers = useCallback(() => {
    setVisibleProductionTypesMarkers(new Set());
    setSelectedProductionRegion(null);
  }, []);

  const handleProductionMarkerClick = useCallback((marker: ProductionMarker) => {
    const region = getRegionById(marker.regionId);
    if (region) {
      setSelectedProductionRegion(region);
      setShowDetailsPanel(true);
      // Centralizar no marcador
      setMapCenter(marker.coordinates);
      setMapZoom(9);
    }
  }, []);
  
  // Funções para rotas comerciais
  const toggleTradeRouteVisible = useCallback((routeId: string) => {
    setVisibleTradeRoutes(prev => {
      const next = new Set(prev);
      if (next.has(routeId)) {
        next.delete(routeId);
      } else {
        next.add(routeId);
      }
      return next;
    });
  }, []);

  const selectAllTradeRoutes = useCallback(() => {
    setVisibleTradeRoutes(new Set(tradeRoutes.map(r => r.id)));
  }, []);

  const clearAllTradeRoutes = useCallback(() => {
    setVisibleTradeRoutes(new Set());
    setSelectedTradeRoute(null);
  }, []);

  const handleTradeRouteClick = useCallback((route: TradeRoute) => {
    setSelectedTradeRoute(route);
    setShowDetailsPanel(true);
    // Centralizar na rota (ponto médio)
    const midIndex = Math.floor(route.coordinates.length / 2);
    setMapCenter(route.coordinates[midIndex]);
    setMapZoom(7);
  }, []);
  
  // Ícones para tipos de produção
  const productionIcons: Record<ProductionType, React.ElementType> = {
    cedro: TreePine,
    cereais: Wheat,
    gado: Beef,
    vinhas: Grape,
    frutos: Apple,
    sal: Sparkles,
    purpura: Droplet,
  };
  
  // Ícones para tipos de eventos
  const eventoIcons: Record<string, React.ElementType> = {
    batalha: Swords,
    conquista: Flag,
    tratado: ScrollText,
    exilio: Users,
    migracao: Footprints,
    construcao: Building2,
    destruicao: Flame,
    religioso: BookOpen,
  };

  // Estilo de mapa ativo
  const currentMapStyle = mapStyles.find(s => s.id === activeMapStyle) || mapStyles[0];

  return (
    <div className="h-full w-full relative flex">
      {/* Painel de Camadas (Esquerda) - Redimensionável */}
      <div 
        className={cn(
          "absolute left-0 top-0 h-full z-[1000]",
          !isResizing && "transition-all duration-300"
        )}
        style={{ width: showLayersPanel ? `${panelWidth}px` : '0px' }}
      >
        {showLayersPanel && (
          <div className="h-full bg-card border-r border-border flex flex-col shadow-lg relative">
            {/* Header do painel */}
            <div className="p-3 border-b border-border bg-blue-600 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Layers className="w-5 h-5" />
                  <h2 className="font-bold">Camadas</h2>
                </div>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setMapComparisonMode(!mapComparisonMode)}
                    className={cn(
                      "text-white hover:bg-white/20 h-8 w-8",
                      mapComparisonMode && "bg-white/30"
                    )}
                    title={mapComparisonMode ? "Desativar modo comparação" : "Ativar modo comparação (até 3 mapas)"}
                  >
                    <SplitSquareHorizontal className="w-5 h-5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setShowLayersPanel(false)}
                    className="text-white hover:bg-white/20 h-8 w-8"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </Button>
                </div>
              </div>
              {/* Contador de lugares, impérios e rotas visíveis */}
              <div className="mt-2 text-xs text-white/80">
                <span className="font-semibold text-white">{visiblePlaces.length}</span> lugares • <span className="font-semibold text-white">{visibleImperios.length}</span> impérios • <span className="font-semibold text-white">{visibleRoutes.length}</span> rotas
              </div>
            </div>
            
            {/* Abas para Mapa 1, 2, 3 (só aparecem no modo comparação) */}
            {mapComparisonMode && (
              <div className="flex border-b border-border bg-muted/50">
                <button
                  className={cn(
                    "flex-1 py-2 px-3 text-sm font-medium transition-colors",
                    activeMapTab === 1 ? "bg-blue-500 text-white" : "hover:bg-accent text-muted-foreground"
                  )}
                  onClick={() => setActiveMapTab(1)}
                >
                  Mapa 1
                </button>
                <button
                  className={cn(
                    "flex-1 py-2 px-3 text-sm font-medium transition-colors border-l border-border",
                    activeMapTab === 2 ? "bg-blue-500 text-white" : "hover:bg-accent text-muted-foreground"
                  )}
                  onClick={() => setActiveMapTab(2)}
                >
                  Mapa 2
                </button>
                {numComparisonPanels === 3 && (
                  <button
                    className={cn(
                      "flex-1 py-2 px-3 text-sm font-medium transition-colors border-l border-border",
                      activeMapTab === 3 ? "bg-blue-500 text-white" : "hover:bg-accent text-muted-foreground"
                    )}
                    onClick={() => setActiveMapTab(3)}
                  >
                    Mapa 3
                  </button>
                )}
              </div>
            )}

            {/* Busca */}
            <div className="p-3 border-b border-border">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Buscar lugar bíblico..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 h-9"
                />
                {searchTerm && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7"
                    onClick={() => setSearchTerm('')}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                )}
              </div>
              
              {/* Resultados da busca */}
              {searchResults.length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-1 mx-3 bg-card border border-border rounded-md shadow-lg z-50 max-h-64 overflow-auto">
                  {searchResults.map(place => {
                    const Icon = categoryIcons[place.category] || MapPin;
                    return (
                      <div
                        key={place.id}
                        className="flex items-center gap-2 p-2 hover:bg-accent cursor-pointer"
                        onClick={() => handleSearchSelect(place)}
                      >
                        <Icon className="w-4 h-4" style={{ color: categoryColors[place.category] }} />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium truncate">{place.name}</div>
                          <div className="text-xs text-muted-foreground capitalize">{place.types[0]}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Árvore de Categorias - com rolagem */}
            <ScrollArea className="flex-1 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 220px)' }}>
              <div className="p-2">
                {/* Seção de Lugares */}
                <div className="mb-4">
                  <div 
                    className="flex items-center justify-between text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 mb-2 cursor-pointer hover:text-foreground"
                    onClick={() => setShowPlacesSection(!showPlacesSection)}
                  >
                    <span>Lugares Bíblicos</span>
                    <ChevronDown className={cn("w-4 h-4 transition-transform", !showPlacesSection && "-rotate-90")} />
                  </div>
                  {showPlacesSection && placeCategories.map(category => (
                    <CategoryTreeItem
                      key={category.id}
                      category={category}
                      isExpanded={expandedCategories.has(category.id)}
                      isVisible={visibleCategories.has(category.id)}
                      onToggleExpand={() => toggleCategoryExpand(category.id)}
                      onToggleVisible={() => toggleCategoryVisible(category.id)}
                      selectedPlaceId={selectedPlace?.id || null}
                      onPlaceClick={handlePlaceClick}
                      visiblePlaceIds={visiblePlaceIds}
                      onTogglePlaceVisible={togglePlaceVisible}
                    />
                  ))}
                </div>

                {/* Seção de Impérios */}
                <div className="border-t border-border pt-4">
                  <div 
                    className="flex items-center justify-between text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 mb-2 cursor-pointer hover:text-foreground"
                    onClick={() => setShowImperiosSection(!showImperiosSection)}
                  >
                    <span>Impérios Bíblicos</span>
                    <ChevronDown className={cn("w-4 h-4 transition-transform", !showImperiosSection && "-rotate-90")} />
                  </div>
                  
                  {/* Timeline de Impérios */}
                  {showImperiosSection && (
                    <div className="px-2 mb-3">
                      <div className="flex items-center justify-between mb-2">
                        <label className="flex items-center gap-2 text-sm">
                          <Checkbox
                            checked={useTimeline}
                            onCheckedChange={(checked) => setUseTimeline(checked === true)}
                            className="h-4 w-4"
                          />
                          <span>Filtrar por período</span>
                        </label>
                        {useTimeline && (
                          <span className="text-sm font-semibold text-blue-600">
                            {formatYear(timelineYear)}
                          </span>
                        )}
                      </div>
                      {useTimeline && (
                        <div className="space-y-2">
                          {/* Slider principal */}
                          <div className="relative">
                            <Slider
                              value={[timelineYear]}
                              onValueChange={(value) => setTimelineYear(value[0])}
                              min={timelineRange.min}
                              max={timelineRange.max}
                              step={10}
                              className="w-full"
                              disabled={isAnimating}
                            />
                          </div>
                          <div className="flex justify-between text-xs text-muted-foreground">
                            <span>{formatYear(timelineRange.min)}</span>
                            <span>{formatYear(timelineRange.max)}</span>
                          </div>
                          
                          {/* Controles de animação */}
                          <div className="flex items-center justify-between gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={toggleAnimation}
                              className="flex items-center gap-1 h-7 text-xs"
                            >
                              {isAnimating ? (
                                <><Pause className="w-3 h-3" /> Pausar</>
                              ) : (
                                <><Play className="w-3 h-3" /> Animar</>
                              )}
                            </Button>
                            <Button
                              variant={comparisonMode ? "default" : "outline"}
                              size="sm"
                              onClick={() => setComparisonMode(!comparisonMode)}
                              className="flex items-center gap-1 h-7 text-xs"
                            >
                              <SplitSquareHorizontal className="w-3 h-3" />
                              Comparar
                            </Button>
                          </div>
                          
                          {/* Segundo slider para modo de comparação */}
                          {comparisonMode && (
                            <div className="mt-2 p-2 bg-muted/50 rounded-lg space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-xs text-muted-foreground">Período de comparação:</span>
                                <span className="text-xs font-semibold text-purple-600">
                                  {formatYear(comparisonYear)}
                                </span>
                              </div>
                              <Slider
                                value={[comparisonYear]}
                                onValueChange={(value) => setComparisonYear(value[0])}
                                min={timelineRange.min}
                                max={timelineRange.max}
                                step={10}
                                className="w-full"
                              />
                              <div className="text-xs text-muted-foreground text-center">
                                {comparisonImperios.length} império(s) no período de comparação
                              </div>
                            </div>
                          )}
                          
                          <div className="text-xs text-muted-foreground text-center">
                            {visibleImperios.length} império(s) neste período
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                  
                  {showImperiosSection && imperiosBiblicosGeo.map(categoria => {
                    const visibleImperiosInCategory = categoria.imperios.filter(i => visibleImperioIds.has(i.id)).length;
                    const allImperiosVisible = visibleImperiosInCategory === categoria.imperios.length;
                    const someImperiosVisible = visibleImperiosInCategory > 0 && visibleImperiosInCategory < categoria.imperios.length;
                    
                    return (
                      <div key={categoria.id} className="select-none">
                        {/* Cabeçalho da categoria de impérios */}
                        <div
                          className={cn(
                            "flex items-center gap-2 px-2 py-1.5 rounded-md cursor-pointer transition-colors",
                            "hover:bg-accent"
                          )}
                        >
                          <Checkbox
                            checked={allImperiosVisible}
                            className={cn(
                              "h-4 w-4",
                              someImperiosVisible && "data-[state=unchecked]:bg-blue-200 data-[state=unchecked]:border-blue-400"
                            )}
                            onCheckedChange={() => toggleImperioCategoryVisible(categoria.id)}
                          />
                          <div
                            className="flex items-center gap-2 flex-1"
                            onClick={() => toggleImperioCategoryExpand(categoria.id)}
                          >
                            <ChevronDown className={cn(
                              "w-4 h-4 transition-transform text-muted-foreground",
                              !expandedImperioCategories.has(categoria.id) && "-rotate-90"
                            )} />
                            <div 
                              className="w-3 h-3 rounded-sm flex-shrink-0" 
                              style={{ backgroundColor: categoria.cor, opacity: 0.5 }}
                            />
                            <span className="text-sm font-medium">{categoria.nome}</span>
                            <span className="text-xs text-muted-foreground ml-auto">
                              {visibleImperiosInCategory}/{categoria.imperios.length}
                            </span>
                          </div>
                        </div>
                        
                        {/* Lista de impérios */}
                        {expandedImperioCategories.has(categoria.id) && (
                          <div className="ml-6 pl-2 border-l border-border">
                            {categoria.imperios.map(imperio => {
                              const isVisible = visibleImperioIds.has(imperio.id);
                              const isSelected = selectedImperio?.id === imperio.id;
                              
                              return (
                                <div
                                  key={imperio.id}
                                  className={cn(
                                    "flex items-center gap-2 px-2 py-1 rounded-md text-sm transition-colors",
                                    isSelected ? "bg-blue-100 dark:bg-blue-900/30" : "hover:bg-accent",
                                    !isVisible && "opacity-50 line-through"
                                  )}
                                  onClick={() => toggleImperioVisible(imperio.id)}
                                >
                                  <div 
                                    className="w-3 h-3 rounded-sm flex-shrink-0 cursor-pointer"
                                    style={{ backgroundColor: imperio.cor, opacity: 0.7 }}
                                    onClick={(e) => { e.stopPropagation(); handleImperioClick(imperio); }}
                                  />
                                  <span 
                                    className="truncate cursor-pointer flex-1"
                                    onClick={(e) => { e.stopPropagation(); handleImperioClick(imperio); }}
                                  >
                                    {imperio.nome}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Seção de Rotas */}
                <div className="border-t border-border pt-4">
                  <div 
                    className="flex items-center justify-between text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 mb-2 cursor-pointer hover:text-foreground"
                    onClick={() => setShowRoutesSection(!showRoutesSection)}
                  >
                    <span>Rotas Bíblicas</span>
                    <ChevronDown className={cn("w-4 h-4 transition-transform", !showRoutesSection && "-rotate-90")} />
                  </div>
                  {showRoutesSection && rotasBiblicas.map(categoria => {
                    const visibleRoutesInCategory = categoria.rotas.filter(r => visibleRouteIds.has(r.id)).length;
                    const allRoutesVisible = visibleRoutesInCategory === categoria.rotas.length;
                    const someRoutesVisible = visibleRoutesInCategory > 0 && visibleRoutesInCategory < categoria.rotas.length;
                    
                    return (
                      <div key={categoria.id} className="select-none">
                        {/* Cabeçalho da categoria de rotas */}
                        <div 
                          className="flex items-center gap-2 py-2 px-2 hover:bg-accent/50 rounded cursor-pointer"
                          onClick={() => toggleRouteCategoryExpand(categoria.id)}
                        >
                          <ChevronDown className={cn(
                            "w-4 h-4 text-muted-foreground transition-transform",
                            !expandedRouteCategories.has(categoria.id) && "-rotate-90"
                          )} />
                          <Checkbox 
                            checked={allRoutesVisible}
                            className={cn(
                              "data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500",
                              someRoutesVisible && "data-[state=unchecked]:bg-blue-200 data-[state=unchecked]:border-blue-300"
                            )}
                            onCheckedChange={() => toggleRouteCategoryVisible(categoria.id)}
                            onClick={(e) => e.stopPropagation()}
                          />
                          <Route className="w-4 h-4" style={{ color: categoria.cor }} />
                          <span className="flex-1 text-sm font-medium">{categoria.nome}</span>
                          <span className="text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
                            {visibleRoutesInCategory}/{categoria.rotas.length}
                          </span>
                        </div>
                        
                        {/* Lista de rotas com checkbox individual */}
                        {expandedRouteCategories.has(categoria.id) && (
                          <div className="ml-6 border-l border-border pl-2">
                            {categoria.rotas.map(rota => (
                              <div 
                                key={rota.id}
                                className={cn(
                                  "flex items-center gap-2 py-1 px-2 text-sm rounded hover:bg-accent/50",
                                  selectedRoute?.id === rota.id && "bg-blue-500/10 text-blue-600"
                                )}
                              >
                                <Checkbox 
                                  checked={visibleRouteIds.has(rota.id)}
                                  onCheckedChange={() => toggleRouteVisible(rota.id)}
                                  className="h-3.5 w-3.5 data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500"
                                />
                                <div 
                                  className="w-4 h-0.5 flex-shrink-0 rounded cursor-pointer"
                                  style={{ backgroundColor: rota.cor }}
                                  onClick={() => handleRouteClick(rota)}
                                />
                                <span 
                                  className="truncate cursor-pointer flex-1"
                                  onClick={() => handleRouteClick(rota)}
                                >
                                  {rota.nome}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Seção de Produção Agropecuária - Nova abordagem com ícones */}
                <div className="border-t border-border pt-4">
                  <div 
                    className="flex items-center justify-between text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 mb-2 cursor-pointer hover:text-foreground"
                    onClick={() => setShowAgropecuariaSection(!showAgropecuariaSection)}
                  >
                    <span>Produção Agropecuária</span>
                    <ChevronDown className={cn("w-4 h-4 transition-transform", !showAgropecuariaSection && "-rotate-90")} />
                  </div>
                  
                  {showAgropecuariaSection && (
                    <div className="space-y-1">
                      {/* Botões Selecionar/Limpar Todos */}
                      <div className="flex gap-2 px-2 mb-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-6 text-xs flex-1"
                          onClick={selectAllProductionTypeMarkers}
                        >
                          Selecionar Todas
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-6 text-xs flex-1"
                          onClick={clearAllProductionTypeMarkers}
                        >
                          Limpar Seleção
                        </Button>
                      </div>
                      
                      {/* Lista de tipos de produção com ícones estilizados */}
                      {productionTypesMarkers.map(prodType => {
                        const markersOfType = productionMarkers.filter(m => m.type === prodType.id);
                        const regionsOfType = productionRegions.filter(r => r.type === prodType.id);
                        const isVisible = visibleProductionTypesMarkers.has(prodType.id);
                        
                        return (
                          <div key={prodType.id} className="select-none">
                            {/* Cabeçalho do tipo de produção */}
                            <div 
                              className="flex items-center gap-2 py-2 px-2 hover:bg-accent/50 rounded cursor-pointer"
                              onClick={() => toggleProductionTypeMarkerVisible(prodType.id)}
                            >
                              <Checkbox 
                                checked={isVisible}
                                className="data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500"
                                onCheckedChange={() => toggleProductionTypeMarkerVisible(prodType.id)}
                                onClick={(e) => e.stopPropagation()}
                              />
                              <ProductionLegendIcon type={prodType.id} size={20} />
                              <span className="flex-1 text-sm font-medium">{prodType.name}</span>
                              <span className="text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
                                {regionsOfType.length}
                              </span>
                            </div>
                            
                            {/* Lista de regiões quando visível */}
                            {isVisible && (
                              <div className="ml-6 border-l border-border pl-2">
                                {regionsOfType.map(region => (
                                  <div 
                                    key={region.id}
                                    className={cn(
                                      "flex items-center gap-2 py-1 px-2 text-sm rounded hover:bg-accent/50 cursor-pointer",
                                      selectedProductionRegion?.id === region.id && "bg-blue-500/10 text-blue-600"
                                    )}
                                    onClick={() => {
                                      setSelectedProductionRegion(region);
                                      setShowDetailsPanel(true);
                                      // Centralizar no primeiro marcador da região
                                      const firstMarker = productionMarkers.find(m => m.regionId === region.id);
                                      if (firstMarker) {
                                        setMapCenter(firstMarker.coordinates);
                                        setMapZoom(9);
                                      }
                                    }}
                                  >
                                    <ProductionLegendIcon type={prodType.id} size={16} />
                                    <span className="truncate flex-1">{region.name}</span>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Seção de Rotas Comerciais */}
                <div className="border-t border-border pt-4">
                  <div 
                    className="flex items-center justify-between text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 mb-2 cursor-pointer hover:text-foreground"
                    onClick={() => setExpandedTradeRoutes(!expandedTradeRoutes)}
                  >
                    <span>Rotas Comerciais</span>
                    <ChevronDown className={cn("w-4 h-4 transition-transform", !expandedTradeRoutes && "-rotate-90")} />
                  </div>
                  
                  {expandedTradeRoutes && (
                    <div className="space-y-1">
                      {/* Botões de seleção */}
                      <div className="flex gap-1 px-2 mb-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-xs h-7 flex-1"
                          onClick={selectAllTradeRoutes}
                        >
                          Todas
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-xs h-7 flex-1"
                          onClick={clearAllTradeRoutes}
                        >
                          Limpar
                        </Button>
                      </div>
                      
                      {/* Lista de rotas */}
                      {tradeRoutes.map(route => {
                        const isVisible = visibleTradeRoutes.has(route.id);
                        return (
                          <div key={route.id} className="select-none">
                            <div 
                              className="flex items-center gap-2 py-2 px-2 hover:bg-accent/50 rounded cursor-pointer"
                              onClick={() => toggleTradeRouteVisible(route.id)}
                            >
                              <Checkbox 
                                checked={isVisible}
                                className="data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500"
                                onCheckedChange={() => toggleTradeRouteVisible(route.id)}
                                onClick={(e) => e.stopPropagation()}
                              />
                              <div 
                                className="w-5 h-1 rounded"
                                style={{ 
                                  backgroundColor: route.color,
                                  borderStyle: route.dashArray ? 'dashed' : 'solid',
                                  borderWidth: route.dashArray ? '1px' : '0',
                                  borderColor: route.color
                                }}
                              />
                              <span className="flex-1 text-sm font-medium truncate">{route.name}</span>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-6 w-6 p-0"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleTradeRouteClick(route);
                                }}
                              >
                                <Info className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Seção de Eventos Históricos */}
                <div className="border-t border-border pt-4">
                  <div 
                    className="flex items-center justify-between text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 mb-2 cursor-pointer hover:text-foreground"
                    onClick={() => setShowEventosSection(!showEventosSection)}
                  >
                    <span>Eventos Históricos</span>
                    <ChevronDown className={cn("w-4 h-4 transition-transform", !showEventosSection && "-rotate-90")} />
                  </div>
                  

                  
                  {showEventosSection && categoriasEventos.map(categoria => {
                    const eventosNaCategoria = categoria.eventos;
                    const visibleCount = eventosNaCategoria.filter(e => visibleEventoIds.has(e.id)).length;
                    
                    return (
                      <div key={categoria.id} className="select-none">
                        <div 
                          className="flex items-center gap-2 py-2 px-2 hover:bg-accent/50 rounded cursor-pointer"
                          onClick={() => toggleEventoCategoryExpand(categoria.id)}
                        >
                          <ChevronDown className={cn(
                            "w-4 h-4 text-muted-foreground transition-transform",
                            !expandedEventoCategories.has(categoria.id) && "-rotate-90"
                          )} />
                          <Calendar className="w-4 h-4" style={{ color: categoria.cor }} />
                          <span className="flex-1 text-sm font-medium">{categoria.nome}</span>
                          <span className="text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
                            {visibleCount}/{eventosNaCategoria.length}
                          </span>
                        </div>
                        
                        {expandedEventoCategories.has(categoria.id) && (
                          <div className="ml-6 border-l border-border pl-2">
                            {eventosNaCategoria.map(evento => {
                              const EventoIcon = eventoIcons[evento.tipo] || Calendar;
                              const isVisible = visibleEventoIds.has(evento.id);
                              
                              return (
                                <div 
                                  key={evento.id}
                                  className={cn(
                                    "flex items-center gap-2 py-1 px-2 text-sm rounded hover:bg-accent/50 cursor-pointer",
                                    selectedEvento?.id === evento.id && "bg-blue-500/10 text-blue-600",
                                    !isVisible && "opacity-50"
                                  )}
                                  onClick={() => handleEventoClick(evento)}
                                >
                                  <Checkbox 
                                    checked={isVisible}
                                    onCheckedChange={() => toggleEventoVisible(evento.id)}
                                    onClick={(e) => e.stopPropagation()}
                                    className="h-3.5 w-3.5"
                                  />
                                  <EventoIcon 
                                    className="w-3.5 h-3.5 flex-shrink-0" 
                                    style={{ color: evento.cor }}
                                  />
                                  <span className="truncate flex-1">{evento.nome}</span>
                                  <span className="text-xs text-muted-foreground">
                                    {formatYear(evento.ano)}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </ScrollArea>

            {/* Seção de Tour Guiado - Autônoma */}
            <div className="p-3 border-t border-border bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Play className="w-4 h-4 text-blue-600" />
                  <span className="text-xs font-semibold uppercase tracking-wider">Tour Guiado</span>
                </div>
              </div>
              
              {!tourActive ? (
                <div className="space-y-2">
                  {/* Dropdown de tipos de tour */}
                  <div className="relative">
                    <select
                      value={selectedTourType}
                      onChange={(e) => setSelectedTourType(e.target.value)}
                      className="w-full text-xs bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md px-2 py-1.5 pr-8 appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      {tourTypes.map((tour) => (
                        <option key={tour.id} value={tour.id} disabled={tour.emBreve}>
                          {tour.nome} {tour.emBreve ? '(Em breve)' : ''}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400 pointer-events-none" />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {tourTypes.find(t => t.id === selectedTourType)?.descricao || 'Explore eventos históricos bíblicos em uma jornada guiada pelo mapa.'}
                  </p>
                  <div className="flex items-center gap-2 mb-2">
                    <Checkbox
                      id="tourAutoMode"
                      checked={tourAutoMode}
                      onCheckedChange={(checked) => setTourAutoMode(checked === true)}
                      className="h-4 w-4"
                    />
                    <label htmlFor="tourAutoMode" className="text-xs text-muted-foreground cursor-pointer">
                      Modo automático (avança sozinho)
                    </label>
                  </div>
                  <Button
                    variant="default"
                    size="sm"
                    className="w-full gap-2 h-8 bg-blue-600 hover:bg-blue-700"
                    onClick={startTour}
                  >
                    <Play className="w-4 h-4" />
                    Iniciar Tour
                  </Button>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium">
                      {tourCurrentIndex + 1} de {eventosHistoricos.length}
                    </span>
                    <span className="text-muted-foreground">
                      {eventosHistoricos[tourCurrentIndex]?.nome}
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-1.5">
                    <div 
                      className="bg-blue-600 h-1.5 rounded-full transition-all"
                      style={{ width: `${((tourCurrentIndex + 1) / eventosHistoricos.length) * 100}%` }}
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-7 w-7"
                      onClick={prevTourEvent}
                      disabled={tourCurrentIndex === 0}
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </Button>
                    {tourAutoMode && (
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => setTourPlaying(!tourPlaying)}
                      >
                        {tourPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-7 w-7"
                      onClick={nextTourEvent}
                      disabled={tourCurrentIndex === eventosHistoricos.length - 1}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                    <div className="flex-1" />
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 text-xs text-red-600 hover:text-red-700 hover:bg-red-50"
                      onClick={stopTour}
                    >
                      <X className="w-3 h-3 mr-1" />
                      Encerrar
                    </Button>
                  </div>
                  {tourAutoMode && (
                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-muted-foreground">Velocidade:</span>
                      <select
                        value={tourSpeed}
                        onChange={(e) => setTourSpeed(Number(e.target.value))}
                        className="text-xs bg-background border border-border rounded px-2 py-1"
                      >
                        <option value={3000}>Rápido (3s)</option>
                        <option value={5000}>Normal (5s)</option>
                        <option value={8000}>Lento (8s)</option>
                      </select>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Legenda de Certeza */}
            <div className="p-3 border-t border-border bg-muted/50">
              <div className="text-xs font-medium mb-2">Nível de Certeza</div>
              <div className="flex gap-4 text-xs">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: certaintyColors.high }} />
                  <span>Alta</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: certaintyColors.medium }} />
                  <span>Média</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: certaintyColors.low }} />
                  <span>Baixa</span>
                </div>
              </div>
            </div>
            
            {/* Handle de Redimensionamento */}
            <div
              className="absolute right-0 top-0 w-1 h-full cursor-ew-resize bg-transparent hover:bg-blue-500/50 transition-colors z-10"
              onMouseDown={startResizing}
              title="Arraste para redimensionar"
            />
          </div>
        )}
        
        {/* Botão para abrir painel */}
        {!showLayersPanel && (
          <Button
            variant="secondary"
            size="icon"
            onClick={() => setShowLayersPanel(true)}
            className="absolute left-2 top-2 z-[1000] shadow-lg"
          >
            <ChevronRight className="w-5 h-5" />
          </Button>
        )}
      </div>

      {/* Painel de controle do modo de comparação - Flutuante e arrastável */}
      {mapComparisonMode && (
        <div 
          className="absolute z-[1001] bg-card border border-border rounded-lg shadow-lg p-3 cursor-move"
          style={{ 
            left: `${floatingComparisonPanelPos.x}%`, 
            top: `${floatingComparisonPanelPos.y}%`,
            transform: 'translate(-50%, 0)'
          }}
          onMouseDown={(e) => {
            // Só inicia arraste se clicar no header (não nos botões)
            if ((e.target as HTMLElement).closest('button')) return;
            e.preventDefault();
            setIsDraggingFloating('comparisonPanel');
          }}
        >
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Move className="w-4 h-4 text-muted-foreground" />
              <SplitSquareHorizontal className="w-5 h-5 text-blue-600" />
              <span className="font-semibold text-sm">Modo Comparação</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Painéis:</span>
              <Button
                variant={numComparisonPanels === 2 ? "default" : "outline"}
                size="sm"
                onClick={() => {
                  setNumComparisonPanels(2);
                  setMapWidths([50, 50, 0]);
                }}
                className="h-7 px-3"
              >
                2
              </Button>
              <Button
                variant={numComparisonPanels === 3 ? "default" : "outline"}
                size="sm"
                onClick={() => {
                  setNumComparisonPanels(3);
                  setMapWidths([33.33, 33.33, 33.34]);
                }}
                className="h-7 px-3"
              >
                3
              </Button>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMapComparisonMode(false)}
              className="h-7 px-2"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Mapa */}
      <div className={cn(
        "flex-1 h-full transition-all duration-300 relative",
        showLayersPanel && "ml-80",
        showDetailsPanel && "mr-96"
      )}>
        {/* Botão Flutuante "Comparar Mapas" - só aparece quando não está no modo comparação */}
        {!mapComparisonMode && (
          <div 
            className="absolute z-[1000] cursor-move"
            style={{ 
              left: `${floatingComparePos.x}%`, 
              top: `${floatingComparePos.y}%`,
              transform: 'translate(-50%, -50%)'
            }}
            onMouseDown={(e) => {
              e.preventDefault();
              const rect = e.currentTarget.getBoundingClientRect();
              setDragOffset({ x: e.clientX - rect.left - rect.width/2, y: e.clientY - rect.top - rect.height/2 });
              setIsDraggingFloating('compare');
            }}
          >
            <div className="bg-card/95 backdrop-blur-sm rounded-lg shadow-lg border border-border p-3 hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-2 mb-2">
                <Move className="w-3 h-3 text-muted-foreground" />
                <SplitSquareHorizontal className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium">Comparar Mapas</span>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 h-8 text-xs"
                  onClick={(e) => {
                    e.stopPropagation();
                    setNumComparisonPanels(2);
                    setMapComparisonMode(true);
                    setMapWidths([50, 50, 0]);
                  }}
                >
                  2 Telas
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 h-8 text-xs"
                  onClick={(e) => {
                    e.stopPropagation();
                    setNumComparisonPanels(3);
                    setMapComparisonMode(true);
                    setMapWidths([33.33, 33.33, 33.34]);
                  }}
                >
                  3 Telas
                </Button>
              </div>
            </div>
          </div>
        )}
        
        {/* Container de mapas para comparação */}
        <div className={cn(
          "h-full w-full",
          mapComparisonMode && "flex map-comparison-container"
        )}>

        {/* Mapa Principal (ou primeiro mapa no modo comparação) */}
        <div 
          className="h-full transition-all duration-300 relative"
          style={{ width: mapComparisonMode ? `${mapWidths[0]}%` : '100%' }}
        >
          {/* Label do Mapa 1 (só no modo comparação) */}
          {mapComparisonMode && (
            <div className="absolute top-2 left-2 z-[1000] bg-orange-500 text-white px-2 py-1 rounded text-xs font-medium shadow">
              Mapa 1
            </div>
          )}
        <MapContainer
          center={mapCenter}
          zoom={mapZoom}
          className="h-full w-full"
          zoomControl={false}
          ref={mapRef}
        >
          <MapController center={mapCenter} zoom={mapZoom} />
          
          {/* Tile Layer */}
          <TileLayer
            url={currentMapStyle.url}
            attribution={currentMapStyle.attribution}
          />
          
          {/* Grade do Mapa (Linhas de Latitude e Longitude) */}
          {showMapGrid && (
            <>
              {/* Linhas de Latitude (horizontais) */}
              {Array.from({ length: 19 }, (_, i) => i * 10 - 90).map(lat => (
                <Polyline
                  key={`lat-${lat}`}
                  positions={[[-180, lat], [180, lat]].map(([lng, lt]) => [lt, lng] as [number, number])}
                  pathOptions={{
                    color: '#666666',
                    weight: lat === 0 ? 1.5 : 0.5,
                    opacity: 0.4,
                    dashArray: lat === 0 ? undefined : '5, 5',
                  }}
                />
              ))}
              {/* Linhas de Longitude (verticais) */}
              {Array.from({ length: 37 }, (_, i) => i * 10 - 180).map(lng => (
                <Polyline
                  key={`lng-${lng}`}
                  positions={[[-90, lng], [90, lng]].map(([lt, ln]) => [lt, ln] as [number, number])}
                  pathOptions={{
                    color: '#666666',
                    weight: lng === 0 ? 1.5 : 0.5,
                    opacity: 0.4,
                    dashArray: lng === 0 ? undefined : '5, 5',
                  }}
                />
              ))}
            </>
          )}
          
          {/* Rotas Comerciais (Polylines) */}
          {tradeRoutes.filter(route => visibleTradeRoutes.has(route.id)).map(route => (
            <Polyline
              key={route.id}
              positions={route.coordinates}
              pathOptions={{
                color: route.color,
                weight: 4,
                opacity: 0.8,
                dashArray: route.dashArray,
              }}
              eventHandlers={{
                click: () => handleTradeRouteClick(route),
              }}
            >
              <Popup>
                <div className="min-w-[200px]">
                  <div className="flex items-center gap-2 mb-1">
                    <div 
                      className="w-6 h-1 rounded"
                      style={{ backgroundColor: route.color }}
                    />
                    <span className="text-xs font-semibold uppercase" style={{ color: route.color }}>
                      Rota Comercial
                    </span>
                  </div>
                  <h3 className="font-bold text-lg">{route.name}</h3>
                  {route.nameHebrew && (
                    <p className="text-sm text-muted-foreground font-serif">{route.nameHebrew}</p>
                  )}
                  <p className="text-sm mt-2">{route.description.slice(0, 120)}...</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    <strong>Mercadorias:</strong> {route.goods.slice(0, 3).join(', ')}
                  </p>
                  {route.biblicalReferences && route.biblicalReferences.length > 0 && (
                    <p className="text-xs text-blue-600 mt-2">
                      {route.biblicalReferences[0].reference}
                    </p>
                  )}
                </div>
              </Popup>
            </Polyline>
          ))}
          
          {/* Marcadores de Produção Agropecuária (SVG Icons) */}
          {visibleMarkers.map(marker => {
            const region = getRegionById(marker.regionId);
            const typeInfo = productionTypesMarkers.find(t => t.id === marker.type);
            return (
              <Marker
                key={marker.id}
                position={marker.coordinates}
                icon={createProductionIcon(marker.type, 22)}
                eventHandlers={{
                  click: () => handleProductionMarkerClick(marker),
                }}
              >
                <Popup>
                  <div className="min-w-[200px]">
                    <div className="flex items-center gap-2 mb-1">
                      <ProductionLegendIcon type={marker.type} size={20} />
                      <span className="text-xs font-semibold uppercase" style={{ color: productionColors[marker.type] }}>
                        {typeInfo?.name}
                      </span>
                    </div>
                    <h3 className="font-bold text-lg">{region?.name}</h3>
                    {region?.nameHebrew && (
                      <p className="text-sm text-muted-foreground font-serif">{region.nameHebrew}</p>
                    )}
                    <p className="text-sm mt-2">{region?.description.slice(0, 100)}...</p>
                    {region?.biblicalReferences && region.biblicalReferences.length > 0 && (
                      <p className="text-xs text-blue-600 mt-2">
                        {region.biblicalReferences[0].reference}
                      </p>
                    )}
                  </div>
                </Popup>
              </Marker>
            );
          })}
          
          {/* Impérios (Polygons) com animação de transição */}
          {visibleImperios.map(imperio => (
            <Polygon
              key={imperio.id}
              positions={imperio.coordenadas.map(([lng, lat]) => [lat, lng] as [number, number])}
              pathOptions={{
                color: imperio.cor,
                fillColor: imperio.corFill || imperio.cor,
                fillOpacity: selectedImperio?.id === imperio.id ? 0.4 : (imperioOpacities[imperio.id] ?? 1) * 0.2,
                weight: selectedImperio?.id === imperio.id ? 3 : 2,
                opacity: selectedImperio?.id === imperio.id ? 1 : (imperioOpacities[imperio.id] ?? 1) * 0.7,
                className: 'transition-opacity duration-500',
              }}
              eventHandlers={{
                click: () => handleImperioClick(imperio),
              }}
            >
              <Popup>
                <div className="min-w-[200px]">
                  <h3 className="font-bold text-lg">{imperio.nome}</h3>
                  <p className="text-xs text-muted-foreground">{imperio.periodo}</p>
                  <p className="text-sm mt-1">{imperio.descricao.slice(0, 150)}...</p>
                  <p className="text-xs text-blue-600 mt-2">{imperio.referencia}</p>
                </div>
              </Popup>
            </Polygon>
          ))}
          
          {/* Impérios de Comparação (Polygons com borda tracejada) */}
          {comparisonMode && comparisonImperios.map(imperio => (
            <Polygon
              key={`comparison-${imperio.id}`}
              positions={imperio.coordenadas.map(([lng, lat]) => [lat, lng] as [number, number])}
              pathOptions={{
                color: '#9333ea', // Roxo para diferenciar
                fillColor: imperio.corFill || imperio.cor,
                fillOpacity: 0.1,
                weight: 2,
                opacity: 0.6,
                dashArray: '10, 5',
              }}
              eventHandlers={{
                click: () => handleImperioClick(imperio),
              }}
            >
              <Popup>
                <div className="min-w-[200px]">
                  <div className="text-xs text-purple-600 font-semibold mb-1">Período de Comparação</div>
                  <h3 className="font-bold text-lg">{imperio.nome}</h3>
                  <p className="text-xs text-muted-foreground">{imperio.periodo}</p>
                </div>
              </Popup>
            </Polygon>
          ))}

          {/* Rotas (Polylines) */}
          {visibleRoutes.map(rota => (
            <Polyline
              key={rota.id}
              positions={rota.coordenadas.map(([lng, lat]) => [lat, lng] as [number, number])}
              pathOptions={{
                color: rota.cor,
                weight: selectedRoute?.id === rota.id ? 5 : 3,
                opacity: selectedRoute?.id === rota.id ? 1 : 0.7,
                dashArray: rota.categoria === 'vida-jesus' ? '10, 5' : undefined,
              }}
              eventHandlers={{
                click: () => handleRouteClick(rota),
              }}
            >
              <Popup>
                <div className="min-w-[200px]">
                  <h3 className="font-bold text-lg">{rota.nome}</h3>
                  <p className="text-xs text-muted-foreground">{rota.periodo}</p>
                  <p className="text-sm mt-1">{rota.descricao.slice(0, 150)}...</p>
                  <p className="text-xs text-blue-600 mt-2">{rota.referencia}</p>
                </div>
              </Popup>
            </Polyline>
          ))}

          {/* Marcadores de Lugares */}
          {visiblePlaces.map(place => (
            <PlaceMarker
              key={place.id}
              place={place}
              onClick={handlePlaceClick}
              isSelected={selectedPlace?.id === place.id}
            />
          ))}
          
          {/* Marcadores de Eventos Históricos */}
          {visibleEventos.map(evento => (
            <CircleMarker
              key={evento.id}
              center={[evento.coordenadas[1], evento.coordenadas[0]]}
              radius={selectedEvento?.id === evento.id ? 12 : 8}
              pathOptions={{
                color: evento.cor,
                fillColor: evento.cor,
                fillOpacity: selectedEvento?.id === evento.id ? 0.9 : 0.7,
                weight: selectedEvento?.id === evento.id ? 3 : 2,
              }}
              eventHandlers={{
                click: () => handleEventoClick(evento),
              }}
            >
              <Popup>
                <div className="min-w-[200px]">
                  <div className="flex items-center gap-2 mb-1">
                    <div 
                      className="w-4 h-4 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: evento.cor }}
                    >
                      <span className="text-white text-xs">!</span>
                    </div>
                    <span className="text-xs font-semibold" style={{ color: evento.cor }}>
                      {evento.tipo.charAt(0).toUpperCase() + evento.tipo.slice(1)}
                    </span>
                  </div>
                  <h3 className="font-bold text-lg">{evento.nome}</h3>
                  <p className="text-xs text-muted-foreground">{formatYear(evento.ano)}</p>
                  <p className="text-sm mt-1">{evento.descricao.slice(0, 150)}...</p>
                  <p className="text-xs text-blue-600 mt-2">{evento.referencia}</p>
                </div>
              </Popup>
            </CircleMarker>
          ))}
          
          {/* Controles */}
          <ScaleControl position="bottomleft" />
        </MapContainer>
        </div>{/* Fim do div do primeiro mapa */}

        {/* Controles do Mapa (Canto superior direito) - Recolhíveis */}
        <div className="absolute top-4 right-4 z-[1000] flex flex-col gap-2">
          {/* Botão para abrir/fechar controles */}
          <Button
            variant="secondary"
            size="icon"
            onClick={() => setShowMapControls(!showMapControls)}
            className="h-9 w-9 shadow-lg bg-card hover:bg-accent"
            title={showMapControls ? "Ocultar controles" : "Mostrar controles"}
          >
            <Settings className="w-4 h-4" />
          </Button>
          
          {/* Controles expandidos */}
          {showMapControls && (
            <>
              {/* Seletor de Estilo */}
              <div className="bg-card rounded-lg shadow-lg border border-border overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="p-2 border-b border-border bg-muted/50">
                  <span className="text-xs font-medium">Estilo do Mapa</span>
                </div>
                <div className="p-1 max-h-48 overflow-auto">
                  {mapStyles.map(style => (
                    <button
                      key={style.id}
                      className={cn(
                        "w-full text-left px-3 py-1.5 text-sm rounded hover:bg-accent",
                        activeMapStyle === style.id && "bg-blue-500/10 text-blue-600"
                      )}
                      onClick={() => setActiveMapStyle(style.id)}
                    >
                      {style.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Controles de Zoom */}
              <div className="bg-card rounded-lg shadow-lg border border-border flex flex-col animate-in fade-in slide-in-from-top-2 duration-200">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setMapZoom(z => Math.min(z + 1, 18))}
                  className="h-9 w-9 rounded-b-none"
                >
                  <ZoomIn className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setMapZoom(z => Math.max(z - 1, 3))}
                  className="h-9 w-9 rounded-none border-t border-border"
                >
                  <ZoomOut className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={resetView}
                  className="h-9 w-9 rounded-t-none border-t border-border"
                  title="Resetar visualização"
                >
                  <LocateFixed className="w-4 h-4" />
                </Button>
              </div>

              {/* Toggle de Grade */}
              <div className="bg-card rounded-lg shadow-lg border border-border p-2 animate-in fade-in slide-in-from-top-2 duration-200">
                <label className="flex items-center gap-2 cursor-pointer">
                  <Checkbox
                    checked={showMapGrid}
                    onCheckedChange={(checked) => setShowMapGrid(checked === true)}
                    className="h-4 w-4"
                  />
                  <span className="text-xs font-medium">Grade</span>
                </label>
              </div>

              {/* Legenda de Produção Agropecuária */}
              {visibleProductionTypesMarkers.size > 0 && showAgropecuariaLegend && (
                <div className="bg-card rounded-lg shadow-lg border border-border p-3 animate-in fade-in slide-in-from-top-2 duration-200 min-w-[160px]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold uppercase text-muted-foreground">Agropecuária</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-5 w-5 -mr-1"
                      onClick={() => setShowAgropecuariaLegend(false)}
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  </div>
                  <div className="space-y-1.5">
                    {productionTypesMarkers.filter(t => visibleProductionTypesMarkers.has(t.id)).map(prodType => (
                      <div key={prodType.id} className="flex items-center gap-2">
                        <ProductionLegendIcon type={prodType.id} size={18} />
                        <span className="text-xs">{prodType.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Legenda de Rotas Comerciais */}
              {visibleTradeRoutes.size > 0 && showTradeRoutesLegend && (
                <div className="bg-card rounded-lg shadow-lg border border-border p-3 animate-in fade-in slide-in-from-top-2 duration-200 min-w-[160px]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold uppercase text-muted-foreground">Rotas Comerciais</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-5 w-5 -mr-1"
                      onClick={() => setShowTradeRoutesLegend(false)}
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  </div>
                  <div className="space-y-1.5">
                    {tradeRoutes.filter(r => visibleTradeRoutes.has(r.id)).map(route => (
                      <div key={route.id} className="flex items-center gap-2">
                        <div 
                          className="w-4 h-1 rounded"
                          style={{ 
                            backgroundColor: route.color,
                            borderStyle: route.dashArray ? 'dashed' : 'solid',
                            borderWidth: route.dashArray ? '1px' : '0',
                            borderColor: route.color
                          }}
                        />
                        <span className="text-xs">{route.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
        
        {/* Handle de redimensionamento entre Mapa 1 e 2 */}
        {mapComparisonMode && (
          <div
            className="w-2 h-full bg-border hover:bg-blue-500 cursor-col-resize transition-colors flex-shrink-0"
            onMouseDown={() => setIsResizingMap(1)}
            title="Arraste para redimensionar"
          />
        )}

        {/* Segundo Mapa (modo comparação) */}
        {mapComparisonMode && (
          <div 
            className="h-full border-l-4 border-blue-500/30 transition-all duration-300 relative"
            style={{ width: `${mapWidths[1]}%` }}
          >
            {/* Label do Mapa */}
            <div className="absolute top-2 left-2 z-[1000] bg-blue-500 text-white px-2 py-1 rounded text-xs font-medium shadow">
              Mapa 2
            </div>
            <MapContainer
              center={map2Center}
              zoom={map2Zoom}
              className="h-full w-full"
              zoomControl={false}
            >
              <TileLayer
                url={mapStyles.find(s => s.id === map2MapStyle)?.url || mapStyles[0].url}
                attribution={mapStyles.find(s => s.id === map2MapStyle)?.attribution || mapStyles[0].attribution}
              />
              
              {/* Lugares do Mapa 2 */}
              {biblicalPlaces.filter(p => map2VisiblePlaceIds.has(p.id)).map(place => (
                <CircleMarker
                  key={place.id}
                  center={[place.lat, place.lng]}
                  radius={8}
                  pathOptions={{
                    color: categoryColors[place.category] || '#64748b',
                    fillColor: categoryColors[place.category] || '#64748b',
                    fillOpacity: 0.7,
                    weight: 2,
                  }}
                >
                  <Popup>
                    <div className="min-w-[150px]">
                      <h3 className="font-bold">{place.name}</h3>
                      <p className="text-xs text-muted-foreground">{place.types[0]}</p>
                    </div>
                  </Popup>
                </CircleMarker>
              ))}
              
              {/* Impérios do Mapa 2 */}
              {imperiosBiblicosGeo.flatMap(cat => cat.imperios).filter((i: ImperioGeo) => map2VisibleImperioIds.has(i.id)).map((imperio: ImperioGeo) => (
                <Polygon
                  key={imperio.id}
                  positions={imperio.coordenadas.map(([lng, lat]) => [lat, lng] as [number, number])}
                  pathOptions={{
                    color: imperio.cor,
                    fillColor: imperio.corFill || imperio.cor,
                    fillOpacity: 0.2,
                    weight: 2,
                    opacity: 0.7,
                  }}
                >
                  <Popup>
                    <div className="min-w-[150px]">
                      <h3 className="font-bold">{imperio.nome}</h3>
                      <p className="text-xs text-muted-foreground">{imperio.periodo}</p>
                    </div>
                  </Popup>
                </Polygon>
              ))}
              
              {/* Rotas do Mapa 2 */}
              {rotasBiblicas.flatMap(cat => cat.rotas).filter((r: RotaBiblica) => map2VisibleRouteIds.has(r.id)).map((rota: RotaBiblica) => (
                <Polyline
                  key={rota.id}
                  positions={rota.coordenadas.map((coord: [number, number]) => [coord[1], coord[0]] as [number, number])}
                  pathOptions={{
                    color: rota.cor,
                    weight: 3,
                    opacity: 0.8,
                  }}
                >
                  <Popup>
                    <div className="min-w-[150px]">
                      <h3 className="font-bold">{rota.nome}</h3>
                      <p className="text-xs text-muted-foreground">{rota.descricao?.slice(0, 100) || ''}...</p>
                    </div>
                  </Popup>
                </Polyline>
              ))}
            </MapContainer>
          </div>
        )}

        {/* Handle de redimensionamento entre Mapa 2 e 3 */}
        {mapComparisonMode && numComparisonPanels === 3 && (
          <div
            className="w-2 h-full bg-border hover:bg-green-500 cursor-col-resize transition-colors flex-shrink-0"
            onMouseDown={() => setIsResizingMap(2)}
            title="Arraste para redimensionar"
          />
        )}

        {/* Terceiro Mapa (modo comparação com 3 painéis) */}
        {mapComparisonMode && numComparisonPanels === 3 && (
          <div 
            className="h-full border-l-4 border-green-500/30 relative"
            style={{ width: `${mapWidths[2]}%` }}
          >
            {/* Label do Mapa */}
            <div className="absolute top-2 left-2 z-[1000] bg-green-500 text-white px-2 py-1 rounded text-xs font-medium shadow">
              Mapa 3
            </div>
            <MapContainer
              center={map3Center}
              zoom={map3Zoom}
              className="h-full w-full"
              zoomControl={false}
            >
              <TileLayer
                url={mapStyles.find(s => s.id === map3MapStyle)?.url || mapStyles[0].url}
                attribution={mapStyles.find(s => s.id === map3MapStyle)?.attribution || mapStyles[0].attribution}
              />
              
              {/* Lugares do Mapa 3 */}
              {biblicalPlaces.filter(p => map3VisiblePlaceIds.has(p.id)).map(place => (
                <CircleMarker
                  key={place.id}
                  center={[place.lat, place.lng]}
                  radius={8}
                  pathOptions={{
                    color: categoryColors[place.category] || '#64748b',
                    fillColor: categoryColors[place.category] || '#64748b',
                    fillOpacity: 0.7,
                    weight: 2,
                  }}
                >
                  <Popup>
                    <div className="min-w-[150px]">
                      <h3 className="font-bold">{place.name}</h3>
                      <p className="text-xs text-muted-foreground">{place.types[0]}</p>
                    </div>
                  </Popup>
                </CircleMarker>
              ))}
              
              {/* Impérios do Mapa 3 */}
              {imperiosBiblicosGeo.flatMap(cat => cat.imperios).filter((i: ImperioGeo) => map3VisibleImperioIds.has(i.id)).map((imperio: ImperioGeo) => (
                <Polygon
                  key={imperio.id}
                  positions={imperio.coordenadas.map((coord: [number, number]) => [coord[1], coord[0]] as [number, number])}
                  pathOptions={{
                    color: imperio.cor,
                    fillColor: imperio.corFill || imperio.cor,
                    fillOpacity: 0.2,
                    weight: 2,
                    opacity: 0.7,
                  }}
                >
                  <Popup>
                    <div className="min-w-[150px]">
                      <h3 className="font-bold">{imperio.nome}</h3>
                      <p className="text-xs text-muted-foreground">{imperio.periodo}</p>
                    </div>
                  </Popup>
                </Polygon>
              ))}
              
              {/* Rotas do Mapa 3 */}
              {rotasBiblicas.flatMap(cat => cat.rotas).filter((r: RotaBiblica) => map3VisibleRouteIds.has(r.id)).map((rota: RotaBiblica) => (
                <Polyline
                  key={rota.id}
                  positions={rota.coordenadas.map((coord: [number, number]) => [coord[1], coord[0]] as [number, number])}
                  pathOptions={{
                    color: rota.cor,
                    weight: 3,
                    opacity: 0.8,
                  }}
                >
                  <Popup>
                    <div className="min-w-[150px]">
                      <h3 className="font-bold">{rota.nome}</h3>
                      <p className="text-xs text-muted-foreground">{rota.descricao?.slice(0, 100) || ''}...</p>
                    </div>
                  </Popup>
                </Polyline>
              ))}
            </MapContainer>
          </div>
        )}
        </div>{/* Fim do container de mapas para comparação */}
      </div>

      {/* Painel de Detalhes de Império (Direita) */}
      {showDetailsPanel && selectedImperio && !selectedPlace && !selectedRoute && (
        <div className="absolute right-0 top-0 h-full w-96 z-[1000] bg-card border-l border-border shadow-lg flex flex-col">
          {/* Header */}
          <div className="p-4 border-b border-border text-white" style={{ backgroundColor: selectedImperio.cor }}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Landmark className="w-5 h-5" />
                <h2 className="font-bold">Detalhes do Império</h2>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => { setShowDetailsPanel(false); setSelectedImperio(null); }}
                className="text-white hover:bg-white/20 h-8 w-8"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Conteúdo */}
          <ScrollArea className="flex-1">
            <div className="p-4 space-y-4">
              {/* Nome */}
              <div>
                <h3 className="text-xl font-bold">{selectedImperio.nome}</h3>
                <p className="text-sm text-muted-foreground">{selectedImperio.nomeEn}</p>
              </div>

              {/* Período */}
              <div>
                <h4 className="text-sm font-semibold mb-1">Período</h4>
                <p className="text-sm text-muted-foreground">{selectedImperio.periodo}</p>
              </div>

              {/* Descrição */}
              <div>
                <h4 className="text-sm font-semibold mb-1">Descrição</h4>
                <p className="text-sm text-muted-foreground">{selectedImperio.descricao}</p>
              </div>

              {/* Referência Bíblica */}
              <div>
                <h4 className="text-sm font-semibold mb-1">Referência Bíblica</h4>
                <span className="text-sm bg-blue-500/10 text-blue-600 px-2 py-0.5 rounded">
                  {selectedImperio.referencia}
                </span>
              </div>

              {/* Legenda */}
              <div className="p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-6 h-6 rounded-sm"
                    style={{ backgroundColor: selectedImperio.cor, opacity: 0.5 }}
                  />
                  <span className="text-xs text-muted-foreground">Área do império no mapa</span>
                </div>
              </div>
            </div>
          </ScrollArea>
        </div>
      )}

      {/* Painel de Detalhes de Rota (Direita) */}
      {showDetailsPanel && selectedRoute && !selectedPlace && !selectedImperio && (
        <div className="absolute right-0 top-0 h-full w-96 z-[1000] bg-card border-l border-border shadow-lg flex flex-col">
          {/* Header */}
          <div className="p-4 border-b border-border text-white" style={{ backgroundColor: selectedRoute.cor }}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Route className="w-5 h-5" />
                <h2 className="font-bold">Detalhes da Rota</h2>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => { setShowDetailsPanel(false); setSelectedRoute(null); }}
                className="text-white hover:bg-white/20 h-8 w-8"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Conteúdo */}
          <ScrollArea className="flex-1">
            <div className="p-4 space-y-4">
              {/* Nome */}
              <div>
                <h3 className="text-xl font-bold">{selectedRoute.nome}</h3>
                <p className="text-sm text-muted-foreground">{selectedRoute.nomeEn}</p>
              </div>

              {/* Período */}
              <div>
                <h4 className="text-sm font-semibold mb-1">Período</h4>
                <p className="text-sm text-muted-foreground">{selectedRoute.periodo}</p>
              </div>

              {/* Descrição */}
              <div>
                <h4 className="text-sm font-semibold mb-1">Descrição</h4>
                <p className="text-sm text-muted-foreground">{selectedRoute.descricao}</p>
              </div>

              {/* Referência Bíblica */}
              <div>
                <h4 className="text-sm font-semibold mb-1">Referência Bíblica</h4>
                <span className="text-sm bg-blue-500/10 text-blue-600 px-2 py-0.5 rounded">
                  {selectedRoute.referencia}
                </span>
              </div>

              {/* Pontos da Rota */}
              <div>
                <h4 className="text-sm font-semibold mb-1">Pontos da Rota</h4>
                <p className="text-sm text-muted-foreground">
                  {selectedRoute.coordenadas.length} pontos de coordenadas
                </p>
              </div>

              {/* Legenda */}
              <div className="p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-8 h-1 rounded"
                    style={{ backgroundColor: selectedRoute.cor }}
                  />
                  <span className="text-xs text-muted-foreground">Linha da rota no mapa</span>
                </div>
              </div>
            </div>
          </ScrollArea>
        </div>
      )}

      {/* Painel de Detalhes de Evento (Direita) */}
      {showDetailsPanel && selectedEvento && !selectedPlace && !selectedRoute && !selectedImperio && (
        <div className="absolute right-0 top-0 h-full w-96 z-[1000] bg-card border-l border-border shadow-lg flex flex-col">
          {/* Header */}
          <div className="p-4 border-b border-border text-white" style={{ backgroundColor: selectedEvento.cor }}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <h2 className="font-bold">Evento Histórico</h2>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => { setShowDetailsPanel(false); setSelectedEvento(null); }}
                className="text-white hover:bg-white/20 h-8 w-8"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Conteúdo */}
          <ScrollArea className="flex-1">
            <div className="p-4 space-y-4">
              {/* Nome */}
              <div>
                <h3 className="text-xl font-bold">{selectedEvento.nome}</h3>
                <p className="text-sm text-muted-foreground">{selectedEvento.nomeEn}</p>
              </div>

              {/* Tipo e Ano */}
              <div className="flex items-center gap-4">
                <div>
                  <h4 className="text-sm font-semibold mb-1">Tipo</h4>
                  <span 
                    className="text-sm px-2 py-0.5 rounded capitalize"
                    style={{ backgroundColor: `${selectedEvento.cor}20`, color: selectedEvento.cor }}
                  >
                    {selectedEvento.tipo}
                  </span>
                </div>
                <div>
                  <h4 className="text-sm font-semibold mb-1">Ano</h4>
                  <span className="text-sm font-semibold">{formatYear(selectedEvento.ano)}</span>
                </div>
              </div>

              {/* Descrição */}
              <div>
                <h4 className="text-sm font-semibold mb-1">Descrição</h4>
                <p className="text-sm text-muted-foreground">{selectedEvento.descricao}</p>
              </div>

              {/* Referência Bíblica */}
              <div>
                <h4 className="text-sm font-semibold mb-1">Referência Bíblica</h4>
                <span className="text-sm bg-blue-500/10 text-blue-600 px-2 py-0.5 rounded">
                  {selectedEvento.referencia}
                </span>
              </div>

              {/* Império Relacionado */}
              {selectedEvento.imperioRelacionado && (
                <div>
                  <h4 className="text-sm font-semibold mb-1">Império Relacionado</h4>
                  <span className="text-sm text-muted-foreground capitalize">
                    {selectedEvento.imperioRelacionado.replace('-', ' ')}
                  </span>
                </div>
              )}

              {/* Coordenadas */}
              <div>
                <h4 className="text-sm font-semibold mb-1">Localização</h4>
                <p className="text-sm text-muted-foreground font-mono">
                  {selectedEvento.coordenadas[1].toFixed(4)}° N, {selectedEvento.coordenadas[0].toFixed(4)}° E
                </p>
              </div>

              {/* Legenda */}
              <div className="p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: selectedEvento.cor }}
                  />
                  <span className="text-xs text-muted-foreground">Marcador do evento no mapa</span>
                </div>
              </div>
            </div>
          </ScrollArea>
        </div>
      )}

      {/* Painel de Detalhes de Rotas Comerciais (Direita) */}
      {showDetailsPanel && selectedTradeRoute && !selectedPlace && !selectedRoute && !selectedImperio && !selectedEvento && !selectedProductionZone && !selectedProductionRegion && (
        <div className="absolute right-0 top-0 h-full w-96 z-[1000] bg-card border-l border-border shadow-lg flex flex-col">
          {/* Header */}
          <div className="p-4 border-b border-border text-white" style={{ backgroundColor: selectedTradeRoute.color }}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Route className="w-5 h-5" />
                <h2 className="font-bold">Rota Comercial</h2>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => { setShowDetailsPanel(false); setSelectedTradeRoute(null); }}
                className="text-white hover:bg-white/20"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
          
          <ScrollArea className="flex-1">
            <div className="p-4 space-y-4">
              {/* Nome e Nome em Hebraico */}
              <div>
                <h3 className="text-xl font-bold">{selectedTradeRoute.name}</h3>
                {selectedTradeRoute.nameHebrew && (
                  <p className="text-lg text-muted-foreground font-serif mt-1">{selectedTradeRoute.nameHebrew}</p>
                )}
                <p className="text-sm text-muted-foreground italic">{selectedTradeRoute.nameEnglish}</p>
              </div>
              
              {/* Descrição */}
              <div>
                <h4 className="text-sm font-semibold text-muted-foreground uppercase mb-2">Descrição</h4>
                <p className="text-sm leading-relaxed">{selectedTradeRoute.description}</p>
              </div>
              
              {/* Notas Históricas */}
              <div>
                <h4 className="text-sm font-semibold text-muted-foreground uppercase mb-2">Notas Históricas</h4>
                <p className="text-sm leading-relaxed text-muted-foreground">{selectedTradeRoute.historicalNotes}</p>
              </div>
              
              {/* Mercadorias Transportadas */}
              <div>
                <h4 className="text-sm font-semibold text-muted-foreground uppercase mb-2">Mercadorias</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedTradeRoute.goods.map((good, index) => (
                    <span 
                      key={index}
                      className="px-2 py-1 text-xs rounded-full bg-accent text-accent-foreground"
                    >
                      {good}
                    </span>
                  ))}
                </div>
              </div>
              
              {/* Locais Principais */}
              <div>
                <h4 className="text-sm font-semibold text-muted-foreground uppercase mb-2">Locais Principais</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedTradeRoute.keyLocations.map((location, index) => (
                    <span 
                      key={index}
                      className="px-2 py-1 text-xs rounded-full border border-border"
                    >
                      {location}
                    </span>
                  ))}
                </div>
              </div>
              
              {/* Referências Bíblicas */}
              {selectedTradeRoute.biblicalReferences && selectedTradeRoute.biblicalReferences.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-muted-foreground uppercase mb-2">Referências Bíblicas</h4>
                  <div className="space-y-3">
                    {selectedTradeRoute.biblicalReferences.map((ref, index) => (
                      <div key={index} className="bg-accent/30 rounded-lg p-3">
                        <p className="text-xs font-semibold text-blue-600 mb-1">{ref.reference}</p>
                        <p className="text-sm italic text-muted-foreground">"{ref.text}"</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
        </div>
      )}

      {/* Painel de Detalhes de Produção Agropecuária (Direita) - Nova versão com marcadores */}
      {showDetailsPanel && selectedProductionRegion && !selectedPlace && !selectedRoute && !selectedImperio && !selectedEvento && !selectedProductionZone && !selectedTradeRoute && (
        <div className="absolute right-0 top-0 h-full w-96 z-[1000] bg-card border-l border-border shadow-lg flex flex-col">
          {/* Header */}
          <div className="p-4 border-b border-border text-white" style={{ backgroundColor: productionColors[selectedProductionRegion.type] }}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ProductionLegendIcon type={selectedProductionRegion.type} size={24} />
                <h2 className="font-bold">{productionTypesMarkers.find(t => t.id === selectedProductionRegion.type)?.name}</h2>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => { setShowDetailsPanel(false); setSelectedProductionRegion(null); }}
                className="text-white hover:bg-white/20 h-8 w-8"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Conteúdo */}
          <ScrollArea className="flex-1">
            <div className="p-4 space-y-4">
              {/* Nome */}
              <div>
                <h3 className="text-xl font-bold">{selectedProductionRegion.name}</h3>
                {selectedProductionRegion.nameHebrew && (
                  <p className="text-sm text-muted-foreground font-serif mt-1">{selectedProductionRegion.nameHebrew}</p>
                )}
              </div>

              {/* Tipo de Produção */}
              <div>
                <h4 className="text-sm font-semibold mb-1">Tipo de Produção</h4>
                <div className="flex items-center gap-2">
                  <ProductionLegendIcon type={selectedProductionRegion.type} size={20} />
                  <span className="text-sm">
                    {productionTypesMarkers.find(t => t.id === selectedProductionRegion.type)?.name}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    ({productionTypesMarkers.find(t => t.id === selectedProductionRegion.type)?.nameHebrew})
                  </span>
                </div>
              </div>

              {/* Descrição */}
              <div>
                <h4 className="text-sm font-semibold mb-1">Descrição</h4>
                <p className="text-sm text-muted-foreground">{selectedProductionRegion.description}</p>
              </div>

              {/* Notas Históricas */}
              <div>
                <h4 className="text-sm font-semibold mb-1">Notas Históricas</h4>
                <p className="text-sm text-muted-foreground">{selectedProductionRegion.historicalNotes}</p>
              </div>

              {/* Referências Bíblicas */}
              <div>
                <h4 className="text-sm font-semibold mb-2">Referências Bíblicas</h4>
                <div className="space-y-3">
                  {selectedProductionRegion.biblicalReferences.map((ref, index) => (
                    <div key={index} className="p-3 bg-muted/50 rounded-lg">
                      <span className="text-sm font-semibold text-blue-600 block mb-1">
                        {ref.reference}
                      </span>
                      <p className="text-sm text-muted-foreground italic">
                        "{ref.text}"
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Símbolo no mapa */}
              <div className="p-3 bg-muted/50 rounded-lg">
                <h4 className="text-xs font-semibold mb-2">Símbolo no mapa</h4>
                <div className="flex items-center gap-3">
                  <ProductionLegendIcon type={selectedProductionRegion.type} size={32} />
                  <span className="text-xs text-muted-foreground">
                    {productionLegendInfo[selectedProductionRegion.type]?.symbol} - {productionLegendInfo[selectedProductionRegion.type]?.description}
                  </span>
                </div>
              </div>
            </div>
          </ScrollArea>
        </div>
      )}

      {/* Painel de Controles do Tour Guiado (Inferior) */}
      {tourActive && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-[1000] bg-card rounded-lg shadow-lg border border-border p-4 w-[600px] max-w-[calc(100%-2rem)]">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-600" />
              <h3 className="font-bold">Tour Guiado - História Bíblica</h3>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={stopTour}
              className="h-8 w-8"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
          
          {/* Evento atual */}
          {currentTourEvento && (
            <div className="mb-3 p-3 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-semibold px-2 py-0.5 rounded" style={{ backgroundColor: `${currentTourEvento.cor}20`, color: currentTourEvento.cor }}>
                  {formatYear(currentTourEvento.ano)}
                </span>
                <span className="text-sm font-bold">{currentTourEvento.nome}</span>
              </div>
              <p className="text-sm text-muted-foreground line-clamp-2">{currentTourEvento.descricao}</p>
            </div>
          )}
          
          {/* Barra de progresso */}
          <div className="mb-3">
            <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
              <span>Evento {tourCurrentIndex + 1} de {tourEventos.length}</span>
              <span>{Math.round(((tourCurrentIndex + 1) / tourEventos.length) * 100)}%</span>
            </div>
            <div className="h-1.5 bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-600 transition-all duration-300"
                style={{ width: `${((tourCurrentIndex + 1) / tourEventos.length) * 100}%` }}
              />
            </div>
          </div>
          
          {/* Controles */}
          <div className="flex items-center justify-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={prevTourEvent}
              disabled={tourCurrentIndex === 0}
              className="h-9 w-9"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              variant="default"
              size="icon"
              onClick={tourPlaying ? pauseTour : resumeTour}
              className="h-10 w-10"
            >
              {tourPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={nextTourEvent}
              disabled={tourCurrentIndex === tourEventos.length - 1}
              className="h-9 w-9"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
            
            {/* Seletor de velocidade */}
            <div className="ml-4 flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Velocidade:</span>
              <select
                value={tourSpeed}
                onChange={(e) => setTourSpeed(Number(e.target.value))}
                className="text-xs bg-muted rounded px-2 py-1 border border-border"
              >
                <option value={3000}>Rápido (3s)</option>
                <option value={5000}>Normal (5s)</option>
                <option value={8000}>Lento (8s)</option>
                <option value={10000}>Muito Lento (10s)</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Painel de Detalhes (Direita) */}
      {showDetailsPanel && selectedPlace && (
        <div className="absolute right-0 top-0 h-full w-96 z-[1000] bg-card border-l border-border shadow-lg flex flex-col">
          {/* Header */}
          <div className="p-4 border-b border-border bg-blue-600 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Info className="w-5 h-5" />
                <h2 className="font-bold">Detalhes do Lugar</h2>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowDetailsPanel(false)}
                className="text-white hover:bg-white/20 h-8 w-8"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Conteúdo */}
          <ScrollArea className="flex-1">
            <div className="p-4 space-y-4">
              {/* Nome e Tipo */}
              <div>
                <h3 className="text-xl font-bold">{selectedPlace.name}</h3>
                <div className="flex items-center gap-2 mt-1">
                  {(() => {
                    const Icon = categoryIcons[selectedPlace.category] || MapPin;
                    return <Icon className="w-4 h-4" style={{ color: categoryColors[selectedPlace.category] }} />;
                  })()}
                  <span className="text-sm text-muted-foreground capitalize">
                    {selectedPlace.types.join(', ')}
                  </span>
                </div>
              </div>

              {/* Descrição */}
              {selectedPlace.description && (
                <div>
                  <h4 className="text-sm font-semibold mb-1">Descrição</h4>
                  <p className="text-sm text-muted-foreground">{selectedPlace.description}</p>
                </div>
              )}

              {/* Coordenadas */}
              <div>
                <h4 className="text-sm font-semibold mb-1">Coordenadas</h4>
                <p className="text-sm font-mono text-muted-foreground">
                  {selectedPlace.lat.toFixed(6)}, {selectedPlace.lng.toFixed(6)}
                </p>
              </div>

              {/* Nível de Certeza */}
              <div>
                <h4 className="text-sm font-semibold mb-1">Nível de Certeza</h4>
                <div className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: certaintyColors[selectedPlace.certainty] }}
                  />
                  <span className="text-sm capitalize">{selectedPlace.certainty === 'high' ? 'Alta' : selectedPlace.certainty === 'medium' ? 'Média' : 'Baixa'}</span>
                </div>
              </div>

              {/* Referências Bíblicas */}
              {selectedPlace.bibleRefs.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold mb-1">Referências Bíblicas</h4>
                  <div className="flex flex-wrap gap-1">
                    {selectedPlace.bibleRefs.map((ref, i) => (
                      <span 
                        key={i}
                        className="text-xs bg-blue-500/10 text-blue-600 px-2 py-0.5 rounded"
                      >
                        {ref}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Links Externos */}
              <div>
                <h4 className="text-sm font-semibold mb-1">Links Externos</h4>
                <div className="flex flex-col gap-1">
                  <a 
                    href={`https://www.openbible.info/geo/${selectedPlace.urlSlug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-600 hover:underline"
                  >
                    OpenBible.info →
                  </a>
                  {selectedPlace.pleiadesId && (
                    <a 
                      href={`https://pleiades.stoa.org/places/${selectedPlace.pleiadesId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-blue-600 hover:underline"
                    >
                      Pleiades Gazetteer →
                    </a>
                  )}
                </div>
              </div>
            </div>
          </ScrollArea>
        </div>
      )}
    </div>
  );
}

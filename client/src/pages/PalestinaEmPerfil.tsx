import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { Mountain, ChevronRight, MapPin, Waves, Building, Book, X, Info, Ruler, ArrowUpDown } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import * as d3 from 'd3';

// Importar dados dos perfis
import profileEW from '../data/profiles/palestine_profile_ew.json';
import profileNS from '../data/profiles/palestine_profile_ns.json';

// Tipos
interface Sample {
  d_km: number;
  lat?: number;
  lon?: number;
  elev_m: number;
}

interface Reference {
  book: string;
  chapter: number;
  verses: string;
}

interface Feature {
  id: string;
  type: 'city' | 'mountain' | 'river' | 'lake' | 'sea' | 'region';
  name: string;
  lat?: number;
  lon?: number;
  d_km: number;
  elev_m: number;
  info: {
    summary: string;
    sources: string[];
  };
  references: Reference[];
}

interface ProfileData {
  section_id: string;
  title: string;
  start: { name: string; lat: number; lon: number };
  end: { name: string; lat: number; lon: number };
  total_distance_km: number;
  min_elevation_m: number;
  max_elevation_m: number;
  samples: Sample[];
  water_samples?: Sample[];
  features: Feature[];
}

// Componente do Perfil Individual
function ProfileChart({
  data,
  color,
  onFeatureClick,
  selectedFeature,
  cursorPosition,
  onCursorMove,
  onFeatureHover,
  height = 200
}: {
  data: ProfileData;
  color: string;
  onFeatureClick: (feature: Feature) => void;
  selectedFeature: Feature | null;
  cursorPosition: number | null;
  onCursorMove: (d_km: number | null) => void;
  onFeatureHover: (feature: Feature | null) => void;
  height?: number;
}) {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height });

  // Margens
  const margin = { top: 30, right: 50, bottom: 40, left: 60 };
  const innerWidth = dimensions.width - margin.left - margin.right;
  const innerHeight = dimensions.height - margin.top - margin.bottom;

  // Atualizar dimensões
  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setDimensions({ width: rect.width, height });
      }
    };
    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, [height]);

  // Escalas
  const xScale = useMemo(() => 
    d3.scaleLinear()
      .domain([0, data.total_distance_km])
      .range([0, innerWidth]),
    [data.total_distance_km, innerWidth]
  );

  const yScale = useMemo(() =>
    d3.scaleLinear()
      .domain([data.min_elevation_m - 50, data.max_elevation_m + 100])
      .range([innerHeight, 0]),
    [data.min_elevation_m, data.max_elevation_m, innerHeight]
  );

  // Geradores de área e linha
  const areaGenerator = useMemo(() =>
    d3.area<Sample>()
      .x(d => xScale(d.d_km))
      .y0(innerHeight)
      .y1(d => yScale(d.elev_m))
      .curve(d3.curveMonotoneX),
    [xScale, yScale, innerHeight]
  );

  const lineGenerator = useMemo(() =>
    d3.line<Sample>()
      .x(d => xScale(d.d_km))
      .y(d => yScale(d.elev_m))
      .curve(d3.curveMonotoneX),
    [xScale, yScale]
  );

  // Encontrar elevação para uma distância
  const findElevation = useCallback((d_km: number): number => {
    const samples = data.samples;
    for (let i = 0; i < samples.length - 1; i++) {
      if (samples[i].d_km <= d_km && samples[i + 1].d_km >= d_km) {
        const t = (d_km - samples[i].d_km) / (samples[i + 1].d_km - samples[i].d_km);
        return samples[i].elev_m + t * (samples[i + 1].elev_m - samples[i].elev_m);
      }
    }
    return samples[samples.length - 1].elev_m;
  }, [data.samples]);

  // Encontrar elevação da água para uma distância
  const findWaterElevation = useCallback((d_km: number): number | null => {
    if (!data.water_samples || data.water_samples.length < 2) return null;
    const samples = data.water_samples;
    const minKm = samples[0].d_km;
    const maxKm = samples[samples.length - 1].d_km;
    
    // Verificar se está dentro do range da água
    if (d_km < minKm || d_km > maxKm) return null;
    
    for (let i = 0; i < samples.length - 1; i++) {
      if (samples[i].d_km <= d_km && samples[i + 1].d_km >= d_km) {
        const t = (d_km - samples[i].d_km) / (samples[i + 1].d_km - samples[i].d_km);
        return samples[i].elev_m + t * (samples[i + 1].elev_m - samples[i].elev_m);
      }
    }
    return samples[samples.length - 1].elev_m;
  }, [data.water_samples]);

  // Handler do mouse
  const handleMouseMove = useCallback((event: React.MouseEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const x = event.clientX - rect.left - margin.left;
    if (x >= 0 && x <= innerWidth) {
      const d_km = xScale.invert(x);
      onCursorMove(d_km);
      
      // Verificar se está próximo de algum local
      const threshold = data.total_distance_km * 0.025; // 2.5% da distância total para melhor detecção
      const nearbyFeature = data.features.find(f => Math.abs(f.d_km - d_km) < threshold);
      onFeatureHover(nearbyFeature || null);
    }
  }, [xScale, innerWidth, margin.left, onCursorMove, onFeatureHover, data.features, data.total_distance_km]);

  const handleMouseLeave = useCallback(() => {
    onCursorMove(null);
    onFeatureHover(null);
  }, [onCursorMove, onFeatureHover]);

  // Cor para cada tipo de feature
  const getFeatureColor = (type: string) => {
    switch (type) {
      case 'city': return '#ef4444';
      case 'mountain': return '#a855f7';
      case 'river':
      case 'lake':
      case 'sea': return '#3b82f6';
      default: return '#f59e0b';
    }
  };

  const cursorElev = cursorPosition !== null ? findElevation(cursorPosition) : 0;
  const cursorWaterElev = cursorPosition !== null ? findWaterElevation(cursorPosition) : null;

  return (
    <div ref={containerRef} className="w-full h-full">
      <svg
        ref={svgRef}
        width={dimensions.width}
        height={dimensions.height}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="cursor-crosshair"
        style={{ overflow: 'visible' }}
      >
        {/* Definições */}
        <defs>
          <linearGradient id={`areaGradient-${data.section_id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.6" />
            <stop offset="100%" stopColor={color} stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id={`cursorGradient-${data.section_id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#60a5fa" stopOpacity="1" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.8" />
          </linearGradient>
          <filter id={`cursorGlow-${data.section_id}`}>
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Grupo principal */}
        <g transform={`translate(${margin.left}, ${margin.top})`}>
          {/* Grade horizontal */}
          {yScale.ticks(8).map((tick, i) => (
            <g key={i}>
              <line
                x1={0}
                x2={innerWidth}
                y1={yScale(tick)}
                y2={yScale(tick)}
                className="stroke-border"
                strokeDasharray="4,4"
                opacity="0.3"
              />
              <text
                x={-10}
                y={yScale(tick)}
                textAnchor="end"
                alignmentBaseline="middle"
                className="fill-muted-foreground text-[10px]"
              >
                {tick}m
              </text>
            </g>
          ))}

          {/* Linha do nível do mar */}
          {data.min_elevation_m < 0 && (
            <>
              <line
                x1={0}
                x2={innerWidth}
                y1={yScale(0)}
                y2={yScale(0)}
                stroke="#3b82f6"
                strokeWidth="1.5"
                strokeDasharray="8,4"
              />
              <text
                x={innerWidth + 5}
                y={yScale(0)}
                fill="#3b82f6"
                fontSize="9"
                alignmentBaseline="middle"
              >
                Nível do Mar
              </text>
            </>
          )}

          {/* Área preenchida (terra) - sem clipPath, preenche tudo */}
          <path
            d={areaGenerator(data.samples) || ''}
            fill={`url(#areaGradient-${data.section_id})`}
          />

          {/* Preenchimento azul entre a linha de água e a superfície da terra (Mar Morto) - apenas na seção Leste-Oeste */}
          {data.section_id === 'palestine_profile_ew' && data.water_samples && data.water_samples.length >= 2 && (() => {
            // Encontrar os pontos da terra que estão entre os limites da água
            const waterStartKm = data.water_samples[0].d_km;
            const waterEndKm = data.water_samples[data.water_samples.length - 1].d_km;
            const waterLevel = data.water_samples[0].elev_m;
            
            // Filtrar pontos da terra dentro do range da água
            const landPointsInRange = data.samples.filter(
              s => s.d_km >= waterStartKm && s.d_km <= waterEndKm && s.elev_m < waterLevel
            );
            
            if (landPointsInRange.length === 0) return null;
            
            // Criar path para preencher entre a linha de água e a terra
            // Começa no ponto inicial da água, desce até a terra, segue a terra, sobe de volta
            const waterPath = [
              `M ${xScale(waterStartKm)} ${yScale(waterLevel)}`,
              // Linha reta até o fim da água
              `L ${xScale(waterEndKm)} ${yScale(waterLevel)}`,
              // Desce até a terra no ponto final
              ...data.samples
                .filter(s => s.d_km >= waterStartKm && s.d_km <= waterEndKm)
                .sort((a, b) => b.d_km - a.d_km)
                .map(s => `L ${xScale(s.d_km)} ${yScale(Math.min(s.elev_m, waterLevel))}`),
              'Z'
            ].join(' ');
            
            return (
              <path
                d={waterPath}
                fill="#60a5fa"
                fillOpacity="0.7"
              />
            );
          })()}

          {/* Linha azul escura da água */}
          {data.water_samples && (
            <path
              d={lineGenerator(data.water_samples) || ''}
              fill="none"
              stroke="#1e40af"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* Linha do perfil */}
          <path
            d={lineGenerator(data.samples) || ''}
            fill="none"
            stroke={color}
            strokeWidth="2"
          />

          {/* Features */}
          {data.features.map((feature) => {
            const x = xScale(feature.d_km);
            const y = yScale(feature.elev_m);
            const isSelected = selectedFeature?.id === feature.id;
            const featureColor = getFeatureColor(feature.type);

            return (
              <g
                key={feature.id}
                transform={`translate(${x}, ${y})`}
                onClick={(e) => { e.stopPropagation(); onFeatureClick(feature); }}
                className="cursor-pointer"
              >
                <line
                  x1={0}
                  y1={0}
                  x2={0}
                  y2={innerHeight - y}
                  stroke={featureColor}
                  strokeWidth="1"
                  strokeDasharray="2,2"
                  opacity="0.4"
                />
                {/* Área de clique invisível maior */}
                <circle
                  r={15}
                  fill="transparent"
                  className="cursor-pointer"
                />
                {/* Marcador visível */}
                <circle
                  r={isSelected ? 7 : 5}
                  fill={featureColor}
                  stroke="white"
                  strokeWidth="2"
                  className="transition-all duration-200 hover:scale-125 pointer-events-none"
                  style={{ filter: isSelected ? `drop-shadow(0 0 6px ${featureColor})` : 'none' }}
                />
                <text
                  y={-10}
                  textAnchor="middle"
                  className="fill-foreground text-[9px] pointer-events-none"
                  fontWeight={isSelected ? 'bold' : 'normal'}
                >
                  {feature.name}
                </text>
              </g>
            );
          })}

          {/* Cursor vertical */}
          {cursorPosition !== null && (
            <g>
              {/* Linha vertical do ponto até o eixo X - sólida com degradê */}
              <line
                x1={xScale(cursorPosition)}
                y1={yScale(cursorElev)}
                x2={xScale(cursorPosition)}
                y2={innerHeight}
                stroke={`url(#cursorGradient-${data.section_id})`}
                strokeWidth="3"
              />
              {/* Bolinha no ponto do perfil (terra) */}
              <circle
                cx={xScale(cursorPosition)}
                cy={yScale(cursorElev)}
                r={7}
                fill={color}
                stroke="white"
                strokeWidth="2"
                filter={`url(#cursorGlow-${data.section_id})`}
              />
              {/* Bolinha no ponto da água (se houver) */}
              {cursorWaterElev !== null && (
                <>
                  {/* Linha conectando terra e água - sólida */}
                  <line
                    x1={xScale(cursorPosition)}
                    y1={yScale(cursorElev)}
                    x2={xScale(cursorPosition)}
                    y2={yScale(cursorWaterElev)}
                    stroke="#1e40af"
                    strokeWidth="3"
                  />
                  <circle
                    cx={xScale(cursorPosition)}
                    cy={yScale(cursorWaterElev)}
                    r={7}
                    fill="#1e40af"
                    stroke="white"
                    strokeWidth="2"
                  />
                </>
              )}
            </g>
          )}

          {/* Eixo X */}
          <g transform={`translate(0, ${innerHeight})`}>
            <line x1={0} x2={innerWidth} y1={0} y2={0} className="stroke-border" />
            {xScale.ticks(8).map((tick, i) => (
              <g key={i} transform={`translate(${xScale(tick)}, 0)`}>
                <line y1={0} y2={5} className="stroke-border" />
                <text
                  y={18}
                  textAnchor="middle"
                  className="fill-muted-foreground text-[10px]"
                >
                  {tick} km
                </text>
              </g>
            ))}
          </g>
        </g>
      </svg>
    </div>
  );
}

// Componente Principal
export default function PalestinaEmPerfil() {
  const [selectedFeature, setSelectedFeature] = useState<Feature | null>(null);
  const [hoveredFeature, setHoveredFeature] = useState<Feature | null>(null);
  const [cursorPositionEW, setCursorPositionEW] = useState<number | null>(null);
  const [cursorPositionNS, setCursorPositionNS] = useState<number | null>(null);
  const [dividerPosition, setDividerPosition] = useState(50); // Porcentagem
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Feature a ser exibida (hover tem prioridade sobre seleção)
  const displayedFeature = hoveredFeature || selectedFeature;

  const dataEW = profileEW as ProfileData;
  const dataNS = profileNS as ProfileData;

  // Encontrar elevação para cursor
  const findElevation = useCallback((data: ProfileData, d_km: number): number => {
    const samples = data.samples;
    for (let i = 0; i < samples.length - 1; i++) {
      if (samples[i].d_km <= d_km && samples[i + 1].d_km >= d_km) {
        const t = (d_km - samples[i].d_km) / (samples[i + 1].d_km - samples[i].d_km);
        return samples[i].elev_m + t * (samples[i + 1].elev_m - samples[i].elev_m);
      }
    }
    return samples[samples.length - 1].elev_m;
  }, []);

  // Encontrar elevação da água para cursor
  const findWaterElevation = useCallback((data: ProfileData, d_km: number): number | null => {
    if (!data.water_samples || data.water_samples.length < 2) return null;
    const samples = data.water_samples;
    const minKm = samples[0].d_km;
    const maxKm = samples[samples.length - 1].d_km;
    
    if (d_km < minKm || d_km > maxKm) return null;
    
    for (let i = 0; i < samples.length - 1; i++) {
      if (samples[i].d_km <= d_km && samples[i + 1].d_km >= d_km) {
        const t = (d_km - samples[i].d_km) / (samples[i + 1].d_km - samples[i].d_km);
        return samples[i].elev_m + t * (samples[i + 1].elev_m - samples[i].elev_m);
      }
    }
    return samples[samples.length - 1].elev_m;
  }, []);

  // Handler para arrastar o divisor
  const handleDividerMouseDown = () => {
    setIsDragging(true);
  };

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const newPosition = ((e.clientY - rect.top) / rect.height) * 100;
    setDividerPosition(Math.min(Math.max(newPosition, 20), 80));
  }, [isDragging]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp]);

  // Estatísticas
  const totalFeatures = dataEW.features.length + dataNS.features.length;
  const totalDistance = dataEW.total_distance_km + dataNS.total_distance_km;
  const minElevation = Math.min(dataEW.min_elevation_m, dataNS.min_elevation_m);
  const maxElevation = Math.max(dataEW.max_elevation_m, dataNS.max_elevation_m);

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="flex-shrink-0 border-b border-border bg-card px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Mountain className="w-6 h-6 text-primary" />
            <div>
              <h1 className="text-lg font-bold text-foreground">Palestina em Perfil</h1>
              <p className="text-xs text-muted-foreground">Cortes topográficos da Terra Santa</p>
            </div>
          </div>
          
          {/* Contador de dados */}
          <div className="flex items-center gap-6 text-sm">
            {cursorPositionEW !== null && (
              <div className="flex items-center gap-4 px-4 py-2 bg-orange-500/10 border border-orange-500/30 rounded-lg">
                <div className="flex items-center gap-2">
                  <Ruler className="w-4 h-4 text-orange-500" />
                  <span className="text-orange-500 font-medium">{cursorPositionEW.toFixed(1)} km</span>
                </div>
                <div className="flex items-center gap-2">
                  <ArrowUpDown className="w-4 h-4 text-orange-500" />
                  <span className="text-orange-500 font-medium">{findElevation(dataEW, cursorPositionEW).toFixed(0)}m</span>
                  {findWaterElevation(dataEW, cursorPositionEW) !== null && (
                    <span className="text-blue-500 font-medium ml-1">| 💧 {findWaterElevation(dataEW, cursorPositionEW)?.toFixed(0)}m</span>
                  )}
                </div>
                <span className="text-xs text-muted-foreground">Leste-Oeste</span>
              </div>
            )}
            {cursorPositionNS !== null && (
              <div className="flex items-center gap-4 px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-lg">
                <div className="flex items-center gap-2">
                  <Ruler className="w-4 h-4 text-green-500" />
                  <span className="text-green-500 font-medium">{cursorPositionNS.toFixed(1)} km</span>
                </div>
                <div className="flex items-center gap-2">
                  <ArrowUpDown className="w-4 h-4 text-green-500" />
                  <span className="text-green-500 font-medium">{findElevation(dataNS, cursorPositionNS).toFixed(0)}m</span>
                  {findWaterElevation(dataNS, cursorPositionNS) !== null && (
                    <span className="text-blue-500 font-medium ml-1">| 💧 {findWaterElevation(dataNS, cursorPositionNS)?.toFixed(0)}m</span>
                  )}
                </div>
                <span className="text-xs text-muted-foreground">Norte-Sul</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Conteúdo Principal */}
      <div className="flex flex-1 overflow-hidden">
        {/* Área dos Gráficos */}
        <div 
          ref={containerRef}
          className="flex-1 flex flex-col relative"
          style={{ userSelect: isDragging ? 'none' : 'auto' }}
        >
          {/* Perfil Leste-Oeste */}
          <div 
            className="relative border-b border-border bg-card"
            style={{ height: `${dividerPosition}%` }}
          >
            <div className="absolute top-2 left-4 z-10 flex items-center gap-2 px-3 py-1.5 bg-orange-500/10 border border-orange-500/30 rounded-full">
              <div className="w-2 h-2 rounded-full bg-orange-500" />
              <span className="text-xs font-medium text-orange-500">Seção Leste-Oeste</span>
              <span className="text-xs text-muted-foreground">{dataEW.start.name} → {dataEW.end.name}</span>
            </div>
            <ProfileChart
              data={dataEW}
              color="#f97316"
              onFeatureClick={setSelectedFeature}
              selectedFeature={selectedFeature}
              cursorPosition={cursorPositionEW}
              onCursorMove={setCursorPositionEW}
              onFeatureHover={setHoveredFeature}
              height={Math.floor((window.innerHeight - 200) * dividerPosition / 100)}
            />
          </div>

          {/* Divisor arrastável */}
          <div
            className={`absolute left-0 right-0 h-2 cursor-row-resize z-20 flex items-center justify-center ${isDragging ? 'bg-primary' : 'bg-border hover:bg-primary/50'}`}
            style={{ top: `calc(${dividerPosition}% - 4px)` }}
            onMouseDown={handleDividerMouseDown}
          >
            <div className="w-12 h-1 rounded-full bg-muted-foreground/50" />
          </div>

          {/* Perfil Norte-Sul */}
          <div 
            className="relative bg-card"
            style={{ height: `${100 - dividerPosition}%` }}
          >
            <div className="absolute top-2 left-4 z-10 flex items-center gap-2 px-3 py-1.5 bg-green-500/10 border border-green-500/30 rounded-full">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span className="text-xs font-medium text-green-500">Seção Norte-Sul</span>
              <span className="text-xs text-muted-foreground">{dataNS.start.name} → {dataNS.end.name}</span>
            </div>
            <ProfileChart
              data={dataNS}
              color="#22c55e"
              onFeatureClick={setSelectedFeature}
              selectedFeature={selectedFeature}
              cursorPosition={cursorPositionNS}
              onCursorMove={setCursorPositionNS}
              onFeatureHover={setHoveredFeature}
              height={Math.floor((window.innerHeight - 200) * (100 - dividerPosition) / 100)}
            />
          </div>
        </div>

        {/* Painel de Detalhes */}
        {displayedFeature && (
          <div className="w-80 border-l border-border bg-white dark:bg-gray-900 flex flex-col shadow-lg">
            <div className="flex items-center justify-between p-4 border-b border-border bg-white dark:bg-gray-900">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                {displayedFeature.type === 'city' && <Building className="w-4 h-4 text-red-500" />}
                {displayedFeature.type === 'mountain' && <Mountain className="w-4 h-4 text-purple-500" />}
                {(displayedFeature.type === 'river' || displayedFeature.type === 'lake' || displayedFeature.type === 'sea') && <Waves className="w-4 h-4 text-blue-500" />}
                {displayedFeature.type === 'region' && <MapPin className="w-4 h-4 text-orange-500" />}
                {displayedFeature.name}
              </h3>
              {selectedFeature && (
                <button
                  onClick={() => setSelectedFeature(null)}
                  className="p-1 hover:bg-accent rounded"
                >
                  <X className="w-4 h-4 text-muted-foreground" />
                </button>
              )}
            </div>
            
            <ScrollArea className="flex-1 bg-white dark:bg-gray-900">
              <div className="p-4 space-y-4">
                {/* Informações básicas */}
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-3">
                    <div className="text-muted-foreground text-xs mb-1">Distância</div>
                    <div className="font-medium text-foreground">{displayedFeature.d_km.toFixed(1)} km</div>
                  </div>
                  <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-3">
                    <div className="text-muted-foreground text-xs mb-1">Altitude</div>
                    <div className="font-medium text-foreground">{displayedFeature.elev_m.toFixed(0)}m</div>
                  </div>
                </div>

                {/* Descrição */}
                {displayedFeature.info.summary && (
                  <div className="bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Info className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      <span className="text-sm font-medium text-blue-600 dark:text-blue-400">Sobre</span>
                    </div>
                    <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                      {displayedFeature.info.summary}
                    </p>
                  </div>
                )}

                {/* Referências Bíblicas */}
                {displayedFeature.references && displayedFeature.references.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Book className="w-4 h-4 text-primary" />
                      <span className="text-sm font-medium text-foreground">Referências Bíblicas</span>
                    </div>
                    <div className="space-y-2">
                      {displayedFeature.references.map((ref, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-2 px-3 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors cursor-pointer"
                        >
                          <ChevronRight className="w-3 h-3 text-muted-foreground" />
                          <span className="text-foreground">
                            {ref.book} {ref.chapter}:{ref.verses}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
          </div>
        )}
      </div>

      {/* Rodapé com estatísticas */}
      <div className="flex-shrink-0 border-t border-border bg-card px-4 py-2">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-6">
            <span><strong className="text-foreground">{totalFeatures}</strong> Locais Bíblicos</span>
            <span><strong className="text-foreground">{totalDistance.toFixed(0)} km</strong> Distância Total</span>
            <span><strong className="text-foreground">{minElevation}m</strong> Ponto Mais Baixo</span>
            <span><strong className="text-foreground">{maxElevation}m</strong> Ponto Mais Alto</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-red-500" />
              <span>Cidades</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-purple-500" />
              <span>Montes</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-blue-500" />
              <span>Águas</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-orange-500" />
              <span>Regiões</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

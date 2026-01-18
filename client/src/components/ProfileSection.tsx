import { useRef, useEffect, useState, useCallback } from 'react';
import * as d3 from 'd3';
import { MapPin, Mountain, Waves, Building, ChevronRight } from 'lucide-react';

// Tipos para os dados do perfil
interface Sample {
  d_km: number;
  lat: number;
  lon: number;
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
  lat: number;
  lon: number;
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
  features: Feature[];
}

interface ProfileSectionProps {
  data: ProfileData;
  onFeatureClick: (feature: Feature) => void;
  selectedFeature: Feature | null;
  color?: string;
  height?: number;
}

export default function ProfileSection({
  data,
  onFeatureClick,
  selectedFeature,
  color = '#3b82f6',
  height = 300
}: ProfileSectionProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height });
  const [cursorData, setCursorData] = useState<{
    x: number;
    d_km: number;
    elev_m: number;
    visible: boolean;
  }>({ x: 0, d_km: 0, elev_m: 0, visible: false });

  // Configuração das margens
  const margin = { top: 40, right: 30, bottom: 50, left: 60 };
  const innerWidth = dimensions.width - margin.left - margin.right;
  const innerHeight = dimensions.height - margin.top - margin.bottom;

  // Atualizar dimensões quando o container redimensionar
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

  // Criar escalas
  const xScale = d3.scaleLinear()
    .domain([0, data.total_distance_km])
    .range([0, innerWidth]);

  const yScale = d3.scaleLinear()
    .domain([data.min_elevation_m - 50, data.max_elevation_m + 100])
    .range([innerHeight, 0]);

  // Criar linha do perfil
  const areaGenerator = d3.area<Sample>()
    .x(d => xScale(d.d_km))
    .y0(innerHeight)
    .y1(d => yScale(d.elev_m))
    .curve(d3.curveMonotoneX);

  const lineGenerator = d3.line<Sample>()
    .x(d => xScale(d.d_km))
    .y(d => yScale(d.elev_m))
    .curve(d3.curveMonotoneX);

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

  // Handler do mouse
  const handleMouseMove = useCallback((event: React.MouseEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return;

    const rect = svg.getBoundingClientRect();
    const x = event.clientX - rect.left - margin.left;
    
    if (x >= 0 && x <= innerWidth) {
      const d_km = xScale.invert(x);
      const elev_m = findElevation(d_km);
      setCursorData({
        x: x + margin.left,
        d_km,
        elev_m,
        visible: true
      });
    }
  }, [xScale, innerWidth, margin.left, findElevation]);

  const handleMouseLeave = useCallback(() => {
    setCursorData(prev => ({ ...prev, visible: false }));
  }, []);

  // Ícone para cada tipo de feature
  const getFeatureIcon = (type: string) => {
    switch (type) {
      case 'city': return <Building className="w-3 h-3" />;
      case 'mountain': return <Mountain className="w-3 h-3" />;
      case 'river': return <Waves className="w-3 h-3" />;
      case 'lake':
      case 'sea': return <Waves className="w-3 h-3" />;
      default: return <MapPin className="w-3 h-3" />;
    }
  };

  // Cor para cada tipo de feature
  const getFeatureColor = (type: string) => {
    switch (type) {
      case 'city': return '#ef4444'; // vermelho
      case 'mountain': return '#a855f7'; // roxo
      case 'river':
      case 'lake':
      case 'sea': return '#3b82f6'; // azul
      default: return '#f59e0b'; // laranja
    }
  };

  return (
    <div ref={containerRef} className="w-full bg-slate-900/50 rounded-lg p-4 border border-slate-700">
      {/* Título da seção */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
          {data.title}
        </h3>
        <div className="text-sm text-slate-400">
          {data.start.name} <ChevronRight className="inline w-4 h-4" /> {data.end.name}
        </div>
      </div>

      {/* Gráfico SVG */}
      <svg
        ref={svgRef}
        width={dimensions.width}
        height={dimensions.height}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="cursor-crosshair"
      >
        {/* Definições de gradientes */}
        <defs>
          {/* Gradiente para a área do perfil */}
          <linearGradient id={`areaGradient-${data.section_id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.6" />
            <stop offset="100%" stopColor={color} stopOpacity="0.1" />
          </linearGradient>
          
          {/* Gradiente para o cursor vertical */}
          <linearGradient id={`cursorGradient-${data.section_id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#60a5fa" stopOpacity="1" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.8" />
          </linearGradient>

          {/* Filtro de glow para o cursor */}
          <filter id={`cursorGlow-${data.section_id}`}>
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Grupo principal com margem */}
        <g transform={`translate(${margin.left}, ${margin.top})`}>
          {/* Linhas de grade horizontais */}
          {yScale.ticks(5).map((tick, i) => (
            <g key={i}>
              <line
                x1={0}
                x2={innerWidth}
                y1={yScale(tick)}
                y2={yScale(tick)}
                stroke="#334155"
                strokeDasharray="4,4"
              />
              <text
                x={-10}
                y={yScale(tick)}
                textAnchor="end"
                alignmentBaseline="middle"
                fill="#94a3b8"
                fontSize="11"
              >
                {tick}m
              </text>
            </g>
          ))}

          {/* Linha do nível do mar */}
          <line
            x1={0}
            x2={innerWidth}
            y1={yScale(0)}
            y2={yScale(0)}
            stroke="#60a5fa"
            strokeWidth="1"
            strokeDasharray="8,4"
          />
          <text
            x={innerWidth + 5}
            y={yScale(0)}
            fill="#60a5fa"
            fontSize="10"
            alignmentBaseline="middle"
          >
            Nível do Mar
          </text>

          {/* Área preenchida do perfil */}
          <path
            d={areaGenerator(data.samples) || ''}
            fill={`url(#areaGradient-${data.section_id})`}
          />

          {/* Linha do perfil */}
          <path
            d={lineGenerator(data.samples) || ''}
            fill="none"
            stroke={color}
            strokeWidth="2"
          />

          {/* Features (cidades, montes, etc.) */}
          {data.features.map((feature) => {
            const x = xScale(feature.d_km);
            const y = yScale(feature.elev_m);
            const isSelected = selectedFeature?.id === feature.id;
            const featureColor = getFeatureColor(feature.type);

            return (
              <g
                key={feature.id}
                transform={`translate(${x}, ${y})`}
                onClick={() => onFeatureClick(feature)}
                className="cursor-pointer"
                style={{ pointerEvents: 'all' }}
              >
                {/* Linha vertical até o eixo X */}
                <line
                  x1={0}
                  y1={0}
                  x2={0}
                  y2={innerHeight - y}
                  stroke={featureColor}
                  strokeWidth="1"
                  strokeDasharray="2,2"
                  opacity="0.5"
                />

                {/* Círculo do marcador */}
                <circle
                  r={isSelected ? 8 : 6}
                  fill={featureColor}
                  stroke="white"
                  strokeWidth="2"
                  className="transition-all duration-200 hover:scale-125"
                  style={{
                    filter: isSelected ? 'drop-shadow(0 0 6px ' + featureColor + ')' : 'none',
                    cursor: 'pointer',
                    pointerEvents: 'all'
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    onFeatureClick(feature);
                  }}
                />

                {/* Nome do feature (acima do ponto) */}
                <text
                  y={-12}
                  textAnchor="middle"
                  fill="white"
                  fontSize="10"
                  fontWeight={isSelected ? 'bold' : 'normal'}
                  className="pointer-events-none"
                >
                  {feature.name}
                </text>
              </g>
            );
          })}

          {/* Cursor vertical */}
          {cursorData.visible && (
            <g>
              {/* Linha vertical com gradiente */}
              <line
                x1={cursorData.x - margin.left}
                y1={0}
                x2={cursorData.x - margin.left}
                y2={innerHeight}
                stroke={`url(#cursorGradient-${data.section_id})`}
                strokeWidth="2"
                filter={`url(#cursorGlow-${data.section_id})`}
              />

              {/* Ponto no perfil */}
              <circle
                cx={cursorData.x - margin.left}
                cy={yScale(cursorData.elev_m)}
                r={5}
                fill="#60a5fa"
                stroke="white"
                strokeWidth="2"
              />

              {/* Caixa de informações */}
              <g transform={`translate(${cursorData.x - margin.left + 10}, ${Math.min(yScale(cursorData.elev_m), innerHeight - 50)})`}>
                <rect
                  x={0}
                  y={-15}
                  width={90}
                  height={35}
                  fill="rgba(15, 23, 42, 0.9)"
                  stroke="#3b82f6"
                  strokeWidth="1"
                  rx="4"
                />
                <text x={8} y={0} fill="#60a5fa" fontSize="11" fontWeight="bold">
                  {cursorData.d_km.toFixed(1)} km
                </text>
                <text x={8} y={14} fill="#94a3b8" fontSize="10">
                  {cursorData.elev_m.toFixed(0)}m altitude
                </text>
              </g>
            </g>
          )}

          {/* Eixo X (distância) */}
          <g transform={`translate(0, ${innerHeight})`}>
            <line x1={0} x2={innerWidth} y1={0} y2={0} stroke="#475569" />
            {xScale.ticks(10).map((tick, i) => (
              <g key={i} transform={`translate(${xScale(tick)}, 0)`}>
                <line y1={0} y2={6} stroke="#475569" />
                <text
                  y={20}
                  textAnchor="middle"
                  fill="#94a3b8"
                  fontSize="11"
                >
                  {tick} km
                </text>
              </g>
            ))}
            <text
              x={innerWidth / 2}
              y={40}
              textAnchor="middle"
              fill="#64748b"
              fontSize="12"
            >
              Distância
            </text>
          </g>
        </g>
      </svg>

      {/* Legenda de features */}
      <div className="flex flex-wrap gap-4 mt-4 text-xs text-slate-400">
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <span>Cidades</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded-full bg-purple-500" />
          <span>Montes</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded-full bg-blue-500" />
          <span>Águas</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded-full bg-orange-500" />
          <span>Regiões</span>
        </div>
      </div>
    </div>
  );
}

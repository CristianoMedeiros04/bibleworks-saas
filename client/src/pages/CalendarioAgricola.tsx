import { useState, useMemo, useCallback } from 'react';
import { Search, ChevronRight, ChevronDown, Calendar, Folder, BookOpen, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import calendarData from '@/data/calendar/CalendarData.json';

// Types
interface SolarMonth {
  id: string;
  label: string;
  order: number;
}

interface ApproxSegment {
  start_solar_month: number;
  start_fraction: number;
  end_solar_month: number;
  end_fraction: number;
}

interface SeasonPhase {
  season: string;
  phase: string;
}

interface LunarMonth {
  id: string;
  label: string;
  alt_name: string | null;
  order: number;
  solar_range_label: string;
  approx_segment: ApproxSegment;
  season_phase: SeasonPhase;
  agriculture: string[];
  rains: string[];
  feasts: string[];
  description: string;
  references: string[];
}

interface Feast {
  id: string;
  number: number;
  label: string;
  hebrew: string;
  alt_name?: string;
  category: string;
  primary_refs: string[];
  lunar_date: string;
  months_hint: string[];
  duration: string;
  description: string;
  significance: string;
  references: string[];
}

interface CalendarDataType {
  solar_months: SolarMonth[];
  lunar_months: LunarMonth[];
  feasts: Feast[];
}

type SelectionType = 'lunar' | 'solar' | 'feast' | null;

interface Selection {
  type: SelectionType;
  id: string;
}

// Helper functions
const polarToXY = (angle: number, radius: number, cx: number, cy: number) => {
  const rad = (angle - 90) * (Math.PI / 180);
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad)
  };
};

const arcPath = (
  startAngle: number,
  endAngle: number,
  innerRadius: number,
  outerRadius: number,
  cx: number,
  cy: number
): string => {
  const start1 = polarToXY(startAngle, outerRadius, cx, cy);
  const end1 = polarToXY(endAngle, outerRadius, cx, cy);
  const start2 = polarToXY(endAngle, innerRadius, cx, cy);
  const end2 = polarToXY(startAngle, innerRadius, cx, cy);
  
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;
  
  return `
    M ${start1.x} ${start1.y}
    A ${outerRadius} ${outerRadius} 0 ${largeArc} 1 ${end1.x} ${end1.y}
    L ${start2.x} ${start2.y}
    A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${end2.x} ${end2.y}
    Z
  `;
};

// Season colors for the inner ring based on lunar month
const getSeasonRingColor = (monthId: string): string => {
  const seasonColors: Record<string, string> = {
    'siva': '#FDBA74',
    'tamuz': '#EA580C',
    'abe': '#EA580C',
    'elul': '#FDBA74',
    'tisri': 'transparent',
    'marquesva': 'transparent',
    'quisleu': '#93C5FD',
    'tebete': '#1D4ED8',
    'sebate': '#93C5FD',
    'adar': '#93C5FD',
    'nisa': '#93C5FD',
    'zive': 'transparent',
  };
  return seasonColors[monthId] || 'transparent';
};

// Feast numbers to display in each month
const getFeastNumbersForMonth = (monthId: string): { numbers: number[], color: string } => {
  const feastMap: Record<string, { numbers: number[], color: string }> = {
    'nisa': { numbers: [1, 2, 3], color: '#DC2626' },
    'siva': { numbers: [4], color: '#DC2626' },
    'tisri': { numbers: [5, 6, 7], color: '#DC2626' },
    'quisleu': { numbers: [8], color: '#2563EB' },
    'adar': { numbers: [9], color: '#2563EB' },
  };
  return feastMap[monthId] || { numbers: [], color: '#DC2626' };
};

// Component
export default function CalendarioAgricola() {
  const data = calendarData as CalendarDataType;
  const [selection, setSelection] = useState<Selection | null>(null);
  const [hoveredSolar, setHoveredSolar] = useState<number | null>(null);
  const [hoveredLunar, setHoveredLunar] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set(['ancient', 'recent']));
  const [leftPanelWidth, setLeftPanelWidth] = useState(25);
  const [isResizing, setIsResizing] = useState(false);

  // SVG dimensions
  const size = 500;
  const cx = size / 2;
  const cy = size / 2;
  const outerRadius = 240;
  const solarRingWidth = 70;
  const lunarRingWidth = 85;
  const solarInnerRadius = outerRadius - solarRingWidth;
  const lunarInnerRadius = solarInnerRadius - lunarRingWidth;

  // Separate feasts into ancient and recent
  const ancientFeasts = data.feasts.filter(f => f.number >= 1 && f.number <= 7);
  const recentFeasts = data.feasts.filter(f => f.number >= 8 && f.number <= 10);

  // Filter feasts based on search
  const filteredAncientFeasts = useMemo(() => {
    if (!searchTerm) return ancientFeasts;
    const lowerTerm = searchTerm.toLowerCase();
    return ancientFeasts.filter(f => 
      f.label.toLowerCase().includes(lowerTerm) ||
      f.hebrew.toLowerCase().includes(lowerTerm) ||
      f.description.toLowerCase().includes(lowerTerm)
    );
  }, [ancientFeasts, searchTerm]);

  const filteredRecentFeasts = useMemo(() => {
    if (!searchTerm) return recentFeasts;
    const lowerTerm = searchTerm.toLowerCase();
    return recentFeasts.filter(f => 
      f.label.toLowerCase().includes(lowerTerm) ||
      f.hebrew.toLowerCase().includes(lowerTerm) ||
      f.description.toLowerCase().includes(lowerTerm)
    );
  }, [recentFeasts, searchTerm]);

  // Calculate angles for solar months
  const solarSegments = useMemo(() => {
    return data.solar_months.map((month, index) => ({
      ...month,
      startAngle: index * 30,
      endAngle: (index + 1) * 30
    }));
  }, [data.solar_months]);

  // Calculate angles for lunar months
  const lunarSegments = useMemo(() => {
    return data.lunar_months.map((month) => {
      const { start_solar_month, start_fraction, end_solar_month, end_fraction } = month.approx_segment;
      const startAngle = ((start_solar_month - 1) + start_fraction) * 30;
      let endAngle = ((end_solar_month - 1) + end_fraction) * 30;
      if (endAngle < startAngle) endAngle += 360;
      return { ...month, startAngle, endAngle };
    });
  }, [data.lunar_months]);

  // Find lunar months that overlap with a solar month
  const getLunarMonthsForSolar = useCallback((solarOrder: number) => {
    const solarStartAngle = (solarOrder - 1) * 30;
    const solarEndAngle = solarOrder * 30;
    return lunarSegments.filter(lunar => 
      (lunar.startAngle < solarEndAngle && lunar.endAngle > solarStartAngle)
    );
  }, [lunarSegments]);

  // Find solar months that overlap with a lunar month
  const getSolarMonthsForLunar = useCallback((lunarMonth: typeof lunarSegments[0]) => {
    return solarSegments.filter(solar => {
      const solarStart = solar.startAngle;
      const solarEnd = solar.endAngle;
      return (lunarMonth.startAngle < solarEnd && lunarMonth.endAngle > solarStart);
    });
  }, [solarSegments]);

  // Handle selection
  const handleSelect = (type: SelectionType, id: string) => {
    if (selection?.type === type && selection?.id === id) {
      setSelection(null);
    } else {
      setSelection({ type, id });
    }
  };

  // Handle solar month click
  const handleSolarClick = (solarOrder: number) => {
    const lunarMonths = getLunarMonthsForSolar(solarOrder);
    if (lunarMonths.length > 0) {
      handleSelect('lunar', lunarMonths[0].id);
    }
  };

  // Get selected item details
  const getSelectedDetails = useCallback(() => {
    if (!selection) return null;

    switch (selection.type) {
      case 'lunar': {
        const month = data.lunar_months.find(m => m.id === selection.id);
        if (!month) return null;
        const relatedFeasts = data.feasts.filter(f => month.feasts.includes(f.id));
        return { type: 'lunar', data: month, relatedFeasts };
      }
      case 'feast': {
        const feast = data.feasts.find(f => f.id === selection.id);
        return feast ? { type: 'feast', data: feast } : null;
      }
      default:
        return null;
    }
  }, [selection, data]);

  const selectedDetails = getSelectedDetails();

  // Check if a solar month should be highlighted
  const isSolarHighlighted = (solarOrder: number) => {
    if (hoveredSolar === solarOrder) return true;
    if (hoveredLunar) {
      const lunar = lunarSegments.find(l => l.id === hoveredLunar);
      if (lunar) {
        const solarMonths = getSolarMonthsForLunar(lunar);
        return solarMonths.some(s => s.order === solarOrder);
      }
    }
    return false;
  };

  // Check if a lunar month should be highlighted
  const isLunarHighlighted = (lunarId: string) => {
    if (hoveredLunar === lunarId) return true;
    if (hoveredSolar) {
      const lunarMonths = getLunarMonthsForSolar(hoveredSolar);
      return lunarMonths.some(l => l.id === lunarId);
    }
    return false;
  };

  const toggleCategoria = (categoriaId: string) => {
    setExpandedCategories(prev => {
      const next = new Set(prev);
      if (next.has(categoriaId)) {
        next.delete(categoriaId);
      } else {
        next.add(categoriaId);
      }
      return next;
    });
  };

  const handleMouseDown = () => {
    setIsResizing(true);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isResizing) return;
    const container = e.currentTarget as HTMLElement;
    const rect = container.getBoundingClientRect();
    const newWidth = ((e.clientX - rect.left) / rect.width) * 100;
    setLeftPanelWidth(Math.min(Math.max(newWidth, 15), 40));
  };

  const handleMouseUp = () => {
    setIsResizing(false);
  };

  const totalFeasts = ancientFeasts.length + recentFeasts.length;

  return (
    <div 
      className="flex bg-background overflow-hidden" 
      style={{ height: '100%', minHeight: '100%' }}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* Painel Esquerdo - Menu de Festas */}
      <div 
        className="flex flex-col border-r border-border bg-card"
        style={{ width: `${leftPanelWidth}%` }}
      >
        {/* Header com título e campo de pesquisa */}
        <div className="flex-shrink-0 p-4 border-b border-border">
          <div className="flex items-center gap-2 mb-3">
            <Calendar className="w-5 h-5 text-amber-600" />
            <h2 className="text-lg font-bold text-foreground">Calendário Judaico</h2>
            <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
              {totalFeasts}
            </span>
          </div>
          
          {/* Campo de pesquisa */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Buscar festa..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>

        {/* Lista de categorias e festas */}
        <ScrollArea className="flex-1">
          <div className="p-2">
            {/* Festas Antigas */}
            {(filteredAncientFeasts.length > 0 || !searchTerm) && (
              <div className="mb-1">
                <button
                  onClick={() => toggleCategoria('ancient')}
                  className="w-full flex items-center gap-2 px-3 py-2 text-left hover:bg-accent rounded-md transition-colors"
                >
                  {expandedCategories.has('ancient') ? (
                    <ChevronDown className="w-4 h-4 text-muted-foreground" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  )}
                  <Folder className="w-4 h-4 text-red-600" />
                  <span className="font-medium text-foreground">Festas Antigas</span>
                  <span className="ml-auto text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                    {filteredAncientFeasts.length}
                  </span>
                </button>
                
                {expandedCategories.has('ancient') && (
                  <div className="ml-6 mt-1 space-y-1">
                    {filteredAncientFeasts.map((feast) => (
                      <button
                        key={feast.id}
                        onClick={() => handleSelect('feast', feast.id)}
                        className={`w-full flex items-center gap-2 px-3 py-2 text-left rounded-md transition-colors ${
                          selection?.type === 'feast' && selection?.id === feast.id
                            ? 'bg-primary/10 text-primary'
                            : 'hover:bg-accent text-foreground'
                        }`}
                      >
                        <span className="w-5 h-5 rounded-full bg-red-600 text-white text-xs flex items-center justify-center font-bold flex-shrink-0">
                          {feast.number}
                        </span>
                        <span className="text-sm font-medium truncate">{feast.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Festas Recentes */}
            {(filteredRecentFeasts.length > 0 || !searchTerm) && (
              <div className="mb-1">
                <button
                  onClick={() => toggleCategoria('recent')}
                  className="w-full flex items-center gap-2 px-3 py-2 text-left hover:bg-accent rounded-md transition-colors"
                >
                  {expandedCategories.has('recent') ? (
                    <ChevronDown className="w-4 h-4 text-muted-foreground" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  )}
                  <Folder className="w-4 h-4 text-blue-600" />
                  <span className="font-medium text-foreground">Festas Recentes</span>
                  <span className="ml-auto text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                    {filteredRecentFeasts.length}
                  </span>
                </button>
                
                {expandedCategories.has('recent') && (
                  <div className="ml-6 mt-1 space-y-1">
                    {filteredRecentFeasts.map((feast) => (
                      <button
                        key={feast.id}
                        onClick={() => handleSelect('feast', feast.id)}
                        className={`w-full flex items-center gap-2 px-3 py-2 text-left rounded-md transition-colors ${
                          selection?.type === 'feast' && selection?.id === feast.id
                            ? 'bg-primary/10 text-primary'
                            : 'hover:bg-accent text-foreground'
                        }`}
                      >
                        <span className="w-5 h-5 rounded-full bg-blue-600 text-white text-xs flex items-center justify-center font-bold flex-shrink-0">
                          {feast.number}
                        </span>
                        <span className="text-sm font-medium truncate">{feast.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </ScrollArea>
      </div>

      {/* Divisor redimensionável */}
      <div
        className={`w-1 cursor-col-resize hover:bg-blue-500 transition-colors ${isResizing ? 'bg-blue-500' : 'bg-border'}`}
        onMouseDown={handleMouseDown}
      />

      {/* Painel Direito - Calendário e Detalhes */}
      <div 
        className="flex-1 flex bg-muted/30 overflow-hidden"
        style={{ width: `${100 - leftPanelWidth}%` }}
      >
        {/* Área do Calendário */}
        <div className="flex-1 flex items-center justify-center p-4">
          <svg 
            viewBox={`0 0 ${size} ${size}`} 
            className="w-auto h-auto max-w-full max-h-[calc(100vh-80px)]"
            style={{ aspectRatio: '1/1' }}
          >
            {/* Outer ring - Solar months (white) */}
            {solarSegments.map((month) => {
              const highlighted = isSolarHighlighted(month.order);
              const isSelected = selection?.type === 'lunar' && getLunarMonthsForSolar(month.order).some(l => l.id === selection.id);
              
              return (
                <g key={month.id}>
                  <path
                    d={arcPath(month.startAngle, month.endAngle, solarInnerRadius, outerRadius, cx, cy)}
                    fill={isSelected ? '#E7E5E4' : highlighted ? '#F5F5F4' : '#FFFFFF'}
                    stroke="#A8A29E"
                    strokeWidth="1"
                    className="cursor-pointer transition-all duration-200"
                    onMouseEnter={() => setHoveredSolar(month.order)}
                    onMouseLeave={() => setHoveredSolar(null)}
                    onClick={() => handleSolarClick(month.order)}
                  />
                  {(() => {
                    const midAngle = (month.startAngle + month.endAngle) / 2;
                    const labelRadius = outerRadius - solarRingWidth / 2;
                    const pos = polarToXY(midAngle, labelRadius, cx, cy);
                    const rotation = midAngle > 90 && midAngle < 270 ? midAngle + 180 : midAngle;
                    return (
                      <text
                        x={pos.x}
                        y={pos.y}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        transform={`rotate(${rotation}, ${pos.x}, ${pos.y})`}
                        className="text-[9px] font-medium fill-stone-600 pointer-events-none select-none"
                      >
                        {month.label}
                      </text>
                    );
                  })()}
                </g>
              );
            })}

            {/* Middle ring - Lunar months (white) */}
            {lunarSegments.map((month) => {
              const highlighted = isLunarHighlighted(month.id);
              const isSelected = selection?.type === 'lunar' && selection?.id === month.id;
              const feastInfo = getFeastNumbersForMonth(month.id);
              
              return (
                <g key={month.id}>
                  <path
                    d={arcPath(month.startAngle, month.endAngle, lunarInnerRadius, solarInnerRadius, cx, cy)}
                    fill={isSelected ? '#E7E5E4' : highlighted ? '#F5F5F4' : '#FFFFFF'}
                    stroke="#78716C"
                    strokeWidth="1"
                    className="cursor-pointer transition-all duration-200"
                    onMouseEnter={() => setHoveredLunar(month.id)}
                    onMouseLeave={() => setHoveredLunar(null)}
                    onClick={() => handleSelect('lunar', month.id)}
                  />
                  {(() => {
                    const midAngle = (month.startAngle + month.endAngle) / 2;
                    const labelRadius = solarInnerRadius - lunarRingWidth / 2 + 5;
                    const pos = polarToXY(midAngle, labelRadius, cx, cy);
                    const rotation = midAngle > 90 && midAngle < 270 ? midAngle + 180 : midAngle;
                    return (
                      <text
                        x={pos.x}
                        y={pos.y}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        transform={`rotate(${rotation}, ${pos.x}, ${pos.y})`}
                        className="text-[10px] font-semibold fill-stone-700 pointer-events-none select-none"
                      >
                        {month.label}
                      </text>
                    );
                  })()}
                  {feastInfo.numbers.length > 0 && (() => {
                    const midAngle = (month.startAngle + month.endAngle) / 2;
                    const numberRadius = lunarInnerRadius + 15;
                    const pos = polarToXY(midAngle, numberRadius, cx, cy);
                    return (
                      <text
                        x={pos.x}
                        y={pos.y}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="text-[9px] font-bold pointer-events-none select-none"
                        fill={feastInfo.color}
                      >
                        {feastInfo.numbers.join(', ')}
                      </text>
                    );
                  })()}
                </g>
              );
            })}

            {/* Inner ring - Seasons (colored) - fills to center */}
            {lunarSegments.map((month) => {
              const seasonColor = getSeasonRingColor(month.id);
              
              return (
                <g key={`season-${month.id}`}>
                  <path
                    d={arcPath(month.startAngle, month.endAngle, 0, lunarInnerRadius, cx, cy)}
                    fill={seasonColor}
                    stroke={seasonColor === 'transparent' ? '#D6D3D1' : '#78716C'}
                    strokeWidth="1"
                    className="transition-all duration-200"
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {/* Painel de Detalhes */}
        <div className="w-72 flex-shrink-0 border-l border-border bg-card p-4 overflow-y-auto">
          {selectedDetails ? (
            <>
              {selectedDetails.type === 'lunar' && (() => {
                const { data: month, relatedFeasts } = selectedDetails as any;
                return (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Badge 
                        variant="outline" 
                        className={`text-xs ${month.season_phase.season === 'Verão' 
                          ? 'bg-orange-100 text-orange-800 border-orange-300' 
                          : 'bg-blue-100 text-blue-800 border-blue-300'
                        }`}
                      >
                        {month.season_phase.season}
                      </Badge>
                      <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setSelection(null)}>
                        <X className="w-3 h-3" />
                      </Button>
                    </div>

                    <div>
                      <h2 className="text-xl font-bold text-foreground">{month.label}</h2>
                      <p className="text-sm text-muted-foreground">{month.solar_range_label}</p>
                    </div>

                    <p className="text-sm text-foreground">{month.description}</p>

                    {month.agriculture.length > 0 && (
                      <div>
                        <h4 className="text-xs font-semibold text-muted-foreground uppercase mb-1">Agricultura</h4>
                        <div className="flex flex-wrap gap-1">
                          {month.agriculture.map((item: string, i: number) => (
                            <Badge key={i} variant="secondary" className="text-xs">{item}</Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {month.rains.length > 0 && (
                      <div>
                        <h4 className="text-xs font-semibold text-muted-foreground uppercase mb-1">Chuvas</h4>
                        <p className="text-sm text-foreground">{month.rains.join(', ')}</p>
                      </div>
                    )}

                    {relatedFeasts.length > 0 && (
                      <div>
                        <h4 className="text-xs font-semibold text-muted-foreground uppercase mb-1">Festas</h4>
                        <div className="space-y-1">
                          {relatedFeasts.map((feast: Feast) => (
                            <button
                              key={feast.id}
                              onClick={() => handleSelect('feast', feast.id)}
                              className="w-full flex items-center gap-2 p-2 rounded-md hover:bg-accent text-left"
                            >
                              <span className={`w-5 h-5 rounded-full text-white text-xs flex items-center justify-center font-bold ${
                                feast.category === 'Antiga' ? 'bg-red-600' : 'bg-blue-600'
                              }`}>
                                {feast.number}
                              </span>
                              <span className="text-sm font-medium">{feast.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {month.references.length > 0 && (
                      <div>
                        <h4 className="text-xs font-semibold text-muted-foreground uppercase mb-1">Referências</h4>
                        <div className="flex flex-wrap gap-1">
                          {month.references.map((ref: string, i: number) => (
                            <Badge key={i} variant="outline" className="text-xs">{ref}</Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}

              {selectedDetails.type === 'feast' && (() => {
                const feast = selectedDetails.data as Feast;
                return (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Badge 
                        variant="outline" 
                        className={`text-xs ${feast.category === 'Antiga' 
                          ? 'bg-red-100 text-red-800 border-red-300' 
                          : 'bg-blue-100 text-blue-800 border-blue-300'
                        }`}
                      >
                        {feast.category}
                      </Badge>
                      <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setSelection(null)}>
                        <X className="w-3 h-3" />
                      </Button>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className={`w-8 h-8 rounded-full text-white text-lg flex items-center justify-center font-bold ${
                        feast.category === 'Antiga' ? 'bg-red-600' : 'bg-blue-600'
                      }`}>
                        {feast.number}
                      </span>
                      <div>
                        <h2 className="text-xl font-bold text-foreground">{feast.label}</h2>
                        <p className="text-sm text-muted-foreground">{feast.hebrew}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="bg-muted/50 p-2 rounded">
                        <span className="text-xs text-muted-foreground">Data</span>
                        <p className="font-medium">{feast.lunar_date}</p>
                      </div>
                      <div className="bg-muted/50 p-2 rounded">
                        <span className="text-xs text-muted-foreground">Duração</span>
                        <p className="font-medium">{feast.duration}</p>
                      </div>
                    </div>

                    <p className="text-sm text-foreground">{feast.description}</p>

                    <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-3">
                      <h4 className="text-xs font-semibold text-amber-800 dark:text-amber-200 uppercase mb-1">Significado Tipológico</h4>
                      <p className="text-sm text-amber-700 dark:text-amber-300">{feast.significance}</p>
                    </div>

                    {feast.references.length > 0 && (
                      <div>
                        <h4 className="text-xs font-semibold text-muted-foreground uppercase mb-1">Referências ({feast.references.length})</h4>
                        <div className="flex flex-wrap gap-1">
                          {feast.references.map((ref, i) => (
                            <Badge key={i} variant="outline" className="text-xs">{ref}</Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                <BookOpen className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-muted-foreground mb-2">
                Selecione um Item
              </h3>
              <p className="text-sm text-muted-foreground max-w-xs">
                Clique em uma festa no menu à esquerda ou em um mês no calendário para ver os detalhes.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

import { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import { X, User, Church, Flame, BookOpen, Flag } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import {
  pentecostalEvents,
  pentecostalPeriods,
  formatYear,
  leaderTypeConfig,
  waveConfig,
  countryConfig,
  type PentecostalEvent,
  type ColumnType,
  type LeaderType,
  type MovementWave,
  type Country,
} from '../data/movimentoPentecostalData';

// Configurações de layout
const CONFIG = {
  baseRowHeight: 40,
  referenceLineOffset: 80,
  yearStart: 1830,
  yearEnd: 2025,
  yearStep: 5,
};

// Definição das 4 colunas conforme especificado
export const PENTECOSTAL_COLUMNS = [
  { id: 'lideres' as ColumnType, name: 'Líderes e Pioneiros', color: 'bg-blue-500', textColor: 'text-blue-700', gradientFrom: 'from-blue-800', gradientTo: 'to-blue-600' },
  { id: 'igrejas' as ColumnType, name: 'Igrejas e Denominações', color: 'bg-purple-500', textColor: 'text-purple-700', gradientFrom: 'from-purple-800', gradientTo: 'to-purple-600' },
  { id: 'eventos' as ColumnType, name: 'Avivamentos e Eventos', color: 'bg-orange-500', textColor: 'text-orange-700', gradientFrom: 'from-orange-700', gradientTo: 'to-orange-500' },
  { id: 'doutrinas' as ColumnType, name: 'Doutrinas e Controvérsias', color: 'bg-green-500', textColor: 'text-green-700', gradientFrom: 'from-green-800', gradientTo: 'to-green-600' },
] as const;

export type PentecostalColumnId = typeof PENTECOSTAL_COLUMNS[number]['id'];

// Definição dos tipos de líderes para filtros
export const LEADER_TYPE_FILTERS = [
  { id: 'fundador' as LeaderType, name: 'Fundador', icon: User, color: 'text-blue-700' },
  { id: 'evangelista' as LeaderType, name: 'Evangelista', icon: Flame, color: 'text-red-600' },
  { id: 'pastor' as LeaderType, name: 'Pastor/Bispo', icon: Church, color: 'text-violet-600' },
  { id: 'missionario' as LeaderType, name: 'Missionário', icon: Flag, color: 'text-emerald-600' },
  { id: 'teologo' as LeaderType, name: 'Teólogo', icon: BookOpen, color: 'text-amber-600' },
] as const;

export type LeaderTypeFilterId = typeof LEADER_TYPE_FILTERS[number]['id'];

// Definição das ondas do movimento para filtros
export const WAVE_FILTERS = [
  { id: 'classico' as MovementWave, name: 'Pentecostalismo Clássico', color: 'bg-blue-700' },
  { id: 'carismatico' as MovementWave, name: 'Movimento Carismático', color: 'bg-violet-600' },
  { id: 'neopentecostal' as MovementWave, name: 'Neopentecostalismo', color: 'bg-red-600' },
  { id: 'nova_reforma' as MovementWave, name: 'Nova Reforma Apostólica', color: 'bg-amber-600' },
] as const;

export type WaveFilterId = typeof WAVE_FILTERS[number]['id'];

// Definição dos países para filtros
export const COUNTRY_FILTERS = [
  { id: 'brasil' as Country, name: 'Brasil', flag: '🇧🇷' },
  { id: 'eua' as Country, name: 'Estados Unidos', flag: '🇺🇸' },
  { id: 'coreia' as Country, name: 'Coreia do Sul', flag: '🇰🇷' },
  { id: 'argentina' as Country, name: 'Argentina', flag: '🇦🇷' },
  { id: 'nigeria' as Country, name: 'Nigéria', flag: '🇳🇬' },
  { id: 'outros' as Country, name: 'Outros', flag: '🌍' },
] as const;

export type CountryFilterId = typeof COUNTRY_FILTERS[number]['id'];

// Gerar lista de anos
function generateYears(): number[] {
  const years: number[] = [];
  for (let year = CONFIG.yearStart; year <= CONFIG.yearEnd; year += CONFIG.yearStep) {
    years.push(year);
  }
  return years;
}

// Obter período para um ano específico
function getPeriodForYear(year: number): { period: typeof pentecostalPeriods[number] | null; isStart: boolean } {
  const period = pentecostalPeriods.find(p => year >= p.yearStart && year <= p.yearEnd);
  const isStart = period ? year === period.yearStart || (year < period.yearStart + CONFIG.yearStep && year >= period.yearStart) : false;
  return { period, isStart };
}

// Interface para detalhes do modal
interface DetailModal {
  event: PentecostalEvent;
}

// Interface para props do componente
interface MovimentoPentecostalTimelineProps {
  searchTerm?: string;
  visibleColumns?: Set<PentecostalColumnId>;
  visibleLeaderTypes?: Set<LeaderTypeFilterId>;
  visibleWaves?: Set<WaveFilterId>;
  visibleCountries?: Set<CountryFilterId>;
}

// Função para calcular colunas para evitar sobreposição
function calculateColumns<T extends { year: number; yearEnd?: number }>(items: T[], gapYears: number = 8): Map<T, number> {
  const columnMap = new Map<T, number>();
  const sortedItems = [...items].sort((a, b) => a.year - b.year);
  const columnEndYears: number[] = [];
  
  for (const item of sortedItems) {
    const itemEnd = item.yearEnd || item.year;
    let assignedColumn = -1;
    
    for (let col = 0; col < columnEndYears.length; col++) {
      if (columnEndYears[col] + gapYears < item.year) {
        assignedColumn = col;
        columnEndYears[col] = itemEnd;
        break;
      }
    }
    
    if (assignedColumn === -1) {
      assignedColumn = columnEndYears.length;
      columnEndYears.push(itemEnd);
    }
    
    columnMap.set(item, assignedColumn);
  }
  
  return columnMap;
}

// Garantir número mínimo de colunas
function ensureMinColumns(columnMap: Map<unknown, number>, minColumns: number): number {
  const maxCol = Math.max(0, ...Array.from(columnMap.values()));
  return Math.max(maxCol + 1, minColumns);
}

// Componente principal
export default function MovimentoPentecostalTimeline({ 
  searchTerm = '',
  visibleColumns,
  visibleLeaderTypes,
  visibleWaves,
  visibleCountries,
}: MovimentoPentecostalTimelineProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [currentYear, setCurrentYear] = useState(CONFIG.yearStart);
  const [selectedDetail, setSelectedDetail] = useState<DetailModal | null>(null);

  // Usar valores padrão se não fornecidos via props
  const activeColumns = visibleColumns || new Set(PENTECOSTAL_COLUMNS.map(c => c.id));
  const activeLeaderTypes = visibleLeaderTypes || new Set(LEADER_TYPE_FILTERS.map(l => l.id));
  const activeWaves = visibleWaves || new Set(WAVE_FILTERS.map(w => w.id));
  const activeCountries = visibleCountries || new Set(COUNTRY_FILTERS.map(c => c.id));

  const years = useMemo(() => generateYears(), []);

  // Calcular altura total
  const totalHeight = useMemo(() => {
    return years.length * CONFIG.baseRowHeight;
  }, [years]);

  // Handler de scroll
  const handleScroll = useCallback(() => {
    if (!scrollContainerRef.current) return;
    const scrollTop = scrollContainerRef.current.scrollTop;
    const yearIndex = Math.floor((scrollTop + CONFIG.referenceLineOffset) / CONFIG.baseRowHeight);
    const year = CONFIG.yearStart + (yearIndex * CONFIG.yearStep);
    setCurrentYear(Math.min(Math.max(year, CONFIG.yearStart), CONFIG.yearEnd));
  }, []);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, [handleScroll]);

  // Filtrar eventos
  const filteredEvents = useMemo(() => {
    return pentecostalEvents.filter(event => {
      // Filtrar por coluna
      if (!activeColumns.has(event.column)) return false;
      
      // Filtrar por onda
      if (!activeWaves.has(event.wave)) return false;
      
      // Filtrar por país
      if (!activeCountries.has(event.country)) return false;
      
      // Filtrar por tipo de líder (apenas para coluna de líderes)
      if (event.column === 'lideres' && event.leaderType) {
        if (!activeLeaderTypes.has(event.leaderType)) return false;
      }
      
      // Filtrar por termo de pesquisa
      if (searchTerm) {
        const term = searchTerm.toLowerCase();
        return event.title.toLowerCase().includes(term) || 
               (event.description?.toLowerCase().includes(term) ?? false);
      }
      
      return true;
    });
  }, [activeColumns, activeLeaderTypes, activeWaves, activeCountries, searchTerm]);

  // Separar eventos por coluna
  const eventsByColumn = useMemo(() => {
    const byColumn: Record<ColumnType, PentecostalEvent[]> = {
      lideres: [],
      igrejas: [],
      eventos: [],
      doutrinas: [],
    };
    
    filteredEvents.forEach(event => {
      byColumn[event.column].push(event);
    });
    
    return byColumn;
  }, [filteredEvents]);

  // Calcular colunas para cada grupo
  const lideresColumns = useMemo(() => calculateColumns(eventsByColumn.lideres, 8), [eventsByColumn.lideres]);
  const igrejasColumns = useMemo(() => calculateColumns(eventsByColumn.igrejas, 8), [eventsByColumn.igrejas]);
  const eventosColumns = useMemo(() => calculateColumns(eventsByColumn.eventos, 8), [eventsByColumn.eventos]);
  const doutrinasColumns = useMemo(() => calculateColumns(eventsByColumn.doutrinas, 8), [eventsByColumn.doutrinas]);

  // Número máximo de colunas em cada grupo
  const maxLideresCols = ensureMinColumns(lideresColumns, 3);
  const maxIgrejasCols = ensureMinColumns(igrejasColumns, 3);
  const maxEventosCols = ensureMinColumns(eventosColumns, 3);
  const maxDoutrinasCols = ensureMinColumns(doutrinasColumns, 3);

  // Cores de fundo para linhas alternadas
  const getRowBgColor = (index: number) => {
    if (index % 2 === 0) {
      return isDark ? 'bg-gray-900' : 'bg-gray-50/50';
    }
    return isDark ? 'bg-gray-850' : 'bg-white';
  };

  // Calcular posição e altura de uma barra
  const calculateBarPosition = (startYear: number, endYear?: number) => {
    const adjustedStart = Math.max(startYear, CONFIG.yearStart);
    const adjustedEnd = Math.min(endYear || startYear, CONFIG.yearEnd);
    
    if (adjustedStart > CONFIG.yearEnd || adjustedEnd < CONFIG.yearStart) {
      return null;
    }
    
    const startIndex = (adjustedStart - CONFIG.yearStart) / CONFIG.yearStep;
    const endIndex = (adjustedEnd - CONFIG.yearStart) / CONFIG.yearStep;
    const top = startIndex * CONFIG.baseRowHeight;
    const height = Math.max((endIndex - startIndex + 1) * CONFIG.baseRowHeight, CONFIG.baseRowHeight);
    return { top, height };
  };

  // Obter cor baseada na coluna e tipo
  const getEventColors = (event: PentecostalEvent) => {
    const columnColors: Record<ColumnType, { bg: string; border: string }> = {
      lideres: {
        bg: isDark ? 'bg-blue-900/80' : 'bg-blue-100',
        border: isDark ? 'border-blue-500' : 'border-blue-400',
      },
      igrejas: {
        bg: isDark ? 'bg-purple-900/80' : 'bg-purple-100',
        border: isDark ? 'border-purple-500' : 'border-purple-400',
      },
      eventos: {
        bg: isDark ? 'bg-orange-900/80' : 'bg-orange-100',
        border: isDark ? 'border-orange-500' : 'border-orange-400',
      },
      doutrinas: {
        bg: isDark ? 'bg-green-900/80' : 'bg-green-100',
        border: isDark ? 'border-green-500' : 'border-green-400',
      },
    };
    return columnColors[event.column];
  };

  // Renderizar barra de evento
  const renderEventBar = (event: PentecostalEvent, column: number, totalColumns: number) => {
    const position = calculateBarPosition(event.year, event.yearEnd);
    if (!position) return null;
    
    const { top, height } = position;
    const columnWidth = 100 / totalColumns;
    const colors = getEventColors(event);
    const textColor = isDark ? 'text-white' : 'text-gray-800';
    const countryInfo = countryConfig[event.country];

    return (
      <div
        key={event.id}
        className={`absolute cursor-pointer transition-all hover:z-30 hover:shadow-lg ${colors.bg} ${colors.border} border-2 rounded-md overflow-hidden`}
        style={{
          top: `${top}px`,
          height: `${height}px`,
          left: `calc(${column * columnWidth}% + 1px)`,
          width: `calc(${columnWidth}% - 2px)`,
          minWidth: '50px',
        }}
        onClick={() => setSelectedDetail({ event })}
        title={`${event.title} (${formatYear(event.year)}${event.yearEnd ? ' - ' + formatYear(event.yearEnd) : ''})`}
      >
        <div className="h-full flex flex-col items-center justify-center p-1 text-center">
          <div className="flex items-center gap-1">
            <span className="text-[9px]">{countryInfo.flag}</span>
            <span className={`text-[10px] font-bold ${textColor} truncate`}>{event.title}</span>
          </div>
          {event.leaderType && (
            <span className={`text-[7px] ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              {leaderTypeConfig[event.leaderType].label}
            </span>
          )}
        </div>
      </div>
    );
  };

  // Verificar quais colunas estão visíveis
  const showLideres = activeColumns.has('lideres');
  const showIgrejas = activeColumns.has('igrejas');
  const showEventos = activeColumns.has('eventos');
  const showDoutrinas = activeColumns.has('doutrinas');

  // Contar colunas visíveis
  const visibleColumnCount = [showLideres, showIgrejas, showEventos, showDoutrinas].filter(Boolean).length;

  return (
    <div className={`h-full flex flex-col ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Cabeçalho fixo com colunas - FUNDO BRANCO COM TEXTO EM DEGRADÊ */}
      <div className={`flex-shrink-0 bg-white border-b ${isDark ? 'border-gray-700' : 'border-gray-300'}`}>
        <div className="flex h-20">
          {/* Coluna ANO - FUNDO BRANCO */}
          <div className="w-20 min-w-[80px] flex items-center justify-center text-base font-bold bg-white text-gray-700 border-r border-gray-300">
            ANO
          </div>
          
          {/* Coluna LÍDERES E PIONEIROS */}
          {showLideres && (
            <div className="flex-1 flex items-center justify-center bg-white text-base font-bold gap-2 border-r border-gray-300">
              <User className="w-5 h-5" style={{ color: '#1E40AF' }} />
              <span className="bg-gradient-to-r from-blue-800 to-blue-600 bg-clip-text text-transparent text-center leading-tight text-sm">LÍDERES E<br/>PIONEIROS</span>
            </div>
          )}
          
          {/* Coluna IGREJAS E DENOMINAÇÕES */}
          {showIgrejas && (
            <div className="flex-1 flex items-center justify-center bg-white text-base font-bold gap-2 border-r border-gray-300">
              <Church className="w-5 h-5" style={{ color: '#7C3AED' }} />
              <span className="bg-gradient-to-r from-purple-800 to-purple-600 bg-clip-text text-transparent text-center leading-tight text-sm">IGREJAS E<br/>DENOMINAÇÕES</span>
            </div>
          )}
          
          {/* Coluna AVIVAMENTOS E EVENTOS */}
          {showEventos && (
            <div className="flex-1 flex items-center justify-center bg-white text-base font-bold gap-2 border-r border-gray-300">
              <Flame className="w-5 h-5" style={{ color: '#EA580C' }} />
              <span className="bg-gradient-to-r from-orange-700 to-orange-500 bg-clip-text text-transparent text-center leading-tight text-sm">AVIVAMENTOS<br/>E EVENTOS</span>
            </div>
          )}
          
          {/* Coluna DOUTRINAS E CONTROVÉRSIAS */}
          {showDoutrinas && (
            <div className="flex-1 flex items-center justify-center bg-white text-base font-bold gap-2">
              <BookOpen className="w-5 h-5" style={{ color: '#16A34A' }} />
              <span className="bg-gradient-to-r from-green-800 to-green-600 bg-clip-text text-transparent text-center leading-tight text-sm">DOUTRINAS E<br/>CONTROVÉRSIAS</span>
            </div>
          )}
        </div>
      </div>

      {/* Área de scroll com timeline */}
      <div className="flex-1 relative overflow-hidden">
        {/* Linha de referência horizontal */}
        <div 
          className="absolute left-0 right-0 z-40 pointer-events-none"
          style={{ top: `${CONFIG.referenceLineOffset}px` }}
        >
          <div className="absolute left-0 -translate-y-1/2 w-3 h-3 rounded-full bg-blue-500 border-2 border-white shadow-lg z-10" />
          <div 
            className="h-0.5 w-full"
            style={{ 
              background: 'linear-gradient(90deg, #1E40AF 0%, #7C3AED 33%, #EA580C 66%, #16A34A 100%)',
            }}
          />
          <div className="absolute right-0 -translate-y-1/2 w-3 h-3 rounded-full bg-green-500 border-2 border-white shadow-lg z-10" />
        </div>

        {/* Container de scroll */}
        <div 
          ref={scrollContainerRef}
          className="h-full overflow-auto"
        >
          <div style={{ height: `${totalHeight}px` }} className="relative flex">
            {/* Coluna de anos - FUNDO BRANCO */}
            <div className="w-20 min-w-[80px] flex-shrink-0 bg-white border-r border-gray-300">
              {years.map((year, index) => {
                const isMainYear = year % 50 === 0;
                const isMidYear = year % 25 === 0 && !isMainYear;
                const { period, isStart } = getPeriodForYear(year);
                const rowTop = index * CONFIG.baseRowHeight;

                return (
                  <div
                    key={year}
                    className={`absolute left-0 w-20 flex items-center justify-center border-b bg-white ${
                      isDark ? 'border-gray-300' : 'border-gray-200'
                    }`}
                    style={{ 
                      top: `${rowTop}px`,
                      height: `${CONFIG.baseRowHeight}px`,
                      backgroundColor: period ? period.color : undefined,
                    }}
                  >
                    <div className="flex flex-col items-center">
                      <span 
                        className={`${
                          isMainYear 
                            ? 'text-sm font-bold text-gray-800' 
                            : isMidYear
                              ? 'text-xs font-semibold text-gray-600'
                              : 'text-[10px] text-gray-400'
                        }`}
                      >
                        {formatYear(year)}
                      </span>
                      {isStart && period && (
                        <span className="text-[7px] text-gray-600 font-medium truncate max-w-[70px]">
                          {period.name}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Coluna de Líderes e Pioneiros */}
            {showLideres && (
              <div className={`flex-1 relative border-r ${isDark ? 'border-gray-600' : 'border-gray-300'}`}>
                {years.map((year, index) => {
                  const rowTop = index * CONFIG.baseRowHeight;
                  const { period } = getPeriodForYear(year);

                  return (
                    <div
                      key={year}
                      className={`absolute left-0 right-0 border-b ${
                        getRowBgColor(index)
                      } ${isDark ? 'border-gray-800' : 'border-gray-200'}`}
                      style={{ 
                        top: `${rowTop}px`,
                        height: `${CONFIG.baseRowHeight}px`,
                        backgroundColor: period ? `${period.color}40` : undefined,
                      }}
                    />
                  );
                })}
                
                {eventsByColumn.lideres.map(event => 
                  renderEventBar(event, lideresColumns.get(event) || 0, maxLideresCols)
                )}
              </div>
            )}

            {/* Coluna de Igrejas e Denominações */}
            {showIgrejas && (
              <div className={`flex-1 relative border-r ${isDark ? 'border-gray-600' : 'border-gray-300'}`}>
                {years.map((year, index) => {
                  const rowTop = index * CONFIG.baseRowHeight;
                  const { period } = getPeriodForYear(year);

                  return (
                    <div
                      key={year}
                      className={`absolute left-0 right-0 border-b ${
                        getRowBgColor(index)
                      } ${isDark ? 'border-gray-800' : 'border-gray-200'}`}
                      style={{ 
                        top: `${rowTop}px`,
                        height: `${CONFIG.baseRowHeight}px`,
                        backgroundColor: period ? `${period.color}40` : undefined,
                      }}
                    />
                  );
                })}
                
                {eventsByColumn.igrejas.map(event => 
                  renderEventBar(event, igrejasColumns.get(event) || 0, maxIgrejasCols)
                )}
              </div>
            )}

            {/* Coluna de Avivamentos e Eventos */}
            {showEventos && (
              <div className={`flex-1 relative border-r ${isDark ? 'border-gray-600' : 'border-gray-300'}`}>
                {years.map((year, index) => {
                  const rowTop = index * CONFIG.baseRowHeight;
                  const { period } = getPeriodForYear(year);

                  return (
                    <div
                      key={year}
                      className={`absolute left-0 right-0 border-b ${
                        getRowBgColor(index)
                      } ${isDark ? 'border-gray-800' : 'border-gray-200'}`}
                      style={{ 
                        top: `${rowTop}px`,
                        height: `${CONFIG.baseRowHeight}px`,
                        backgroundColor: period ? `${period.color}40` : undefined,
                      }}
                    />
                  );
                })}
                
                {eventsByColumn.eventos.map(event => 
                  renderEventBar(event, eventosColumns.get(event) || 0, maxEventosCols)
                )}
              </div>
            )}

            {/* Coluna de Doutrinas e Controvérsias */}
            {showDoutrinas && (
              <div className={`flex-1 relative ${isDark ? 'border-gray-600' : 'border-gray-300'}`}>
                {years.map((year, index) => {
                  const rowTop = index * CONFIG.baseRowHeight;
                  const { period } = getPeriodForYear(year);

                  return (
                    <div
                      key={year}
                      className={`absolute left-0 right-0 border-b ${
                        getRowBgColor(index)
                      } ${isDark ? 'border-gray-800' : 'border-gray-200'}`}
                      style={{ 
                        top: `${rowTop}px`,
                        height: `${CONFIG.baseRowHeight}px`,
                        backgroundColor: period ? `${period.color}40` : undefined,
                      }}
                    />
                  );
                })}
                
                {eventsByColumn.doutrinas.map(event => 
                  renderEventBar(event, doutrinasColumns.get(event) || 0, maxDoutrinasCols)
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal de detalhes */}
      {selectedDetail && (
        <div 
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 backdrop-blur-sm"
          onClick={() => setSelectedDetail(null)}
        >
          <div 
            className={`rounded-xl shadow-2xl max-w-md w-full mx-4 overflow-hidden ${isDark ? 'bg-gray-800' : 'bg-white'}`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header do modal */}
            <div 
              className="px-5 py-4 flex items-center justify-between"
              style={{ 
                background: selectedDetail.event.column === 'lideres' 
                  ? 'linear-gradient(135deg, #1E40AF 0%, #3B82F6 100%)' 
                  : selectedDetail.event.column === 'igrejas'
                    ? 'linear-gradient(135deg, #7C3AED 0%, #A78BFA 100%)'
                    : selectedDetail.event.column === 'eventos'
                      ? 'linear-gradient(135deg, #EA580C 0%, #F97316 100%)'
                      : 'linear-gradient(135deg, #166534 0%, #22C55E 100%)'
              }}
            >
              <div className="flex items-center gap-3 text-white">
                {selectedDetail.event.column === 'lideres' && <User className="w-5 h-5" />}
                {selectedDetail.event.column === 'igrejas' && <Church className="w-5 h-5" />}
                {selectedDetail.event.column === 'eventos' && <Flame className="w-5 h-5" />}
                {selectedDetail.event.column === 'doutrinas' && <BookOpen className="w-5 h-5" />}
                <span className="font-semibold text-lg">
                  {selectedDetail.event.title}
                </span>
              </div>
              <button 
                onClick={() => setSelectedDetail(null)}
                className="text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Conteúdo do modal */}
            <div className="p-5">
              <div className="mb-3">
                <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Período:</span>
                <span className={`ml-2 font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>
                  {formatYear(selectedDetail.event.year)}{selectedDetail.event.yearEnd ? ` - ${formatYear(selectedDetail.event.yearEnd)}` : ''}
                </span>
              </div>
              
              <div className="mb-3">
                <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>País:</span>
                <span className={`ml-2 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                  {countryConfig[selectedDetail.event.country].flag} {countryConfig[selectedDetail.event.country].label}
                </span>
              </div>
              
              <div className="mb-3">
                <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Movimento:</span>
                <span className={`ml-2 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                  {waveConfig[selectedDetail.event.wave].label}
                </span>
              </div>
              
              {selectedDetail.event.leaderType && (
                <div className="mb-3">
                  <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Tipo:</span>
                  <span className={`ml-2 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                    {leaderTypeConfig[selectedDetail.event.leaderType].label}
                  </span>
                </div>
              )}
              
              {selectedDetail.event.description && (
                <div className="mb-3">
                  <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Descrição:</span>
                  <p className={`mt-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                    {selectedDetail.event.description}
                  </p>
                </div>
              )}
              
              {selectedDetail.event.references && selectedDetail.event.references.length > 0 && (
                <div>
                  <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Referências:</span>
                  <p className={`mt-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                    {selectedDetail.event.references.join(', ')}
                  </p>
                </div>
              )}
            </div>
            
            {/* Footer do modal */}
            <div className={`px-5 py-3 flex justify-end ${isDark ? 'bg-gray-700/50' : 'bg-gray-50'}`}>
              <button
                onClick={() => setSelectedDetail(null)}
                className={`px-4 py-2 text-sm font-medium rounded-lg border transition-colors ${
                  isDark 
                    ? 'text-white bg-gray-600 border-gray-500 hover:bg-gray-500' 
                    : 'text-gray-700 bg-white border-gray-300 hover:bg-gray-50'
                }`}
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

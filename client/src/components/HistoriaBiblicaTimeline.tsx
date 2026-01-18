import { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import { X, Crown, User, BookOpen } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import {
  historiaBiblicaEvents,
  biblicalPeriods,
  formatYear,
  type TimelineEvent,
  type ColumnType,
} from '../data/historiaBiblicaData';

// Configurações de layout - MESMA ESTRUTURA DO REIS X PROFETAS
const CONFIG = {
  baseRowHeight: 40,
  referenceLineOffset: 80,
  yearStart: -2200,
  yearEnd: 100,
  yearStep: 50,
};

// Definição das 5 colunas conforme especificado
export const HISTORIA_COLUMNS = [
  { id: 'patriarcas' as ColumnType, name: 'Patriarcas e Líderes', color: 'bg-blue-500', textColor: 'text-blue-700', gradientFrom: 'from-blue-800', gradientTo: 'to-blue-600' },
  { id: 'reis' as ColumnType, name: 'Reis e Governantes', color: 'bg-purple-500', textColor: 'text-purple-700', gradientFrom: 'from-purple-800', gradientTo: 'to-purple-600' },
  { id: 'profetas' as ColumnType, name: 'Profetas', color: 'bg-green-500', textColor: 'text-green-700', gradientFrom: 'from-green-800', gradientTo: 'to-green-600' },
  { id: 'eventos' as ColumnType, name: 'Eventos Marcantes', color: 'bg-orange-500', textColor: 'text-orange-700', gradientFrom: 'from-orange-700', gradientTo: 'to-orange-500' },
] as const;

export type HistoriaColumnId = typeof HISTORIA_COLUMNS[number]['id'];

// Definição dos tipos de eventos para filtros (mantido para compatibilidade com TimelinesPage)
export const EVENT_TYPE_FILTERS = [
  { id: 'alianca' as const, name: 'Aliança/Promessa', icon: BookOpen, color: 'text-amber-600' },
  { id: 'milagre' as const, name: 'Milagre', icon: Crown, color: 'text-yellow-500' },
  { id: 'batalha' as const, name: 'Batalha/Conquista', icon: Crown, color: 'text-red-600' },
  { id: 'construcao' as const, name: 'Construção', icon: Crown, color: 'text-amber-800' },
  { id: 'destruicao' as const, name: 'Destruição', icon: Crown, color: 'text-orange-600' },
  { id: 'exilio' as const, name: 'Exílio/Migração', icon: User, color: 'text-violet-600' },
  { id: 'profecia' as const, name: 'Profecia', icon: BookOpen, color: 'text-green-600' },
  { id: 'julgamento' as const, name: 'Julgamento', icon: Crown, color: 'text-gray-800' },
  { id: 'nascimento' as const, name: 'Nascimento', icon: User, color: 'text-gray-400' },
  { id: 'morte' as const, name: 'Morte', icon: X, color: 'text-gray-600' },
] as const;

export type EventTypeFilterId = typeof EVENT_TYPE_FILTERS[number]['id'];

// Gerar lista de anos
function generateYears(): number[] {
  const years: number[] = [];
  for (let year = CONFIG.yearStart; year <= CONFIG.yearEnd; year += CONFIG.yearStep) {
    years.push(year);
  }
  return years;
}

// Obter período para um ano específico
function getPeriodForYear(year: number): { period: typeof biblicalPeriods[number] | null; isStart: boolean } {
  const period = biblicalPeriods.find(p => year >= p.yearStart && year <= p.yearEnd);
  const isStart = period ? year === period.yearStart || (year < period.yearStart + CONFIG.yearStep && year >= period.yearStart) : false;
  return { period, isStart };
}

// Interface para detalhes do modal
interface DetailModal {
  event: TimelineEvent;
}

// Interface para props do componente
interface HistoriaBiblicaTimelineProps {
  searchTerm?: string;
  visibleColumns?: Set<HistoriaColumnId>;
  visibleEventTypes?: Set<EventTypeFilterId>;
}

// Função para calcular colunas para evitar sobreposição (IGUAL AO REIS X PROFETAS)
function calculateColumns<T extends { year: number; yearEnd?: number }>(items: T[], gapYears: number = 30): Map<T, number> {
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
export default function HistoriaBiblicaTimeline({ 
  searchTerm = '',
  visibleColumns,
  visibleEventTypes,
}: HistoriaBiblicaTimelineProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [currentYear, setCurrentYear] = useState(CONFIG.yearStart);
  const [selectedDetail, setSelectedDetail] = useState<DetailModal | null>(null);

  // Usar valores padrão se não fornecidos via props
  const activeColumns = visibleColumns || new Set(HISTORIA_COLUMNS.map(c => c.id));
  const activeEventTypes = visibleEventTypes || new Set(EVENT_TYPE_FILTERS.map(e => e.id));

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
    let filtered = historiaBiblicaEvents;
    
    // Filtrar por coluna
    filtered = filtered.filter(event => activeColumns.has(event.column));
    
    // Filtrar por tipo de evento - APENAS para a coluna "eventos"
    // As outras colunas (patriarcas, reis, profetas) não são afetadas pelos filtros de tipo
    filtered = filtered.filter(event => {
      if (event.column === 'eventos') {
        return activeEventTypes.has(event.eventType as EventTypeFilterId);
      }
      return true; // Outras colunas passam sem filtro de tipo
    });
    
    // Filtrar por termo de pesquisa
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(event => 
        event.title.toLowerCase().includes(term) ||
        (event.description?.toLowerCase().includes(term))
      );
    }
    
    return filtered;
  }, [activeColumns, activeEventTypes, searchTerm]);

  // Agrupar eventos por coluna
  const eventsByColumn = useMemo(() => {
    const grouped: Record<ColumnType, TimelineEvent[]> = {
      patriarcas: [],
      reis: [],
      profetas: [],
      eventos: [],
    };
    
    filteredEvents.forEach(event => {
      grouped[event.column].push(event);
    });
    
    return grouped;
  }, [filteredEvents]);

  // Calcular colunas para cada grupo
  const patriarcasColumns = useMemo(() => calculateColumns(eventsByColumn.patriarcas, 50), [eventsByColumn.patriarcas]);
  const reisColumns = useMemo(() => calculateColumns(eventsByColumn.reis, 20), [eventsByColumn.reis]);
  const profetasColumns = useMemo(() => calculateColumns(eventsByColumn.profetas, 40), [eventsByColumn.profetas]);
  const eventosColumns = useMemo(() => calculateColumns(eventsByColumn.eventos, 30), [eventsByColumn.eventos]);

  // Número máximo de sub-colunas
  const maxPatriarcasCols = ensureMinColumns(patriarcasColumns, 3);
  const maxReisCols = ensureMinColumns(reisColumns, 4);
  const maxProfetasCols = ensureMinColumns(profetasColumns, 3);
  const maxEventosCols = ensureMinColumns(eventosColumns, 3);

  // Cores de fundo para linhas alternadas
  const getRowBgColor = (index: number) => {
    if (index % 2 === 0) {
      return isDark ? 'bg-gray-900' : 'bg-gray-50/50';
    }
    return isDark ? 'bg-gray-850' : 'bg-white';
  };

  // Calcular posição e altura de uma barra contínua (IGUAL AO REIS X PROFETAS)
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

  // Renderizar barra contínua (ESTILO ELEGANTE DO REIS X PROFETAS)
  const renderEventBar = (
    event: TimelineEvent, 
    columnType: ColumnType,
    columnMap: Map<TimelineEvent, number>, 
    totalColumns: number
  ) => {
    const position = calculateBarPosition(event.year, event.yearEnd);
    if (!position) return null;
    
    const { top, height } = position;
    const column = columnMap.get(event) || 0;
    const columnWidth = 100 / totalColumns;
    
    // Cores baseadas no tipo de coluna (elegantes, sem ícones infantis)
    const colorSchemes: Record<ColumnType, { bg: string; border: string }> = {
      patriarcas: {
        bg: isDark ? 'bg-blue-900/80' : 'bg-blue-100',
        border: isDark ? 'border-blue-500' : 'border-blue-400',
      },
      reis: {
        bg: isDark ? 'bg-purple-900/80' : 'bg-purple-100',
        border: isDark ? 'border-purple-500' : 'border-purple-400',
      },
      profetas: {
        bg: isDark ? 'bg-green-900/80' : 'bg-green-100',
        border: isDark ? 'border-green-500' : 'border-green-400',
      },
      eventos: {
        bg: isDark ? 'bg-orange-900/80' : 'bg-orange-100',
        border: isDark ? 'border-orange-500' : 'border-orange-400',
      },
    };

    const { bg, border } = colorSchemes[columnType];
    const textColor = isDark ? 'text-white' : 'text-gray-800';

    return (
      <div
        key={event.id}
        className={`absolute cursor-pointer transition-all hover:z-30 hover:shadow-lg ${bg} ${border} border-2 rounded-md overflow-hidden`}
        style={{
          top: `${top}px`,
          height: `${height}px`,
          left: `calc(${column * columnWidth}% + 1px)`,
          width: `calc(${columnWidth}% - 2px)`,
          minWidth: '45px',
        }}
        onClick={() => setSelectedDetail({ event })}
        title={`${event.title} (${formatYear(event.year)}${event.yearEnd ? ` - ${formatYear(event.yearEnd)}` : ''})`}
      >
        <div className="h-full flex flex-col items-center justify-center p-1 text-center">
          <span className={`text-[10px] font-bold ${textColor} truncate leading-tight`}>{event.title}</span>
          {event.yearEnd && event.yearEnd !== event.year && (
            <span className={`text-[8px] ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              {formatYear(event.year).replace(' a.C.', '').replace(' d.C.', '')} - {formatYear(event.yearEnd).replace(' a.C.', '').replace(' d.C.', '')}
            </span>
          )}
        </div>
      </div>
    );
  };

  // Verificar quais colunas estão visíveis
  const showPatriarcas = activeColumns.has('patriarcas');
  const showReis = activeColumns.has('reis');
  const showProfetas = activeColumns.has('profetas');
  const showEventos = activeColumns.has('eventos');

  // Contar colunas visíveis
  const visibleColumnCount = [showPatriarcas, showReis, showProfetas, showEventos].filter(Boolean).length;

  return (
    <div className={`h-full flex flex-col ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Cabeçalho fixo com colunas - FUNDO BRANCO COM TEXTO EM DEGRADÊ (IGUAL AO REIS X PROFETAS) */}
      <div className={`flex-shrink-0 bg-white border-b ${isDark ? 'border-gray-700' : 'border-gray-300'}`}>
        {/* Títulos das colunas - ALTURA IGUAL AO REIS X PROFETAS */}
        <div className="flex h-20">
          {/* Coluna ANO - FUNDO BRANCO */}
          <div className="w-20 min-w-[80px] flex items-center justify-center text-base font-bold bg-white text-gray-700 border-r border-gray-300">
            ANO
          </div>
          
          {/* Coluna PATRIARCAS E LÍDERES */}
          {showPatriarcas && (
            <div className="flex-1 flex items-center justify-center bg-white text-sm font-bold gap-2 border-r border-gray-300">
              <User className="w-5 h-5" style={{ color: '#1E40AF' }} />
              <span className="bg-gradient-to-r from-blue-800 to-blue-600 bg-clip-text text-transparent text-center leading-tight">PATRIARCAS E<br/>LÍDERES</span>
            </div>
          )}
          
          {/* Coluna REIS E GOVERNANTES */}
          {showReis && (
            <div className="flex-1 flex items-center justify-center bg-white text-sm font-bold gap-2 border-r border-gray-300">
              <Crown className="w-5 h-5" style={{ color: '#7C3AED' }} />
              <span className="bg-gradient-to-r from-purple-800 to-purple-600 bg-clip-text text-transparent text-center leading-tight">REIS E<br/>GOVERNANTES</span>
            </div>
          )}
          
          {/* Coluna PROFETAS */}
          {showProfetas && (
            <div className="flex-1 flex items-center justify-center bg-white text-sm font-bold gap-2 border-r border-gray-300">
              <BookOpen className="w-5 h-5" style={{ color: '#166534' }} />
              <span className="bg-gradient-to-r from-green-800 to-green-600 bg-clip-text text-transparent text-center leading-tight">PROFETAS</span>
            </div>
          )}
          
          {/* Coluna EVENTOS MARCANTES */}
          {showEventos && (
            <div className="flex-1 flex items-center justify-center bg-white text-sm font-bold gap-2">
              <span className="bg-gradient-to-r from-orange-700 to-orange-500 bg-clip-text text-transparent text-center leading-tight">EVENTOS<br/>MARCANTES</span>
            </div>
          )}
        </div>
      </div>

      {/* Área de scroll com timeline */}
      <div className="flex-1 relative overflow-hidden">
        {/* Linha de referência horizontal (IGUAL AO REIS X PROFETAS) */}
        <div 
          className="absolute left-0 right-0 z-40 pointer-events-none"
          style={{ top: `${CONFIG.referenceLineOffset}px` }}
        >
          <div className="absolute left-0 -translate-y-1/2 w-3 h-3 rounded-full bg-blue-500 border-2 border-white shadow-lg z-10" />
          <div 
            className="h-0.5 w-full"
            style={{ 
              background: 'linear-gradient(90deg, #1E40AF 0%, #7C3AED 33%, #166534 66%, #EA580C 100%)',
            }}
          />
          <div className="absolute right-0 -translate-y-1/2 w-3 h-3 rounded-full bg-orange-500 border-2 border-white shadow-lg z-10" />
        </div>

        {/* Container de scroll */}
        <div 
          ref={scrollContainerRef}
          className="h-full overflow-auto"
        >
          <div style={{ height: `${totalHeight}px` }} className="relative flex">
            {/* Coluna de anos - FUNDO BRANCO (IGUAL AO REIS X PROFETAS) */}
            <div className="w-20 min-w-[80px] flex-shrink-0 bg-white border-r border-gray-300">
              {years.map((year, index) => {
                const isMainYear = year % 500 === 0;
                const isMidYear = year % 100 === 0 && !isMainYear;
                const periodInfo = getPeriodForYear(year);
                const rowTop = index * CONFIG.baseRowHeight;

                return (
                  <div
                    key={year}
                    className={`absolute left-0 w-20 flex items-center justify-center border-b bg-white ${
                      isDark ? 'border-gray-300' : 'border-gray-200'
                    } ${periodInfo.isStart ? 'bg-amber-50' : ''}`}
                    style={{ 
                      top: `${rowTop}px`,
                      height: `${CONFIG.baseRowHeight}px`,
                    }}
                  >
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
                  </div>
                );
              })}
            </div>

            {/* Coluna de Patriarcas e Líderes */}
            {showPatriarcas && (
              <div className={`flex-1 relative border-r ${isDark ? 'border-gray-600' : 'border-gray-300'}`}>
                {/* Linhas de fundo com indicadores de período */}
                {years.map((year, index) => {
                  const rowTop = index * CONFIG.baseRowHeight;
                  const periodInfo = getPeriodForYear(year);

                  return (
                    <div
                      key={year}
                      className={`absolute left-0 right-0 border-b ${
                        getRowBgColor(index)
                      } ${isDark ? 'border-gray-800' : 'border-gray-200'}`}
                      style={{ 
                        top: `${rowTop}px`,
                        height: `${CONFIG.baseRowHeight}px`,
                      }}
                    >
                      {/* Indicador de período no início */}
                      {periodInfo.isStart && periodInfo.period && (
                        <div className="absolute inset-0 flex items-center z-10">
                          <div className={`px-2 py-0.5 rounded-r-full text-[8px] font-semibold ${
                            isDark ? 'bg-amber-800/60 text-amber-200' : 'bg-amber-200 text-amber-800'
                          }`}>
                            {periodInfo.period.name}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
                
                {/* Barras contínuas de patriarcas */}
                {eventsByColumn.patriarcas.map(event => 
                  renderEventBar(event, 'patriarcas', patriarcasColumns, maxPatriarcasCols)
                )}
              </div>
            )}

            {/* Coluna de Reis e Governantes */}
            {showReis && (
              <div className={`flex-1 relative border-r ${isDark ? 'border-gray-600' : 'border-gray-300'}`}>
                {years.map((year, index) => {
                  const rowTop = index * CONFIG.baseRowHeight;
                  return (
                    <div
                      key={year}
                      className={`absolute left-0 right-0 border-b ${
                        getRowBgColor(index)
                      } ${isDark ? 'border-gray-800' : 'border-gray-200'}`}
                      style={{ 
                        top: `${rowTop}px`,
                        height: `${CONFIG.baseRowHeight}px`,
                      }}
                    />
                  );
                })}
                
                {eventsByColumn.reis.map(event => 
                  renderEventBar(event, 'reis', reisColumns, maxReisCols)
                )}
              </div>
            )}

            {/* Coluna de Profetas */}
            {showProfetas && (
              <div className={`flex-1 relative border-r ${isDark ? 'border-gray-600' : 'border-gray-300'}`}>
                {years.map((year, index) => {
                  const rowTop = index * CONFIG.baseRowHeight;
                  return (
                    <div
                      key={year}
                      className={`absolute left-0 right-0 border-b ${
                        getRowBgColor(index)
                      } ${isDark ? 'border-gray-800' : 'border-gray-200'}`}
                      style={{ 
                        top: `${rowTop}px`,
                        height: `${CONFIG.baseRowHeight}px`,
                      }}
                    />
                  );
                })}
                
                {eventsByColumn.profetas.map(event => 
                  renderEventBar(event, 'profetas', profetasColumns, maxProfetasCols)
                )}
              </div>
            )}

            {/* Coluna de Eventos Marcantes */}
            {showEventos && (
              <div className={`flex-1 relative ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
                {years.map((year, index) => {
                  const rowTop = index * CONFIG.baseRowHeight;
                  return (
                    <div
                      key={year}
                      className={`absolute left-0 right-0 border-b ${
                        getRowBgColor(index)
                      } ${isDark ? 'border-gray-800' : 'border-gray-200'}`}
                      style={{ 
                        top: `${rowTop}px`,
                        height: `${CONFIG.baseRowHeight}px`,
                      }}
                    />
                  );
                })}
                
                {eventsByColumn.eventos.map(event => 
                  renderEventBar(event, 'eventos', eventosColumns, maxEventosCols)
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal de detalhes (ESTILO ELEGANTE DO REIS X PROFETAS) */}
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
                background: selectedDetail.event.column === 'patriarcas' 
                  ? 'linear-gradient(135deg, #1E40AF 0%, #3B82F6 100%)' 
                  : selectedDetail.event.column === 'reis'
                    ? 'linear-gradient(135deg, #6B21A8 0%, #A855F7 100%)'
                    : selectedDetail.event.column === 'profetas'
                      ? 'linear-gradient(135deg, #166534 0%, #22C55E 100%)'
                      : 'linear-gradient(135deg, #C2410C 0%, #F97316 100%)'
              }}
            >
              <div className="flex items-center gap-3 text-white">
                {selectedDetail.event.column === 'patriarcas' && <User className="w-5 h-5" />}
                {selectedDetail.event.column === 'reis' && <Crown className="w-5 h-5" />}
                {selectedDetail.event.column === 'profetas' && <BookOpen className="w-5 h-5" />}
                {selectedDetail.event.column === 'eventos' && <span className="w-5 h-5 text-lg">★</span>}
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
                  {formatYear(selectedDetail.event.year)}
                  {selectedDetail.event.yearEnd && selectedDetail.event.yearEnd !== selectedDetail.event.year && (
                    <> - {formatYear(selectedDetail.event.yearEnd)}</>
                  )}
                </span>
              </div>
              
              {selectedDetail.event.description && (
                <div className="mb-3">
                  <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Descrição:</span>
                  <p className={`mt-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                    {selectedDetail.event.description}
                  </p>
                </div>
              )}
              
              {selectedDetail.event.scripture && (
                <div className="mb-3">
                  <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Referência:</span>
                  <p className={`mt-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                    {selectedDetail.event.scripture}
                  </p>
                </div>
              )}
              
              <div>
                <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Categoria:</span>
                <span className={`ml-2 px-2 py-0.5 rounded text-xs font-medium ${
                  selectedDetail.event.column === 'patriarcas' ? 'bg-blue-100 text-blue-800' :
                  selectedDetail.event.column === 'reis' ? 'bg-purple-100 text-purple-800' :
                  selectedDetail.event.column === 'profetas' ? 'bg-green-100 text-green-800' :
                  'bg-orange-100 text-orange-800'
                }`}>
                  {HISTORIA_COLUMNS.find(c => c.id === selectedDetail.event.column)?.name}
                </span>
              </div>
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

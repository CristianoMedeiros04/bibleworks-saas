import { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import { X, BookOpen, GraduationCap, Cross, Calendar, School, FileText, MessageSquare, Waves } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import {
  philosophers,
  theologians,
  historicalEvents,
  thinkerTypeConfig,
  eventTypeConfig,
  timelineConfig,
  formatYear,
  type Thinker,
  type HistoricalEvent,
  type ThinkerType,
  type EventType,
  type ColumnType,
} from '../data/teologiaFilosofiaData';

// Configurações de layout - IGUAL AO REIS X PROFETAS
const CONFIG = {
  baseRowHeight: 40,
  referenceLineOffset: 80,
  yearStart: timelineConfig.yearStart,
  yearEnd: timelineConfig.yearEnd,
  yearStep: timelineConfig.yearStep,
};

// Definição das 2 colunas principais - EXPORTADO PARA USO NO RODAPÉ
export const THEOLOGY_PHILOSOPHY_COLUMNS = [
  { id: 'teologia' as ColumnType, name: 'História da Teologia', color: 'bg-blue-500', textColor: 'text-blue-700', icon: Cross },
  { id: 'filosofia' as ColumnType, name: 'História da Filosofia', color: 'bg-violet-500', textColor: 'text-violet-700', icon: GraduationCap },
] as const;

export type TheologyPhilosophyColumnId = typeof THEOLOGY_PHILOSOPHY_COLUMNS[number]['id'];

// Definição dos tipos de pensadores para filtros - EXPORTADO PARA USO NO RODAPÉ
export const THINKER_TYPE_FILTERS = [
  { id: 'filosofo' as ThinkerType, name: 'Filósofo', icon: GraduationCap, color: 'text-violet-600' },
  { id: 'teologo' as ThinkerType, name: 'Teólogo', icon: Cross, color: 'text-blue-600' },
  { id: 'filosofo_teologo' as ThinkerType, name: 'Filósofo-Teólogo', icon: BookOpen, color: 'text-emerald-600' },
] as const;

export type ThinkerTypeFilterId = typeof THINKER_TYPE_FILTERS[number]['id'];

// Definição dos tipos de eventos para filtros - EXPORTADO PARA USO NO RODAPÉ
export const EVENT_TYPE_FILTERS = [
  { id: 'escola' as EventType, name: 'Escola/Movimento', icon: School, color: 'text-orange-600' },
  { id: 'obra' as EventType, name: 'Obra Importante', icon: FileText, color: 'text-cyan-600' },
  { id: 'concilio' as EventType, name: 'Concílio', icon: Calendar, color: 'text-amber-600' },
  { id: 'debate' as EventType, name: 'Debate/Controvérsia', icon: MessageSquare, color: 'text-red-600' },
  { id: 'movimento' as EventType, name: 'Movimento', icon: Waves, color: 'text-green-600' },
] as const;

export type EventTypeFilterId = typeof EVENT_TYPE_FILTERS[number]['id'];

// Ícones para tipos de pensadores
const THINKER_TYPE_ICONS: Record<ThinkerType, typeof BookOpen> = {
  filosofo: GraduationCap,
  teologo: Cross,
  filosofo_teologo: BookOpen,
};

// Ícones para tipos de eventos
const EVENT_TYPE_ICONS: Record<EventType, typeof Calendar> = {
  escola: School,
  obra: FileText,
  concilio: Calendar,
  debate: MessageSquare,
  movimento: Waves,
};

// Gerar lista de anos
function generateYears(): number[] {
  const years: number[] = [];
  for (let year = CONFIG.yearStart; year <= CONFIG.yearEnd; year += CONFIG.yearStep) {
    years.push(year);
  }
  return years;
}

// Interface para detalhes do modal
interface DetailModal {
  type: 'thinker' | 'event';
  data: Thinker | HistoricalEvent;
}

// Interface para props do componente
interface TeologiaFilosofiaTimelineProps {
  searchTerm?: string;
  visibleColumns?: Set<TheologyPhilosophyColumnId>;
  visibleThinkerTypes?: Set<ThinkerTypeFilterId>;
  visibleEventTypes?: Set<EventTypeFilterId>;
}

// Função para calcular colunas internas para evitar sobreposição (IGUAL AO REIS X PROFETAS)
function calculateColumns<T extends { yearStart: number; yearEnd?: number }>(items: T[], gapYears: number = 30): Map<T, number> {
  const columnMap = new Map<T, number>();
  const sortedItems = [...items].sort((a, b) => a.yearStart - b.yearStart);
  const columnEndYears: number[] = [];
  
  for (const item of sortedItems) {
    const itemEnd = (item as { yearEnd?: number }).yearEnd || item.yearStart;
    let assignedColumn = -1;
    
    for (let col = 0; col < columnEndYears.length; col++) {
      if (columnEndYears[col] + gapYears < item.yearStart) {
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

// Função para garantir um número mínimo de colunas
function ensureMinColumns(columnMap: Map<unknown, number>, minColumns: number): number {
  const maxCol = Math.max(0, ...Array.from(columnMap.values()));
  return Math.max(maxCol + 1, minColumns);
}

// Componente principal
export default function TeologiaFilosofiaTimeline({ 
  searchTerm = '',
  visibleColumns,
  visibleThinkerTypes,
  visibleEventTypes,
}: TeologiaFilosofiaTimelineProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [currentYear, setCurrentYear] = useState(CONFIG.yearStart);
  const [selectedDetail, setSelectedDetail] = useState<DetailModal | null>(null);

  // Usar valores padrão se não fornecidos via props
  const activeColumns = visibleColumns || new Set(THEOLOGY_PHILOSOPHY_COLUMNS.map(c => c.id));
  const activeThinkerTypes = visibleThinkerTypes || new Set(THINKER_TYPE_FILTERS.map(t => t.id));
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

  // Filtrar pensadores por termo de pesquisa e tipo
  const filterThinkers = (items: Thinker[], column: ColumnType): Thinker[] => {
    let filtered = items.filter(item => item.column === column);
    
    // Filtrar por tipo de pensador
    filtered = filtered.filter(item => activeThinkerTypes.has(item.thinkerType as ThinkerTypeFilterId));
    
    // Filtrar por termo de pesquisa
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(item => 
        item.name.toLowerCase().includes(term) ||
        item.school?.toLowerCase().includes(term) ||
        item.description?.toLowerCase().includes(term)
      );
    }
    
    return filtered;
  };

  // Filtrar eventos por termo de pesquisa e tipo
  const filterEvents = (items: HistoricalEvent[], column: ColumnType): HistoricalEvent[] => {
    let filtered = items.filter(item => item.column === column);
    
    // Filtrar por tipo de evento
    filtered = filtered.filter(item => activeEventTypes.has(item.eventType as EventTypeFilterId));
    
    // Filtrar por termo de pesquisa
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(item => 
        item.name.toLowerCase().includes(term) ||
        item.description?.toLowerCase().includes(term)
      );
    }
    
    return filtered;
  };

  // Dados filtrados
  const allThinkers = [...philosophers, ...theologians];
  const filteredTheologyThinkers = filterThinkers(allThinkers, 'teologia');
  const filteredPhilosophyThinkers = filterThinkers(allThinkers, 'filosofia');
  const filteredTheologyEvents = filterEvents(historicalEvents, 'teologia');
  const filteredPhilosophyEvents = filterEvents(historicalEvents, 'filosofia');

  // Combinar pensadores e eventos para cada coluna
  const theologyItems = [...filteredTheologyThinkers, ...filteredTheologyEvents];
  const philosophyItems = [...filteredPhilosophyThinkers, ...filteredPhilosophyEvents];

  // Calcular colunas para cada grupo
  const theologyColumns = useMemo(() => calculateColumns(theologyItems, 30), [theologyItems]);
  const philosophyColumns = useMemo(() => calculateColumns(philosophyItems, 30), [philosophyItems]);

  // Número máximo de colunas em cada grupo
  const maxTheologyCols = ensureMinColumns(theologyColumns, 4);
  const maxPhilosophyCols = ensureMinColumns(philosophyColumns, 4);

  // Cores de fundo para linhas alternadas
  const getRowBgColor = (index: number) => {
    if (index % 2 === 0) {
      return isDark ? 'bg-gray-900' : 'bg-gray-50/50';
    }
    return isDark ? 'bg-gray-850' : 'bg-white';
  };

  // Calcular posição e altura de uma barra contínua
  const calculateBarPosition = (startYear: number, endYear?: number) => {
    const effectiveEnd = endYear || startYear + 20; // Default 20 anos se não tiver fim
    const adjustedStart = Math.max(startYear, CONFIG.yearStart);
    const adjustedEnd = Math.min(effectiveEnd, CONFIG.yearEnd);
    
    if (adjustedStart > CONFIG.yearEnd || adjustedEnd < CONFIG.yearStart) {
      return null; // Fora do range
    }
    
    const startIndex = (adjustedStart - CONFIG.yearStart) / CONFIG.yearStep;
    const endIndex = (adjustedEnd - CONFIG.yearStart) / CONFIG.yearStep;
    const top = startIndex * CONFIG.baseRowHeight;
    const height = Math.max((endIndex - startIndex + 1) * CONFIG.baseRowHeight, CONFIG.baseRowHeight);
    return { top, height };
  };

  // Renderizar barra de pensador
  const renderThinkerBar = (thinker: Thinker, column: number, totalColumns: number) => {
    const position = calculateBarPosition(thinker.yearStart, thinker.yearEnd);
    if (!position) return null;
    
    const { top, height } = position;
    const columnWidth = 100 / totalColumns;
    
    // Cores baseadas no tipo de pensador
    const typeColors = {
      filosofo: {
        bg: isDark ? 'bg-violet-900/80' : 'bg-violet-100',
        border: isDark ? 'border-violet-500' : 'border-violet-400',
      },
      teologo: {
        bg: isDark ? 'bg-blue-900/80' : 'bg-blue-100',
        border: isDark ? 'border-blue-500' : 'border-blue-400',
      },
      filosofo_teologo: {
        bg: isDark ? 'bg-emerald-900/80' : 'bg-emerald-100',
        border: isDark ? 'border-emerald-500' : 'border-emerald-400',
      },
    };

    const { bg, border } = typeColors[thinker.thinkerType];
    const textColor = isDark ? 'text-white' : 'text-gray-800';
    const Icon = THINKER_TYPE_ICONS[thinker.thinkerType];

    return (
      <div
        key={thinker.id}
        className={`absolute cursor-pointer transition-all hover:z-30 hover:shadow-lg ${bg} ${border} border-2 rounded-md overflow-hidden`}
        style={{
          top: `${top}px`,
          height: `${height}px`,
          left: `calc(${column * columnWidth}% + 1px)`,
          width: `calc(${columnWidth}% - 2px)`,
          minWidth: '50px',
        }}
        onClick={() => setSelectedDetail({ type: 'thinker', data: thinker })}
        title={`${thinker.name} (${formatYear(thinker.yearStart)}${thinker.yearEnd ? ` - ${formatYear(thinker.yearEnd)}` : ''})`}
      >
        <div className="h-full flex flex-col items-center justify-center p-1 text-center">
          <div className="flex items-center gap-1">
            <Icon className="w-3 h-3 flex-shrink-0 opacity-70" />
            <span className={`text-[10px] font-bold ${textColor} truncate`}>{thinker.name}</span>
          </div>
          {thinker.school && (
            <span className={`text-[7px] ${isDark ? 'text-gray-400' : 'text-gray-500'} truncate`}>
              {thinker.school}
            </span>
          )}
        </div>
      </div>
    );
  };

  // Renderizar barra de evento
  const renderEventBar = (event: HistoricalEvent, column: number, totalColumns: number) => {
    const position = calculateBarPosition(event.yearStart, event.yearEnd);
    if (!position) return null;
    
    const { top, height } = position;
    const columnWidth = 100 / totalColumns;
    
    // Cores baseadas no tipo de evento
    const typeColors = {
      escola: {
        bg: isDark ? 'bg-orange-900/80' : 'bg-orange-100',
        border: isDark ? 'border-orange-500' : 'border-orange-400',
      },
      obra: {
        bg: isDark ? 'bg-cyan-900/80' : 'bg-cyan-100',
        border: isDark ? 'border-cyan-500' : 'border-cyan-400',
      },
      concilio: {
        bg: isDark ? 'bg-amber-900/80' : 'bg-amber-100',
        border: isDark ? 'border-amber-500' : 'border-amber-400',
      },
      debate: {
        bg: isDark ? 'bg-red-900/80' : 'bg-red-100',
        border: isDark ? 'border-red-500' : 'border-red-400',
      },
      movimento: {
        bg: isDark ? 'bg-green-900/80' : 'bg-green-100',
        border: isDark ? 'border-green-500' : 'border-green-400',
      },
    };

    const { bg, border } = typeColors[event.eventType];
    const textColor = isDark ? 'text-white' : 'text-gray-800';
    const Icon = EVENT_TYPE_ICONS[event.eventType];

    return (
      <div
        key={event.id}
        className={`absolute cursor-pointer transition-all hover:z-30 hover:shadow-lg ${bg} ${border} border-2 rounded-md overflow-hidden`}
        style={{
          top: `${top}px`,
          height: `${height}px`,
          left: `calc(${column * columnWidth}% + 1px)`,
          width: `calc(${columnWidth}% - 2px)`,
          minWidth: '50px',
        }}
        onClick={() => setSelectedDetail({ type: 'event', data: event })}
        title={`${event.name} (${formatYear(event.yearStart)}${event.yearEnd ? ` - ${formatYear(event.yearEnd)}` : ''})`}
      >
        <div className="h-full flex flex-col items-center justify-center p-1 text-center">
          <div className="flex items-center gap-1">
            <Icon className="w-3 h-3 flex-shrink-0 opacity-70" />
            <span className={`text-[9px] font-bold ${textColor} truncate`}>{event.name}</span>
          </div>
        </div>
      </div>
    );
  };

  // Verificar quais colunas estão visíveis
  const showTheology = activeColumns.has('teologia');
  const showPhilosophy = activeColumns.has('filosofia');

  return (
    <div className={`h-full flex flex-col ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Cabeçalho fixo com colunas - FUNDO BRANCO COM TEXTO/ÍCONE EM DEGRADÊ */}
      <div className={`flex-shrink-0 bg-white border-b ${isDark ? 'border-gray-700' : 'border-gray-300'}`}>
        {/* Títulos das colunas - ALTURA BEM AUMENTADA */}
        <div className="flex h-20">
          {/* Coluna ANO - FUNDO BRANCO */}
          <div className="w-20 min-w-[80px] flex items-center justify-center text-base font-bold bg-white text-gray-700 border-r border-gray-300">
            ANO
          </div>
          
          {/* Coluna HISTÓRIA DA TEOLOGIA - fundo branco, texto/ícone em degradê AZUL */}
          {showTheology && (
            <div className="flex-1 flex items-center justify-center bg-white text-base font-bold gap-2 border-r border-gray-300">
              <Cross className="w-5 h-5" style={{ color: '#1E40AF' }} />
              <span className="bg-gradient-to-r from-blue-800 to-blue-600 bg-clip-text text-transparent">HISTÓRIA DA TEOLOGIA</span>
            </div>
          )}
          
          {/* Coluna HISTÓRIA DA FILOSOFIA - fundo branco, texto/ícone em degradê VIOLETA */}
          {showPhilosophy && (
            <div className="flex-1 flex items-center justify-center bg-white text-base font-bold gap-2">
              <GraduationCap className="w-5 h-5" style={{ color: '#7C3AED' }} />
              <span className="bg-gradient-to-r from-violet-700 to-violet-500 bg-clip-text text-transparent">HISTÓRIA DA FILOSOFIA</span>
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
              background: 'linear-gradient(90deg, #1E40AF 0%, #3B82F6 50%, #7C3AED 100%)',
            }}
          />
          <div className="absolute right-0 -translate-y-1/2 w-3 h-3 rounded-full bg-violet-500 border-2 border-white shadow-lg z-10" />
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
                const isMainYear = year % 100 === 0;
                const isMidYear = year % 50 === 0 && !isMainYear;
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

            {/* Coluna de Teologia */}
            {showTheology && (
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
                
                {/* Renderizar pensadores de teologia */}
                {filteredTheologyThinkers.map(thinker => 
                  renderThinkerBar(thinker, theologyColumns.get(thinker) || 0, maxTheologyCols)
                )}
                
                {/* Renderizar eventos de teologia */}
                {filteredTheologyEvents.map(event => 
                  renderEventBar(event, theologyColumns.get(event) || 0, maxTheologyCols)
                )}
              </div>
            )}

            {/* Coluna de Filosofia */}
            {showPhilosophy && (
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
                
                {/* Renderizar pensadores de filosofia */}
                {filteredPhilosophyThinkers.map(thinker => 
                  renderThinkerBar(thinker, philosophyColumns.get(thinker) || 0, maxPhilosophyCols)
                )}
                
                {/* Renderizar eventos de filosofia */}
                {filteredPhilosophyEvents.map(event => 
                  renderEventBar(event, philosophyColumns.get(event) || 0, maxPhilosophyCols)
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
            className={`rounded-xl shadow-2xl max-w-lg w-full mx-4 overflow-hidden ${isDark ? 'bg-gray-800' : 'bg-white'}`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header do modal */}
            <div 
              className="px-5 py-4 flex items-center justify-between"
              style={{ 
                background: selectedDetail.type === 'thinker'
                  ? (selectedDetail.data as Thinker).thinkerType === 'filosofo'
                    ? 'linear-gradient(135deg, #5B21B6 0%, #8B5CF6 100%)'
                    : (selectedDetail.data as Thinker).thinkerType === 'teologo'
                      ? 'linear-gradient(135deg, #1E40AF 0%, #3B82F6 100%)'
                      : 'linear-gradient(135deg, #047857 0%, #10B981 100%)'
                  : 'linear-gradient(135deg, #B45309 0%, #F59E0B 100%)'
              }}
            >
              <div className="flex items-center gap-3 text-white">
                {selectedDetail.type === 'thinker' ? (
                  (() => {
                    const Icon = THINKER_TYPE_ICONS[(selectedDetail.data as Thinker).thinkerType];
                    return <Icon className="w-5 h-5" />;
                  })()
                ) : (
                  (() => {
                    const Icon = EVENT_TYPE_ICONS[(selectedDetail.data as HistoricalEvent).eventType];
                    return <Icon className="w-5 h-5" />;
                  })()
                )}
                <span className="font-semibold text-lg">
                  {selectedDetail.data.name}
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
            <div className="p-5 max-h-[60vh] overflow-y-auto">
              {selectedDetail.type === 'thinker' && (
                <>
                  <div className="mb-3">
                    <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Período:</span>
                    <span className={`ml-2 font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>
                      {formatYear((selectedDetail.data as Thinker).yearStart)}
                      {(selectedDetail.data as Thinker).yearEnd && ` - ${formatYear((selectedDetail.data as Thinker).yearEnd!)}`}
                    </span>
                  </div>
                  <div className="mb-3">
                    <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Tipo:</span>
                    <span className={`ml-2 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                      {thinkerTypeConfig[(selectedDetail.data as Thinker).thinkerType].label}
                    </span>
                  </div>
                  {(selectedDetail.data as Thinker).birthPlace && (
                    <div className="mb-3">
                      <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Local de nascimento:</span>
                      <span className={`ml-2 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                        {(selectedDetail.data as Thinker).birthPlace}
                      </span>
                    </div>
                  )}
                  {(selectedDetail.data as Thinker).school && (
                    <div className="mb-3">
                      <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Escola/Tradição:</span>
                      <span className={`ml-2 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                        {(selectedDetail.data as Thinker).school}
                      </span>
                    </div>
                  )}
                  {(selectedDetail.data as Thinker).description && (
                    <div className="mb-3">
                      <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Descrição:</span>
                      <p className={`mt-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                        {(selectedDetail.data as Thinker).description}
                      </p>
                    </div>
                  )}
                  {(selectedDetail.data as Thinker).keyIdeas && (selectedDetail.data as Thinker).keyIdeas!.length > 0 && (
                    <div className="mb-3">
                      <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Ideias principais:</span>
                      <ul className={`mt-1 list-disc list-inside ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                        {(selectedDetail.data as Thinker).keyIdeas!.map((idea, i) => (
                          <li key={i} className="text-sm">{idea}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {(selectedDetail.data as Thinker).keyWorks && (selectedDetail.data as Thinker).keyWorks!.length > 0 && (
                    <div className="mb-3">
                      <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Obras principais:</span>
                      <ul className={`mt-1 list-disc list-inside ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                        {(selectedDetail.data as Thinker).keyWorks!.map((work, i) => (
                          <li key={i} className="text-sm">{work}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {(selectedDetail.data as Thinker).influences && (selectedDetail.data as Thinker).influences!.length > 0 && (
                    <div className="mb-3">
                      <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Influenciado por:</span>
                      <p className={`mt-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                        {(selectedDetail.data as Thinker).influences!.join(', ')}
                      </p>
                    </div>
                  )}
                  {(selectedDetail.data as Thinker).influenced && (selectedDetail.data as Thinker).influenced!.length > 0 && (
                    <div className="mb-3">
                      <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Influenciou:</span>
                      <p className={`mt-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                        {(selectedDetail.data as Thinker).influenced!.join(', ')}
                      </p>
                    </div>
                  )}
                  {(selectedDetail.data as Thinker).notes && (
                    <div>
                      <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Notas:</span>
                      <p className={`mt-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                        {(selectedDetail.data as Thinker).notes}
                      </p>
                    </div>
                  )}
                </>
              )}
              {selectedDetail.type === 'event' && (
                <>
                  <div className="mb-3">
                    <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Data:</span>
                    <span className={`ml-2 font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>
                      {formatYear((selectedDetail.data as HistoricalEvent).yearStart)}
                      {(selectedDetail.data as HistoricalEvent).yearEnd && ` - ${formatYear((selectedDetail.data as HistoricalEvent).yearEnd!)}`}
                    </span>
                  </div>
                  <div className="mb-3">
                    <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Tipo:</span>
                    <span className={`ml-2 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                      {eventTypeConfig[(selectedDetail.data as HistoricalEvent).eventType].label}
                    </span>
                  </div>
                  {(selectedDetail.data as HistoricalEvent).location && (
                    <div className="mb-3">
                      <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Local:</span>
                      <span className={`ml-2 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                        {(selectedDetail.data as HistoricalEvent).location}
                      </span>
                    </div>
                  )}
                  {(selectedDetail.data as HistoricalEvent).description && (
                    <div className="mb-3">
                      <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Descrição:</span>
                      <p className={`mt-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                        {(selectedDetail.data as HistoricalEvent).description}
                      </p>
                    </div>
                  )}
                  {(selectedDetail.data as HistoricalEvent).participants && (selectedDetail.data as HistoricalEvent).participants!.length > 0 && (
                    <div className="mb-3">
                      <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Participantes:</span>
                      <p className={`mt-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                        {(selectedDetail.data as HistoricalEvent).participants!.join(', ')}
                      </p>
                    </div>
                  )}
                  {(selectedDetail.data as HistoricalEvent).significance && (
                    <div className="mb-3">
                      <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Significado:</span>
                      <p className={`mt-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                        {(selectedDetail.data as HistoricalEvent).significance}
                      </p>
                    </div>
                  )}
                  {(selectedDetail.data as HistoricalEvent).notes && (
                    <div>
                      <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Notas:</span>
                      <p className={`mt-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                        {(selectedDetail.data as HistoricalEvent).notes}
                      </p>
                    </div>
                  )}
                </>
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

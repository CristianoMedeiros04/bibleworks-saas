import { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import { X, Landmark, Sword, BookOpen, Crown, Scroll } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import {
  egyptEvents,
  assyriaEvents,
  babylonEvents,
  persiaEvents,
  greeceEvents,
  romeEvents,
  empireColors,
  empireNames,
  formatYear,
  type EmpireEvent,
  type EventType,
} from '../data/imperiosBiblicosData';

// Configurações de layout
const CONFIG = {
  baseRowHeight: 40,
  referenceLineOffset: 80,
  yearStart: -3000, // Início do Antigo Egito
  yearEnd: 500,     // Queda de Roma Ocidental
  yearStep: 50,
};

// Definição das colunas de impérios - exportado para uso no rodapé
export const EMPIRE_COLUMNS = [
  { id: 'egypt', name: 'Egípcio', color: 'bg-amber-500', textColor: 'text-amber-700' },
  { id: 'assyria', name: 'Assírio', color: 'bg-red-500', textColor: 'text-red-700' },
  { id: 'babylon', name: 'Babilônico', color: 'bg-purple-500', textColor: 'text-purple-700' },
  { id: 'persia', name: 'Persa', color: 'bg-cyan-500', textColor: 'text-cyan-700' },
  { id: 'greece', name: 'Grego', color: 'bg-blue-500', textColor: 'text-blue-700' },
  { id: 'rome', name: 'Romano', color: 'bg-rose-500', textColor: 'text-rose-700' },
] as const;

// Definição dos tipos de eventos - exportado para uso no rodapé
export const EMPIRE_EVENT_TYPES = [
  { id: 'political', name: 'Político', icon: Crown, color: 'text-amber-500' },
  { id: 'military', name: 'Militar', icon: Sword, color: 'text-red-500' },
  { id: 'religious', name: 'Religioso', icon: BookOpen, color: 'text-green-500' },
  { id: 'cultural', name: 'Cultural', icon: Scroll, color: 'text-blue-500' },
  { id: 'biblical', name: 'Ref. Bíblica', icon: BookOpen, color: 'text-purple-500' },
] as const;

export type EmpireId = typeof EMPIRE_COLUMNS[number]['id'];
export type EmpireEventTypeId = typeof EMPIRE_EVENT_TYPES[number]['id'];

// Gerar lista de anos
function generateYears(): number[] {
  const years: number[] = [];
  for (let year = CONFIG.yearStart; year <= CONFIG.yearEnd; year += CONFIG.yearStep) {
    years.push(year);
  }
  return years;
}

// Ícone de tipo de evento
function EventTypeIcon({ type }: { type: EventType }) {
  switch (type) {
    case 'political':
      return <Crown className="w-3 h-3" />;
    case 'military':
      return <Sword className="w-3 h-3" />;
    case 'religious':
      return <BookOpen className="w-3 h-3" />;
    case 'cultural':
      return <Scroll className="w-3 h-3" />;
    case 'biblical':
      return <BookOpen className="w-3 h-3" />;
    default:
      return <Landmark className="w-3 h-3" />;
  }
}

// Interface para props do componente
interface ImperiosBiblicosTimelineProps {
  searchTerm?: string;
  visibleEmpires?: Set<EmpireId>;
  visibleEventTypes?: Set<EmpireEventTypeId>;
}

// Função para calcular quantas colunas são necessárias para um grupo de items
function calculateColumns<T extends { yearStart: number; yearEnd: number }>(items: T[], gapYears: number = 100): Map<T, number> {
  const columnMap = new Map<T, number>();
  const sortedItems = [...items].sort((a, b) => a.yearStart - b.yearStart);
  
  const columnEndYears: number[] = [];
  
  for (const item of sortedItems) {
    let assignedColumn = -1;
    
    for (let col = 0; col < columnEndYears.length; col++) {
      if (columnEndYears[col] + gapYears < item.yearStart) {
        assignedColumn = col;
        columnEndYears[col] = item.yearEnd;
        break;
      }
    }
    
    if (assignedColumn === -1) {
      assignedColumn = columnEndYears.length;
      columnEndYears.push(item.yearEnd);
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
export default function ImperiosBiblicosTimeline({ 
  searchTerm = '',
  visibleEmpires,
  visibleEventTypes,
}: ImperiosBiblicosTimelineProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [currentYear, setCurrentYear] = useState(CONFIG.yearStart);
  const [selectedEvent, setSelectedEvent] = useState<EmpireEvent | null>(null);
  
  // Usar valores padrão se não fornecidos via props
  const activeEmpires = visibleEmpires || new Set(EMPIRE_COLUMNS.map(e => e.id));
  const activeEventTypes = visibleEventTypes || new Set(EMPIRE_EVENT_TYPES.map(e => e.id));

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

  // Filtrar eventos por termo de pesquisa e tipo de evento
  const filterEvents = (items: EmpireEvent[]): EmpireEvent[] => {
    let filtered = items;
    
    // Filtrar por tipo de evento
    filtered = filtered.filter(item => activeEventTypes.has(item.type as EmpireEventTypeId));
    
    // Filtrar por termo de pesquisa
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(item => 
        item.name.toLowerCase().includes(term) ||
        item.description?.toLowerCase().includes(term) ||
        item.biblicalReferences?.some(ref => ref.toLowerCase().includes(term))
      );
    }
    
    return filtered;
  };

  // Eventos filtrados
  const filteredEgyptEvents = filterEvents(egyptEvents);
  const filteredAssyriaEvents = filterEvents(assyriaEvents);
  const filteredBabylonEvents = filterEvents(babylonEvents);
  const filteredPersiaEvents = filterEvents(persiaEvents);
  const filteredGreeceEvents = filterEvents(greeceEvents);
  const filteredRomeEvents = filterEvents(romeEvents);

  // Calcular colunas para cada império
  const egyptColumns = useMemo(() => calculateColumns(filteredEgyptEvents, 100), [filteredEgyptEvents]);
  const assyriaColumns = useMemo(() => calculateColumns(filteredAssyriaEvents, 100), [filteredAssyriaEvents]);
  const babylonColumns = useMemo(() => calculateColumns(filteredBabylonEvents, 100), [filteredBabylonEvents]);
  const persiaColumns = useMemo(() => calculateColumns(filteredPersiaEvents, 100), [filteredPersiaEvents]);
  const greeceColumns = useMemo(() => calculateColumns(filteredGreeceEvents, 100), [filteredGreeceEvents]);
  const romeColumns = useMemo(() => calculateColumns(filteredRomeEvents, 100), [filteredRomeEvents]);

  // Número máximo de colunas em cada grupo
  const maxEgyptCols = ensureMinColumns(egyptColumns, 3);
  const maxAssyriaCols = ensureMinColumns(assyriaColumns, 3);
  const maxBabylonCols = ensureMinColumns(babylonColumns, 3);
  const maxPersiaCols = ensureMinColumns(persiaColumns, 3);
  const maxGreeceCols = ensureMinColumns(greeceColumns, 3);
  const maxRomeCols = ensureMinColumns(romeColumns, 3);

  // Cores de fundo para linhas alternadas
  const getRowBgColor = (index: number) => {
    if (index % 2 === 0) {
      return isDark ? 'bg-gray-900' : 'bg-gray-50/50';
    }
    return isDark ? 'bg-gray-850' : 'bg-white';
  };

  // Calcular posição e altura de uma barra contínua
  const calculateBarPosition = (startYear: number, endYear: number) => {
    const adjustedStart = Math.max(startYear, CONFIG.yearStart);
    const adjustedEnd = Math.min(endYear, CONFIG.yearEnd);
    
    if (adjustedStart > CONFIG.yearEnd || adjustedEnd < CONFIG.yearStart) {
      return null;
    }
    
    const startIndex = (adjustedStart - CONFIG.yearStart) / CONFIG.yearStep;
    const endIndex = (adjustedEnd - CONFIG.yearStart) / CONFIG.yearStep;
    const top = startIndex * CONFIG.baseRowHeight;
    const height = Math.max((endIndex - startIndex + 1) * CONFIG.baseRowHeight, CONFIG.baseRowHeight);
    return { top, height };
  };

  // Renderizar barra de evento
  const renderEventBar = (
    event: EmpireEvent, 
    empire: EmpireEvent['empire'], 
    column: number, 
    totalColumns: number
  ) => {
    const position = calculateBarPosition(event.yearStart, event.yearEnd);
    if (!position) return null;
    
    const { top, height } = position;
    const columnWidth = 100 / totalColumns;
    
    const colors = empireColors[empire];
    const colorSet = isDark ? colors.dark : colors.light;

    return (
      <div
        key={event.id}
        className={`absolute cursor-pointer transition-all hover:z-30 hover:shadow-lg ${colorSet.bg} ${colorSet.border} border-2 rounded-md overflow-hidden`}
        style={{
          top: `${top}px`,
          height: `${height}px`,
          left: `calc(${column * columnWidth}% + 1px)`,
          width: `calc(${columnWidth}% - 2px)`,
          minWidth: '40px',
        }}
        onClick={() => setSelectedEvent(event)}
        title={`${event.name} (${formatYear(event.yearStart)} - ${formatYear(event.yearEnd)})`}
      >
        <div className="h-full flex flex-col items-center justify-center p-1 text-center">
          <div className="flex items-center gap-1">
            <EventTypeIcon type={event.type} />
            <span className={`text-[9px] font-bold ${colorSet.text} truncate leading-tight`}>
              {event.name}
            </span>
          </div>
          {event.biblicalReferences && event.biblicalReferences.length > 0 && (
            <span className={`text-[7px] ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              📖
            </span>
          )}
        </div>
      </div>
    );
  };

  // Renderizar coluna de império
  const renderEmpireColumn = (
    events: EmpireEvent[],
    columnMap: Map<EmpireEvent, number>,
    maxCols: number,
    empire: EmpireEvent['empire']
  ) => {
    return (
      <div className={`flex-1 relative border-r ${isDark ? 'border-gray-700' : 'border-gray-300'}`}>
        {/* Linhas de fundo */}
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
        
        {/* Barras de eventos */}
        {events.map(event => 
          renderEventBar(event, empire, columnMap.get(event) || 0, maxCols)
        )}
      </div>
    );
  };

  // Cores do cabeçalho por império
  const headerColors = {
    egypt: 'bg-gradient-to-r from-amber-700 to-amber-500',
    assyria: 'bg-gradient-to-r from-red-800 to-red-600',
    babylon: 'bg-gradient-to-r from-purple-800 to-purple-600',
    persia: 'bg-gradient-to-r from-cyan-700 to-cyan-500',
    greece: 'bg-gradient-to-r from-blue-800 to-blue-600',
    rome: 'bg-gradient-to-r from-rose-800 to-rose-600',
  };

  // Obter impérios visíveis ordenados
  const visibleEmpiresList = EMPIRE_COLUMNS.filter(e => activeEmpires.has(e.id));

  // Mapear eventos por império
  const empireEventsMap: Record<EmpireId, { events: EmpireEvent[], columns: Map<EmpireEvent, number>, maxCols: number }> = {
    egypt: { events: filteredEgyptEvents, columns: egyptColumns, maxCols: maxEgyptCols },
    assyria: { events: filteredAssyriaEvents, columns: assyriaColumns, maxCols: maxAssyriaCols },
    babylon: { events: filteredBabylonEvents, columns: babylonColumns, maxCols: maxBabylonCols },
    persia: { events: filteredPersiaEvents, columns: persiaColumns, maxCols: maxPersiaCols },
    greece: { events: filteredGreeceEvents, columns: greeceColumns, maxCols: maxGreeceCols },
    rome: { events: filteredRomeEvents, columns: romeColumns, maxCols: maxRomeCols },
  };

  // Ícones e cores para cabeçalhos
  const empireHeaderConfig: Record<EmpireId, { icon: typeof Landmark, color: string, gradient: string }> = {
    egypt: { icon: Landmark, color: '#B45309', gradient: 'from-amber-700 to-amber-500' },
    assyria: { icon: Sword, color: '#991B1B', gradient: 'from-red-800 to-red-600' },
    babylon: { icon: Crown, color: '#6B21A8', gradient: 'from-purple-800 to-purple-600' },
    persia: { icon: Landmark, color: '#0E7490', gradient: 'from-cyan-700 to-cyan-500' },
    greece: { icon: Scroll, color: '#1E40AF', gradient: 'from-blue-800 to-blue-600' },
    rome: { icon: Landmark, color: '#9F1239', gradient: 'from-rose-800 to-rose-600' },
  };

  return (
    <div className={`h-full flex flex-col ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Cabeçalho fixo com colunas - FUNDO BRANCO COM TEXTO/ÍCONE EM DEGRADÊ (CORES DOS CARDS) */}
      <div className="flex-shrink-0 bg-white border-b border-gray-200">
        <div className="flex h-16">
          {/* Coluna ANO - FUNDO BRANCO */}
          <div className="w-20 min-w-[80px] flex items-center justify-center text-sm font-bold bg-white text-gray-700 border-r border-gray-300">
            ANO
          </div>
          
          {/* Colunas dos Impérios visíveis - fundo branco, texto/ícone em degradê (CORES DOS CARDS) */}
          {visibleEmpiresList.map((empire, index) => {
            const config = empireHeaderConfig[empire.id];
            const IconComponent = config.icon;
            const isLast = index === visibleEmpiresList.length - 1;
            
            return (
              <div 
                key={empire.id}
                className={`flex-1 flex items-center justify-center bg-white text-xs font-bold ${!isLast ? 'border-r border-gray-200' : ''}`}
              >
                <IconComponent className="w-4 h-4 mr-1" style={{ color: config.color }} />
                <span className={`bg-gradient-to-r ${config.gradient} bg-clip-text text-transparent`}>
                  {empire.name.toUpperCase()}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Área de scroll com timeline */}
      <div className="flex-1 relative overflow-hidden">
        {/* Linha de referência horizontal */}
        <div 
          className="absolute left-0 right-0 z-40 pointer-events-none"
          style={{ top: `${CONFIG.referenceLineOffset}px` }}
        >
          <div className="absolute left-0 -translate-y-1/2 w-3 h-3 rounded-full bg-amber-500 border-2 border-white shadow-lg z-10" />
          <div 
            className="h-0.5 w-full"
            style={{ 
              background: 'linear-gradient(90deg, #D97706 0%, #DC2626 17%, #7C3AED 33%, #0891B2 50%, #2563EB 67%, #E11D48 83%, #E11D48 100%)',
            }}
          />
          <div className="absolute right-0 -translate-y-1/2 w-3 h-3 rounded-full bg-rose-500 border-2 border-white shadow-lg z-10" />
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
                const isMainYear = year % 500 === 0;
                const isMidYear = year % 100 === 0 && !isMainYear;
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

            {/* Colunas dos Impérios visíveis */}
            {visibleEmpiresList.map(empire => {
              const data = empireEventsMap[empire.id];
              return renderEmpireColumn(data.events, data.columns, data.maxCols, empire.id);
            })}
          </div>
        </div>
      </div>

      {/* Modal de detalhes */}
      {selectedEvent && (
        <div 
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 backdrop-blur-sm"
          onClick={() => setSelectedEvent(null)}
        >
          <div 
            className={`rounded-xl shadow-2xl max-w-md w-full mx-4 overflow-hidden ${isDark ? 'bg-gray-800' : 'bg-white'}`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header do modal */}
            <div 
              className={`px-5 py-4 flex items-center justify-between ${headerColors[selectedEvent.empire]}`}
            >
              <div className="flex items-center gap-3 text-white">
                <EventTypeIcon type={selectedEvent.type} />
                <div>
                  <span className="font-semibold text-lg block">
                    {selectedEvent.name}
                  </span>
                  <span className="text-sm opacity-80">
                    {empireNames[selectedEvent.empire]}
                  </span>
                </div>
              </div>
              <button 
                onClick={() => setSelectedEvent(null)}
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
                  {formatYear(selectedEvent.yearStart)} - {formatYear(selectedEvent.yearEnd)}
                </span>
              </div>
              
              <div className="mb-3">
                <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Tipo:</span>
                <span className={`ml-2 capitalize ${isDark ? 'text-white' : 'text-gray-800'}`}>
                  {selectedEvent.type === 'political' ? 'Político' :
                   selectedEvent.type === 'military' ? 'Militar' :
                   selectedEvent.type === 'religious' ? 'Religioso' :
                   selectedEvent.type === 'cultural' ? 'Cultural' : 'Bíblico'}
                </span>
              </div>
              
              {selectedEvent.description && (
                <div className="mb-3">
                  <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Descrição:</span>
                  <p className={`mt-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                    {selectedEvent.description}
                  </p>
                </div>
              )}
              
              {selectedEvent.biblicalReferences && selectedEvent.biblicalReferences.length > 0 && (
                <div className="mb-3">
                  <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Referências Bíblicas:</span>
                  <p className={`mt-1 ${isDark ? 'text-blue-300' : 'text-blue-600'}`}>
                    {selectedEvent.biblicalReferences.join(', ')}
                  </p>
                </div>
              )}
              
              {selectedEvent.notes && (
                <div>
                  <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Notas:</span>
                  <p className={`mt-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                    {selectedEvent.notes}
                  </p>
                </div>
              )}
            </div>
            
            {/* Footer do modal */}
            <div className={`px-5 py-3 flex justify-end ${isDark ? 'bg-gray-700/50' : 'bg-gray-50'}`}>
              <button
                onClick={() => setSelectedEvent(null)}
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

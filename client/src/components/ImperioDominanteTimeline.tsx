import { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import { Crown, BookOpen, X, Book } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { 
  empires,
  biblicalPeriods,
  timelineConfig,
  formatYear,
  type Empire, 
  type BiblicalPeriod,
  type EmpireEvent,
  type BiblicalEvent,
} from '../data/biblicalChronologyExpanded';

// Configurações de layout
const CONFIG = {
  baseRowHeight: 36,
  eventHeight: 18,
  referenceLineOffset: 80,
  maxEventsPerSubrow: 6,
};

// Calcular o ano baseado na posição de scroll
function getYearFromScroll(scrollTop: number, rowHeights: Map<number, number>): number {
  let accumulatedHeight = 0;
  let yearIndex = 0;
  
  for (let i = 0; i < rowHeights.size; i++) {
    const height = rowHeights.get(i) || CONFIG.baseRowHeight;
    if (accumulatedHeight + height > scrollTop + CONFIG.referenceLineOffset) {
      yearIndex = i;
      break;
    }
    accumulatedHeight += height;
    yearIndex = i;
  }
  
  return timelineConfig.yearStart + (yearIndex * timelineConfig.yearStep);
}

// Gerar lista de anos
function generateYears(): number[] {
  const years: number[] = [];
  for (let year = timelineConfig.yearStart; year <= timelineConfig.yearEnd; year += timelineConfig.yearStep) {
    years.push(year);
  }
  return years;
}

// Interface para o modal de detalhes
interface EventDetail {
  label: string;
  year: number;
  year_end?: number;
  description?: string;
  type: 'empire' | 'biblical';
  color: string;
}

// Interface para eventos processados
interface ProcessedEvent {
  label: string;
  year: number;
  year_end?: number;
  description?: string;
  color: string;
  column: 0 | 1 | null;
  periodId?: string;
  empireId?: string;
}

// Componente de evento individual
function EventChip({ 
  event, 
  type, 
  onClick,
  isDark
}: { 
  event: ProcessedEvent; 
  type: 'empire' | 'biblical';
  onClick: () => void;
  isDark: boolean;
}) {
  const isEmpire = type === 'empire';
  
  return (
    <button
      onClick={onClick}
      className={`
        inline-flex items-center gap-0.5 px-1 py-0.5 text-[8px] font-medium rounded
        transition-all duration-150 cursor-pointer
        border shadow-sm whitespace-nowrap
        hover:shadow-md hover:scale-[1.02]
        ${isEmpire 
          ? isDark 
            ? 'bg-blue-900/40 border-blue-700/50 text-blue-300 hover:bg-blue-800/50' 
            : 'bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100'
          : isDark 
            ? 'bg-green-900/40 border-green-700/50 text-green-300 hover:bg-green-800/50' 
            : 'bg-green-50 border-green-200 text-green-700 hover:bg-green-100'
        }
      `}
      title={`${event.label} - ${formatYear(event.year)}${event.year_end ? ` a ${formatYear(event.year_end)}` : ''}`}
    >
      {isEmpire ? (
        <Crown className="w-2 h-2 flex-shrink-0 opacity-70" />
      ) : (
        <Book className="w-2 h-2 flex-shrink-0 opacity-70" />
      )}
      <span className="truncate max-w-[80px]">{event.label}</span>
    </button>
  );
}

export default function ImperioDominanteTimeline() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [currentYear, setCurrentYear] = useState(timelineConfig.yearStart);
  const [activeEmpires, setActiveEmpires] = useState<Empire[]>([]);
  const [activePeriods, setActivePeriods] = useState<BiblicalPeriod[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<EventDetail | null>(null);
  const [selectedRowIndex, setSelectedRowIndex] = useState<number | null>(null);

  const years = useMemo(() => generateYears(), []);

  // Obter impérios ativos para um ano específico
  const getActiveEmpiresForYear = useCallback((year: number): Empire[] => {
    return empires.filter(
      (empire: Empire) => year >= empire.year_start && year <= empire.year_end
    );
  }, []);

  // Obter períodos bíblicos ativos para um ano específico
  const getActivePeriodsForYear = useCallback((year: number): BiblicalPeriod[] => {
    return biblicalPeriods.filter(
      (period: BiblicalPeriod) => year >= period.year_start && year <= period.year_end
    );
  }, []);

  // Obter eventos de impérios para um ano específico
  const getEmpireEvents = useCallback((year: number): ProcessedEvent[] => {
    const events: ProcessedEvent[] = [];
    const activeEmpiresForYear = getActiveEmpiresForYear(year);
    const hasTwoEmpires = activeEmpiresForYear.length >= 2;
    
    const sortedEmpires = [...activeEmpiresForYear].sort((a, b) => {
      if (a.column === null && b.column !== null) return 1;
      if (a.column !== null && b.column === null) return -1;
      if (a.column === null && b.column === null) return 0;
      return (a.column || 0) - (b.column || 0);
    });
    
    sortedEmpires.forEach((empire, empireIndex) => {
      const forcedColumn: 0 | 1 | null = hasTwoEmpires 
        ? (empireIndex === 0 ? 0 : 1) 
        : empire.column;
      
      empire.events.forEach((e: EmpireEvent) => {
        const eventYear = e.year;
        if (eventYear !== null && eventYear !== undefined) {
          const roundedYear = Math.round(eventYear / timelineConfig.yearStep) * timelineConfig.yearStep;
          if (roundedYear === year) {
            events.push({ 
              label: e.label, 
              year: eventYear, 
              year_end: e.year_end,
              description: e.description,
              color: empire.color,
              column: forcedColumn,
              empireId: empire.id
            });
          }
        }
      });
    });
    
    return events;
  }, [getActiveEmpiresForYear]);

  // Obter eventos bíblicos para um ano específico
  const getBiblicalEvents = useCallback((year: number): ProcessedEvent[] => {
    const events: ProcessedEvent[] = [];
    const activePeriodsForYear = getActivePeriodsForYear(year);
    
    activePeriodsForYear.forEach((period) => {
      const periodColumn = period.column;
      
      period.events.forEach((e: BiblicalEvent) => {
        const eventYear = e.year;
        if (eventYear !== null && eventYear !== undefined) {
          const roundedYear = Math.round(eventYear / timelineConfig.yearStep) * timelineConfig.yearStep;
          if (roundedYear === year) {
            events.push({ 
              label: e.label, 
              year: eventYear, 
              year_end: e.year_end,
              description: e.description,
              color: period.color,
              column: periodColumn,
              periodId: period.id
            });
          }
        }
      });
    });
    
    return events;
  }, [getActivePeriodsForYear]);

  // Calcular alturas das linhas
  const rowHeights = useMemo(() => {
    const heights = new Map<number, number>();
    years.forEach((year, index) => {
      const empireEvents = getEmpireEvents(year);
      const biblicalEvents = getBiblicalEvents(year);
      const maxEvents = Math.max(empireEvents.length, biblicalEvents.length, 1);
      const subrows = Math.ceil(maxEvents / CONFIG.maxEventsPerSubrow);
      heights.set(index, Math.max(CONFIG.baseRowHeight, subrows * CONFIG.eventHeight + 8));
    });
    return heights;
  }, [years, getEmpireEvents, getBiblicalEvents]);

  // Atualizar estado ao rolar
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollTop = container.scrollTop;
      const year = getYearFromScroll(scrollTop, rowHeights);
      setCurrentYear(year);
      setActiveEmpires(getActiveEmpiresForYear(year));
      setActivePeriods(getActivePeriodsForYear(year));
    };

    container.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => container.removeEventListener('scroll', handleScroll);
  }, [rowHeights, getActiveEmpiresForYear, getActivePeriodsForYear]);

  // Abrir modal de detalhes
  const openEventDetail = (event: ProcessedEvent, type: 'empire' | 'biblical') => {
    setSelectedEvent({
      label: event.label,
      year: event.year,
      year_end: event.year_end,
      description: event.description,
      type,
      color: event.color
    });
  };

  // Criar sublinhas para eventos
  const createSubrows = (events: ProcessedEvent[]): ProcessedEvent[][] => {
    const subrows: ProcessedEvent[][] = [];
    for (let i = 0; i < events.length; i += CONFIG.maxEventsPerSubrow) {
      subrows.push(events.slice(i, i + CONFIG.maxEventsPerSubrow));
    }
    return subrows.length > 0 ? subrows : [[]];
  };

  // Renderizar eventos de uma coluna
  const renderEventsColumn = (events: ProcessedEvent[], type: 'empire' | 'biblical', year: number) => {
    const hasTwoColumns = type === 'empire' 
      ? getActiveEmpiresForYear(year).length >= 2
      : getActivePeriodsForYear(year).some(p => p.column === 0) && getActivePeriodsForYear(year).some(p => p.column === 1);
    
    const leftEvents = events.filter(e => e.column === 0);
    const rightEvents = events.filter(e => e.column === 1);
    const fullWidthEvents = events.filter(e => e.column === null);
    
    if (hasTwoColumns && (leftEvents.length > 0 || rightEvents.length > 0)) {
      const leftSubrows = createSubrows(leftEvents);
      const rightSubrows = createSubrows(rightEvents);
      
      return (
        <div className="flex w-full h-full">
          <div className="w-1/2 flex flex-col gap-0.5 py-0.5 px-0.5 border-r border-gray-400/30">
            {leftSubrows.map((subrow, subrowIndex) => (
              <div key={subrowIndex} className="flex flex-wrap gap-0.5 justify-center">
                {subrow.map((event, eventIndex) => (
                  <EventChip
                    key={`${event.label}-${eventIndex}`}
                    event={event}
                    type={type}
                    onClick={() => openEventDetail(event, type)}
                    isDark={isDark}
                  />
                ))}
              </div>
            ))}
          </div>
          <div className="w-1/2 flex flex-col gap-0.5 py-0.5 px-0.5">
            {rightSubrows.map((subrow, subrowIndex) => (
              <div key={subrowIndex} className="flex flex-wrap gap-0.5 justify-center">
                {subrow.map((event, eventIndex) => (
                  <EventChip
                    key={`${event.label}-${eventIndex}`}
                    event={event}
                    type={type}
                    onClick={() => openEventDetail(event, type)}
                    isDark={isDark}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      );
    }
    
    const allEvents = [...fullWidthEvents, ...leftEvents, ...rightEvents];
    if (allEvents.length === 0) return null;
    
    const subrows = createSubrows(allEvents);

    return (
      <div className="flex flex-col gap-0.5 py-0.5 px-0.5">
        {subrows.map((subrow, subrowIndex) => (
          <div key={subrowIndex} className="flex flex-wrap gap-0.5 justify-center">
            {subrow.map((event, eventIndex) => (
              <EventChip
                key={`${event.label}-${eventIndex}`}
                event={event}
                type={type}
                onClick={() => openEventDetail(event, type)}
                isDark={isDark}
              />
            ))}
          </div>
        ))}
      </div>
    );
  };

  // Cores de fundo para linhas
  const getRowBgColor = (index: number, isSelected: boolean) => {
    if (isSelected) {
      return isDark ? 'bg-blue-900/30' : 'bg-blue-50';
    }
    if (index % 2 === 0) {
      return isDark ? 'bg-gray-900' : 'bg-gray-50/50';
    }
    return isDark ? 'bg-gray-850' : 'bg-white';
  };

  // Gradiente para impérios ativos
  const getEmpireGradient = (empireCount: number, index: number) => {
    if (empireCount === 0) return isDark ? 'bg-gray-800' : 'bg-gray-100';
    if (empireCount === 1) {
      return 'bg-gradient-to-r from-blue-700 to-blue-500';
    }
    if (index === 0) {
      return 'bg-gradient-to-r from-blue-800 to-blue-600';
    }
    return 'bg-gradient-to-r from-cyan-700 to-cyan-500';
  };

  // Gradiente para períodos ativos
  const getPeriodGradient = (periodCount: number, index: number) => {
    if (periodCount === 0) return isDark ? 'bg-gray-800' : 'bg-gray-100';
    if (periodCount === 1) {
      return 'bg-gradient-to-r from-green-700 to-green-500';
    }
    if (index === 0) {
      return 'bg-gradient-to-r from-green-800 to-green-600';
    }
    return 'bg-gradient-to-r from-emerald-700 to-emerald-500';
  };

  return (
    <div className={`h-full flex flex-col ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Cabeçalho fixo */}
      <div className={`flex-shrink-0 ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
        {/* Faixa de impérios/períodos ativos */}
        <div className="flex h-16">
          {/* Impérios */}
          <div className={`flex-[2] flex border-r flex-shrink-0 ${isDark ? 'border-gray-700' : 'border-gray-200'}`} style={{ minWidth: 0 }}>
            {activeEmpires.length > 0 ? (
              activeEmpires.map((empire: Empire, idx: number) => (
                <div
                  key={empire.id}
                  className={`flex-1 flex items-center justify-center gap-2 text-white font-medium text-sm ${getEmpireGradient(activeEmpires.length, idx)}`}
                >
                  <Crown className="w-4 h-4" />
                  <span className="truncate">
                    {empire.label} ({formatYear(empire.year_start)} - {formatYear(empire.year_end)} aprox.)
                  </span>
                </div>
              ))
            ) : (
              <div className={`flex-1 flex items-center justify-center text-sm ${isDark ? 'text-gray-500 bg-gray-800' : 'text-gray-400 bg-gray-100'}`}>
                Sem império dominante
              </div>
            )}
          </div>

          {/* Ano atual */}
          <div className={`w-24 min-w-[96px] max-w-[96px] flex flex-col items-center justify-center flex-shrink-0 ${isDark ? 'bg-gray-700' : 'bg-gray-100'}`}>
            <span className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>{formatYear(currentYear)}</span>
          </div>

          {/* Períodos bíblicos */}
          <div className={`flex-[2] flex border-l flex-shrink-0 ${isDark ? 'border-gray-700' : 'border-gray-200'}`} style={{ minWidth: 0 }}>
            {activePeriods.length > 0 ? (
              activePeriods.map((period: BiblicalPeriod, idx: number) => (
                <div
                  key={period.id}
                  className={`flex-1 flex items-center justify-center gap-2 text-white font-medium text-sm ${getPeriodGradient(activePeriods.length, idx)}`}
                >
                  <BookOpen className="w-4 h-4" />
                  <span className="truncate">
                    {period.label} ({formatYear(period.year_start)} - {formatYear(period.year_end)} aprox.)
                  </span>
                </div>
              ))
            ) : (
              <div className={`flex-1 flex items-center justify-center text-sm ${isDark ? 'text-gray-500 bg-gray-800' : 'text-gray-400 bg-gray-100'}`}>
                Sem período bíblico
              </div>
            )}
          </div>
        </div>

        {/* Cabeçalhos das colunas */}
        <div className={`flex border-b ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
          <div className={`flex-[2] text-center py-2 font-semibold text-sm border-r ${isDark ? 'text-gray-300 border-gray-700' : 'text-gray-700 border-gray-200'}`}>
            Eventos dos Impérios
          </div>
          <div className={`w-24 min-w-[96px] max-w-[96px] text-center py-2 font-semibold text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
            Ano
          </div>
          <div className={`flex-[2] text-center py-2 font-semibold text-sm border-l ${isDark ? 'text-gray-300 border-gray-700' : 'text-gray-700 border-gray-200'}`}>
            Eventos Bíblicos
          </div>
        </div>
      </div>

      {/* Área de scroll */}
      <div 
        ref={scrollContainerRef}
        className="flex-1 overflow-y-auto overflow-x-hidden"
      >
        {years.map((year, index) => {
          const empireEvents = getEmpireEvents(year);
          const biblicalEvents = getBiblicalEvents(year);
          const rowHeight = rowHeights.get(index) || CONFIG.baseRowHeight;
          const isSelected = selectedRowIndex === index;
          
          return (
            <div
              key={year}
              className={`flex border-b cursor-pointer transition-colors ${
                isDark ? 'border-gray-800' : 'border-gray-100'
              } ${getRowBgColor(index, isSelected)}`}
              style={{ minHeight: `${rowHeight}px` }}
              onClick={() => setSelectedRowIndex(isSelected ? null : index)}
            >
              {/* Eventos de impérios */}
              <div className={`flex-[2] border-r ${isDark ? 'border-gray-700' : 'border-gray-200'}`} style={{ minWidth: 0 }}>
                {renderEventsColumn(empireEvents, 'empire', year)}
              </div>

              {/* Ano */}
              <div className={`w-24 min-w-[96px] max-w-[96px] flex items-center justify-center font-mono text-sm flex-shrink-0 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                {formatYear(year)}
              </div>

              {/* Eventos bíblicos */}
              <div className={`flex-[2] border-l ${isDark ? 'border-gray-700' : 'border-gray-200'}`} style={{ minWidth: 0 }}>
                {renderEventsColumn(biblicalEvents, 'biblical', year)}
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal de detalhes */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={() => setSelectedEvent(null)}>
          <div 
            className={`w-full max-w-md rounded-xl shadow-2xl overflow-hidden ${isDark ? 'bg-gray-800' : 'bg-white'}`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header do modal */}
            <div className={`px-5 py-4 flex items-center justify-between ${
              selectedEvent.type === 'empire' 
                ? 'bg-gradient-to-r from-blue-700 to-blue-500' 
                : 'bg-gradient-to-r from-green-700 to-green-500'
            }`}>
              <div className="flex items-center gap-3 text-white">
                {selectedEvent.type === 'empire' ? (
                  <Crown className="w-5 h-5" />
                ) : (
                  <BookOpen className="w-5 h-5" />
                )}
                <span className="font-semibold text-lg">{selectedEvent.label}</span>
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
              <div className="mb-4">
                <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Data:</span>
                <span className={`ml-2 font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>
                  {selectedEvent.year_end 
                    ? `${formatYear(selectedEvent.year)} - ${formatYear(selectedEvent.year_end)}`
                    : formatYear(selectedEvent.year)
                  }
                </span>
              </div>
              {selectedEvent.description && (
                <div>
                  <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Descrição:</span>
                  <p className={`mt-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>{selectedEvent.description}</p>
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

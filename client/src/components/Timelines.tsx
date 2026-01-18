import { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import ReisProfetasTimeline from './ReisProfetasTimeline';
import ImperiosBiblicosTimeline from './ImperiosBiblicosTimeline';
import HistoriaIgrejaTimeline from './HistoriaIgrejaTimeline';
import TeologiaFilosofiaTimeline from './TeologiaFilosofiaTimeline';
import MovimentoPentecostalTimeline from './MovimentoPentecostalTimeline';
import ConciliosTimeline from './ConciliosTimeline';
import ManuscritosTraducoesTimeline from './ManuscritosTraducoesTimeline';
import ExodoTerraPrometidaTimeline from './ExodoTerraPrometidaTimeline';
import ConquistaCanaTimeline from './ConquistaCanaTimeline';
import PeriodoJuizesTimeline from './PeriodoJuizesTimeline';
import PeriodoIntertestamentarioTimeline from './PeriodoIntertestamentarioTimeline';
import VidaJesusTimeline from './VidaJesusTimeline';
import VidaPauloTimeline from './VidaPauloTimeline';
import VidaAbraoTimeline from './VidaAbraoTimeline';
import VidaIsaqueTimeline from './VidaIsaqueTimeline';
import VidaJacoTimeline from './VidaJacoTimeline';
import VidaDaviTimeline from './VidaDaviTimeline';
import { Crown, BookOpen, X, Search, Book } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { 
  empires,
  biblicalPeriods,
  timelineConfig,
  formatYear,
  EMPIRE_COLORS,
  PERIOD_COLORS,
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

// Encontrar impérios ativos para um determinado ano
function getActiveEmpires(year: number): Empire[] {
  return empires.filter(
    (empire: Empire) => year >= empire.year_start && year <= empire.year_end
  );
}

// Encontrar períodos bíblicos ativos para um determinado ano
function getActivePeriods(year: number): BiblicalPeriod[] {
  return biblicalPeriods.filter(
    (period: BiblicalPeriod) => year >= period.year_start && year <= period.year_end
  );
}

// Determinar o período testamentário baseado no ano
type TestamentPeriod = 'AT' | 'INTER' | 'NT';

function getTestamentPeriod(year: number): TestamentPeriod {
  if (year <= -430) {
    return 'AT';
  } else if (year > -430 && year < -5) {
    return 'INTER';
  } else {
    return 'NT';
  }
}

// Configurações dos períodos testamentários
const TESTAMENT_CONFIG = {
  AT: {
    label: 'Antigo Testamento',
    shortLabel: 'AT',
    dateRange: '4000 a.C. - 430 a.C.',
    color: 'from-amber-700 to-amber-500',
    bgColor: 'bg-amber-600',
    textColor: 'text-amber-100',
  },
  INTER: {
    label: 'Período Intertestamentário',
    shortLabel: 'Inter',
    dateRange: '430 a.C. - 5 a.C.',
    color: 'from-purple-700 to-purple-500',
    bgColor: 'bg-purple-600',
    textColor: 'text-purple-100',
  },
  NT: {
    label: 'Novo Testamento',
    shortLabel: 'NT',
    dateRange: '5 a.C. - 100 d.C.',
    color: 'from-rose-700 to-rose-500',
    bgColor: 'bg-rose-600',
    textColor: 'text-rose-100',
  },
};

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

// Componente de evento individual - SEM DATA entre parênteses e com fonte MENOR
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

// Componente principal
export default function BiblicalTimeline() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [currentYear, setCurrentYear] = useState(timelineConfig.yearStart);
  const [activeEmpires, setActiveEmpires] = useState<Empire[]>([]);
  const [activePeriods, setActivePeriods] = useState<BiblicalPeriod[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<EventDetail | null>(null);
  const [selectedRowIndex, setSelectedRowIndex] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTimeline, setSelectedTimeline] = useState<string>('imperio-historia');

  const years = useMemo(() => generateYears(), []);

  // DEBUG: Log para verificar se o componente está sendo renderizado
  useEffect(() => {
    console.log('[DEBUG] Timelines component mounted');
    console.log('[DEBUG] biblicalPeriods:', biblicalPeriods.map(p => `${p.id}(col:${p.column})`));
    
    // Testar a função getActivePeriodsForYear para o ano -810
    const testYear = -810;
    const activePeriods = biblicalPeriods.filter(
      (period) => testYear >= period.year_start && testYear <= period.year_end
    );
    console.log(`[DEBUG] Active periods for year ${testYear}:`, activePeriods.map(p => `${p.id}(col:${p.column})`));
    
  }, []);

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

  // Verificar se há dois impérios ativos com colunas diferentes
  const hasTwoEmpiresForYear = useCallback((year: number): boolean => {
    const activeEmpiresForYear = getActiveEmpiresForYear(year);
    return activeEmpiresForYear.length >= 2;
  }, [getActiveEmpiresForYear]);

  // Verificar se há dois períodos bíblicos ativos com colunas diferentes (0 e 1)
  const hasTwoPeriodsForYear = useCallback((year: number): boolean => {
    const activePeriodsForYear = getActivePeriodsForYear(year);
    const hasLeftColumn = activePeriodsForYear.some(p => p.column === 0);
    const hasRightColumn = activePeriodsForYear.some(p => p.column === 1);
    const result = hasLeftColumn && hasRightColumn;
    // DEBUG: Log para verificar a lógica - anos do Reino Dividido
    if (year >= -931 && year <= -722) {
      console.log(`[hasTwoPeriodsForYear] Year ${year}: periods=${activePeriodsForYear.map(p => `${p.id}(col:${p.column})`).join(', ')}, hasLeft=${hasLeftColumn}, hasRight=${hasRightColumn}, result=${result}`);
    }
    return result;
  }, [getActivePeriodsForYear]);

  // LÓGICA CORRIGIDA: Obter eventos de impérios para um ano específico
  const getEmpireEvents = useCallback((year: number): ProcessedEvent[] => {
    const events: ProcessedEvent[] = [];
    const activeEmpiresForYear = getActiveEmpiresForYear(year);
    const hasTwoEmpires = activeEmpiresForYear.length >= 2;
    
    // Ordenar impérios: primeiro os com column definida, depois por column (0 antes de 1)
    const sortedEmpires = [...activeEmpiresForYear].sort((a, b) => {
      if (a.column === null && b.column !== null) return 1;
      if (a.column !== null && b.column === null) return -1;
      if (a.column === null && b.column === null) return 0;
      return (a.column || 0) - (b.column || 0);
    });
    
    // Quando há dois impérios, forçar divisão: primeiro = 0, segundo = 1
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

  // LÓGICA CORRIGIDA: Obter eventos bíblicos para um ano específico
  const getBiblicalEvents = useCallback((year: number): ProcessedEvent[] => {
    const events: ProcessedEvent[] = [];
    const activePeriodsForYear = getActivePeriodsForYear(year);
    
    activePeriodsForYear.forEach((period) => {
      // Usar a coluna do período pai diretamente
      const periodColumn = period.column;
      
      period.events.forEach((e: BiblicalEvent) => {
        const eventYear = e.year;
        if (eventYear !== null && eventYear !== undefined) {
          const roundedYear = Math.round(eventYear / timelineConfig.yearStep) * timelineConfig.yearStep;
          if (roundedYear === year) {
            const event = { 
              label: e.label, 
              year: eventYear, 
              year_end: e.year_end,
              description: e.description,
              periodId: period.id,
              color: period.color,
              column: periodColumn
            };
            events.push(event);
            // DEBUG: Log para verificar eventos
            if (year === -930 || year === -910) {
              console.log(`[DEBUG] Event: ${e.label} from period ${period.id}, column=${periodColumn}`);
            }
          }
        }
      });
    });
    
    // DEBUG: Log final
    if (year === -930 || year === -910) {
      console.log(`[DEBUG] Year ${year}: Total events=${events.length}, leftEvents=${events.filter(e => e.column === 0).length}, rightEvents=${events.filter(e => e.column === 1).length}`);
    }
    
    return events;
  }, [getActivePeriodsForYear]);

  // Calcular altura de cada linha baseado no número de eventos - SEMPRE EXPANDIDO
  const rowHeights = useMemo(() => {
    const heights = new Map<number, number>();
    years.forEach((year, index) => {
      const empireEvents = getEmpireEvents(year);
      const biblicalEvents = getBiblicalEvents(year);
      
      // Verificar se há divisão em colunas
      const empireLeftEvents = empireEvents.filter(e => e.column === 0);
      const empireRightEvents = empireEvents.filter(e => e.column === 1);
      const biblicalLeftEvents = biblicalEvents.filter(e => e.column === 0);
      const biblicalRightEvents = biblicalEvents.filter(e => e.column === 1);
      
      // Calcular máximo de eventos considerando colunas separadas
      const maxEmpireEvents = Math.max(
        empireLeftEvents.length + empireRightEvents.length === 0 
          ? empireEvents.length 
          : Math.max(empireLeftEvents.length, empireRightEvents.length),
        0
      );
      const maxBiblicalEvents = Math.max(
        biblicalLeftEvents.length + biblicalRightEvents.length === 0 
          ? biblicalEvents.length 
          : Math.max(biblicalLeftEvents.length, biblicalRightEvents.length),
        0
      );
      
      const maxEvents = Math.max(maxEmpireEvents, maxBiblicalEvents);
      
      if (maxEvents === 0) {
        heights.set(index, CONFIG.baseRowHeight);
      } else {
        // SEMPRE mostrar todos os eventos (sem recolher)
        const subrows = Math.ceil(maxEvents / CONFIG.maxEventsPerSubrow);
        heights.set(index, CONFIG.baseRowHeight + (subrows * CONFIG.eventHeight) + 8);
      }
    });
    return heights;
  }, [years, getEmpireEvents, getBiblicalEvents]);

  // Calcular posição acumulada de cada linha
  const rowPositions = useMemo(() => {
    const positions = new Map<number, number>();
    let accumulatedHeight = 0;
    years.forEach((_, index) => {
      positions.set(index, accumulatedHeight);
      accumulatedHeight += rowHeights.get(index) || CONFIG.baseRowHeight;
    });
    return positions;
  }, [years, rowHeights]);

  // Altura total
  const totalHeight = useMemo(() => {
    let total = 0;
    rowHeights.forEach(height => total += height);
    return total + 600;
  }, [rowHeights]);

  // Atualizar ano atual baseado no scroll
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollTop = container.scrollTop;
      const year = getYearFromScroll(scrollTop, rowHeights);
      setCurrentYear(year);
      setActiveEmpires(getActiveEmpires(year));
      setActivePeriods(getActivePeriods(year));
    };

    container.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => container.removeEventListener('scroll', handleScroll);
  }, [rowHeights]);

  // Abrir modal de detalhes
  const openEventDetail = (event: ProcessedEvent, type: 'empire' | 'biblical') => {
    setSelectedEvent({
      label: event.label,
      year: event.year,
      year_end: event.year_end,
      description: event.description,
      type,
      color: type === 'empire' ? EMPIRE_COLORS.primary : PERIOD_COLORS.primary
    });
  };

  // VERSÃO CORRIGIDA: Renderizar eventos em subfaixas
  // Divisão precisa 50%/50% quando há dois períodos/impérios ativos
  const renderEventsInSubrows = (
    events: ProcessedEvent[], 
    type: 'empire' | 'biblical', 
    rowIndex: number,
    forceTwoColumns: boolean
  ) => {
    if (events.length === 0 && !forceTwoColumns) return null;

    // Separar eventos por coluna (0 = esquerda, 1 = direita, null = toda largura)
    const leftEvents = events.filter(e => e.column === 0);
    const rightEvents = events.filter(e => e.column === 1);
    const fullWidthEvents = events.filter(e => e.column === null);
    
    // DEBUG: Log para verificar a lógica de renderização
    if (type === 'biblical' && events.length > 0) {
      const year = events[0]?.year;
      if (year && year <= -700 && year >= -950) {
        console.log(`[RENDER] Year ${year}: forceTwoColumns=${forceTwoColumns}, events=${events.length}, left=${leftEvents.length}, right=${rightEvents.length}, full=${fullWidthEvents.length}`);
        console.log(`[RENDER] Events:`, events.map(e => `${e.label}(col:${e.column})`).join(', '));
      }
    }
    
    // Função auxiliar para criar subfaixas de eventos
    const createSubrows = (eventList: ProcessedEvent[]) => {
      const subrows: ProcessedEvent[][] = [];
      eventList.forEach(event => {
        let placed = false;
        for (const subrow of subrows) {
          if (subrow.length < CONFIG.maxEventsPerSubrow) {
            subrow.push(event);
            placed = true;
            break;
          }
        }
        if (!placed) {
          subrows.push([event]);
        }
      });
      return subrows;
    };
    
    // SE forceTwoColumns OU há eventos em ambas as colunas, renderizar em duas colunas 50%/50%
    if (forceTwoColumns || (leftEvents.length > 0 && rightEvents.length > 0)) {
      const leftSubrows = createSubrows(leftEvents);
      const rightSubrows = createSubrows(rightEvents);
      
      return (
        <div className="flex w-full h-full">
          {/* Coluna esquerda - EXATAMENTE 50% */}
          <div className="w-1/2 flex flex-col gap-0.5 py-0.5 px-0.5 border-r border-gray-400/30">
            {leftSubrows.length > 0 ? (
              leftSubrows.map((subrow, subrowIndex) => (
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
              ))
            ) : null}
          </div>
          
          {/* Coluna direita - EXATAMENTE 50% */}
          <div className="w-1/2 flex flex-col gap-0.5 py-0.5 px-0.5">
            {rightSubrows.length > 0 ? (
              rightSubrows.map((subrow, subrowIndex) => (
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
              ))
            ) : null}
          </div>
        </div>
      );
    }
    
    // Se há eventos apenas em uma coluna (esquerda OU direita), mas não ambas
    // E não estamos forçando duas colunas
    if (leftEvents.length > 0 && rightEvents.length === 0) {
      const leftSubrows = createSubrows(leftEvents);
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
          <div className="w-1/2"></div>
        </div>
      );
    }
    
    if (rightEvents.length > 0 && leftEvents.length === 0) {
      const rightSubrows = createSubrows(rightEvents);
      return (
        <div className="flex w-full h-full">
          <div className="w-1/2 border-r border-gray-400/30"></div>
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
    
    // Caso contrário, renderizar normalmente (eventos de largura total)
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

  // Cores de fundo para linhas alternadas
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
    // Dois impérios - dividir cores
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
    // Dois períodos - dividir cores
    if (index === 0) {
      return 'bg-gradient-to-r from-green-800 to-green-600';
    }
    return 'bg-gradient-to-r from-emerald-700 to-emerald-500';
  };

  return (
    <div className={`h-full flex flex-col ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Linha de controles - Pesquisa e Seleção de Timeline - CENTRALIZADO VERTICALMENTE */}
      <div className="flex-shrink-0 px-3 py-4 flex items-center">
        <div className="flex gap-3 items-center w-full">
          {/* Campo de pesquisa */}
          <div className="flex-1 relative">
            <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
            <input
              type="text"
              placeholder={selectedTimeline === 'reis-profetas' ? 'Pesquisar reis, profetas...' : 'Pesquisar eventos, impérios, períodos...'}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full h-12 pl-10 pr-4 text-base rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                isDark 
                  ? 'bg-gray-700 border-gray-600 text-white placeholder:text-gray-400' 
                  : 'bg-white border-gray-200 text-gray-900 placeholder:text-gray-400'
              }`}
            />
          </div>
          
          {/* Dropdown de seleção de timeline */}
          <select
            className={`h-12 px-4 text-base rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[280px] ${
              isDark 
                ? 'bg-gray-700 border-gray-600 text-white' 
                : 'bg-white border-gray-200 text-gray-900'
            }`}
            value={selectedTimeline}
            onChange={(e) => setSelectedTimeline(e.target.value)}
          >
            <optgroup label="Visão Geral">
              <option value="imperio-historia">Império Dominante x História Bíblica</option>
              <option value="reis-profetas">Reis x Profetas</option>
              <option value="imperios-comparados">Impérios Bíblicos Comparados</option>
            </optgroup>
            <optgroup label="Antigo Testamento">
              <option value="vida-abrao">Vida de Abraão</option>
              <option value="vida-isaque">Vida de Isaque</option>
              <option value="vida-jaco">Vida de Jacó</option>
              <option value="exodo-terra-prometida">Êxodo à Terra Prometida</option>
              <option value="conquista-canaa">Conquista de Canaã</option>
              <option value="periodo-juizes">Período dos Juízes</option>
              <option value="vida-davi">Vida de Davi</option>
            </optgroup>
            <optgroup label="Período Intertestamentário">
              <option value="periodo-intertestamentario">Período Intertestamentário</option>
            </optgroup>
            <optgroup label="Novo Testamento">
              <option value="vida-jesus">Vida de Jesus</option>
              <option value="vida-paulo">Vida de Paulo</option>
            </optgroup>
            <optgroup label="História da Igreja">
              <option value="historia-igreja">História da Igreja</option>
              <option value="concilios">Concílios Ecumênicos</option>
              <option value="manuscritos-traducoes">Manuscritos e Traduções</option>
              <option value="teologia-filosofia">Teologia x Filosofia</option>
              <option value="movimento-pentecostal">Movimento Pentecostal</option>
            </optgroup>
          </select>
        </div>
      </div>

      {/* Renderizar timeline selecionada */}
      {selectedTimeline === 'reis-profetas' ? (
        <ReisProfetasTimeline searchTerm={searchTerm} />
      ) : selectedTimeline === 'imperios-comparados' ? (
        <ImperiosBiblicosTimeline searchTerm={searchTerm} />
      ) : selectedTimeline === 'historia-igreja' ? (
        <HistoriaIgrejaTimeline searchTerm={searchTerm} />
      ) : selectedTimeline === 'teologia-filosofia' ? (
        <TeologiaFilosofiaTimeline searchTerm={searchTerm} />
      ) : selectedTimeline === 'movimento-pentecostal' ? (
        <MovimentoPentecostalTimeline searchTerm={searchTerm} />
      ) : selectedTimeline === 'concilios' ? (
        <ConciliosTimeline searchTerm={searchTerm} />
      ) : selectedTimeline === 'manuscritos-traducoes' ? (
        <ManuscritosTraducoesTimeline searchTerm={searchTerm} />
      ) : selectedTimeline === 'exodo-terra-prometida' ? (
        <ExodoTerraPrometidaTimeline searchTerm={searchTerm} />
      ) : selectedTimeline === 'conquista-canaa' ? (
        <ConquistaCanaTimeline searchTerm={searchTerm} />
      ) : selectedTimeline === 'periodo-juizes' ? (
        <PeriodoJuizesTimeline searchTerm={searchTerm} />
      ) : selectedTimeline === 'periodo-intertestamentario' ? (
        <PeriodoIntertestamentarioTimeline searchTerm={searchTerm} />
      ) : selectedTimeline === 'vida-jesus' ? (
        <VidaJesusTimeline searchTerm={searchTerm} />
      ) : selectedTimeline === 'vida-paulo' ? (
        <VidaPauloTimeline searchTerm={searchTerm} />
      ) : selectedTimeline === 'vida-abrao' ? (
        <VidaAbraoTimeline searchTerm={searchTerm} />
      ) : selectedTimeline === 'vida-isaque' ? (
        <VidaIsaqueTimeline searchTerm={searchTerm} />
      ) : selectedTimeline === 'vida-jaco' ? (
        <VidaJacoTimeline searchTerm={searchTerm} />
      ) : selectedTimeline === 'vida-davi' ? (
        <VidaDaviTimeline searchTerm={searchTerm} />
      ) : (
        <>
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

          {/* Coluna vertical de período testamentário (AT / Intertestamentário / NT) */}
          {(() => {
            const testamentPeriod = getTestamentPeriod(currentYear);
            const config = TESTAMENT_CONFIG[testamentPeriod];
            return (
              <div 
                className={`w-20 min-w-[80px] max-w-[80px] flex flex-col items-center justify-center border-l flex-shrink-0 bg-gradient-to-b ${config.color} ${isDark ? 'border-gray-700' : 'border-gray-200'}`}
              >
                <span className="text-white font-bold text-sm">{config.shortLabel}</span>
                <span className="text-white/80 text-[9px] text-center leading-tight px-1">{config.dateRange}</span>
              </div>
            );
          })()}
        </div>
      </div>

      {/* Área de scroll com timeline */}
      <div className="flex-1 relative overflow-hidden">
        {/* Linha de referência horizontal */}
        <div 
          className="absolute left-0 right-0 z-20 pointer-events-none"
          style={{ top: `${CONFIG.referenceLineOffset}px` }}
        >
          <div className="absolute left-0 -translate-y-1/2 w-3 h-3 rounded-full bg-blue-500 border-2 border-white shadow-lg z-10" />
          <div 
            className="h-0.5 w-full"
            style={{ 
              background: 'linear-gradient(90deg, #3B82F6 0%, #60A5FA 40%, #86EFAC 60%, #22C55E 100%)',
            }}
          />
          <div className="absolute right-0 -translate-y-1/2 w-3 h-3 rounded-full bg-green-500 border-2 border-white shadow-lg z-10" />
        </div>

        {/* Container de scroll */}
        <div 
          ref={scrollContainerRef}
          className="h-full overflow-auto"
        >
          <div style={{ height: `${totalHeight}px` }} className="relative">
            {/* Linhas de anos */}
            {years.map((year, index) => {
              const empireEvents = getEmpireEvents(year);
              const biblicalEvents = getBiblicalEvents(year);
              const isMainYear = year % 100 === 0;
              const isMidYear = year % 50 === 0 && !isMainYear;
              const isSelected = selectedRowIndex === index;
              const rowHeight = rowHeights.get(index) || CONFIG.baseRowHeight;
              const rowTop = rowPositions.get(index) || 0;
              
              // Verificar se deve forçar duas colunas
              const forceTwoEmpiresColumns = hasTwoEmpiresForYear(year);
              const forceTwoPeriodsColumns = hasTwoPeriodsForYear(year);

              return (
                <div
                  key={year}
                  className={`flex absolute left-0 right-0 cursor-pointer transition-colors border-b ${
                    getRowBgColor(index, isSelected)
                  } ${isDark ? 'border-gray-800' : 'border-gray-100'}`}
                  style={{ 
                    top: `${rowTop}px`,
                    minHeight: `${rowHeight}px`,
                  }}
                  onClick={() => setSelectedRowIndex(isSelected ? null : index)}
                >
                  {/* Coluna de eventos de impérios */}
                  <div className={`flex-[2] flex items-start justify-center border-r flex-shrink-0 ${isDark ? 'border-gray-800' : 'border-gray-100'}`} style={{ minWidth: 0 }}>
                    {renderEventsInSubrows(empireEvents, 'empire', index, forceTwoEmpiresColumns)}
                  </div>

                  {/* Coluna de ano */}
                  <div className={`w-24 min-w-[96px] max-w-[96px] flex items-center justify-center flex-shrink-0 ${
                    isDark ? 'bg-gray-800/50' : 'bg-gray-50'
                  }`}>
                    <span 
                      className={`${
                        isMainYear 
                          ? `text-sm font-bold ${isDark ? 'text-white' : 'text-gray-800'}` 
                          : isMidYear
                            ? `text-xs font-semibold ${isDark ? 'text-gray-300' : 'text-gray-600'}`
                            : `text-[11px] ${isDark ? 'text-gray-500' : 'text-gray-400'}`
                      }`}
                    >
                      {formatYear(year)}
                    </span>
                  </div>

                  {/* Coluna de eventos bíblicos */}
                  <div className={`flex-[2] flex items-start justify-center flex-shrink-0`} style={{ minWidth: 0 }}>
                    {renderEventsInSubrows(biblicalEvents, 'biblical', index, forceTwoPeriodsColumns)}
                  </div>

                  {/* Coluna vertical de período testamentário */}
                  {(() => {
                    const testamentPeriod = getTestamentPeriod(year);
                    const config = TESTAMENT_CONFIG[testamentPeriod];
                    return (
                      <div 
                        className={`w-20 min-w-[80px] max-w-[80px] flex items-center justify-center border-l flex-shrink-0 ${config.bgColor} ${isDark ? 'border-gray-700' : 'border-gray-200'}`}
                      >
                        <span className="text-white/90 font-semibold text-xs">{config.shortLabel}</span>
                      </div>
                    );
                  })()}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Rodapé */}
      <div className={`flex-shrink-0 px-4 py-2 border-t ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
        <p className={`text-xs text-center ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
          Datas aproximadas baseadas nos arquivos .ERA do BibleWorks. Range: {formatYear(timelineConfig.yearStart)} - {formatYear(timelineConfig.yearEnd)}
        </p>
      </div>

      {/* Modal de detalhes do evento */}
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
              className="px-5 py-4 flex items-center justify-between"
              style={{ 
                background: selectedEvent.type === 'empire' 
                  ? 'linear-gradient(135deg, #1E40AF 0%, #3B82F6 100%)' 
                  : 'linear-gradient(135deg, #166534 0%, #22C55E 100%)'
              }}
            >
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
      </>)}
    </div>
  );
}

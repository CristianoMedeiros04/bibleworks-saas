import { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import { Crown, X, User, ThumbsUp, ThumbsDown, RefreshCw, Skull } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import {
  kingsOfJudah,
  kingsOfIsrael,
  prophetsToJudah,
  prophetsToOtherNations,
  prophetsToIsrael,
  historicalEvents,
  formatYear,
  type King,
  type Prophet,
  type HistoricalEvent,
  type MoralEvaluation,
} from '../data/reisProfetasData';

// Configurações de layout - COMEÇANDO DO REINO DIVIDIDO (931 a.C.)
const CONFIG = {
  baseRowHeight: 40,
  referenceLineOffset: 80,
  yearStart: -931, // Reino Dividido começa aqui
  yearEnd: -400,
  yearStep: 10,
};

// Definição das colunas - exportado para uso no rodapé
export const KINGS_PROPHETS_COLUMNS = [
  { id: 'kingsJudah', name: 'Reis de Judá', color: 'bg-blue-500', textColor: 'text-blue-700' },
  { id: 'prophetsJudah', name: 'Profetas de Judá', color: 'bg-green-500', textColor: 'text-green-700' },
  { id: 'prophetsOther', name: 'Profetas em Outras Nações', color: 'bg-lime-500', textColor: 'text-lime-700' },
  { id: 'prophetsIsrael', name: 'Profetas de Israel', color: 'bg-emerald-500', textColor: 'text-emerald-700' },
  { id: 'kingsIsrael', name: 'Reis de Israel', color: 'bg-slate-500', textColor: 'text-slate-700' },
] as const;

// Definição dos tipos de avaliação moral - exportado para uso no rodapé
export const MORAL_EVALUATION_TYPES = [
  { id: 'bom', name: 'Fez o que era bom', icon: ThumbsUp, color: 'text-blue-500' },
  { id: 'mau', name: 'Apostatou', icon: ThumbsDown, color: 'text-purple-500' },
  { id: 'arrependido', name: 'Arrependeu-se', icon: RefreshCw, color: 'text-green-500' },
  { id: 'assassinado', name: 'Assassinado', icon: Skull, color: 'text-red-500' },
] as const;

export type KingsProphetsColumnId = typeof KINGS_PROPHETS_COLUMNS[number]['id'];
export type MoralEvaluationTypeId = typeof MORAL_EVALUATION_TYPES[number]['id'];

// Gerar lista de anos (começando do Reino Dividido)
function generateYears(): number[] {
  const years: number[] = [];
  for (let year = CONFIG.yearStart; year <= CONFIG.yearEnd; year += CONFIG.yearStep) {
    years.push(year);
  }
  return years;
}

// Ícone de avaliação moral
function EvaluationIcon({ evaluation }: { evaluation?: MoralEvaluation }) {
  switch (evaluation) {
    case 'bom':
      return <ThumbsUp className="w-3 h-3 text-blue-500" />;
    case 'arrependido':
      return <RefreshCw className="w-3 h-3 text-green-500" />;
    case 'assassinado':
      return <Skull className="w-3 h-3 text-red-500" />;
    default:
      return <ThumbsDown className="w-3 h-3 text-purple-500" />;
  }
}

// Interface para detalhes do modal
interface DetailModal {
  type: 'king' | 'prophet' | 'event';
  data: King | Prophet | HistoricalEvent;
}

// Interface para props do componente
interface PeriodoIntertestamentarioTimelineProps {
  searchTerm?: string;
  visibleColumns?: Set<KingsProphetsColumnId>;
  visibleEvaluations?: Set<MoralEvaluationTypeId>;
}

// Função para calcular quantas colunas são necessárias para um grupo de items
// Usa um algoritmo de interval scheduling para garantir que não haja sobreposição
function calculateColumns<T extends { yearStart: number; yearEnd: number }>(items: T[], gapYears: number = 20): Map<T, number> {
  const columnMap = new Map<T, number>();
  const sortedItems = [...items].sort((a, b) => a.yearStart - b.yearStart);
  
  // Track which columns are occupied until which year (with gap)
  // Each column stores the end year of the last item assigned to it
  const columnEndYears: number[] = [];
  
  for (const item of sortedItems) {
    // Find the first available column where the item can fit without overlap
    let assignedColumn = -1;
    
    for (let col = 0; col < columnEndYears.length; col++) {
      // Check if this column is available (item starts after column's last item ends + gap)
      if (columnEndYears[col] + gapYears < item.yearStart) {
        assignedColumn = col;
        columnEndYears[col] = item.yearEnd;
        break;
      }
    }
    
    // If no column available, create a new one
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
export default function PeriodoIntertestamentarioTimeline({ 
  searchTerm = '',
  visibleColumns,
  visibleEvaluations,
}: PeriodoIntertestamentarioTimelineProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [currentYear, setCurrentYear] = useState(CONFIG.yearStart);
  const [selectedDetail, setSelectedDetail] = useState<DetailModal | null>(null);

  // Usar valores padrão se não fornecidos via props
  const activeColumns = visibleColumns || new Set(KINGS_PROPHETS_COLUMNS.map(c => c.id));
  const activeEvaluations = visibleEvaluations || new Set(MORAL_EVALUATION_TYPES.map(e => e.id));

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

  // Filtrar reis por termo de pesquisa e avaliação moral
  const filterKings = (items: King[]): King[] => {
    let filtered = items;
    
    // Filtrar por avaliação moral
    filtered = filtered.filter(item => {
      const evaluation = item.evaluation || 'mau';
      return activeEvaluations.has(evaluation as MoralEvaluationTypeId);
    });
    
    // Filtrar por termo de pesquisa
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(item => item.name.toLowerCase().includes(term));
    }
    
    return filtered;
  };

  // Filtrar profetas por termo de pesquisa
  const filterProphets = <T extends { name: string }>(items: T[]): T[] => {
    if (!searchTerm) return items;
    const term = searchTerm.toLowerCase();
    return items.filter(item => item.name.toLowerCase().includes(term));
  };

  // Reis e profetas filtrados (excluindo Reino Unido)
  const filteredKingsOfJudah = filterKings(kingsOfJudah);
  const filteredKingsOfIsrael = filterKings(kingsOfIsrael);
  const filteredProphetsToJudah = filterProphets(prophetsToJudah);
  const filteredProphetsToOtherNations = filterProphets(prophetsToOtherNations);
  const filteredProphetsToIsrael = filterProphets(prophetsToIsrael);

  // Calcular colunas para cada grupo
  // Gap de 0 anos para reis (eles são sequenciais ou contemporâneos)
  // Gap de 10 anos para profetas (para melhor separação visual)
  const judahKingColumns = useMemo(() => calculateColumns(filteredKingsOfJudah, 0), [filteredKingsOfJudah]);
  const israelKingColumns = useMemo(() => calculateColumns(filteredKingsOfIsrael, 0), [filteredKingsOfIsrael]);
  const judahProphetColumns = useMemo(() => calculateColumns(filteredProphetsToJudah, 10), [filteredProphetsToJudah]);
  const otherNationsProphetColumns = useMemo(() => calculateColumns(filteredProphetsToOtherNations, 10), [filteredProphetsToOtherNations]);
  const israelProphetColumns = useMemo(() => calculateColumns(filteredProphetsToIsrael, 10), [filteredProphetsToIsrael]);

  // Número máximo de colunas em cada grupo (mínimo de 5 colunas para reis de Israel devido aos reis contemporâneos)
  const maxJudahKingCols = ensureMinColumns(judahKingColumns, 4);
  const maxIsraelKingCols = ensureMinColumns(israelKingColumns, 5);
  const maxJudahProphetCols = ensureMinColumns(judahProphetColumns, 3);
  const maxOtherNationsProphetCols = ensureMinColumns(otherNationsProphetColumns, 3);
  const maxIsraelProphetCols = ensureMinColumns(israelProphetColumns, 3);

  // Cores de fundo para linhas alternadas
  const getRowBgColor = (index: number) => {
    if (index % 2 === 0) {
      return isDark ? 'bg-gray-900' : 'bg-gray-50/50';
    }
    return isDark ? 'bg-gray-850' : 'bg-white';
  };

  // Verificar se há evento histórico no ano
  const getHistoricalEvent = (year: number): HistoricalEvent | undefined => {
    return historicalEvents.find(e => e.year === year);
  };

  // Calcular posição e altura de uma barra contínua
  const calculateBarPosition = (startYear: number, endYear: number) => {
    // Ajustar para começar do Reino Dividido
    const adjustedStart = Math.max(startYear, CONFIG.yearStart);
    const adjustedEnd = Math.min(endYear, CONFIG.yearEnd);
    
    if (adjustedStart > CONFIG.yearEnd || adjustedEnd < CONFIG.yearStart) {
      return null; // Fora do range
    }
    
    const startIndex = (adjustedStart - CONFIG.yearStart) / CONFIG.yearStep;
    const endIndex = (adjustedEnd - CONFIG.yearStart) / CONFIG.yearStep;
    const top = startIndex * CONFIG.baseRowHeight;
    const height = Math.max((endIndex - startIndex + 1) * CONFIG.baseRowHeight, CONFIG.baseRowHeight);
    return { top, height };
  };

  // Renderizar barra contínua de rei
  const renderKingBar = (king: King, side: 'left' | 'right', column: number, totalColumns: number) => {
    const position = calculateBarPosition(king.yearStart, king.yearEnd);
    if (!position) return null;
    
    const { top, height } = position;
    const columnWidth = 100 / totalColumns;
    
    const bgColor = side === 'left'
      ? (isDark ? 'bg-blue-900/80' : 'bg-blue-100')
      : (isDark ? 'bg-slate-800/80' : 'bg-slate-100');
    
    const borderColor = side === 'left'
      ? (isDark ? 'border-blue-500' : 'border-blue-400')
      : (isDark ? 'border-slate-500' : 'border-slate-400');
    
    const textColor = isDark ? 'text-white' : 'text-gray-800';

    return (
      <div
        key={king.id}
        className={`absolute cursor-pointer transition-all hover:z-30 hover:shadow-lg ${bgColor} ${borderColor} border-2 rounded-md overflow-hidden`}
        style={{
          top: `${top}px`,
          height: `${height}px`,
          left: `calc(${column * columnWidth}% + 1px)`,
          width: `calc(${columnWidth}% - 2px)`,
          minWidth: '45px',
        }}
        onClick={() => setSelectedDetail({ type: 'king', data: king })}
        title={`${king.name} (${formatYear(king.yearStart)} - ${formatYear(king.yearEnd)})`}
      >
        <div className="h-full flex flex-col items-center justify-center p-1 text-center">
          <div className="flex items-center gap-1">
            <Crown className="w-3 h-3 flex-shrink-0 opacity-70" />
            <span className={`text-[10px] font-bold ${textColor} truncate`}>{king.name}</span>
          </div>
          <EvaluationIcon evaluation={king.evaluation} />
        </div>
      </div>
    );
  };

  // Renderizar barra contínua de profeta
  const renderProphetBar = (prophet: Prophet, ministry: 'judah' | 'other_nations' | 'israel', column: number, totalColumns: number) => {
    const position = calculateBarPosition(prophet.yearStart, prophet.yearEnd);
    if (!position) return null;
    
    const { top, height } = position;
    const columnWidth = 100 / totalColumns;
    
    const colors = {
      judah: {
        bg: isDark ? 'bg-green-900/80' : 'bg-green-100',
        border: isDark ? 'border-green-500' : 'border-green-500',
      },
      other_nations: {
        bg: isDark ? 'bg-lime-900/80' : 'bg-lime-100',
        border: isDark ? 'border-lime-400' : 'border-lime-500',
      },
      israel: {
        bg: isDark ? 'bg-emerald-900/80' : 'bg-emerald-100',
        border: isDark ? 'border-emerald-400' : 'border-emerald-500',
      },
    };

    const { bg, border } = colors[ministry];
    const textColor = isDark ? 'text-white' : 'text-gray-800';

    return (
      <div
        key={prophet.id}
        className={`absolute cursor-pointer transition-all hover:z-30 hover:shadow-lg ${bg} ${border} border-2 rounded-md overflow-hidden`}
        style={{
          top: `${top}px`,
          height: `${height}px`,
          left: `calc(${column * columnWidth}% + 1px)`,
          width: `calc(${columnWidth}% - 2px)`,
          minWidth: '40px',
        }}
        onClick={() => setSelectedDetail({ type: 'prophet', data: prophet })}
        title={`${prophet.name} (${formatYear(prophet.yearStart)} - ${formatYear(prophet.yearEnd)})${prophet.targetNation ? ` - ${prophet.targetNation}` : ''}`}
      >
        <div className="h-full flex flex-col items-center justify-center p-1 text-center">
          <div className="flex items-center gap-1">
            <User className="w-3 h-3 flex-shrink-0 opacity-70" />
            <span className={`text-[10px] font-bold ${textColor} truncate`}>{prophet.name}</span>
          </div>
          {prophet.targetNation && (
            <span className={`text-[7px] ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              ({prophet.targetNation.split(' ')[0]})
            </span>
          )}
        </div>
      </div>
    );
  };

  // Verificar quais colunas estão visíveis
  const showKingsJudah = activeColumns.has('kingsJudah');
  const showProphetsJudah = activeColumns.has('prophetsJudah');
  const showProphetsOther = activeColumns.has('prophetsOther');
  const showProphetsIsrael = activeColumns.has('prophetsIsrael');
  const showKingsIsrael = activeColumns.has('kingsIsrael');

  // Contar colunas de profetas visíveis
  const visibleProphetColumns = [showProphetsJudah, showProphetsOther, showProphetsIsrael].filter(Boolean).length;

  return (
    <div className={`h-full flex flex-col ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Cabeçalho fixo com colunas - FUNDO BRANCO COM TEXTO/ÍCONE EM DEGRADÊ (CORES DOS CARDS) */}
      <div className={`flex-shrink-0 bg-white border-b ${isDark ? 'border-gray-700' : 'border-gray-300'}`}>
        {/* Títulos das colunas - ALTURA BEM AUMENTADA */}
        <div className="flex h-20">
          {/* Coluna ANO - FUNDO BRANCO */}
          <div className="w-20 min-w-[80px] flex items-center justify-center text-base font-bold bg-white text-gray-700 border-r border-gray-300">
            ANO
          </div>
          
          {/* Coluna REIS DE JUDÁ - fundo branco, texto/ícone em degradê AZUL (cor dos cards) */}
          {showKingsJudah && (
            <div className="flex-1 flex items-center justify-center bg-white text-base font-bold gap-2 border-r border-gray-300">
              <Crown className="w-5 h-5" style={{ color: '#1E40AF' }} />
              <span className="bg-gradient-to-r from-blue-800 to-blue-600 bg-clip-text text-transparent">REIS DE JUDÁ (SUL)</span>
            </div>
          )}
          
          {/* Colunas de PROFETAS - sem linha "PROFETAS", apenas os 3 subtítulos ocupando toda a altura */}
          {visibleProphetColumns > 0 && (
            <div className="flex" style={{ flex: visibleProphetColumns }}>
              {showProphetsJudah && (
                <div className="flex-1 flex items-center justify-center bg-white text-sm font-bold border-r border-gray-300">
                  <span className="bg-gradient-to-r from-green-800 to-green-600 bg-clip-text text-transparent text-center leading-tight">PROFETAS DE<br/>JUDÁ (SUL)</span>
                </div>
              )}
              {showProphetsOther && (
                <div className="flex-1 flex items-center justify-center bg-white text-sm font-bold border-r border-gray-300">
                  <span className="bg-gradient-to-r from-lime-600 to-lime-400 bg-clip-text text-transparent text-center leading-tight">PROFETAS EM<br/>OUTRAS NAÇÕES</span>
                </div>
              )}
              {showProphetsIsrael && (
                <div className="flex-1 flex items-center justify-center bg-white text-sm font-bold border-r border-gray-300">
                  <span className="bg-gradient-to-r from-emerald-600 to-emerald-400 bg-clip-text text-transparent text-center leading-tight">PROFETAS DE<br/>ISRAEL (NORTE)</span>
                </div>
              )}
            </div>
          )}
          
          {/* Coluna REIS DE ISRAEL - fundo branco, texto/ícone em degradê CINZA/SLATE (cor dos cards) */}
          {showKingsIsrael && (
            <div className="flex-1 flex items-center justify-center bg-white text-base font-bold gap-2">
              <Crown className="w-5 h-5" style={{ color: '#475569' }} />
              <span className="bg-gradient-to-r from-slate-700 to-slate-500 bg-clip-text text-transparent">REIS DE ISRAEL (NORTE)</span>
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
              background: 'linear-gradient(90deg, #1E40AF 0%, #3B82F6 25%, #22C55E 50%, #84CC16 75%, #475569 100%)',
            }}
          />
          <div className="absolute right-0 -translate-y-1/2 w-3 h-3 rounded-full bg-slate-500 border-2 border-white shadow-lg z-10" />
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
                const historicalEvent = getHistoricalEvent(year);
                const rowTop = index * CONFIG.baseRowHeight;

                return (
                  <div
                    key={year}
                    className={`absolute left-0 w-20 flex items-center justify-center border-b bg-white ${
                      isDark ? 'border-gray-300' : 'border-gray-200'
                    } ${historicalEvent ? 'bg-yellow-50' : ''}`}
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

            {/* Coluna de Reis de Judá */}
            {showKingsJudah && (
              <div className={`flex-1 relative border-r ${isDark ? 'border-gray-600' : 'border-gray-300'}`}>
                {/* Linhas de fundo */}
                {years.map((year, index) => {
                  const rowTop = index * CONFIG.baseRowHeight;
                  const historicalEvent = getHistoricalEvent(year);

                  return (
                    <div
                      key={year}
                      className={`absolute left-0 right-0 border-b ${
                        getRowBgColor(index)
                      } ${isDark ? 'border-gray-800' : 'border-gray-200'} ${
                        historicalEvent ? (isDark ? 'bg-yellow-900/20' : 'bg-yellow-50') : ''
                      }`}
                      style={{ 
                        top: `${rowTop}px`,
                        height: `${CONFIG.baseRowHeight}px`,
                      }}
                    >
                      {historicalEvent && (
                        <div className="absolute inset-0 flex items-center justify-center z-10">
                          <div className={`px-2 py-0.5 rounded-full text-[9px] font-medium ${
                            isDark ? 'bg-yellow-800/50 text-yellow-200' : 'bg-yellow-200 text-yellow-800'
                          }`}>
                            {historicalEvent.label}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
                
                {/* Barras contínuas de reis de Judá */}
                {filteredKingsOfJudah.map(king => 
                  renderKingBar(king, 'left', judahKingColumns.get(king) || 0, maxJudahKingCols)
                )}
              </div>
            )}

            {/* Colunas de Profetas */}
            {visibleProphetColumns > 0 && (
              <div className="flex" style={{ flex: visibleProphetColumns }}>
                {/* Profetas para Judá */}
                {showProphetsJudah && (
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
                    
                    {filteredProphetsToJudah.map(prophet => 
                      renderProphetBar(prophet, 'judah', judahProphetColumns.get(prophet) || 0, maxJudahProphetCols)
                    )}
                  </div>
                )}

                {/* Profetas para Outras Nações */}
                {showProphetsOther && (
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
                    
                    {filteredProphetsToOtherNations.map(prophet => 
                      renderProphetBar(prophet, 'other_nations', otherNationsProphetColumns.get(prophet) || 0, maxOtherNationsProphetCols)
                    )}
                  </div>
                )}

                {/* Profetas para Israel */}
                {showProphetsIsrael && (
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
                    
                    {filteredProphetsToIsrael.map(prophet => 
                      renderProphetBar(prophet, 'israel', israelProphetColumns.get(prophet) || 0, maxIsraelProphetCols)
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Coluna de Reis de Israel */}
            {showKingsIsrael && (
              <div className={`flex-1 relative ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
                {years.map((year, index) => {
                  const rowTop = index * CONFIG.baseRowHeight;
                  const isAfterAssyrianExile = year > -722;

                  return (
                    <div
                      key={year}
                      className={`absolute left-0 right-0 border-b ${
                        getRowBgColor(index)
                      } ${isDark ? 'border-gray-800' : 'border-gray-200'} ${
                        isAfterAssyrianExile ? (isDark ? 'bg-gray-800/50' : 'bg-gray-100/50') : ''
                      }`}
                      style={{ 
                        top: `${rowTop}px`,
                        height: `${CONFIG.baseRowHeight}px`,
                      }}
                    >
                      {isAfterAssyrianExile && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className={`text-[9px] ${isDark ? 'text-gray-600' : 'text-gray-300'}`}>
                            Cativeiro
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
                
                {filteredKingsOfIsrael.map(king => 
                  renderKingBar(king, 'right', israelKingColumns.get(king) || 0, maxIsraelKingCols)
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
                background: selectedDetail.type === 'king' 
                  ? 'linear-gradient(135deg, #1E40AF 0%, #3B82F6 100%)' 
                  : 'linear-gradient(135deg, #166534 0%, #22C55E 100%)'
              }}
            >
              <div className="flex items-center gap-3 text-white">
                {selectedDetail.type === 'king' ? (
                  <Crown className="w-5 h-5" />
                ) : (
                  <User className="w-5 h-5" />
                )}
                <span className="font-semibold text-lg">
                  {selectedDetail.type === 'king' 
                    ? (selectedDetail.data as King).name 
                    : (selectedDetail.data as Prophet).name}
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
              {selectedDetail.type === 'king' && (
                <>
                  <div className="mb-3">
                    <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Período:</span>
                    <span className={`ml-2 font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>
                      {formatYear((selectedDetail.data as King).yearStart)} - {formatYear((selectedDetail.data as King).yearEnd)}
                    </span>
                  </div>
                  <div className="mb-3">
                    <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Reino:</span>
                    <span className={`ml-2 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                      {(selectedDetail.data as King).kingdom === 'judah' ? 'Judá (Sul)' : 'Israel (Norte)'}
                    </span>
                  </div>
                  <div className="mb-3">
                    <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Avaliação:</span>
                    <span className={`ml-2 flex items-center gap-1 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                      <EvaluationIcon evaluation={(selectedDetail.data as King).evaluation} />
                      {(selectedDetail.data as King).evaluation === 'bom' ? 'Fez o que era bom' :
                       (selectedDetail.data as King).evaluation === 'arrependido' ? 'Arrependeu-se' :
                       (selectedDetail.data as King).evaluation === 'assassinado' ? 'Assassinado' : 'Apostatou'}
                    </span>
                  </div>
                  <div className="mb-3">
                    <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Referências:</span>
                    <p className={`mt-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                      {(selectedDetail.data as King).references.join(', ')}
                    </p>
                  </div>
                  {(selectedDetail.data as King).notes && (
                    <div>
                      <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Notas:</span>
                      <p className={`mt-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                        {(selectedDetail.data as King).notes}
                      </p>
                    </div>
                  )}
                </>
              )}
              {selectedDetail.type === 'prophet' && (
                <>
                  <div className="mb-3">
                    <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Ministério:</span>
                    <span className={`ml-2 font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>
                      {formatYear((selectedDetail.data as Prophet).yearStart)} - {formatYear((selectedDetail.data as Prophet).yearEnd)}
                    </span>
                  </div>
                  <div className="mb-3">
                    <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Mensagem para:</span>
                    <span className={`ml-2 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                      {(selectedDetail.data as Prophet).ministry === 'judah' ? 'Judá (Sul)' : 
                       (selectedDetail.data as Prophet).ministry === 'israel' ? 'Israel (Norte)' : 
                       (selectedDetail.data as Prophet).targetNation || 'Outras Nações'}
                    </span>
                  </div>
                  <div className="mb-3">
                    <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Referências:</span>
                    <p className={`mt-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                      {(selectedDetail.data as Prophet).references.join(', ')}
                    </p>
                  </div>
                  {(selectedDetail.data as Prophet).contemporaryKings && (selectedDetail.data as Prophet).contemporaryKings!.length > 0 && (
                    <div className="mb-3">
                      <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Reis contemporâneos:</span>
                      <p className={`mt-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                        {(selectedDetail.data as Prophet).contemporaryKings!.join(', ')}
                      </p>
                    </div>
                  )}
                  {(selectedDetail.data as Prophet).notes && (
                    <div>
                      <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Notas:</span>
                      <p className={`mt-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                        {(selectedDetail.data as Prophet).notes}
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

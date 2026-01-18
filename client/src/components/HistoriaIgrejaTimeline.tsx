import { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { X, User, Building2, Calendar, FileText, AlertTriangle, Shield, Flame, Megaphone, BookOpen, Mic, Church, Cross, GraduationCap, Users, Globe, Scale, MessageSquare, Waves, Sword, Map as MapIcon, Scroll, BookMarked, FileCheck, Book, PenTool, Languages } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import {
  churchPersons,
  churchInstitutions,
  churchEvents,
  churchDocuments,
  personTypeConfig,
  institutionTypeConfig,
  eventTypeConfig,
  documentTypeConfig,
  churchHistoryTimelineConfig,
  formatYear,
  type ChurchPerson,
  type ChurchInstitution,
  type ChurchEvent,
  type ChurchDocument,
  type ChurchHistoryItem,
  type PersonType,
  type InstitutionType,
  type EventType,
  type DocumentType,
  type ColumnType,
} from '../data/historiaIgrejaData';

// Configurações de layout - IGUAL AO REIS X PROFETAS
const CONFIG = {
  baseRowHeight: 40,
  referenceLineOffset: 80,
  yearStart: churchHistoryTimelineConfig.yearStart,
  yearEnd: churchHistoryTimelineConfig.yearEnd,
  yearStep: churchHistoryTimelineConfig.yearStep,
};

// Definição das 4 colunas principais - EXPORTADO PARA USO NO RODAPÉ
export const CHURCH_HISTORY_COLUMNS = [
  { id: 'pessoas' as ColumnType, name: 'Pessoas', color: 'bg-violet-500', textColor: 'text-violet-700', icon: User },
  { id: 'instituicoes' as ColumnType, name: 'Instituições', color: 'bg-amber-500', textColor: 'text-amber-700', icon: Building2 },
  { id: 'acontecimentos' as ColumnType, name: 'Acontecimentos', color: 'bg-blue-500', textColor: 'text-blue-700', icon: Calendar },
  { id: 'documentos' as ColumnType, name: 'Documentos', color: 'bg-emerald-500', textColor: 'text-emerald-700', icon: FileText },
] as const;

export type ChurchHistoryColumnId = typeof CHURCH_HISTORY_COLUMNS[number]['id'];

// Definição dos tipos de pessoas para filtros - EXPORTADO PARA USO NO RODAPÉ
export const PERSON_TYPE_FILTERS = [
  { id: 'herege' as PersonType, name: 'Herege', icon: AlertTriangle, color: 'text-red-600' },
  { id: 'apologeta' as PersonType, name: 'Apologeta', icon: Shield, color: 'text-blue-600' },
  { id: 'avivalista' as PersonType, name: 'Avivalista', icon: Flame, color: 'text-orange-600' },
  { id: 'evangelista' as PersonType, name: 'Evangelista', icon: Megaphone, color: 'text-green-600' },
  { id: 'teologo' as PersonType, name: 'Grande Teólogo', icon: BookOpen, color: 'text-violet-600' },
  { id: 'pregador' as PersonType, name: 'Grande Pregador', icon: Mic, color: 'text-cyan-600' },
] as const;

export type PersonTypeFilterId = typeof PERSON_TYPE_FILTERS[number]['id'];

// Definição dos tipos de eventos para filtros - EXPORTADO PARA USO NO RODAPÉ
export const EVENT_TYPE_FILTERS = [
  { id: 'concilio' as EventType, name: 'Concílio', icon: Scale, color: 'text-amber-600' },
  { id: 'sinodo' as EventType, name: 'Sínodo', icon: FileCheck, color: 'text-violet-600' },
  { id: 'debate' as EventType, name: 'Debate Teológico', icon: MessageSquare, color: 'text-cyan-600' },
  { id: 'movimento' as EventType, name: 'Movimento', icon: Waves, color: 'text-green-600' },
  { id: 'avivamento' as EventType, name: 'Avivamento', icon: Flame, color: 'text-orange-600' },
  { id: 'perseguicao' as EventType, name: 'Perseguição', icon: Sword, color: 'text-red-600' },
  { id: 'missao' as EventType, name: 'Missão', icon: MapIcon, color: 'text-blue-600' },
] as const;

export type EventTypeFilterId = typeof EVENT_TYPE_FILTERS[number]['id'];

// Definição dos tipos de documentos para filtros - EXPORTADO PARA USO NO RODAPÉ
export const DOCUMENT_TYPE_FILTERS = [
  { id: 'credo' as DocumentType, name: 'Credo', icon: Scroll, color: 'text-amber-600' },
  { id: 'confissao' as DocumentType, name: 'Confissão', icon: BookMarked, color: 'text-violet-600' },
  { id: 'catecismo' as DocumentType, name: 'Catecismo', icon: Book, color: 'text-green-600' },
  { id: 'manifesto' as DocumentType, name: 'Manifesto', icon: Megaphone, color: 'text-red-600' },
  { id: 'livro' as DocumentType, name: 'Livro', icon: BookOpen, color: 'text-blue-600' },
  { id: 'manuscrito' as DocumentType, name: 'Manuscrito', icon: PenTool, color: 'text-amber-800' },
  { id: 'traducao' as DocumentType, name: 'Tradução', icon: Languages, color: 'text-cyan-600' },
] as const;

export type DocumentTypeFilterId = typeof DOCUMENT_TYPE_FILTERS[number]['id'];

// Tipos de ícones para cada categoria
const PERSON_TYPE_ICONS: Record<PersonType, typeof User> = {
  herege: AlertTriangle,
  apologeta: Shield,
  avivalista: Flame,
  evangelista: Megaphone,
  teologo: BookOpen,
  pregador: Mic,
};

const INSTITUTION_TYPE_ICONS: Record<InstitutionType, typeof Building2> = {
  igreja_catolica: Church,
  igreja_ortodoxa: Cross,
  universidade: GraduationCap,
  ordem_religiosa: Users,
  sociedade_missionaria: Globe,
  denominacao: Building2,
};

const EVENT_TYPE_ICONS: Record<EventType, typeof Calendar> = {
  concilio: Scale,
  sinodo: FileCheck,
  debate: MessageSquare,
  movimento: Waves,
  avivamento: Flame,
  perseguicao: Sword,
  missao: MapIcon,
};

const DOCUMENT_TYPE_ICONS: Record<DocumentType, typeof FileText> = {
  credo: Scroll,
  confissao: BookMarked,
  catecismo: Book,
  manifesto: Megaphone,
  livro: BookOpen,
  manuscrito: PenTool,
  traducao: Languages,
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
  type: 'person' | 'institution' | 'event' | 'document';
  data: ChurchHistoryItem;
}

// Interface para props do componente
interface HistoriaIgrejaTimelineProps {
  searchTerm?: string;
  visibleColumns?: Set<ChurchHistoryColumnId>;
  visiblePersonTypes?: Set<PersonTypeFilterId>;
  visibleEventTypes?: Set<EventTypeFilterId>;
  visibleDocumentTypes?: Set<DocumentTypeFilterId>;
}

// Função para calcular colunas internas para evitar sobreposição (IGUAL AO REIS X PROFETAS)
function calculateColumns<T extends { yearStart: number; yearEnd?: number }>(items: T[], gapYears: number = 20): Map<T, number> {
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
export default function HistoriaIgrejaTimeline({ 
  searchTerm = '',
  visibleColumns,
  visiblePersonTypes,
  visibleEventTypes,
  visibleDocumentTypes,
}: HistoriaIgrejaTimelineProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [currentYear, setCurrentYear] = useState(CONFIG.yearStart);
  const [selectedDetail, setSelectedDetail] = useState<DetailModal | null>(null);

  // Usar valores padrão se não fornecidos via props
  const activeColumns = visibleColumns || new Set(CHURCH_HISTORY_COLUMNS.map(c => c.id));
  const activePersonTypes = visiblePersonTypes || new Set(PERSON_TYPE_FILTERS.map(p => p.id));
  const activeEventTypes = visibleEventTypes || new Set(EVENT_TYPE_FILTERS.map(e => e.id));
  const activeDocumentTypes = visibleDocumentTypes || new Set(DOCUMENT_TYPE_FILTERS.map(d => d.id));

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

  // Filtrar itens por termo de pesquisa e tipos
  const filteredPersons = useMemo(() => {
    let items = churchPersons.filter(p => activePersonTypes.has(p.personType));
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      items = items.filter(p => p.name.toLowerCase().includes(term) || p.description?.toLowerCase().includes(term));
    }
    return items;
  }, [searchTerm, activePersonTypes]);

  const filteredInstitutions = useMemo(() => {
    let items = churchInstitutions;
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      items = items.filter(i => i.name.toLowerCase().includes(term) || i.description?.toLowerCase().includes(term));
    }
    return items;
  }, [searchTerm]);

  const filteredEvents = useMemo(() => {
    let items = churchEvents.filter(e => activeEventTypes.has(e.eventType));
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      items = items.filter(e => e.name.toLowerCase().includes(term) || e.description?.toLowerCase().includes(term));
    }
    return items;
  }, [searchTerm, activeEventTypes]);

  const filteredDocuments = useMemo(() => {
    let items = churchDocuments.filter(d => activeDocumentTypes.has(d.documentType));
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      items = items.filter(d => d.name.toLowerCase().includes(term) || d.description?.toLowerCase().includes(term));
    }
    return items;
  }, [searchTerm, activeDocumentTypes]);

  // Calcular colunas internas para cada grupo
  const personColumns = useMemo(() => calculateColumns(filteredPersons, 30), [filteredPersons]);
  const institutionColumns = useMemo(() => calculateColumns(filteredInstitutions, 30), [filteredInstitutions]);
  const eventColumns = useMemo(() => calculateColumns(filteredEvents, 20), [filteredEvents]);
  const documentColumns = useMemo(() => calculateColumns(filteredDocuments, 20), [filteredDocuments]);

  // Número máximo de colunas internas
  const maxPersonCols = ensureMinColumns(personColumns, 4);
  const maxInstitutionCols = ensureMinColumns(institutionColumns, 3);
  const maxEventCols = ensureMinColumns(eventColumns, 3);
  const maxDocumentCols = ensureMinColumns(documentColumns, 3);

  // Cores de fundo para linhas alternadas
  const getRowBgColor = (index: number) => {
    if (index % 2 === 0) {
      return isDark ? 'bg-gray-900' : 'bg-gray-50/50';
    }
    return isDark ? 'bg-gray-850' : 'bg-white';
  };

  // Calcular posição e altura de uma barra (IGUAL AO REIS X PROFETAS)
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

  // Renderizar barra de pessoa (ESTILO ELEGANTE DO REIS X PROFETAS)
  const renderPersonBar = (person: ChurchPerson, column: number, totalColumns: number) => {
    const position = calculateBarPosition(person.yearStart, person.yearEnd);
    if (!position) return null;
    
    const { top, height } = position;
    const columnWidth = 100 / totalColumns;
    const config = personTypeConfig[person.personType];
    const Icon = PERSON_TYPE_ICONS[person.personType];
    
    const bgColor = isDark ? 'bg-violet-900/80' : 'bg-violet-100';
    const borderColor = person.isMartyr 
      ? 'border-red-500' 
      : (isDark ? 'border-violet-500' : 'border-violet-400');
    const textColor = isDark ? 'text-white' : 'text-gray-800';

    return (
      <div
        key={person.id}
        className={`absolute cursor-pointer transition-all hover:z-30 hover:shadow-lg ${bgColor} ${borderColor} border-2 rounded-md overflow-hidden`}
        style={{
          top: `${top}px`,
          height: `${height}px`,
          left: `calc(${column * columnWidth}% + 1px)`,
          width: `calc(${columnWidth}% - 2px)`,
          minWidth: '45px',
        }}
        onClick={() => setSelectedDetail({ type: 'person', data: person })}
        title={`${person.name} (${formatYear(person.yearStart)}${person.yearEnd ? ` - ${formatYear(person.yearEnd)}` : ''})`}
      >
        <div className="h-full flex flex-col items-center justify-center p-1 text-center">
          <div className="flex items-center gap-1">
            <Icon className="w-3 h-3 flex-shrink-0 opacity-70" style={{ color: config.color }} />
            <span className={`text-[9px] font-bold ${textColor} truncate`}>{person.name}</span>
          </div>
          {person.isMartyr && <span className="text-[8px] text-red-500">✝ Mártir</span>}
        </div>
      </div>
    );
  };

  // Renderizar barra de instituição
  const renderInstitutionBar = (institution: ChurchInstitution, column: number, totalColumns: number) => {
    const position = calculateBarPosition(institution.yearStart, institution.yearEnd);
    if (!position) return null;
    
    const { top, height } = position;
    const columnWidth = 100 / totalColumns;
    const config = institutionTypeConfig[institution.institutionType];
    const Icon = INSTITUTION_TYPE_ICONS[institution.institutionType];
    
    const bgColor = isDark ? 'bg-amber-900/80' : 'bg-amber-100';
    const borderColor = isDark ? 'border-amber-500' : 'border-amber-400';
    const textColor = isDark ? 'text-white' : 'text-gray-800';

    return (
      <div
        key={institution.id}
        className={`absolute cursor-pointer transition-all hover:z-30 hover:shadow-lg ${bgColor} ${borderColor} border-2 rounded-md overflow-hidden`}
        style={{
          top: `${top}px`,
          height: `${height}px`,
          left: `calc(${column * columnWidth}% + 1px)`,
          width: `calc(${columnWidth}% - 2px)`,
          minWidth: '45px',
        }}
        onClick={() => setSelectedDetail({ type: 'institution', data: institution })}
        title={`${institution.name} (${formatYear(institution.yearStart)}${institution.yearEnd ? ` - ${formatYear(institution.yearEnd)}` : ''})`}
      >
        <div className="h-full flex flex-col items-center justify-center p-1 text-center">
          <div className="flex items-center gap-1">
            <Icon className="w-3 h-3 flex-shrink-0 opacity-70" style={{ color: config.color }} />
            <span className={`text-[9px] font-bold ${textColor} truncate`}>{institution.name}</span>
          </div>
        </div>
      </div>
    );
  };

  // Renderizar barra de evento
  const renderEventBar = (event: ChurchEvent, column: number, totalColumns: number) => {
    const position = calculateBarPosition(event.yearStart, event.yearEnd);
    if (!position) return null;
    
    const { top, height } = position;
    const columnWidth = 100 / totalColumns;
    const config = eventTypeConfig[event.eventType];
    const Icon = EVENT_TYPE_ICONS[event.eventType];
    
    const bgColor = isDark ? 'bg-blue-900/80' : 'bg-blue-100';
    const borderColor = isDark ? 'border-blue-500' : 'border-blue-400';
    const textColor = isDark ? 'text-white' : 'text-gray-800';

    return (
      <div
        key={event.id}
        className={`absolute cursor-pointer transition-all hover:z-30 hover:shadow-lg ${bgColor} ${borderColor} border-2 rounded-md overflow-hidden`}
        style={{
          top: `${top}px`,
          height: `${height}px`,
          left: `calc(${column * columnWidth}% + 1px)`,
          width: `calc(${columnWidth}% - 2px)`,
          minWidth: '45px',
        }}
        onClick={() => setSelectedDetail({ type: 'event', data: event })}
        title={`${event.name} (${formatYear(event.yearStart)}${event.yearEnd ? ` - ${formatYear(event.yearEnd)}` : ''})`}
      >
        <div className="h-full flex flex-col items-center justify-center p-1 text-center">
          <div className="flex items-center gap-1">
            <Icon className="w-3 h-3 flex-shrink-0 opacity-70" style={{ color: config.color }} />
            <span className={`text-[9px] font-bold ${textColor} truncate`}>{event.name}</span>
          </div>
        </div>
      </div>
    );
  };

  // Renderizar barra de documento
  const renderDocumentBar = (doc: ChurchDocument, column: number, totalColumns: number) => {
    const position = calculateBarPosition(doc.yearStart, doc.yearEnd);
    if (!position) return null;
    
    const { top, height } = position;
    const columnWidth = 100 / totalColumns;
    const config = documentTypeConfig[doc.documentType];
    const Icon = DOCUMENT_TYPE_ICONS[doc.documentType];
    
    const bgColor = isDark ? 'bg-emerald-900/80' : 'bg-emerald-100';
    const borderColor = isDark ? 'border-emerald-500' : 'border-emerald-400';
    const textColor = isDark ? 'text-white' : 'text-gray-800';

    return (
      <div
        key={doc.id}
        className={`absolute cursor-pointer transition-all hover:z-30 hover:shadow-lg ${bgColor} ${borderColor} border-2 rounded-md overflow-hidden`}
        style={{
          top: `${top}px`,
          height: `${height}px`,
          left: `calc(${column * columnWidth}% + 1px)`,
          width: `calc(${columnWidth}% - 2px)`,
          minWidth: '45px',
        }}
        onClick={() => setSelectedDetail({ type: 'document', data: doc })}
        title={`${doc.name} (${formatYear(doc.yearStart)}${doc.yearEnd ? ` - ${formatYear(doc.yearEnd)}` : ''})`}
      >
        <div className="h-full flex flex-col items-center justify-center p-1 text-center">
          <div className="flex items-center gap-1">
            <Icon className="w-3 h-3 flex-shrink-0 opacity-70" style={{ color: config.color }} />
            <span className={`text-[9px] font-bold ${textColor} truncate`}>{doc.name}</span>
          </div>
        </div>
      </div>
    );
  };

  // Verificar quais colunas estão visíveis
  const showPessoas = activeColumns.has('pessoas');
  const showInstituicoes = activeColumns.has('instituicoes');
  const showAcontecimentos = activeColumns.has('acontecimentos');
  const showDocumentos = activeColumns.has('documentos');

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
          
          {/* Coluna PESSOAS */}
          {showPessoas && (
            <div className="flex-1 flex items-center justify-center bg-white text-sm font-bold gap-2 border-r border-gray-300">
              <User className="w-5 h-5" style={{ color: '#7C3AED' }} />
              <span className="bg-gradient-to-r from-violet-800 to-violet-600 bg-clip-text text-transparent text-center leading-tight">PESSOAS</span>
            </div>
          )}
          
          {/* Coluna INSTITUIÇÕES */}
          {showInstituicoes && (
            <div className="flex-1 flex items-center justify-center bg-white text-sm font-bold gap-2 border-r border-gray-300">
              <Building2 className="w-5 h-5" style={{ color: '#D97706' }} />
              <span className="bg-gradient-to-r from-amber-700 to-amber-500 bg-clip-text text-transparent text-center leading-tight">INSTITUIÇÕES</span>
            </div>
          )}
          
          {/* Coluna ACONTECIMENTOS */}
          {showAcontecimentos && (
            <div className="flex-1 flex items-center justify-center bg-white text-sm font-bold gap-2 border-r border-gray-300">
              <Calendar className="w-5 h-5" style={{ color: '#2563EB' }} />
              <span className="bg-gradient-to-r from-blue-800 to-blue-600 bg-clip-text text-transparent text-center leading-tight">ACONTECIMENTOS</span>
            </div>
          )}
          
          {/* Coluna DOCUMENTOS */}
          {showDocumentos && (
            <div className="flex-1 flex items-center justify-center bg-white text-sm font-bold gap-2">
              <FileText className="w-5 h-5" style={{ color: '#059669' }} />
              <span className="bg-gradient-to-r from-emerald-700 to-emerald-500 bg-clip-text text-transparent text-center leading-tight">DOCUMENTOS</span>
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
          <div className="absolute left-0 -translate-y-1/2 w-3 h-3 rounded-full bg-violet-500 border-2 border-white shadow-lg z-10" />
          <div 
            className="h-0.5 w-full"
            style={{ 
              background: 'linear-gradient(90deg, #7C3AED 0%, #D97706 33%, #2563EB 66%, #059669 100%)',
            }}
          />
          <div className="absolute right-0 -translate-y-1/2 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white shadow-lg z-10" />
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

            {/* Coluna de Pessoas */}
            {showPessoas && (
              <div className={`flex-1 relative border-r ${isDark ? 'border-gray-600' : 'border-gray-300'}`}>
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
                
                {/* Barras de pessoas */}
                {filteredPersons.map(person => 
                  renderPersonBar(person, personColumns.get(person) || 0, maxPersonCols)
                )}
              </div>
            )}

            {/* Coluna de Instituições */}
            {showInstituicoes && (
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
                
                {filteredInstitutions.map(institution => 
                  renderInstitutionBar(institution, institutionColumns.get(institution) || 0, maxInstitutionCols)
                )}
              </div>
            )}

            {/* Coluna de Acontecimentos */}
            {showAcontecimentos && (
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
                
                {filteredEvents.map(event => 
                  renderEventBar(event, eventColumns.get(event) || 0, maxEventCols)
                )}
              </div>
            )}

            {/* Coluna de Documentos */}
            {showDocumentos && (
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
                
                {filteredDocuments.map(doc => 
                  renderDocumentBar(doc, documentColumns.get(doc) || 0, maxDocumentCols)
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
                background: selectedDetail.type === 'person' 
                  ? 'linear-gradient(135deg, #6B21A8 0%, #A855F7 100%)' 
                  : selectedDetail.type === 'institution'
                    ? 'linear-gradient(135deg, #B45309 0%, #F59E0B 100%)'
                    : selectedDetail.type === 'event'
                      ? 'linear-gradient(135deg, #1E40AF 0%, #3B82F6 100%)'
                      : 'linear-gradient(135deg, #047857 0%, #10B981 100%)'
              }}
            >
              <div className="flex items-center gap-3 text-white">
                {selectedDetail.type === 'person' && <User className="w-5 h-5" />}
                {selectedDetail.type === 'institution' && <Building2 className="w-5 h-5" />}
                {selectedDetail.type === 'event' && <Calendar className="w-5 h-5" />}
                {selectedDetail.type === 'document' && <FileText className="w-5 h-5" />}
                <span className="font-semibold text-lg">{selectedDetail.data.name}</span>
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
                  {formatYear(selectedDetail.data.yearStart)}
                  {selectedDetail.data.yearEnd ? ` - ${formatYear(selectedDetail.data.yearEnd)}` : ''}
                </span>
              </div>
              
              {selectedDetail.type === 'person' && (
                <>
                  <div className="mb-3">
                    <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Tipo:</span>
                    <span className={`ml-2 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                      {personTypeConfig[(selectedDetail.data as ChurchPerson).personType].label}
                    </span>
                  </div>
                  {(selectedDetail.data as ChurchPerson).isMartyr && (
                    <div className="mb-3 px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm inline-block">
                      ✝ Mártir
                    </div>
                  )}
                </>
              )}
              
              {selectedDetail.type === 'institution' && (
                <div className="mb-3">
                  <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Tipo:</span>
                  <span className={`ml-2 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                    {institutionTypeConfig[(selectedDetail.data as ChurchInstitution).institutionType].label}
                  </span>
                </div>
              )}
              
              {selectedDetail.type === 'event' && (
                <div className="mb-3">
                  <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Tipo:</span>
                  <span className={`ml-2 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                    {eventTypeConfig[(selectedDetail.data as ChurchEvent).eventType].label}
                  </span>
                </div>
              )}
              
              {selectedDetail.type === 'document' && (
                <div className="mb-3">
                  <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Tipo:</span>
                  <span className={`ml-2 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                    {documentTypeConfig[(selectedDetail.data as ChurchDocument).documentType].label}
                  </span>
                </div>
              )}
              
              {selectedDetail.data.description && (
                <div>
                  <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Descrição:</span>
                  <p className={`mt-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                    {selectedDetail.data.description}
                  </p>
                </div>
              )}
              
              {selectedDetail.type === 'person' && (selectedDetail.data as ChurchPerson).keyWorks && (
                <div className="mt-3">
                  <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Obras Principais:</span>
                  <ul className={`mt-1 list-disc list-inside ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                    {(selectedDetail.data as ChurchPerson).keyWorks!.map((work, i) => (
                      <li key={i}>{work}</li>
                    ))}
                  </ul>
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

import { useState } from "react";
import { SideMenu } from "@/components/SideMenu";
import { useTheme } from "@/contexts/ThemeContext";
import { Sun, Moon, BookOpen, Menu, Clock, ChevronDown, ThumbsUp, ThumbsDown, RefreshCw, Skull, Crown, Sword, Scroll, Landmark, Baby, Sparkles, Swords, Building2, Flame, Footprints, Megaphone, Scale } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import ReisProfetasTimeline, { 
  KINGS_PROPHETS_COLUMNS, 
  MORAL_EVALUATION_TYPES,
  type KingsProphetsColumnId,
  type MoralEvaluationTypeId,
} from "@/components/ReisProfetasTimeline";
import ImperiosBiblicosTimeline, {
  EMPIRE_COLUMNS,
  EMPIRE_EVENT_TYPES,
  type EmpireId,
  type EmpireEventTypeId,
} from "@/components/ImperiosBiblicosTimeline";
import HistoriaBiblicaTimeline, {
  HISTORIA_COLUMNS,
  EVENT_TYPE_FILTERS,
  type HistoriaColumnId,
  type EventTypeFilterId,
} from "@/components/HistoriaBiblicaTimeline";
import HistoriaIgrejaTimeline, {
  CHURCH_HISTORY_COLUMNS,
  PERSON_TYPE_FILTERS,
  EVENT_TYPE_FILTERS as CHURCH_EVENT_TYPE_FILTERS,
  DOCUMENT_TYPE_FILTERS,
  type ChurchHistoryColumnId,
  type PersonTypeFilterId,
  type EventTypeFilterId as ChurchEventTypeFilterId,
  type DocumentTypeFilterId,
} from "@/components/HistoriaIgrejaTimeline";
import TeologiaFilosofiaTimeline, {
  THEOLOGY_PHILOSOPHY_COLUMNS,
  THINKER_TYPE_FILTERS,
  EVENT_TYPE_FILTERS as THEOLOGY_EVENT_TYPE_FILTERS,
  type TheologyPhilosophyColumnId,
  type ThinkerTypeFilterId,
  type EventTypeFilterId as TheologyEventTypeFilterId,
} from "@/components/TeologiaFilosofiaTimeline";
import MovimentoPentecostalTimeline, {
  PENTECOSTAL_COLUMNS,
  LEADER_TYPE_FILTERS,
  WAVE_FILTERS,
  COUNTRY_FILTERS,
  type PentecostalColumnId,
  type LeaderTypeFilterId,
  type WaveFilterId,
  type CountryFilterId,
} from "@/components/MovimentoPentecostalTimeline";
import ConciliosTimeline from "@/components/ConciliosTimeline";
import ManuscritosTraducoesTimeline from "@/components/ManuscritosTraducoesTimeline";
import ExodoTerraPrometidaTimeline from "@/components/ExodoTerraPrometidaTimeline";
import ConquistaCanaTimeline from "@/components/ConquistaCanaTimeline";
import PeriodoJuizesTimeline from "@/components/PeriodoJuizesTimeline";
import PeriodoIntertestamentarioTimeline from "@/components/PeriodoIntertestamentarioTimeline";
import VidaJesusTimeline from "@/components/VidaJesusTimeline";
import VidaPauloTimeline from "@/components/VidaPauloTimeline";
import VidaAbraoTimeline from "@/components/VidaAbraoTimeline";
import VidaIsaqueTimeline from "@/components/VidaIsaqueTimeline";
import VidaJacoTimeline from "@/components/VidaJacoTimeline";
import VidaDaviTimeline from "@/components/VidaDaviTimeline";

// Opções de timelines disponíveis
const timelineOptions = [
  // Visão Geral
  { id: "historia-biblica", label: "História Bíblica Completa", group: "Visão Geral" },
  { id: "reis-profetas", label: "Reis x Profetas", group: "Visão Geral" },
  { id: "imperios-comparados", label: "Impérios Bíblicos Comparados", group: "Visão Geral" },
  // Antigo Testamento
  { id: "vida-abrao", label: "Vida de Abraão", group: "Antigo Testamento" },
  { id: "vida-isaque", label: "Vida de Isaque", group: "Antigo Testamento" },
  { id: "vida-jaco", label: "Vida de Jacó", group: "Antigo Testamento" },
  { id: "exodo-terra-prometida", label: "Êxodo à Terra Prometida", group: "Antigo Testamento" },
  { id: "conquista-canaa", label: "Conquista de Canaã", group: "Antigo Testamento" },
  { id: "periodo-juizes", label: "Período dos Juízes", group: "Antigo Testamento" },
  { id: "vida-davi", label: "Vida de Davi", group: "Antigo Testamento" },
  // Período Intertestamentário
  { id: "periodo-intertestamentario", label: "Período Intertestamentário", group: "Período Intertestamentário" },
  // Novo Testamento
  { id: "vida-jesus", label: "Vida de Jesus", group: "Novo Testamento" },
  { id: "vida-paulo", label: "Vida de Paulo", group: "Novo Testamento" },
  // História da Igreja
  { id: "historia-igreja", label: "História da Igreja", group: "História da Igreja" },
  { id: "concilios", label: "Concílios Ecumênicos", group: "História da Igreja" },
  { id: "manuscritos-traducoes", label: "Manuscritos e Traduções", group: "História da Igreja" },
  { id: "teologia-filosofia", label: "Teologia x Filosofia", group: "História da Igreja" },
  { id: "movimento-pentecostal", label: "Movimento Pentecostal", group: "História da Igreja" },
];

export default function TimelinesPage() {
  const { theme, toggleTheme } = useTheme();
  const [sideMenuOpen, setSideMenuOpen] = useState(false);
  const [selectedTimeline, setSelectedTimeline] = useState<string>("historia-biblica");

  // Estados de filtro para Reis x Profetas
  const [visibleKPColumns, setVisibleKPColumns] = useState<Set<KingsProphetsColumnId>>(
    new Set(KINGS_PROPHETS_COLUMNS.map(c => c.id))
  );
  const [visibleEvaluations, setVisibleEvaluations] = useState<Set<MoralEvaluationTypeId>>(
    new Set(MORAL_EVALUATION_TYPES.map(e => e.id))
  );

  // Estados de filtro para Impérios Bíblicos
  const [visibleEmpires, setVisibleEmpires] = useState<Set<EmpireId>>(
    new Set(EMPIRE_COLUMNS.map(e => e.id))
  );
  const [visibleEventTypes, setVisibleEventTypes] = useState<Set<EmpireEventTypeId>>(
    new Set(EMPIRE_EVENT_TYPES.map(e => e.id))
  );

  // Estados de filtro para História Bíblica
  const [visibleHistoriaColumns, setVisibleHistoriaColumns] = useState<Set<HistoriaColumnId>>(
    new Set(HISTORIA_COLUMNS.map(c => c.id))
  );
  const [visibleHistoriaEventTypes, setVisibleHistoriaEventTypes] = useState<Set<EventTypeFilterId>>(
    new Set(EVENT_TYPE_FILTERS.map(e => e.id))
  );

  // Estados de filtro para História da Igreja
  const [visibleChurchColumns, setVisibleChurchColumns] = useState<Set<ChurchHistoryColumnId>>(
    new Set(CHURCH_HISTORY_COLUMNS.map(c => c.id))
  );
  const [visiblePersonTypes, setVisiblePersonTypes] = useState<Set<PersonTypeFilterId>>(
    new Set(PERSON_TYPE_FILTERS.map(p => p.id))
  );
  const [visibleChurchEventTypes, setVisibleChurchEventTypes] = useState<Set<ChurchEventTypeFilterId>>(
    new Set(CHURCH_EVENT_TYPE_FILTERS.map(e => e.id))
  );
  const [visibleDocumentTypes, setVisibleDocumentTypes] = useState<Set<DocumentTypeFilterId>>(
    new Set(DOCUMENT_TYPE_FILTERS.map(d => d.id))
  );

  // Estados de filtro para Teologia x Filosofia
  const [visibleTheologyColumns, setVisibleTheologyColumns] = useState<Set<TheologyPhilosophyColumnId>>(
    new Set(THEOLOGY_PHILOSOPHY_COLUMNS.map(c => c.id))
  );
  const [visibleThinkerTypes, setVisibleThinkerTypes] = useState<Set<ThinkerTypeFilterId>>(
    new Set(THINKER_TYPE_FILTERS.map(t => t.id))
  );
  const [visibleTheologyEventTypes, setVisibleTheologyEventTypes] = useState<Set<TheologyEventTypeFilterId>>(
    new Set(THEOLOGY_EVENT_TYPE_FILTERS.map(e => e.id))
  );

  // Estados de filtro para Movimento Pentecostal
  const [visiblePentecostalColumns, setVisiblePentecostalColumns] = useState<Set<PentecostalColumnId>>(
    new Set(PENTECOSTAL_COLUMNS.map(c => c.id))
  );
  const [visibleLeaderTypes, setVisibleLeaderTypes] = useState<Set<LeaderTypeFilterId>>(
    new Set(LEADER_TYPE_FILTERS.map(l => l.id))
  );
  const [visibleWaves, setVisibleWaves] = useState<Set<WaveFilterId>>(
    new Set(WAVE_FILTERS.map(w => w.id))
  );
  const [visibleCountries, setVisibleCountries] = useState<Set<CountryFilterId>>(
    new Set(COUNTRY_FILTERS.map(c => c.id))
  );

  // Obter label da timeline selecionada
  const selectedLabel = timelineOptions.find(t => t.id === selectedTimeline)?.label || "Selecionar Timeline";

  // Toggle functions para Reis x Profetas
  const toggleKPColumn = (colId: KingsProphetsColumnId) => {
    setVisibleKPColumns(prev => {
      const newSet = new Set(prev);
      if (newSet.has(colId)) {
        if (newSet.size > 1) newSet.delete(colId);
      } else {
        newSet.add(colId);
      }
      return newSet;
    });
  };

  const toggleEvaluation = (evalId: MoralEvaluationTypeId) => {
    setVisibleEvaluations(prev => {
      const newSet = new Set(prev);
      if (newSet.has(evalId)) {
        if (newSet.size > 1) newSet.delete(evalId);
      } else {
        newSet.add(evalId);
      }
      return newSet;
    });
  };

  // Toggle functions para Impérios Bíblicos
  const toggleEmpire = (empireId: EmpireId) => {
    setVisibleEmpires(prev => {
      const newSet = new Set(prev);
      if (newSet.has(empireId)) {
        if (newSet.size > 1) newSet.delete(empireId);
      } else {
        newSet.add(empireId);
      }
      return newSet;
    });
  };

  const toggleEventType = (typeId: EmpireEventTypeId) => {
    setVisibleEventTypes(prev => {
      const newSet = new Set(prev);
      if (newSet.has(typeId)) {
        if (newSet.size > 1) newSet.delete(typeId);
      } else {
        newSet.add(typeId);
      }
      return newSet;
    });
  };

  // Toggle functions para História Bíblica
  const toggleHistoriaColumn = (colId: HistoriaColumnId) => {
    setVisibleHistoriaColumns(prev => {
      const newSet = new Set(prev);
      if (newSet.has(colId)) {
        if (newSet.size > 1) newSet.delete(colId);
      } else {
        newSet.add(colId);
      }
      return newSet;
    });
  };

  const toggleHistoriaEventType = (typeId: EventTypeFilterId) => {
    setVisibleHistoriaEventTypes(prev => {
      const newSet = new Set(prev);
      if (newSet.has(typeId)) {
        if (newSet.size > 1) newSet.delete(typeId);
      } else {
        newSet.add(typeId);
      }
      return newSet;
    });
  };

  // Toggle functions para História da Igreja
  const toggleChurchColumn = (colId: ChurchHistoryColumnId) => {
    setVisibleChurchColumns(prev => {
      const newSet = new Set(prev);
      if (newSet.has(colId)) {
        if (newSet.size > 1) newSet.delete(colId);
      } else {
        newSet.add(colId);
      }
      return newSet;
    });
  };

  const togglePersonType = (typeId: PersonTypeFilterId) => {
    setVisiblePersonTypes(prev => {
      const newSet = new Set(prev);
      if (newSet.has(typeId)) {
        if (newSet.size > 1) newSet.delete(typeId);
      } else {
        newSet.add(typeId);
      }
      return newSet;
    });
  };

  const toggleChurchEventType = (typeId: ChurchEventTypeFilterId) => {
    setVisibleChurchEventTypes(prev => {
      const newSet = new Set(prev);
      if (newSet.has(typeId)) {
        if (newSet.size > 1) newSet.delete(typeId);
      } else {
        newSet.add(typeId);
      }
      return newSet;
    });
  };

  const toggleDocumentType = (typeId: DocumentTypeFilterId) => {
    setVisibleDocumentTypes(prev => {
      const newSet = new Set(prev);
      if (newSet.has(typeId)) {
        if (newSet.size > 1) newSet.delete(typeId);
      } else {
        newSet.add(typeId);
      }
      return newSet;
    });
  };

  // Toggle functions para Teologia x Filosofia
  const toggleTheologyColumn = (colId: TheologyPhilosophyColumnId) => {
    setVisibleTheologyColumns(prev => {
      const newSet = new Set(prev);
      if (newSet.has(colId)) {
        if (newSet.size > 1) newSet.delete(colId);
      } else {
        newSet.add(colId);
      }
      return newSet;
    });
  };

  const toggleThinkerType = (typeId: ThinkerTypeFilterId) => {
    setVisibleThinkerTypes(prev => {
      const newSet = new Set(prev);
      if (newSet.has(typeId)) {
        if (newSet.size > 1) newSet.delete(typeId);
      } else {
        newSet.add(typeId);
      }
      return newSet;
    });
  };

  const toggleTheologyEventType = (typeId: TheologyEventTypeFilterId) => {
    setVisibleTheologyEventTypes(prev => {
      const newSet = new Set(prev);
      if (newSet.has(typeId)) {
        if (newSet.size > 1) newSet.delete(typeId);
      } else {
        newSet.add(typeId);
      }
      return newSet;
    });
  };

  // Toggle functions para Movimento Pentecostal
  const togglePentecostalColumn = (colId: PentecostalColumnId) => {
    setVisiblePentecostalColumns(prev => {
      const newSet = new Set(prev);
      if (newSet.has(colId)) {
        if (newSet.size > 1) newSet.delete(colId);
      } else {
        newSet.add(colId);
      }
      return newSet;
    });
  };

  const toggleLeaderType = (typeId: LeaderTypeFilterId) => {
    setVisibleLeaderTypes(prev => {
      const newSet = new Set(prev);
      if (newSet.has(typeId)) {
        if (newSet.size > 1) newSet.delete(typeId);
      } else {
        newSet.add(typeId);
      }
      return newSet;
    });
  };

  const toggleWave = (waveId: WaveFilterId) => {
    setVisibleWaves(prev => {
      const newSet = new Set(prev);
      if (newSet.has(waveId)) {
        if (newSet.size > 1) newSet.delete(waveId);
      } else {
        newSet.add(waveId);
      }
      return newSet;
    });
  };

  const toggleCountry = (countryId: CountryFilterId) => {
    setVisibleCountries(prev => {
      const newSet = new Set(prev);
      if (newSet.has(countryId)) {
        if (newSet.size > 1) newSet.delete(countryId);
      } else {
        newSet.add(countryId);
      }
      return newSet;
    });
  };

  // Renderizar conteúdo baseado na timeline selecionada
  const renderContent = () => {
    switch (selectedTimeline) {
      case "historia-biblica":
        return (
          <HistoriaBiblicaTimeline 
            searchTerm="" 
            visibleColumns={visibleHistoriaColumns}
            visibleEventTypes={visibleHistoriaEventTypes}
          />
        );
      case "reis-profetas":
        return (
          <ReisProfetasTimeline 
            searchTerm="" 
            visibleColumns={visibleKPColumns}
            visibleEvaluations={visibleEvaluations}
          />
        );
      case "imperios-comparados":
        return (
          <ImperiosBiblicosTimeline 
            searchTerm="" 
            visibleEmpires={visibleEmpires}
            visibleEventTypes={visibleEventTypes}
          />
        );
      case "historia-igreja":
        return (
          <HistoriaIgrejaTimeline 
            searchTerm="" 
            visibleColumns={visibleChurchColumns}
            visiblePersonTypes={visiblePersonTypes}
            visibleEventTypes={visibleChurchEventTypes}
            visibleDocumentTypes={visibleDocumentTypes}
          />
        );
      case "teologia-filosofia":
        return (
          <TeologiaFilosofiaTimeline 
            searchTerm="" 
            visibleColumns={visibleTheologyColumns}
            visibleThinkerTypes={visibleThinkerTypes}
            visibleEventTypes={visibleTheologyEventTypes}
          />
        );
      case "movimento-pentecostal":
        return (
          <MovimentoPentecostalTimeline 
            searchTerm="" 
            visibleColumns={visiblePentecostalColumns}
            visibleLeaderTypes={visibleLeaderTypes}
            visibleWaves={visibleWaves}
            visibleCountries={visibleCountries}
          />
        );
      case "concilios":
        return <ConciliosTimeline searchTerm="" />;
      case "manuscritos-traducoes":
        return <ManuscritosTraducoesTimeline searchTerm="" />;
      case "exodo-terra-prometida":
        return <ExodoTerraPrometidaTimeline searchTerm="" />;
      case "conquista-canaa":
        return <ConquistaCanaTimeline searchTerm="" />;
      case "periodo-juizes":
        return <PeriodoJuizesTimeline searchTerm="" />;
      case "periodo-intertestamentario":
        return <PeriodoIntertestamentarioTimeline searchTerm="" />;
      case "vida-jesus":
        return <VidaJesusTimeline searchTerm="" />;
      case "vida-paulo":
        return <VidaPauloTimeline searchTerm="" />;
      case "vida-abrao":
        return <VidaAbraoTimeline searchTerm="" />;
      case "vida-isaque":
        return <VidaIsaqueTimeline searchTerm="" />;
      case "vida-jaco":
        return <VidaJacoTimeline searchTerm="" />;
      case "vida-davi":
        return <VidaDaviTimeline searchTerm="" />;
      default:
        return (
          <div className="h-full flex items-center justify-center bg-card rounded shadow-sm">
            <div className="text-center text-muted-foreground">
              <Clock className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-semibold">Selecione uma Timeline</p>
              <p className="text-sm mt-2">Escolha uma opção do menu acima para visualizar</p>
            </div>
          </div>
        );
    }
  };

  // Renderizar rodapé com filtros baseado na timeline selecionada
  const renderFooter = () => {
    if (selectedTimeline === "historia-biblica") {
      return (
        <div className="flex items-center justify-between gap-4 flex-wrap">
          {/* Filtro de Colunas */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-semibold text-muted-foreground mr-1">Colunas:</span>
            {HISTORIA_COLUMNS.map(col => {
              const isActive = visibleHistoriaColumns.has(col.id);
              return (
                <button
                  key={col.id}
                  onClick={() => toggleHistoriaColumn(col.id)}
                  className={cn(
                    "px-2 py-0.5 text-[10px] font-medium rounded-full transition-all duration-200 cursor-pointer",
                    isActive 
                      ? `${col.color} text-white shadow-sm` 
                      : "bg-muted text-muted-foreground line-through opacity-50"
                  )}
                >
                  {col.name}
                </button>
              );
            })}
          </div>
          
          {/* Separador vertical */}
          <div className="h-6 w-px bg-border" />
          
          {/* Filtro de Tipos de Eventos */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-semibold text-muted-foreground mr-1">Eventos:</span>
            {EVENT_TYPE_FILTERS.map(eventType => {
              const isActive = visibleHistoriaEventTypes.has(eventType.id);
              const IconComponent = eventType.icon;
              return (
                <button
                  key={eventType.id}
                  onClick={() => toggleHistoriaEventType(eventType.id)}
                  className={cn(
                    "px-2 py-0.5 text-[10px] font-medium rounded-full transition-all duration-200 cursor-pointer flex items-center gap-1",
                    isActive 
                      ? `bg-muted ${eventType.color}` 
                      : "bg-muted/50 text-muted-foreground line-through opacity-50"
                  )}
                >
                  <IconComponent className="w-3 h-3" />
                  {eventType.name}
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    if (selectedTimeline === "reis-profetas") {
      return (
        <div className="flex items-center justify-between gap-4 flex-wrap">
          {/* Filtro de Colunas */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-semibold text-muted-foreground mr-1">Colunas:</span>
            {KINGS_PROPHETS_COLUMNS.map(col => {
              const isActive = visibleKPColumns.has(col.id);
              return (
                <button
                  key={col.id}
                  onClick={() => toggleKPColumn(col.id)}
                  className={cn(
                    "px-2 py-0.5 text-[10px] font-medium rounded-full transition-all duration-200 cursor-pointer",
                    isActive 
                      ? `${col.color} text-white shadow-sm` 
                      : "bg-muted text-muted-foreground line-through opacity-50"
                  )}
                >
                  {col.name}
                </button>
              );
            })}
          </div>
          
          {/* Separador vertical */}
          <div className="h-6 w-px bg-border" />
          
          {/* Filtro de Avaliações Morais */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-semibold text-muted-foreground mr-1">Avaliação:</span>
            {MORAL_EVALUATION_TYPES.map(evalType => {
              const isActive = visibleEvaluations.has(evalType.id);
              const IconComponent = evalType.icon;
              return (
                <button
                  key={evalType.id}
                  onClick={() => toggleEvaluation(evalType.id)}
                  className={cn(
                    "px-2 py-0.5 text-[10px] font-medium rounded-full transition-all duration-200 cursor-pointer flex items-center gap-1",
                    isActive 
                      ? `bg-muted ${evalType.color}` 
                      : "bg-muted/50 text-muted-foreground line-through opacity-50"
                  )}
                >
                  <IconComponent className="w-3 h-3" />
                  {evalType.name}
                </button>
              );
            })}
          </div>
        </div>
      );
    }
    
    if (selectedTimeline === "imperios-comparados") {
      return (
        <div className="flex items-center justify-between gap-4 flex-wrap">
          {/* Filtro de Impérios */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-semibold text-muted-foreground mr-1">Impérios:</span>
            {EMPIRE_COLUMNS.map(empire => {
              const isActive = visibleEmpires.has(empire.id);
              return (
                <button
                  key={empire.id}
                  onClick={() => toggleEmpire(empire.id)}
                  className={cn(
                    "px-2 py-0.5 text-[10px] font-medium rounded-full transition-all duration-200 cursor-pointer",
                    isActive 
                      ? `${empire.color} text-white shadow-sm` 
                      : "bg-muted text-muted-foreground line-through opacity-50"
                  )}
                >
                  {empire.name}
                </button>
              );
            })}
          </div>
          
          {/* Separador vertical */}
          <div className="h-6 w-px bg-border" />
          
          {/* Filtro de Tipos de Eventos */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-semibold text-muted-foreground mr-1">Eventos:</span>
            {EMPIRE_EVENT_TYPES.map(eventType => {
              const isActive = visibleEventTypes.has(eventType.id);
              const IconComponent = eventType.icon;
              return (
                <button
                  key={eventType.id}
                  onClick={() => toggleEventType(eventType.id)}
                  className={cn(
                    "px-2 py-0.5 text-[10px] font-medium rounded-full transition-all duration-200 cursor-pointer flex items-center gap-1",
                    isActive 
                      ? `bg-muted ${eventType.color}` 
                      : "bg-muted/50 text-muted-foreground line-through opacity-50"
                  )}
                >
                  <IconComponent className="w-3 h-3" />
                  {eventType.name}
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    if (selectedTimeline === "historia-igreja") {
      return (
        <div className="flex items-center justify-between gap-4 flex-wrap">
          {/* Filtro de Colunas */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-semibold text-muted-foreground mr-1">Colunas:</span>
            {CHURCH_HISTORY_COLUMNS.map(col => {
              const isActive = visibleChurchColumns.has(col.id);
              return (
                <button
                  key={col.id}
                  onClick={() => toggleChurchColumn(col.id)}
                  className={cn(
                    "px-2 py-0.5 text-[10px] font-medium rounded-full transition-all duration-200 cursor-pointer",
                    isActive 
                      ? `${col.color} text-white shadow-sm` 
                      : "bg-muted text-muted-foreground line-through opacity-50"
                  )}
                >
                  {col.name}
                </button>
              );
            })}
          </div>
          
          {/* Separador vertical */}
          <div className="h-6 w-px bg-border" />
          
          {/* Filtro de Tipos de Pessoas */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-semibold text-muted-foreground mr-1">Pessoas:</span>
            {PERSON_TYPE_FILTERS.map(personType => {
              const isActive = visiblePersonTypes.has(personType.id);
              const IconComponent = personType.icon;
              return (
                <button
                  key={personType.id}
                  onClick={() => togglePersonType(personType.id)}
                  className={cn(
                    "px-2 py-0.5 text-[10px] font-medium rounded-full transition-all duration-200 cursor-pointer flex items-center gap-1",
                    isActive 
                      ? `bg-muted ${personType.color}` 
                      : "bg-muted/50 text-muted-foreground line-through opacity-50"
                  )}
                >
                  <IconComponent className="w-3 h-3" />
                  {personType.name}
                </button>
              );
            })}
          </div>
          
          {/* Separador vertical */}
          <div className="h-6 w-px bg-border" />
          
          {/* Filtro de Tipos de Eventos */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-semibold text-muted-foreground mr-1">Eventos:</span>
            {CHURCH_EVENT_TYPE_FILTERS.map(eventType => {
              const isActive = visibleChurchEventTypes.has(eventType.id);
              const IconComponent = eventType.icon;
              return (
                <button
                  key={eventType.id}
                  onClick={() => toggleChurchEventType(eventType.id)}
                  className={cn(
                    "px-2 py-0.5 text-[10px] font-medium rounded-full transition-all duration-200 cursor-pointer flex items-center gap-1",
                    isActive 
                      ? `bg-muted ${eventType.color}` 
                      : "bg-muted/50 text-muted-foreground line-through opacity-50"
                  )}
                >
                  <IconComponent className="w-3 h-3" />
                  {eventType.name}
                </button>
              );
            })}
          </div>
          
          {/* Separador vertical */}
          <div className="h-6 w-px bg-border" />
          
          {/* Filtro de Tipos de Documentos */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-semibold text-muted-foreground mr-1">Documentos:</span>
            {DOCUMENT_TYPE_FILTERS.map(docType => {
              const isActive = visibleDocumentTypes.has(docType.id);
              const IconComponent = docType.icon;
              return (
                <button
                  key={docType.id}
                  onClick={() => toggleDocumentType(docType.id)}
                  className={cn(
                    "px-2 py-0.5 text-[10px] font-medium rounded-full transition-all duration-200 cursor-pointer flex items-center gap-1",
                    isActive 
                      ? `bg-muted ${docType.color}` 
                      : "bg-muted/50 text-muted-foreground line-through opacity-50"
                  )}
                >
                  <IconComponent className="w-3 h-3" />
                  {docType.name}
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    if (selectedTimeline === "teologia-filosofia") {
      return (
        <div className="flex items-center justify-between gap-4 flex-wrap">
          {/* Filtro de Colunas */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-semibold text-muted-foreground mr-1">Colunas:</span>
            {THEOLOGY_PHILOSOPHY_COLUMNS.map(col => {
              const isActive = visibleTheologyColumns.has(col.id);
              return (
                <button
                  key={col.id}
                  onClick={() => toggleTheologyColumn(col.id)}
                  className={cn(
                    "px-2 py-0.5 text-[10px] font-medium rounded-full transition-all duration-200 cursor-pointer",
                    isActive 
                      ? `${col.color} text-white shadow-sm` 
                      : "bg-muted text-muted-foreground line-through opacity-50"
                  )}
                >
                  {col.name}
                </button>
              );
            })}
          </div>
          
          {/* Separador vertical */}
          <div className="h-6 w-px bg-border" />
          
          {/* Filtro de Tipos de Pensadores */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-semibold text-muted-foreground mr-1">Pensadores:</span>
            {THINKER_TYPE_FILTERS.map(thinkerType => {
              const isActive = visibleThinkerTypes.has(thinkerType.id);
              const IconComponent = thinkerType.icon;
              return (
                <button
                  key={thinkerType.id}
                  onClick={() => toggleThinkerType(thinkerType.id)}
                  className={cn(
                    "px-2 py-0.5 text-[10px] font-medium rounded-full transition-all duration-200 cursor-pointer flex items-center gap-1",
                    isActive 
                      ? `bg-muted ${thinkerType.color}` 
                      : "bg-muted/50 text-muted-foreground line-through opacity-50"
                  )}
                >
                  <IconComponent className="w-3 h-3" />
                  {thinkerType.name}
                </button>
              );
            })}
          </div>
          
          {/* Separador vertical */}
          <div className="h-6 w-px bg-border" />
          
          {/* Filtro de Tipos de Eventos */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-semibold text-muted-foreground mr-1">Eventos:</span>
            {THEOLOGY_EVENT_TYPE_FILTERS.map(eventType => {
              const isActive = visibleTheologyEventTypes.has(eventType.id);
              const IconComponent = eventType.icon;
              return (
                <button
                  key={eventType.id}
                  onClick={() => toggleTheologyEventType(eventType.id)}
                  className={cn(
                    "px-2 py-0.5 text-[10px] font-medium rounded-full transition-all duration-200 cursor-pointer flex items-center gap-1",
                    isActive 
                      ? `bg-muted ${eventType.color}` 
                      : "bg-muted/50 text-muted-foreground line-through opacity-50"
                  )}
                >
                  <IconComponent className="w-3 h-3" />
                  {eventType.name}
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    if (selectedTimeline === "movimento-pentecostal") {
      return (
        <div className="flex items-center justify-between gap-4 flex-wrap">
          {/* Filtro de Colunas */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-semibold text-muted-foreground mr-1">Colunas:</span>
            {PENTECOSTAL_COLUMNS.map(col => {
              const isActive = visiblePentecostalColumns.has(col.id);
              return (
                <button
                  key={col.id}
                  onClick={() => togglePentecostalColumn(col.id)}
                  className={cn(
                    "px-2 py-0.5 text-[10px] font-medium rounded-full transition-all duration-200 cursor-pointer",
                    isActive 
                      ? `${col.color} text-white shadow-sm` 
                      : "bg-muted text-muted-foreground line-through opacity-50"
                  )}
                >
                  {col.name}
                </button>
              );
            })}
          </div>
          
          {/* Separador vertical */}
          <div className="h-6 w-px bg-border" />
          
          {/* Filtro de Tipos de Líderes */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-semibold text-muted-foreground mr-1">Líderes:</span>
            {LEADER_TYPE_FILTERS.map(leaderType => {
              const isActive = visibleLeaderTypes.has(leaderType.id);
              const IconComponent = leaderType.icon;
              return (
                <button
                  key={leaderType.id}
                  onClick={() => toggleLeaderType(leaderType.id)}
                  className={cn(
                    "px-2 py-0.5 text-[10px] font-medium rounded-full transition-all duration-200 cursor-pointer flex items-center gap-1",
                    isActive 
                      ? `bg-muted ${leaderType.color}` 
                      : "bg-muted/50 text-muted-foreground line-through opacity-50"
                  )}
                >
                  <IconComponent className="w-3 h-3" />
                  {leaderType.name}
                </button>
              );
            })}
          </div>
          
          {/* Separador vertical */}
          <div className="h-6 w-px bg-border" />
          
          {/* Filtro de Ondas */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-semibold text-muted-foreground mr-1">Movimento:</span>
            {WAVE_FILTERS.map(wave => {
              const isActive = visibleWaves.has(wave.id);
              return (
                <button
                  key={wave.id}
                  onClick={() => toggleWave(wave.id)}
                  className={cn(
                    "px-2 py-0.5 text-[10px] font-medium rounded-full transition-all duration-200 cursor-pointer",
                    isActive 
                      ? `${wave.color} text-white shadow-sm` 
                      : "bg-muted text-muted-foreground line-through opacity-50"
                  )}
                >
                  {wave.name}
                </button>
              );
            })}
          </div>
          
          {/* Separador vertical */}
          <div className="h-6 w-px bg-border" />
          
          {/* Filtro de Países */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-semibold text-muted-foreground mr-1">País:</span>
            {COUNTRY_FILTERS.map(country => {
              const isActive = visibleCountries.has(country.id);
              return (
                <button
                  key={country.id}
                  onClick={() => toggleCountry(country.id)}
                  className={cn(
                    "px-2 py-0.5 text-[10px] font-medium rounded-full transition-all duration-200 cursor-pointer flex items-center gap-1",
                    isActive 
                      ? "bg-muted text-foreground" 
                      : "bg-muted/50 text-muted-foreground line-through opacity-50"
                  )}
                >
                  <span>{country.flag}</span>
                  {country.name}
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    // Rodapé padrão vazio para outras timelines
    return null;
  };

  return (
    <div className="flex flex-col h-screen bg-background overflow-hidden">
      {/* Header principal - estilo Treasure */}
      <header className="h-14 border-b border-border bg-background flex items-center px-4 gap-4">
        {/* Hamburger Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setSideMenuOpen(true)}
          className="text-foreground hover:bg-accent"
        >
          <Menu className="w-5 h-5" />
        </Button>

        {/* Logo Treasure */}
        <div className="flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-primary" />
          <h1 className="text-lg font-bold bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
            Treasure
          </h1>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-md">
          <Input 
            placeholder="Buscar versículos, palavras, tópicos..."
            className="h-9 text-sm bg-white"
          />
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Theme Toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleTheme}
          title={`Alternar para modo ${theme === 'dark' ? 'claro' : 'escuro'}`}
          className="text-foreground hover:bg-accent"
        >
          {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </Button>
      </header>

      {/* Side Menu */}
      <SideMenu isOpen={sideMenuOpen} onClose={() => setSideMenuOpen(false)} />

      {/* Faixa de Menu - Estilo Painel Exegético com dropdown de timelines */}
      <div className="px-2 pt-2 bg-muted">
        <nav className="border border-border bg-background h-9 flex items-center px-2 shadow-md rounded-lg">
          {/* Ícone de Timeline com degradê */}
          <div className="flex items-center gap-1.5 mr-2">
            <Clock className="w-4 h-4 bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text" style={{ color: '#3B82F6' }} />
            <span className="text-xs font-medium bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">Timeline:</span>
          </div>
          
          {/* Dropdown de seleção de timeline */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                className={cn(
                  "relative text-xs font-medium px-3 py-1.5",
                  "flex items-center gap-1.5",
                  "transition-all duration-150",
                  "bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent",
                  "hover:bg-muted rounded"
                )}
              >
                <span>{selectedLabel}</span>
                <ChevronDown className="w-3.5 h-3.5 text-blue-500" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-72 max-h-[70vh] overflow-y-auto">
              {/* Visão Geral */}
              <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground bg-muted/50">Visão Geral</div>
              {timelineOptions.filter(o => o.group === "Visão Geral").map((option) => (
                <DropdownMenuItem
                  key={option.id}
                  onClick={() => setSelectedTimeline(option.id)}
                  className={cn("cursor-pointer", selectedTimeline === option.id && "bg-accent")}
                >
                  <Clock className="w-4 h-4 mr-2" />
                  <span>{option.label}</span>
                </DropdownMenuItem>
              ))}
              {/* Antigo Testamento */}
              <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground bg-muted/50 mt-1">Antigo Testamento</div>
              {timelineOptions.filter(o => o.group === "Antigo Testamento").map((option) => (
                <DropdownMenuItem
                  key={option.id}
                  onClick={() => setSelectedTimeline(option.id)}
                  className={cn("cursor-pointer", selectedTimeline === option.id && "bg-accent")}
                >
                  <Clock className="w-4 h-4 mr-2" />
                  <span>{option.label}</span>
                </DropdownMenuItem>
              ))}
              {/* Período Intertestamentário */}
              <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground bg-muted/50 mt-1">Período Intertestamentário</div>
              {timelineOptions.filter(o => o.group === "Período Intertestamentário").map((option) => (
                <DropdownMenuItem
                  key={option.id}
                  onClick={() => setSelectedTimeline(option.id)}
                  className={cn("cursor-pointer", selectedTimeline === option.id && "bg-accent")}
                >
                  <Clock className="w-4 h-4 mr-2" />
                  <span>{option.label}</span>
                </DropdownMenuItem>
              ))}
              {/* Novo Testamento */}
              <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground bg-muted/50 mt-1">Novo Testamento</div>
              {timelineOptions.filter(o => o.group === "Novo Testamento").map((option) => (
                <DropdownMenuItem
                  key={option.id}
                  onClick={() => setSelectedTimeline(option.id)}
                  className={cn("cursor-pointer", selectedTimeline === option.id && "bg-accent")}
                >
                  <Clock className="w-4 h-4 mr-2" />
                  <span>{option.label}</span>
                </DropdownMenuItem>
              ))}
              {/* História da Igreja */}
              <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground bg-muted/50 mt-1">História da Igreja</div>
              {timelineOptions.filter(o => o.group === "História da Igreja").map((option) => (
                <DropdownMenuItem
                  key={option.id}
                  onClick={() => setSelectedTimeline(option.id)}
                  className={cn("cursor-pointer", selectedTimeline === option.id && "bg-accent")}
                >
                  <Clock className="w-4 h-4 mr-2" />
                  <span>{option.label}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>
      </div>

      {/* Main content area with subtle margins like Painel Exegético */}
      <div className="flex-1 p-2 overflow-hidden bg-muted flex flex-col">
        <div className="flex-1 bg-card border border-border shadow-sm overflow-hidden flex flex-col">
          {/* Conteúdo da timeline */}
          <div className="flex-1 overflow-hidden">
            {renderContent()}
          </div>
          
          {/* Rodapé único com filtros interativos */}
          <div className="flex-shrink-0 border-t border-border bg-background px-4 py-2">
            {renderFooter()}
          </div>
        </div>
      </div>
    </div>
  );
}

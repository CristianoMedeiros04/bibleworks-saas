import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useUIStore } from "@/stores/uiStore";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChevronUp, Settings, Minimize2, BarChart3, Plus, RefreshCw, GripVertical } from "lucide-react";
import { TextSettingsDialog } from "@/components/TextSettingsDialog";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { AnnotationEditor } from "@/components/AnnotationEditor";
import { AnnotationDisplay } from "@/components/AnnotationDisplay";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { BookOutlineTab } from "@/components/panels/BookOutlineTab";
import { ChapterOutlineTab } from "@/components/panels/ChapterOutlineTab";
import { BookInfoTab } from "@/components/panels/BookInfoTab";
import { ChapterInfoTab } from "@/components/panels/ChapterInfoTab";
import { MorphologyTab } from "@/components/panels/MorphologyTab";
import { CommentaryTab } from "@/components/panels/CommentaryTab";
import { ContextTab } from "@/components/ContextTab";
import { FrequencyTab } from "@/components/FrequencyTab";
import { ReferencesTab } from "@/components/panels/ReferencesTab";
import { CriticalApparatusTab } from "@/components/panels/CriticalApparatusTab";

import { InDevelopment } from "@/components/InDevelopment";
import { TabsConfigDialog, ALL_AVAILABLE_TABS, DEFAULT_VISIBLE_TAB_IDS } from "@/components/TabsConfigDialog";

// Importar biblioteca de drag-and-drop
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  horizontalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

const showDevelopmentToast = (feature: string) => {
  toast.info(`${feature} - Em desenvolvimento`, {
    description: "Esta funcionalidade será implementada em breve.",
    duration: 2000,
  });
};

// Definição padrão de todas as abas (ordem original)
const DEFAULT_TABS = [
  { id: "Livro", label: "Livro", hasData: true },
  { id: "Capitulo", label: "Capítulo", hasData: true },
  { id: "Analise", label: "Análise", hasData: true },
  { id: "NotasPessoais", label: "Notas", hasData: false },
  { id: "NotasCompartilhadas", label: "Frequência", hasData: true },
  { id: "AparatoCritico", label: "Aparato Crítico", hasData: true },
  { id: "AssistenteIA", label: "Assistente IA", hasData: false },
  { id: "Comentarios", label: "Comentários", hasData: true },
  { id: "Referencias", label: "Referências", hasData: true },
  { id: "Contexto", label: "Contexto", hasData: true },
  { id: "Manuscritos", label: "Manuscritos", hasData: false },
  { id: "Traducoes", label: "Traduções", hasData: false },
  { id: "Paralelos", label: "Paralelos", hasData: false },
  { id: "Mapas", label: "Mapas", hasData: false },
  { id: "Timeline", label: "Timeline", hasData: false },
];

// Componente de aba arrastável
interface SortableTabProps {
  tab: { id: string; label: string; hasData: boolean };
  isActive: boolean;
  onClick: () => void;
}

function SortableTab({ tab, isActive, onClick }: SortableTabProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: tab.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`relative flex items-center gap-0.5 px-2 py-2 text-[10px] font-medium whitespace-nowrap transition-all rounded-t-md border-t border-l border-r ${
        isActive
          ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white border-blue-500"
          : "bg-white text-foreground hover:bg-gray-50 border-border dark:bg-background dark:hover:bg-muted"
      }`}
    >
      {/* Handle de arraste - próximo à margem esquerda */}
      <div
        {...attributes}
        {...listeners}
        className={`cursor-grab active:cursor-grabbing transition-colors flex-shrink-0 ${
          isActive 
            ? "text-white/70 hover:text-white" 
            : "text-muted-foreground/40 hover:text-muted-foreground/60"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <GripVertical className="h-3 w-3" />
      </div>
      
      {/* Conteúdo da aba - clique abre a aba */}
      <button onClick={onClick} className="flex items-center gap-1.5 flex-1">
        {tab.label}
        {!isActive && tab.hasData && (
          <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500" />
        )}
      </button>
    </div>
  );
}

export function AnalysisWindow() {
  const { 
    activeAnalysisTab, 
    setActiveAnalysisTab, 
    toggleAnalysisWindow, 
    textSettings, 
    setTextSettings,
    analysisTabsOrder,
    setAnalysisTabsOrder,
    visibleAnalysisTabIds,
    setVisibleAnalysisTabIds,
    currentReference
  } = useUIStore();
  
  const [morphologySource, setMorphologySource] = useState("BGM Morphology + Friberg");
  const [controlsVisible, setControlsVisible] = useState(true);
  const [showTabsConfig, setShowTabsConfig] = useState(false);

  // Configurar sensores para drag-and-drop
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Determinar quais abas estão visíveis
  const visibleTabs = visibleAnalysisTabIds.length > 0
    ? ALL_AVAILABLE_TABS.filter(tab => visibleAnalysisTabIds.includes(tab.id))
    : ALL_AVAILABLE_TABS;

  // Determinar ordem das abas (personalizada ou padrão)
  const orderedTabs = analysisTabsOrder.length > 0
    ? analysisTabsOrder.map(id => visibleTabs.find(t => t.id === id)!).filter(Boolean)
    : visibleTabs;

  // Dividir abas em linhas dinâmicas
  // Primeira linha: 5 abas (engrenagem ocupará a primeira posição)
  // Demais linhas: 5 abas cada
  const tabRows: typeof orderedTabs[] = [];
  if (orderedTabs.length > 0) {
    tabRows.push(orderedTabs.slice(0, 5)); // Primeira linha: 5 abas
    for (let i = 5; i < orderedTabs.length; i += 5) {
      tabRows.push(orderedTabs.slice(i, i + 5)); // Demais linhas: 5 abas
    }
  }

  // Handler para quando o arraste termina
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = orderedTabs.findIndex(tab => tab.id === active.id);
      const newIndex = orderedTabs.findIndex(tab => tab.id === over.id);
      
      const newOrder = arrayMove(orderedTabs, oldIndex, newIndex);
      setAnalysisTabsOrder(newOrder.map(tab => tab.id));
      
      toast.success("Ordem das abas atualizada", {
        description: "A nova ordem foi salva automaticamente.",
        duration: 2000,
      });
    }
  };

  // Restaurar configurações padrão (ordem + visibilidade)
  const resetToDefaults = () => {
    setAnalysisTabsOrder([]);
    setVisibleAnalysisTabIds([]);
    toast.success("Configurações restauradas", {
      description: "Abas voltaram ao padrão do sistema.",
      duration: 2000,
    });
  };

  // Handler para mudança de abas visíveis
  const handleVisibleTabsChange = (tabIds: string[]) => {
    setVisibleAnalysisTabIds(tabIds);
    
    // Se a aba ativa foi ocultada, mudar para a primeira visível
    if (!tabIds.includes(activeAnalysisTab) && tabIds.length > 0) {
      setActiveAnalysisTab(tabIds[0]);
    }
    
    toast.success("Abas atualizadas", {
      description: `${tabIds.length} abas visíveis.`,
      duration: 2000,
    });
  };

  const renderTabContent = () => {
    switch (activeAnalysisTab) {
      case "Analysis":
        return <InDevelopment title="Análise morfológica e sintática" />;

      case "Words":
        return <InDevelopment title="Análise de palavras" />;

      case "X-Refs":
        return <InDevelopment title="Referências cruzadas" />;

      case "Livro":
        return <BookInfoTab />;

      case "Capitulo":
        return <ChapterInfoTab />;

      case "Analise":
        return <MorphologyTab />;

      case "NotasPessoais":
        return <InDevelopment title="Notas pessoais" />;

      case "NotasCompartilhadas":
        return <FrequencyTab />;

      case "AparatoCritico":
        return <CriticalApparatusTab />;

      case "AssistenteIA":
        return <InDevelopment title="Assistente Inteligente" />;

      case "Comentarios":
        return <CommentaryTab />;

      case "Referencias":
        return <ReferencesTab />;

      case "Contexto":
        return <ContextTab />;

      case "Manuscritos":
        return <InDevelopment title="Manuscritos" />;

      case "Traducoes":
        return <InDevelopment title="Traduções" />;

      case "Paralelos":
        return <InDevelopment title="Paralelos" />;

      case "Mapas":
        return <InDevelopment title="Mapas" />;

      case "Timeline":
        return <InDevelopment title="Timeline" />;

      case "Resources":
        return <InDevelopment title="Recursos bíblicos" />;

      case "Context":
        return <InDevelopment title="Contexto bíblico" />;

      case "Browse":
        return <InDevelopment title="Navegação rápida" />;

      case "Mss":
        return <InDevelopment title="Manuscritos" />;

      case "Use":
        return <InDevelopment title="Uso da palavra" />;

      case "Forms":
        return <InDevelopment title="Formas morfológicas" />;

      case "Agnt":
        return <InDevelopment title="Analytical Greek NT" />;

      case "UserLex":
        return <InDevelopment title="Léxico personalizado" />;

      case "Vs1":
        return <InDevelopment title="Visualização" />;

      case "ePub1":
        return <InDevelopment title="Leitor ePub" />;

      case "Stats":
        return <InDevelopment title="Estatísticas" />;

      case "Version":
        return <InDevelopment title="Informações da versão" />;

      default:
        return <InDevelopment title="Conteúdo não disponível" />;
    }
  };

  return (
    <div className="flex flex-col h-full bg-card overflow-hidden border border-border">
      {/* Abas com engrenagem na primeira posição */}
      {controlsVisible && (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <div className="flex flex-col border-b border-border bg-muted/30">
            {/* Renderizar linhas dinâmicas */}
            {tabRows.map((rowTabs, rowIndex) => (
              <div
                key={rowIndex}
                className={`flex items-center gap-1 overflow-x-auto px-2 h-10 min-h-10 ${
                  rowIndex < tabRows.length - 1 ? 'border-b border-border/50' : ''
                }`}
              >
                {/* Engrenagem na primeira posição da primeira linha */}
                {rowIndex === 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 text-muted-foreground hover:bg-accent flex-shrink-0"
                    onClick={() => setShowTabsConfig(true)}
                    title="Configurar Análise"
                  >
                    <Settings className="h-4 w-4" />
                  </Button>
                )}
                
                <SortableContext
                  items={rowTabs.map(tab => tab.id)}
                  strategy={horizontalListSortingStrategy}
                >
                  {rowTabs.map((tab) => (
                    <SortableTab
                      key={tab.id}
                      tab={tab}
                      isActive={activeAnalysisTab === tab.id}
                      onClick={() => setActiveAnalysisTab(tab.id)}
                    />
                  ))}
                </SortableContext>
              </div>
            ))}
          </div>
        </DndContext>
      )}

      {/* Margem entre abas e conteúdo */}
      <div className="h-2 bg-background" />

      {/* Content Area */}
      <div className="flex-1 overflow-hidden">
        {renderTabContent()}
      </div>

      {/* Status bar - rodapé */}
      <div className="flex-shrink-0 flex items-center justify-between px-2 py-1 bg-background border-t border-border text-[10px] text-muted-foreground">
        <span>{DEFAULT_TABS.find(t => t.id === activeAnalysisTab)?.label || 'Analysis'}</span>
        <span>{currentReference.bookCode} {currentReference.chapter}:{currentReference.verse}</span>
      </div>

      {/* Dialog de configuração de abas */}
      <TabsConfigDialog
        open={showTabsConfig}
        onOpenChange={setShowTabsConfig}
        visibleTabIds={visibleAnalysisTabIds.length > 0 ? visibleAnalysisTabIds : DEFAULT_VISIBLE_TAB_IDS}
        onVisibleTabsChange={handleVisibleTabsChange}
        onRestoreDefaults={resetToDefaults}
      />
    </div>
  );
}

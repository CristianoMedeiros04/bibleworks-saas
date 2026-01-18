import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { toast } from "sonner";
import { useUIStore } from "@/stores/uiStore";
import {
  Settings,
  FileEdit,
  Palette,
  GitCompare,
  Network,
  BookOpen,
  Layers,
  Search,
  Map,
  BookMarked,
  FileText,
  Wrench,
  FileOutput,
  Copy,
  ListOrdered,
  Keyboard,
  PanelLeft,
  RefreshCw,
  Type,
  Download,
  Plus,
  History,
  LayoutGrid,
  Columns,
  ListPlus,
  Volume2,
  PanelRight,
  Columns3,
} from "lucide-react";

const showDevelopmentToast = (feature: string) => {
  toast.info(`${feature} - Em desenvolvimento`, {
    description: "Esta funcionalidade será implementada em breve.",
    duration: 2000,
  });
};

interface ToolbarButtonProps {
  icon: React.ReactNode;
  tooltip: string;
  onClick?: () => void;
  active?: boolean;
  isLayoutControl?: boolean;
}

function ToolbarButton({ icon, tooltip, onClick, active, isLayoutControl }: ToolbarButtonProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className={`h-7 w-7 p-0 rounded-md transition-all ${
            active && isLayoutControl
              ? 'hover:bg-gray-100 dark:hover:bg-gray-700 [&_svg]:stroke-[url(#treasure-gradient-toolbar)]'
              : active 
              ? 'bg-gray-100 dark:bg-gray-700 text-foreground shadow-sm border border-border/50' 
              : 'text-muted-foreground hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-foreground hover:shadow-sm'
          }`}
          onClick={onClick || (() => showDevelopmentToast(tooltip))}
        >
          {icon}
        </Button>
      </TooltipTrigger>
      <TooltipContent side="bottom" className="text-xs max-w-xs">
        {tooltip}
      </TooltipContent>
    </Tooltip>
  );
}

export function Toolbar() {
  const {
    toggleSearchWindow,
    toggleBrowseWindow,
    toggleAnalysisWindow,
    searchWindowVisible,
    browseWindowVisible,
    analysisWindowVisible,
  } = useUIStore();

  return (
    <div className="flex items-center gap-0.5 px-2 py-1.5 bg-white dark:bg-background border-b border-border flex-wrap">
      {/* SVG gradient definition */}
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <linearGradient id="treasure-gradient-toolbar" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style={{ stopColor: '#3b82f6', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#06b6d4', stopOpacity: 1 }} />
          </linearGradient>
        </defs>
      </svg>

      {/* Configurar Barra de Ferramentas */}
      <ToolbarButton 
        icon={<Settings className="h-4 w-4" />} 
        tooltip="Configurar Barra de Ferramentas" 
      />
      
      {/* Opções */}
      <ToolbarButton 
        icon={<Wrench className="h-4 w-4" />} 
        tooltip="Opções - Configurações do BibleWorks" 
      />
      
      <Separator orientation="vertical" className="h-5 mx-1" />
      
      {/* Editor */}
      <ToolbarButton 
        icon={<FileEdit className="h-4 w-4" />} 
        tooltip="Editor - Abre o editor do BibleWorks" 
      />
      
      {/* Aplicar Cor ao Texto */}
      <ToolbarButton 
        icon={<Palette className="h-4 w-4" />} 
        tooltip="Aplicar Cor ao Texto" 
      />
      
      {/* Configurações de Comparação de Texto */}
      <ToolbarButton 
        icon={<GitCompare className="h-4 w-4" />} 
        tooltip="Configurações de Comparação de Texto" 
      />
      
      <Separator orientation="vertical" className="h-5 mx-1" />
      
      {/* Diagramador */}
      <ToolbarButton 
        icon={<Network className="h-4 w-4" />} 
        tooltip="Diagramador - Ferramenta de diagramas" 
      />
      
      {/* Hebraico Paralelo / LXX */}
      <ToolbarButton 
        icon={<BookOpen className="h-4 w-4" />} 
        tooltip="Hebraico Paralelo / LXX (Tov-Polak)" 
      />
      
      {/* Flashcards */}
      <ToolbarButton 
        icon={<Layers className="h-4 w-4" />} 
        tooltip="Flashcards - Cartões de vocabulário" 
      />
      
      <Separator orientation="vertical" className="h-5 mx-1" />
      
      {/* KWIC / Colocações */}
      <ToolbarButton 
        icon={<LayoutGrid className="h-4 w-4" />} 
        tooltip="KWIC / Colocações - Palavra no Contexto" 
      />
      
      {/* Busca Gráfica (GSE) */}
      <ToolbarButton 
        icon={<Search className="h-4 w-4" />} 
        tooltip="Busca Gráfica (GSE)" 
      />
      
      {/* Mapas */}
      <ToolbarButton 
        icon={<Map className="h-4 w-4" />} 
        tooltip="Mapas - Mapas bíblicos" 
      />
      
      <Separator orientation="vertical" className="h-5 mx-1" />
      
      {/* Navegador de Léxicos */}
      <ToolbarButton 
        icon={<BookMarked className="h-4 w-4" />} 
        tooltip="Navegador de Léxicos" 
      />
      
      {/* Resumo de Recursos */}
      <ToolbarButton 
        icon={<FileText className="h-4 w-4" />} 
        tooltip="Resumo de Recursos" 
      />
      
      {/* Compilador de Versões */}
      <ToolbarButton 
        icon={<Wrench className="h-4 w-4" />} 
        tooltip="Compilador de Versões" 
      />
      
      {/* Gerador de Relatórios */}
      <ToolbarButton 
        icon={<FileOutput className="h-4 w-4" />} 
        tooltip="Gerador de Relatórios" 
      />
      
      <Separator orientation="vertical" className="h-5 mx-1" />
      
      {/* Clonar BibleWorks */}
      <ToolbarButton 
        icon={<Copy className="h-4 w-4" />} 
        tooltip="Clonar BibleWorks" 
      />
      
      {/* Sinopse */}
      <ToolbarButton 
        icon={<Columns className="h-4 w-4" />} 
        tooltip="Sinopse - Visualizações sinópticas" 
      />
      
      {/* Versões Paralelas */}
      <ToolbarButton 
        icon={<Columns3 className="h-4 w-4" />} 
        tooltip="Versões Paralelas" 
      />
      
      <Separator orientation="vertical" className="h-5 mx-1" />
      
      {/* Gerenciador de Lista de Palavras */}
      <ToolbarButton 
        icon={<ListOrdered className="h-4 w-4" />} 
        tooltip="Gerenciador de Lista de Palavras" 
      />
      
      {/* Cópia Rápida */}
      <ToolbarButton 
        icon={<Copy className="h-4 w-4" />} 
        tooltip="Cópia Rápida - Formata e exporta texto" 
      />
      
      {/* Gerenciador de Lista de Versículos */}
      <ToolbarButton 
        icon={<ListPlus className="h-4 w-4" />} 
        tooltip="Gerenciador de Lista de Versículos" 
      />
      
      <Separator orientation="vertical" className="h-5 mx-1" />
      
      {/* Layout de Teclado */}
      <ToolbarButton 
        icon={<Keyboard className="h-4 w-4" />} 
        tooltip="Layout de Teclado" 
      />
      
      {/* Nova Janela de Leitura */}
      <ToolbarButton 
        icon={<PanelLeft className="h-4 w-4" />} 
        tooltip="Nova Janela de Leitura" 
      />
      
      {/* Sincronizar Janelas */}
      <ToolbarButton 
        icon={<RefreshCw className="h-4 w-4" />} 
        tooltip="Sincronizar Janelas" 
      />
      
      {/* Teclado Visual */}
      <ToolbarButton 
        icon={<Type className="h-4 w-4" />} 
        tooltip="Teclado Visual - Teclado bíblico" 
      />
      
      <Separator orientation="vertical" className="h-5 mx-1" />
      
      {/* Exportar Texto Bruto */}
      <ToolbarButton 
        icon={<Download className="h-4 w-4" />} 
        tooltip="Exportar Texto Bruto" 
      />
      
      {/* Adicionar Versículo à Lista */}
      <ToolbarButton 
        icon={<Plus className="h-4 w-4" />} 
        tooltip="Adicionar Versículo à Lista" 
      />
      
      {/* Histórico de Versículos */}
      <ToolbarButton 
        icon={<History className="h-4 w-4" />} 
        tooltip="Histórico de Versículos" 
      />
      
      {/* Histórico de Palavras */}
      <ToolbarButton 
        icon={<History className="h-4 w-4" />} 
        tooltip="Histórico de Palavras" 
      />
      
      <Separator orientation="vertical" className="h-5 mx-1" />
      
      {/* Ler Texto */}
      <ToolbarButton 
        icon={<Volume2 className="h-4 w-4" />} 
        tooltip="Ler Texto - Leitura em voz alta" 
      />
      
      {/* Espaçador flexível para empurrar controles de layout para a direita */}
      <div className="flex-1" />
      
      {/* Controles de Layout - separados no final */}
      <Separator orientation="vertical" className="h-5 mx-1" />
      <ToolbarButton 
        icon={<PanelLeft className="h-4 w-4" />} 
        tooltip="Toggle Search Window" 
        onClick={toggleSearchWindow}
        active={searchWindowVisible}
        isLayoutControl
      />
      <ToolbarButton 
        icon={<Columns3 className="h-4 w-4" />} 
        tooltip="Toggle Browse Window" 
        onClick={toggleBrowseWindow}
        active={browseWindowVisible}
        isLayoutControl
      />
      <ToolbarButton 
        icon={<PanelRight className="h-4 w-4" />} 
        tooltip="Toggle Analysis Window" 
        onClick={toggleAnalysisWindow}
        active={analysisWindowVisible}
        isLayoutControl
      />
    </div>
  );
}

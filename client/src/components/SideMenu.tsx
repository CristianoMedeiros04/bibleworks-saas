import { useState } from "react";
import { useLocation } from "wouter";
import { 
  Home, 
  BookOpen, 
  Library, 
  FileText, 
  Layers,
  Hammer,
  Map,
  MessageSquare,
  GraduationCap,
  ChevronDown,
  ChevronRight,
  X,
  PlusCircle,
  HelpCircle,
  MoreVertical,
  Info,
  ShoppingCart,
  LayoutPanelLeft,
  Clock
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  children?: { id: string; label: string }[];
}

const menuItems: MenuItem[] = [
  { id: "home", label: "Home", icon: <Home className="w-5 h-5" /> },
  { id: "leitura", label: "Leitura Bíblica", icon: <BookOpen className="w-5 h-5" /> },
  { id: "biblioteca", label: "Biblioteca", icon: <Library className="w-5 h-5" /> },
  { 
    id: "paineis", 
    label: "Painéis", 
    icon: <LayoutPanelLeft className="w-5 h-5" />,
    children: [
      { id: "painel-exegetico", label: "Painel Exegético" },
      { id: "painel-expositivo", label: "Painel Expositivo" },
      { id: "painel-apologetico", label: "Painel Apologético" },
      { id: "painel-devocional", label: "Painel Devocional" },
      { id: "painel-tematico", label: "Painel Temático" },
    ]
  },
  { id: "construtor-sermoes", label: "Construtor de Sermões", icon: <Hammer className="w-5 h-5" /> },
  { id: "atlas", label: "Atlas Interativo", icon: <Map className="w-5 h-5" /> },
  { id: "timelines", label: "Timeline", icon: <Clock className="w-5 h-5" /> },
  { id: "notas", label: "Notas", icon: <FileText className="w-5 h-5" /> },
  { id: "assistente", label: "Assistente Inteligente", icon: <MessageSquare className="w-5 h-5" /> },
  { id: "cursos", label: "Cursos", icon: <GraduationCap className="w-5 h-5" /> },
];

interface SideMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SideMenu({ isOpen, onClose }: SideMenuProps) {
  const [expandedItems, setExpandedItems] = useState<string[]>(["paineis"]);
  const [activeItem, setActiveItem] = useState<string>("painel-exegetico");

  const toggleExpand = (id: string) => {
    setExpandedItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const [, navigate] = useLocation();

  const handleItemClick = (id: string, hasChildren: boolean) => {
    if (hasChildren) {
      toggleExpand(id);
    } else {
      setActiveItem(id);
      // Navigate to specific routes
      if (id === "home") {
        navigate("/");
        onClose();
        return;
      }
      if (id === "biblioteca") {
        navigate("/library");
        onClose();
        return;
      }
      if (id === "atlas") {
        navigate("/atlas-interativo");
        onClose();
        return;
      }
      if (id === "timelines") {
        navigate("/timelines");
        onClose();
        return;
      }
      if (id === "painel-exegetico") {
        navigate("/");
        onClose();
        return;
      }
      if (id === "leitura") {
        navigate("/leitura-biblica");
        onClose();
        return;
      }
      
      // Items em desenvolvimento
      const developmentItems = [
        "construtor-sermoes", "notas", "assistente", "cursos"
      ];
      
      // Navegar para os painéis
      if (id === "painel-expositivo") {
        navigate("/painel-expositivo");
        onClose();
        return;
      }
      if (id === "painel-apologetico") {
        navigate("/painel-apologetico");
        onClose();
        return;
      }
      if (id === "painel-devocional") {
        navigate("/painel-devocional");
        onClose();
        return;
      }
      if (id === "painel-tematico") {
        navigate("/painel-tematico");
        onClose();
        return;
      }
      
      if (developmentItems.includes(id)) {
        toast.info(`${menuItems.find(m => m.id === id)?.label || id} - Em desenvolvimento`, {
          description: "Esta funcionalidade será implementada em breve.",
          duration: 2000,
        });
      }
      onClose();
    }
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Side Menu */}
      <div 
        className={cn(
          "fixed top-0 left-0 h-full w-72 bg-background border-r border-border z-50 transform transition-transform duration-300 ease-in-out flex flex-col",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Header */}
        <div className="h-14 border-b border-border flex items-center justify-between px-4 shrink-0">
          <div className="flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-blue-500" />
            <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
              Treasure
            </h2>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Scrollable Content */}
        <ScrollArea className="flex-1">
          {/* Menu Items */}
          <nav className="p-4 space-y-1">
            {menuItems.map((item) => (
              <div key={item.id}>
                <button
                  onClick={() => handleItemClick(item.id, !!item.children)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                    activeItem === item.id || (item.children && item.children.some(c => c.id === activeItem))
                      ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white"
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  )}
                >
                  {item.icon}
                  <span className="flex-1 text-left">{item.label}</span>
                  {item.children && (
                    expandedItems.includes(item.id) 
                      ? <ChevronDown className="w-4 h-4" />
                      : <ChevronRight className="w-4 h-4" />
                  )}
                </button>

                {/* Submenu */}
                {item.children && expandedItems.includes(item.id) && (
                  <div className="ml-8 mt-1 space-y-1">
                    {item.children.map((child) => (
                      <button
                        key={child.id}
                        onClick={() => handleItemClick(child.id, false)}
                        className={cn(
                          "w-full text-left px-3 py-2 rounded-lg text-sm transition-colors",
                          activeItem === child.id
                            ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-medium"
                            : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                        )}
                      >
                        {child.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Separator */}
          <div className="mx-4 border-t border-border/50" />

          {/* Atalhos */}
          <div className="p-4 pt-3">
            <h3 className="text-xs font-medium text-muted-foreground/70 uppercase tracking-wider mb-2 px-3">
              Atalhos
            </h3>
            <button
              onClick={() => toast.info("Arraste e solte itens para criar atalhos", { duration: 2000 })}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Atalhos Arrastar & soltar</span>
            </button>
          </div>
        </ScrollArea>

        {/* Footer Icons */}
        <div className="shrink-0 border-t border-border/50 px-4 py-3 flex items-center justify-start gap-2">
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8 text-muted-foreground hover:text-foreground"
            onClick={() => toast.info("Menu de opções", { duration: 1500 })}
          >
            <MoreVertical className="w-4 h-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8 text-muted-foreground hover:text-foreground"
            onClick={() => toast.info("Sobre o Treasure", { duration: 1500 })}
          >
            <Info className="w-4 h-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8 text-muted-foreground hover:text-foreground"
            onClick={() => toast.info("Loja - Em breve", { duration: 1500 })}
          >
            <ShoppingCart className="w-4 h-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8 text-muted-foreground hover:text-foreground"
            onClick={() => toast.info("Central de Ajuda", { duration: 1500 })}
          >
            <HelpCircle className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </>
  );
}

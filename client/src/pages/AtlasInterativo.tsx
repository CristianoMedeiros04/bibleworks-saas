import { useState } from "react";
import { SideMenu } from "@/components/SideMenu";
import { useTheme } from "@/contexts/ThemeContext";
import { Sun, Moon, BookOpen, Menu, GitBranch, Crown, Map, MapPin, Calendar, Construction, Mountain, Wheat, Scale } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import GenealogiasBiblicasContent from "@/pages/GenealogiasBiblicas";
import ImperiosBiblicosContent from "@/pages/ImperiosBiblicos";
import LugaresBiblicosContent from "@/pages/LugaresBiblicos";
import PeriodosBiblicosContent from "@/pages/PeriodosBiblicos";
import MapaInterativoContent from "@/pages/MapaInterativo";
import PalestinaEmPerfilContent from "@/pages/PalestinaEmPerfil";
import CalendarioAgricolaContent from "@/pages/CalendarioAgricola";
import LaboratorioMundoBiblicoContent from "@/pages/LaboratorioMundoBiblico";

// Componente placeholder para funcionalidades em desenvolvimento
function ComingSoon({ title }: { title: string }) {
  return (
    <div className="h-full flex flex-col items-center justify-center bg-card rounded shadow-sm">
      <Construction className="w-16 h-16 text-muted-foreground mb-4" />
      <h2 className="text-xl font-semibold text-foreground mb-2">{title}</h2>
      <p className="text-muted-foreground text-center max-w-md">
        Esta funcionalidade está em desenvolvimento e estará disponível em breve.
      </p>
    </div>
  );
}

// Menu items específicos do Atlas Interativo
const atlasMenuItems = [
  { id: "genealogias", label: "Genealogias Bíblicas", icon: GitBranch },
  { id: "imperios", label: "Impérios Bíblicos", icon: Crown },
  { id: "mapa", label: "Mapa Interativo", icon: Map },
  { id: "lugares", label: "Lugares Bíblicos", icon: MapPin },
  { id: "periodos", label: "Períodos Bíblicos", icon: Calendar },
  { id: "palestina-perfil", label: "Palestina em Perfil", icon: Mountain },
  { id: "calendario-agricola", label: "Calendário Agrícola", icon: Wheat },
  { id: "laboratorio", label: "Laboratório", icon: Scale },
];

export default function AtlasInterativo() {
  const { theme, toggleTheme } = useTheme();
  const [sideMenuOpen, setSideMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>("mapa");

  // Renderizar conteúdo baseado no menu ativo
  const renderContent = () => {
    switch (activeMenu) {
      case "genealogias":
        return <GenealogiasBiblicasContent />;
      case "imperios":
        return <ImperiosBiblicosContent />;
      case "mapa":
        return <MapaInterativoContent />;
      case "lugares":
        return <LugaresBiblicosContent />;
      case "periodos":
        return <PeriodosBiblicosContent />;
      case "palestina-perfil":
        return <PalestinaEmPerfilContent />;
      case "calendario-agricola":
        return <CalendarioAgricolaContent />;
      case "laboratorio":
        return <LaboratorioMundoBiblicoContent />;
      default:
        return (
          <div className="h-full flex items-center justify-center bg-card rounded shadow-sm">
            <div className="text-center text-muted-foreground">
              <p className="text-lg font-semibold">Nenhum painel visível</p>
              <p className="text-sm mt-2">Selecione uma opção do menu para exibir o conteúdo</p>
            </div>
          </div>
        );
    }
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

      {/* Faixa de Menu - Estilo Painel Exegético */}
      <div className="px-2 pt-2 bg-muted">
        <nav className="border border-border bg-background h-9 flex items-center px-2 shadow-md rounded-lg">
          {/* Botões do menu */}
          {atlasMenuItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = activeMenu === item.id;
            const isLast = index === atlasMenuItems.length - 1;
            
            return (
              <div key={item.id} className="flex items-center">
                <button
                  onClick={() => setActiveMenu(activeMenu === item.id ? null : item.id)}
                  className={cn(
                    "relative text-xs font-medium px-3 py-1.5",
                    "flex items-center gap-1.5",
                    "transition-all duration-150",
                    isActive 
                      ? "bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent" 
                      : "text-foreground hover:bg-muted",
                    !isActive && !isLast && 'after:content-[""] after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 after:h-4 after:w-px after:bg-border'
                  )}
                >
                  <Icon className={cn(
                    "w-3.5 h-3.5",
                    isActive && "text-blue-500"
                  )} />
                  <span>{item.label}</span>
                </button>
              </div>
            );
          })}
        </nav>
      </div>

      {/* Main content area with subtle margins like Painel Exegético */}
      <div className="flex-1 p-2 overflow-hidden bg-muted">
        <div className="h-full bg-card border border-border shadow-sm overflow-hidden">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}

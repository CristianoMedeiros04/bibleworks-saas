import { useState } from "react";
import { BrowseWindow } from "./panels/BrowseWindow";
import { SideMenu } from "./SideMenu";
import { useTheme } from "@/contexts/ThemeContext";
import { Sun, Moon, BookOpen, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function SimplifiedLayout() {
  const { theme, toggleTheme } = useTheme();
  const [sideMenuOpen, setSideMenuOpen] = useState(false);

  return (
    <div className="flex flex-col h-screen bg-muted overflow-hidden">
      {/* Header principal - estilo Treasure (MANTIDO) */}
      <header className="h-14 bg-background flex items-center px-4 gap-4 border-b border-border">
        {/* Hamburger Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setSideMenuOpen(true)}
          className="text-foreground hover:bg-muted"
        >
          <Menu className="w-5 h-5" />
        </Button>

        {/* Logo Treasure */}
        <div className="flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-blue-500" />
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
            Treasure
          </h1>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-md">
          <Input 
            placeholder="Buscar versículos, palavras, tópicos..."
            className="h-9 text-sm bg-white border-white/30 text-foreground placeholder:text-muted-foreground"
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
          className="text-foreground hover:bg-muted"
        >
          {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </Button>
      </header>

      {/* Side Menu */}
      <SideMenu isOpen={sideMenuOpen} onClose={() => setSideMenuOpen(false)} />

      {/* Main content area - apenas Browse Window centralizado (SEM menu de ferramentas) */}
      {/* REMOVIDAS TODAS AS MARGENS - conteúdo colado nas bordas */}
      <div className="flex-1 overflow-hidden">
        <BrowseWindow simplifiedMode={true} />
      </div>
    </div>
  );
}

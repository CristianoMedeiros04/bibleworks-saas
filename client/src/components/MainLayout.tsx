import { useState } from "react";
import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels";
import { MainMenu } from "./MainMenu";
import { Toolbar } from "./Toolbar";

import { SearchWindow } from "./panels/SearchWindow";
import { BrowseWindow } from "./panels/BrowseWindow";
import { AnalysisWindow } from "./panels/AnalysisWindow";
import { SideMenu } from "./SideMenu";
import { useUIStore } from "@/stores/uiStore";
import { useTheme } from "@/contexts/ThemeContext";
import { Sun, Moon, BookOpen, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface MainLayoutProps {
  panelType?: 'exegetico' | 'expositivo' | 'apologetico' | 'devocional' | 'tematico';
}

export function MainLayout({ panelType = 'exegetico' }: MainLayoutProps) {
  const {
    searchWindowVisible,
    browseWindowVisible,
    analysisWindowVisible,
    toolbarVisible,
  } = useUIStore();

  const { theme, toggleTheme } = useTheme();
  const [sideMenuOpen, setSideMenuOpen] = useState(false);

  // Calculate which panels are visible
  const visiblePanels = [
    searchWindowVisible,
    browseWindowVisible,
    analysisWindowVisible,
  ].filter(Boolean).length;

  return (
    <div className="flex flex-col h-screen bg-muted overflow-hidden">
      {/* Header principal - estilo Treasure */}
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
          {panelType !== 'exegetico' && (
            <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-0.5 rounded">
              {panelType === 'expositivo' && 'Painel Expositivo'}
              {panelType === 'apologetico' && 'Painel Apologético'}
              {panelType === 'devocional' && 'Painel Devocional'}
              {panelType === 'tematico' && 'Painel Temático'}
            </span>
          )}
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

      {/* Main menu com toolbar integrada - Wrapper com margens para efeito flutuante */}
      <div className="px-2 pt-2">
        <MainMenu />
      </div>

      {/* Main content area with resizable panels */}
      <div className="flex-1 p-2 overflow-hidden bg-muted">
        <PanelGroup direction="horizontal" className="h-full gap-0.5">
          {/* Search Window */}
          {searchWindowVisible && (
            <>
              <Panel
                defaultSize={25}
                minSize={15}
                maxSize={40}
                className="bg-card rounded shadow-sm overflow-hidden"
              >
                <SearchWindow />
              </Panel>
              {(browseWindowVisible || analysisWindowVisible) && (
                <PanelResizeHandle className="w-0.5 bg-transparent hover:bg-blue-500 active:bg-blue-500 transition-colors cursor-col-resize" />
              )}
            </>
          )}

          {/* Browse Window */}
          {browseWindowVisible && (
            <>
              <Panel
                defaultSize={searchWindowVisible ? 40 : analysisWindowVisible ? 60 : 100}
                minSize={20}
                className="bg-card rounded shadow-sm overflow-hidden"
              >
                <BrowseWindow />
              </Panel>
              {analysisWindowVisible && (
                <PanelResizeHandle className="w-0.5 bg-transparent hover:bg-blue-500 active:bg-blue-500 transition-colors cursor-col-resize" />
              )}
            </>
          )}

          {/* Analysis Window */}
          {analysisWindowVisible && (
            <Panel
              defaultSize={35}
              minSize={20}
              maxSize={50}
              className="bg-card rounded shadow-sm overflow-hidden"
            >
              <AnalysisWindow />
            </Panel>
          )}

          {/* Empty state when no panels visible */}
          {visiblePanels === 0 && (
            <Panel defaultSize={100} className="flex items-center justify-center bg-muted">
              <div className="text-center text-muted-foreground">
                <p className="text-lg font-semibold">Nenhum painel visível</p>
                <p className="text-sm mt-2">Use o menu View para exibir os painéis</p>
              </div>
            </Panel>
          )}
        </PanelGroup>
      </div>


    </div>
  );
}

import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@/components/ui/menubar";
import { toast } from "sonner";
import { 
  FileText, 
  Eye, 
  Search, 
  Wrench, 
  Library, 
  LayoutGrid, 
  HelpCircle,
  Settings,
  FileEdit,
  Palette,
  GitCompare,
  Network,
  Map,
  BookMarked,
  Copy,
  History,
  Download,
  PanelLeft,
  PanelRight,
  Columns3,
  LayoutPanelLeft
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useUIStore } from "@/stores/uiStore";

const showDevelopmentToast = (feature: string) => {
  toast.info(`${feature} - Em desenvolvimento`, {
    description: "Esta funcionalidade será implementada em breve.",
    duration: 2000,
  });
};

// Ícones para cada menu
const menuIcons: Record<string, React.ReactNode> = {
  File: <FileText className="h-3.5 w-3.5" />,
  View: <Eye className="h-3.5 w-3.5" />,
  Search: <Search className="h-3.5 w-3.5" />,
  Tools: <Wrench className="h-3.5 w-3.5" />,
  Resources: <Library className="h-3.5 w-3.5" />,
  Window: <LayoutGrid className="h-3.5 w-3.5" />,
  Help: <HelpCircle className="h-3.5 w-3.5" />,
};

export function MainMenu() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const {
    toggleSearchWindow,
    toggleBrowseWindow,
    toggleAnalysisWindow,
    searchWindowVisible,
    browseWindowVisible,
    analysisWindowVisible,
  } = useUIStore();

  // Estilo base para os triggers (estilo aba Chrome)
  const getTriggerStyle = (menuName: string, isFirst: boolean, isLast: boolean) => {
    const isActive = activeMenu === menuName;
    
    return `
      relative text-xs font-medium px-3 py-1.5 
      flex items-center gap-1.5
      transition-all duration-150
      text-foreground
      ${isActive 
        ? 'bg-muted shadow-sm' 
        : 'hover:bg-muted'
      }
      ${!isActive && !isLast ? 'after:content-[""] after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 after:h-4 after:w-px after:bg-border' : ''}
    `;
  };

  return (
    <Menubar className="border border-border px-2 bg-background h-9 gap-0 flex items-center shadow-md">
      {/* File Menu */}
      <MenubarMenu>
        <MenubarTrigger 
          className={getTriggerStyle("File", true, false)}
          onMouseEnter={() => setActiveMenu("File")}
          onMouseLeave={() => setActiveMenu(null)}
        >
          {menuIcons.File}
          <span>File</span>
        </MenubarTrigger>
        <MenubarContent>
          <MenubarItem onClick={() => showDevelopmentToast("New Search Window")}>
            New Search Window
          </MenubarItem>
          <MenubarItem onClick={() => showDevelopmentToast("Open")}>Open</MenubarItem>
          <MenubarItem onClick={() => showDevelopmentToast("Save")}>Save</MenubarItem>
          <MenubarItem onClick={() => showDevelopmentToast("Save As")}>Save As...</MenubarItem>
          <MenubarSeparator />
          <MenubarItem onClick={() => showDevelopmentToast("Print")}>Print</MenubarItem>
          <MenubarItem onClick={() => showDevelopmentToast("Print Preview")}>Print Preview</MenubarItem>
          <MenubarSeparator />
          <MenubarItem onClick={() => showDevelopmentToast("Export")}>Export</MenubarItem>
          <MenubarItem onClick={() => showDevelopmentToast("Exit")}>Exit</MenubarItem>
        </MenubarContent>
      </MenubarMenu>

      {/* View Menu */}
      <MenubarMenu>
        <MenubarTrigger 
          className={getTriggerStyle("View", false, false)}
          onMouseEnter={() => setActiveMenu("View")}
          onMouseLeave={() => setActiveMenu(null)}
        >
          {menuIcons.View}
          <span>View</span>
        </MenubarTrigger>
        <MenubarContent>
          <MenubarItem onClick={() => showDevelopmentToast("Choose User Interface Language")}>
            Choose User Interface Language
          </MenubarItem>
          <MenubarItem onClick={() => showDevelopmentToast("Choose Display Version(s)")}>
            Choose Display Version(s)
          </MenubarItem>
          <MenubarItem onClick={() => showDevelopmentToast("Version Favorites")}>
            Version Favorites
          </MenubarItem>
          <MenubarItem onClick={() => showDevelopmentToast("Version Display Order")}>
            Version Display Order
          </MenubarItem>
          <MenubarItem onClick={() => showDevelopmentToast("Change Verse List Sort Order")}>
            Change Verse List Sort Order
          </MenubarItem>
          <MenubarItem onClick={() => showDevelopmentToast("Choose Popup Versions")}>
            Choose Popup Versions
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem onClick={() => showDevelopmentToast("Toolbar")}>
            Toolbar
          </MenubarItem>
          <MenubarItem onClick={() => showDevelopmentToast("Analysis Window")}>
            Analysis Window
          </MenubarItem>
          <MenubarSub>
            <MenubarSubTrigger>Show / Hide</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem onClick={() => showDevelopmentToast("Verse Numbers")}>Verse Numbers</MenubarItem>
              <MenubarItem onClick={() => showDevelopmentToast("Chapter Numbers")}>Chapter Numbers</MenubarItem>
              <MenubarItem onClick={() => showDevelopmentToast("Paragraph Markers")}>Paragraph Markers</MenubarItem>
              <MenubarItem onClick={() => showDevelopmentToast("Footnotes")}>Footnotes</MenubarItem>
              <MenubarItem onClick={() => showDevelopmentToast("Section Headings")}>Section Headings</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarItem onClick={() => showDevelopmentToast("Browse Window Header")}>
            Browse Window Header
          </MenubarItem>
          <MenubarSub>
            <MenubarSubTrigger>Browse Window</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem onClick={() => showDevelopmentToast("Single Version Mode")}>Single Version Mode</MenubarItem>
              <MenubarItem onClick={() => showDevelopmentToast("Multiple Versions Mode")}>Multiple Versions Mode</MenubarItem>
              <MenubarItem onClick={() => showDevelopmentToast("Interlinear Mode")}>Interlinear Mode</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarItem onClick={() => showDevelopmentToast("Colors")}>
            Colors
          </MenubarItem>
          <MenubarItem onClick={() => showDevelopmentToast("Scaling")}>
            Scaling
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem onClick={() => showDevelopmentToast("Send References (Paratext)")}>
            Send References (Paratext)
          </MenubarItem>
          <MenubarItem onClick={() => showDevelopmentToast("Receive References (Paratext)")}>
            Receive References (Paratext)
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>

      {/* Search Menu */}
      <MenubarMenu>
        <MenubarTrigger 
          className={getTriggerStyle("Search", false, false)}
          onMouseEnter={() => setActiveMenu("Search")}
          onMouseLeave={() => setActiveMenu(null)}
        >
          {menuIcons.Search}
          <span>Search</span>
        </MenubarTrigger>
        <MenubarContent>
          <MenubarItem onClick={() => showDevelopmentToast("Graphical Search Engine")}>
            Graphical Search Engine
          </MenubarItem>
          <MenubarItem onClick={() => showDevelopmentToast("Choose Search Version")}>
            Choose Search Version
          </MenubarItem>
          <MenubarItem onClick={() => showDevelopmentToast("Set Search Limits")}>
            Set Search Limits
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem onClick={() => showDevelopmentToast("Clear Hit Highlighting")}>
            Clear Hit Highlighting
          </MenubarItem>
          <MenubarItem onClick={() => showDevelopmentToast("Enable Multiple-Version Hit Highlighting")}>
            Enable Multiple-Version Hit Highlighting
          </MenubarItem>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger>Cross Versions Search Mode</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem onClick={() => showDevelopmentToast("Search Only Current Version")}>
                Search Only Current Version
              </MenubarItem>
              <MenubarItem onClick={() => showDevelopmentToast("Search All Display Versions")}>
                Search All Display Versions
              </MenubarItem>
              <MenubarItem onClick={() => showDevelopmentToast("Search and Display All Same Language Versions")}>
                Search and Display All Same Language Versions
              </MenubarItem>
              <MenubarItem onClick={() => showDevelopmentToast("Search and Prune All Same Language Versions")}>
                Search and Prune All Same Language Versions
              </MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSeparator />
          <MenubarItem onClick={() => showDevelopmentToast("Command Line Examples")}>
            Command Line Examples
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>

      {/* Tools Menu */}
      <MenubarMenu>
        <MenubarTrigger 
          className={getTriggerStyle("Tools", false, false)}
          onMouseEnter={() => setActiveMenu("Tools")}
          onMouseLeave={() => setActiveMenu(null)}
        >
          {menuIcons.Tools}
          <span>Tools</span>
        </MenubarTrigger>
        <MenubarContent>
          <MenubarSub>
            <MenubarSubTrigger>Analyzing the Text</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem onClick={() => showDevelopmentToast("Related Verses Tool")}>
                Related Verses Tool
              </MenubarItem>
              <MenubarItem onClick={() => showDevelopmentToast("Phrase Matching Tool")}>
                Phrase Matching Tool
              </MenubarItem>
              <MenubarItem onClick={() => showDevelopmentToast("KWIC / Collocation Table")}>
                KWIC / Collocation Table
              </MenubarItem>
              <MenubarItem onClick={() => showDevelopmentToast("Word List Manager")}>
                Word List Manager
              </MenubarItem>
              <MenubarItem onClick={() => showDevelopmentToast("Verse List Manager")}>
                Verse List Manager
              </MenubarItem>
            </MenubarSubContent>
          </MenubarSub>

          <MenubarSub>
            <MenubarSubTrigger>Viewing the Text</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem onClick={() => showDevelopmentToast("Parallel Versions Window")}>
                Parallel Versions Window
              </MenubarItem>
              <MenubarItem onClick={() => showDevelopmentToast("Synopsis Window")}>
                Synopsis Window
              </MenubarItem>
              <MenubarItem onClick={() => showDevelopmentToast("Text Comparison Settings")}>
                Text Comparison Settings
              </MenubarItem>
              <MenubarSeparator />
              <MenubarItem onClick={() => showDevelopmentToast("Apply Colors to Selected Text")}>
                Apply Colors to Selected Text
              </MenubarItem>
              <MenubarItem onClick={() => showDevelopmentToast("Apply Colors to Search Results")}>
                Apply Colors to Search Results
              </MenubarItem>
              <MenubarItem onClick={() => showDevelopmentToast("Choose Targum Variant Colors")}>
                Choose Targum Variant Colors
              </MenubarItem>
              <MenubarSeparator />
              <MenubarItem onClick={() => showDevelopmentToast("Read Text")}>
                Read Text
              </MenubarItem>
            </MenubarSubContent>
          </MenubarSub>

          <MenubarSub>
            <MenubarSubTrigger>Language Tools</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem onClick={() => showDevelopmentToast("Vocabulary Flashcard Module")}>
                Vocabulary Flashcard Module
              </MenubarItem>
              <MenubarItem onClick={() => showDevelopmentToast("Diagramming Module")}>
                Diagramming Module
              </MenubarItem>
            </MenubarSubContent>
          </MenubarSub>

          <MenubarSub>
            <MenubarSubTrigger>Interface / Settings</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem onClick={() => showDevelopmentToast("BibleWorks Keyboard")}>
                BibleWorks Keyboard
              </MenubarItem>
              <MenubarItem onClick={() => showDevelopmentToast("Keyboard Layouts")}>
                Keyboard Layouts
              </MenubarItem>
              <MenubarItem onClick={() => showDevelopmentToast("Edit Greek Alias List")}>
                Edit Greek Alias List
              </MenubarItem>
            </MenubarSubContent>
          </MenubarSub>

          <MenubarSeparator />
          <MenubarItem onClick={() => showDevelopmentToast("Options")}>
            Options
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>

      {/* Resources Menu */}
      <MenubarMenu>
        <MenubarTrigger 
          className={getTriggerStyle("Resources", false, false)}
          onMouseEnter={() => setActiveMenu("Resources")}
          onMouseLeave={() => setActiveMenu(null)}
        >
          {menuIcons.Resources}
          <span>Resources</span>
        </MenubarTrigger>
        <MenubarContent>
          <MenubarSub>
            <MenubarSubTrigger>Aramaic</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem onClick={() => showDevelopmentToast("Aramaic Resources")}>
                Aramaic Resources...
              </MenubarItem>
            </MenubarSubContent>
          </MenubarSub>

          <MenubarSub>
            <MenubarSubTrigger>Backgrounds</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem onClick={() => showDevelopmentToast("Historical Background")}>
                Historical Background...
              </MenubarItem>
            </MenubarSubContent>
          </MenubarSub>

          <MenubarSub>
            <MenubarSubTrigger>Commentaries</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem onClick={() => showDevelopmentToast("Commentaries")}>
                Bible Commentaries...
              </MenubarItem>
            </MenubarSubContent>
          </MenubarSub>

          <MenubarSub>
            <MenubarSubTrigger>External Resources</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem onClick={() => showDevelopmentToast("External Resources")}>
                Custom Resources...
              </MenubarItem>
            </MenubarSubContent>
          </MenubarSub>

          <MenubarSub>
            <MenubarSubTrigger>Greek Grammars</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem onClick={() => showDevelopmentToast("Greek Grammars")}>
                Greek Grammar Resources...
              </MenubarItem>
            </MenubarSubContent>
          </MenubarSub>

          <MenubarSub>
            <MenubarSubTrigger>Hebrew Grammars</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem onClick={() => showDevelopmentToast("Hebrew Grammars")}>
                Hebrew Grammar Resources...
              </MenubarItem>
            </MenubarSubContent>
          </MenubarSub>

          <MenubarSub>
            <MenubarSubTrigger>Maps</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem onClick={() => showDevelopmentToast("Maps")}>
                Biblical Maps...
              </MenubarItem>
            </MenubarSubContent>
          </MenubarSub>

          <MenubarSub>
            <MenubarSubTrigger>Miscellaneous</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem onClick={() => showDevelopmentToast("Miscellaneous")}>
                Misc Resources...
              </MenubarItem>
            </MenubarSubContent>
          </MenubarSub>

          <MenubarSub>
            <MenubarSubTrigger>Pictures</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem onClick={() => showDevelopmentToast("Pictures")}>
                Biblical Images...
              </MenubarItem>
            </MenubarSubContent>
          </MenubarSub>

          <MenubarSub>
            <MenubarSubTrigger>Text Criticism</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem onClick={() => showDevelopmentToast("Text Criticism")}>
                Critical Apparatus...
              </MenubarItem>
            </MenubarSubContent>
          </MenubarSub>

          <MenubarSub>
            <MenubarSubTrigger>X-Refs</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem onClick={() => showDevelopmentToast("X-Refs")}>
                Cross References...
              </MenubarItem>
            </MenubarSubContent>
          </MenubarSub>

          <MenubarSub>
            <MenubarSubTrigger>Bible Dictionaries</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem onClick={() => showDevelopmentToast("Bible Dictionaries")}>
                Dictionary Resources...
              </MenubarItem>
            </MenubarSubContent>
          </MenubarSub>

          <MenubarSub>
            <MenubarSubTrigger>Greek/Hebrew Lexicons</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem onClick={() => showDevelopmentToast("Greek/Hebrew Lexicons")}>
                Lexicon Resources...
              </MenubarItem>
            </MenubarSubContent>
          </MenubarSub>

          <MenubarSeparator />
          <MenubarItem onClick={() => showDevelopmentToast("New Testament Diagram")}>
            New Testament Diagram
          </MenubarItem>
          <MenubarItem onClick={() => showDevelopmentToast("Parallel Hebrew – LXX")}>
            Parallel Hebrew – LXX
          </MenubarItem>
          <MenubarItem onClick={() => showDevelopmentToast("Resource Summary Window")}>
            Resource Summary Window
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>

      {/* Window Menu */}
      <MenubarMenu>
        <MenubarTrigger 
          className={getTriggerStyle("Window", false, false)}
          onMouseEnter={() => setActiveMenu("Window")}
          onMouseLeave={() => setActiveMenu(null)}
        >
          {menuIcons.Window}
          <span>Window</span>
        </MenubarTrigger>
        <MenubarContent>
          <MenubarItem onClick={() => showDevelopmentToast("Search Window")}>
            Search Window
          </MenubarItem>
          <MenubarItem onClick={() => showDevelopmentToast("Analysis Window")}>
            Analysis Window
          </MenubarItem>
          <MenubarItem onClick={() => showDevelopmentToast("Additional Analysis Window")}>
            Additional Analysis Window
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem onClick={() => showDevelopmentToast("Main Menu")}>
            Main Menu
          </MenubarItem>
          <MenubarItem onClick={() => showDevelopmentToast("Main Toolbar")}>
            Main Toolbar
          </MenubarItem>
          <MenubarItem onClick={() => showDevelopmentToast("Main Status Bar")}>
            Main Status Bar
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem onClick={() => showDevelopmentToast("Stacked Windows")}>
            Stacked Windows
          </MenubarItem>
          <MenubarItem onClick={() => showDevelopmentToast("Clone BibleWorks")}>
            Clone BibleWorks
          </MenubarItem>
          <MenubarItem onClick={() => showDevelopmentToast("Synchronize Clone Configuration")}>
            Synchronize Clone Configuration
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>

      {/* Help Menu */}
      <MenubarMenu>
        <MenubarTrigger 
          className={getTriggerStyle("Help", false, true)}
          onMouseEnter={() => setActiveMenu("Help")}
          onMouseLeave={() => setActiveMenu(null)}
        >
          {menuIcons.Help}
          <span>Help</span>
        </MenubarTrigger>
        <MenubarContent>
          <MenubarItem onClick={() => showDevelopmentToast("Help Contents")}>
            Help Contents
          </MenubarItem>
          <MenubarItem onClick={() => showDevelopmentToast("Quick Start Guide")}>
            Quick Start Guide
          </MenubarItem>
          <MenubarItem onClick={() => showDevelopmentToast("Keyboard Shortcuts")}>
            Keyboard Shortcuts
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem onClick={() => showDevelopmentToast("About BibleWorks")}>
            About BibleWorks
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>

      {/* Barra vertical separando menus dos botões */}
      <div className="h-5 w-px bg-border mx-2" />

      {/* Botões de ferramentas exemplificativos */}
      <div className="flex items-center gap-0.5">
        <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-foreground hover:bg-muted" title="Configurações">
          <Settings className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-foreground hover:bg-muted" title="Editor">
          <FileEdit className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-foreground hover:bg-muted" title="Cores">
          <Palette className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-foreground hover:bg-muted" title="Comparar">
          <GitCompare className="h-4 w-4" />
        </Button>
        
        <div className="h-5 w-px bg-border mx-1" />
        
        <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-foreground hover:bg-muted" title="Diagramador">
          <Network className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-foreground hover:bg-muted" title="Pesquisar">
          <Search className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-foreground hover:bg-muted" title="Mapas">
          <Map className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-foreground hover:bg-muted" title="Comentários">
          <BookMarked className="h-4 w-4" />
        </Button>
        
        <div className="h-5 w-px bg-border mx-1" />
        
        <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-foreground hover:bg-muted" title="Copiar">
          <Copy className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-foreground hover:bg-muted" title="Histórico">
          <History className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-foreground hover:bg-muted" title="Exportar">
          <Download className="h-4 w-4" />
        </Button>
      </div>

      {/* Espaçador flexível */}
      <div className="flex-1" />

      {/* Barra vertical separando botões de controle */}
      <div className="h-5 w-px bg-border mx-2" />

      {/* SVG gradient definition */}
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <linearGradient id="treasure-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style={{ stopColor: '#3b82f6', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#06b6d4', stopOpacity: 1 }} />
          </linearGradient>
        </defs>
      </svg>

      {/* Botões de controle de painéis */}
      <div className="flex items-center gap-0.5">
        <Button 
          variant="ghost" 
          size="sm" 
          className="h-7 w-7 p-0 hover:bg-muted"
          onClick={toggleSearchWindow}
          title="Toggle Search Window"
        >
          <PanelLeft 
            className="h-4 w-4" 
            strokeWidth={2.5}
            style={searchWindowVisible ? {
              stroke: '#3b82f6',
            } : { stroke: 'currentColor' }}
          />
        </Button>
        <Button 
          variant="ghost" 
          size="sm" 
          className="h-7 w-7 p-0 hover:bg-muted"
          onClick={toggleBrowseWindow}
          title="Toggle Browse Window"
        >
          <Columns3 
            className="h-4 w-4" 
            strokeWidth={2.5}
            style={browseWindowVisible ? {
              stroke: '#3b82f6',
            } : { stroke: 'currentColor' }}
          />
        </Button>
        <Button 
          variant="ghost" 
          size="sm" 
          className="h-7 w-7 p-0 hover:bg-muted"
          onClick={toggleAnalysisWindow}
          title="Toggle Analysis Window"
        >
          <PanelRight 
            className="h-4 w-4" 
            strokeWidth={2.5}
            style={analysisWindowVisible ? {
              stroke: '#3b82f6',
            } : { stroke: 'currentColor' }}
          />
        </Button>
      </div>
    </Menubar>
  );
}

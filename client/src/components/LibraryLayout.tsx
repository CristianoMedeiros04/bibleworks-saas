import { useState } from "react";
import { Link, useLocation } from "wouter";
import { SideMenu } from "./SideMenu";
import { useTheme } from "@/contexts/ThemeContext";
import { Sun, Moon, BookOpen, Menu, Library, Users, BookText, Tag, Music, Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";

// Abas de navegação da Biblioteca - estilo minimalista
const LIBRARY_TABS = [
  { id: "home", label: "Início", path: "/library", icon: Home },
  { id: "sermons", label: "Sermões", path: "/library/sermons", icon: BookOpen },
  { id: "speakers", label: "Pregadores", path: "/library/speakers", icon: Users },
  { id: "books", label: "Livros", path: "/library/books", icon: BookText },
  { id: "topics", label: "Tópicos", path: "/library/topics", icon: Tag },
  { id: "songs", label: "Músicas", path: "/library/songs", icon: Music },
];

interface LibraryLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
}

export function LibraryLayout({ children, title, subtitle }: LibraryLayoutProps) {
  const { theme, toggleTheme } = useTheme();
  const [sideMenuOpen, setSideMenuOpen] = useState(false);
  const [location] = useLocation();

  // Determinar aba ativa baseado na URL
  const getActiveTab = () => {
    if (location === "/library") return "home";
    const tab = LIBRARY_TABS.find(t => t.path !== "/library" && location.startsWith(t.path));
    return tab?.id || "home";
  };

  const activeTab = getActiveTab();

  return (
    <div className="flex flex-col h-screen bg-background overflow-hidden">
      {/* Header principal - mesmo estilo do Treasure */}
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
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
            Treasure
          </h1>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-md">
          <Input 
            placeholder="Buscar na biblioteca..."
            className="h-9 text-sm"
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

      {/* Barra de navegação da Biblioteca - estilo elegante e minimalista */}
      <div className="h-12 border-b border-border bg-background flex items-center px-4 gap-1">
        {/* Botão voltar para o painel exegético */}
        <Link href="/">
          <Button
            variant="ghost"
            size="sm"
            className="text-muted-foreground hover:text-foreground gap-2 mr-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Painel Exegético</span>
          </Button>
        </Link>

        {/* Separador */}
        <div className="h-6 w-px bg-border mx-2" />

        {/* Ícone da Biblioteca */}
        <div className="flex items-center gap-2 mr-4">
          <Library className="w-5 h-5 text-blue-500" />
          <span className="text-sm font-medium text-foreground">Biblioteca</span>
        </div>

        {/* Abas de navegação */}
        <nav className="flex items-center gap-1">
          {LIBRARY_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <Link key={tab.id} href={tab.path}>
                <Button
                  variant="ghost"
                  size="sm"
                  className={cn(
                    "h-8 px-3 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-accent text-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                  )}
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {tab.label}
                </Button>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Área de conteúdo principal */}
      <div className="flex-1 overflow-hidden bg-muted p-1">
        <div className="h-full bg-card rounded shadow-sm overflow-hidden">
          {/* Cabeçalho da página (opcional) */}
          {title && (
            <div className="h-12 border-b border-border bg-background flex items-center px-6 gap-3">
              <h2 className="text-lg font-semibold text-foreground">{title}</h2>
              {subtitle && (
                <span className="text-sm text-muted-foreground">{subtitle}</span>
              )}
            </div>
          )}

          {/* Conteúdo */}
          <ScrollArea className={cn("h-full", title ? "h-[calc(100%-3rem)]" : "")}>
            <div className="p-6">
              {children}
            </div>
          </ScrollArea>
        </div>
      </div>
    </div>
  );
}

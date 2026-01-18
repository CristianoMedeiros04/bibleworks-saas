import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Check, ChevronRight, Search, Loader2 } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { trpc } from "@/lib/trpc";

interface BibleVersionSelectorProps {
  selectedVersions: string[];
  onVersionSelect: (version: string) => void;
  onVersionDeselect: (version: string) => void;
  multiSelect?: boolean;
  className?: string;
  triggerClassName?: string;
}

export function BibleVersionSelector({
  selectedVersions,
  onVersionSelect,
  onVersionDeselect,
  multiSelect = false,
  className,
  triggerClassName,
}: BibleVersionSelectorProps) {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [hoveredLanguage, setHoveredLanguage] = useState<string | null>(null);

  // Buscar versões do banco de dados
  const { data: versionsData, isLoading } = trpc.bible.getVersions.useQuery();

  // Agrupar versões por idioma - APENAS idiomas que têm versões no banco
  const versionsByLanguage = useMemo(() => {
    const grouped: Record<string, { code: string; name: string }[]> = {};
    
    if (versionsData) {
      versionsData.forEach(version => {
        const lang = version.language_code || "Unknown";
        if (!grouped[lang]) {
          grouped[lang] = [];
        }
        grouped[lang].push({
          code: version.version_code,
          name: version.version_name,
        });
      });
    }
    
    return grouped;
  }, [versionsData]);

  // Lista de idiomas disponíveis (apenas os que têm versões)
  const availableLanguages = useMemo(() => {
    return Object.keys(versionsByLanguage).sort((a, b) => {
      // Ordenar: Portuguese primeiro, depois Greek, Hebrew, e outros em ordem alfabética
      const priority: Record<string, number> = { 'Portuguese': 1, 'Greek': 2, 'Hebrew': 3 };
      const aPriority = priority[a] || 100;
      const bPriority = priority[b] || 100;
      if (aPriority !== bPriority) return aPriority - bPriority;
      return a.localeCompare(b);
    });
  }, [versionsByLanguage]);

  // Verificar quais idiomas têm versões selecionadas
  const languagesWithSelections = useMemo(() => {
    const langs = new Set<string>();
    for (const [lang, versions] of Object.entries(versionsByLanguage)) {
      if (versions.some(v => selectedVersions.includes(v.code))) {
        langs.add(lang);
      }
    }
    return langs;
  }, [selectedVersions, versionsByLanguage]);

  // Filtrar versões por busca
  const filteredVersions = useMemo(() => {
    if (!searchQuery.trim()) return null;
    const query = searchQuery.toLowerCase();
    const results: { lang: string; version: { code: string; name: string } }[] = [];
    
    for (const [lang, versions] of Object.entries(versionsByLanguage)) {
      for (const version of versions) {
        if (
          version.code.toLowerCase().includes(query) ||
          version.name.toLowerCase().includes(query)
        ) {
          results.push({ lang, version });
        }
      }
    }
    return results;
  }, [searchQuery, versionsByLanguage]);

  const handleVersionClick = (code: string) => {
    if (selectedVersions.includes(code)) {
      onVersionDeselect(code);
    } else {
      onVersionSelect(code);
    }
    if (!multiSelect) {
      setOpen(false);
    }
  };

  // Encontrar o nome completo da versão selecionada
  const getVersionDisplayName = (code: string) => {
    for (const versions of Object.values(versionsByLanguage)) {
      const version = versions.find(v => v.code === code);
      if (version) {
        return `${version.code} - ${version.name}`;
      }
    }
    return code;
  };

  // Exibir apenas código quando fechado, nome completo quando aberto
  const displayValue = selectedVersions.length > 0 
    ? selectedVersions[selectedVersions.length - 1] // Apenas código
    : "Versão";

  // Obter versões do idioma selecionado
  const currentLanguageVersions = hoveredLanguage ? versionsByLanguage[hoveredLanguage] || [] : [];

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            "justify-between bg-secondary text-foreground border-border hover:bg-accent",
            triggerClassName
          )}
        >
          <span className="truncate">{displayValue}</span>
          <ChevronRight className="ml-2 h-4 w-4 shrink-0 opacity-50 rotate-90" />
        </Button>
      </PopoverTrigger>
      <PopoverContent 
        className={cn("w-[500px] p-0 bg-popover border-border", className)}
        align="start"
      >
        {/* Campo de busca */}
        <div className="p-2 border-b border-border">
          <div className="relative">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search versions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 bg-secondary border-border text-foreground placeholder:text-muted-foreground"
            />
          </div>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            <span className="ml-2 text-muted-foreground">Carregando versões...</span>
          </div>
        ) : filteredVersions ? (
          /* Resultados de busca */
          <ScrollArea className="h-[300px]">
            <div className="p-2">
              {filteredVersions.length === 0 ? (
                <div className="text-muted-foreground text-center py-4">
                  No versions found
                </div>
              ) : (
                filteredVersions.map(({ lang, version }) => (
                  <button
                    key={version.code}
                    onClick={() => handleVersionClick(version.code)}
                    className="w-full flex items-center gap-2 px-3 py-2 text-left text-foreground hover:bg-accent rounded"
                  >
                    <div className="w-4 h-4 flex items-center justify-center">
                      {selectedVersions.includes(version.code) && (
                        <Check className="h-4 w-4 text-green-500" />
                      )}
                    </div>
                    <span className="font-mono text-sm text-primary">{version.code}</span>
                    <span className="text-sm text-foreground">{version.name}</span>
                    <span className="text-xs text-muted-foreground ml-auto">{lang}</span>
                  </button>
                ))
              )}
            </div>
          </ScrollArea>
        ) : availableLanguages.length === 0 ? (
          <div className="text-muted-foreground text-center py-8">
            Nenhuma versão disponível no banco de dados
          </div>
        ) : (
          /* Menu de idiomas com submenus - APENAS idiomas com versões */
          <div className="flex">
            {/* Coluna de idiomas */}
            <ScrollArea className="h-[300px] w-[180px] border-r border-border">
              <div className="py-1">
                {availableLanguages.map((lang) => (
                  <div
                    key={lang}
                    onMouseEnter={() => setHoveredLanguage(lang)}
                    className={cn(
                      "flex items-center justify-between px-3 py-2 cursor-pointer text-foreground hover:bg-accent",
                      hoveredLanguage === lang && "bg-accent"
                    )}
                  >
                    <div className="flex items-center gap-2">
                      {languagesWithSelections.has(lang) && (
                        <Check className="h-3 w-3 text-green-500" />
                      )}
                      <span className="text-sm">{lang}</span>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Coluna de versões (submenu) */}
            <ScrollArea className="h-[300px] flex-1">
              <div className="py-1">
                {hoveredLanguage && currentLanguageVersions.length > 0 ? (
                  currentLanguageVersions.map((version) => (
                    <button
                      key={version.code}
                      onClick={() => handleVersionClick(version.code)}
                      className="w-full flex items-center gap-2 px-3 py-2 text-left text-foreground hover:bg-accent"
                    >
                      <div className="w-4 h-4 flex items-center justify-center">
                        {selectedVersions.includes(version.code) && (
                          <Check className="h-4 w-4 text-green-500" />
                        )}
                      </div>
                      <span className="font-mono text-sm text-primary">{version.code}</span>
                      <span className="text-sm">{version.name}</span>
                    </button>
                  ))
                ) : (
                  <div className="text-muted-foreground text-center py-4 text-sm">
                    Passe o mouse sobre um idioma
                  </div>
                )}
              </div>
            </ScrollArea>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}

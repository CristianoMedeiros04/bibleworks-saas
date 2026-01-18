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

interface BibleVersionSelectorV2Props {
  selectedVersions: string[];
  onVersionSelect: (version: string) => void;
  onVersionDeselect: (version: string) => void;
  multiSelect?: boolean;
  className?: string;
  triggerClassName?: string;
}

interface Version {
  code: string;
  name: string;
  category: string | null;
  subcategory: string | null;
  has_morphology: boolean;
}

export function BibleVersionSelectorV2({
  selectedVersions,
  onVersionSelect,
  onVersionDeselect,
  multiSelect = false,
  className,
  triggerClassName,
}: BibleVersionSelectorV2Props) {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [hoveredLanguage, setHoveredLanguage] = useState<string | null>(null);
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  // Buscar versões do banco de dados
  const { data: versionsData, isLoading } = trpc.bible.getVersions.useQuery();

  // Agrupar versões por idioma
  const versionsByLanguage = useMemo(() => {
    const grouped: Record<string, any> = {};
    
    if (versionsData) {
      versionsData.forEach(version => {
        const lang = version.language_code || "Unknown";
        const category = version.category || "Outros";
        
        if (!grouped[lang]) {
          grouped[lang] = {};
        }

        // Adicionar "(Com Morfologia)" ao nome se tiver morfologia
        const displayName = version.has_morphology 
          ? `${version.version_name} (Com Morfologia)`
          : version.version_name;

        // Para Grego: agrupar por categoria (sem subcategoria de morfologia)
        if (lang === 'grc') {
          if (!grouped[lang][category]) {
            grouped[lang][category] = [];
          }
          
          grouped[lang][category].push({
            code: version.version_code,
            name: displayName,
            category: version.category,
            subcategory: version.subcategory,
            has_morphology: version.has_morphology,
          });
        } 
        // Para outros idiomas: lista direta sem categoria intermediária
        else {
          if (!grouped[lang]['_direct']) {
            grouped[lang]['_direct'] = [];
          }
          
          grouped[lang]['_direct'].push({
            code: version.version_code,
            name: displayName,
            category: version.category,
            subcategory: version.subcategory,
            has_morphology: version.has_morphology,
          });
        }
      });

      // Ordenar versões alfabeticamente
      for (const lang of Object.keys(grouped)) {
        if (lang === 'grc') {
          // Para grego: ordenar dentro de cada categoria
          for (const category of Object.keys(grouped[lang])) {
            grouped[lang][category].sort((a: Version, b: Version) => 
              a.name.localeCompare(b.name, 'pt-BR')
            );
          }
        } else {
          // Para outros idiomas: ordenar lista direta
          if (grouped[lang]['_direct']) {
            grouped[lang]['_direct'].sort((a: Version, b: Version) => 
              a.name.localeCompare(b.name, 'pt-BR')
            );
          }
        }
      }
    }
    
    return grouped;
  }, [versionsData]);

  // Mapa de códigos de idioma para nomes amigáveis
  const languageNames: Record<string, string> = {
    'pt': 'Português',
    'grc': 'Grego',
    'heb': 'Hebraico',
    'arc': 'Aramaico',
    'syr': 'Siríaco',
    'en': 'Inglês',
    'es': 'Espanhol',
  };

  // Lista de idiomas disponíveis
  const availableLanguages = useMemo(() => {
    return Object.keys(versionsByLanguage).sort((a, b) => {
      const priority: Record<string, number> = { 
        'pt': 1, 
        'grc': 2, 
        'heb': 3, 
        'arc': 4, 
        'syr': 5 
      };
      const aPriority = priority[a] || 100;
      const bPriority = priority[b] || 100;
      if (aPriority !== bPriority) return aPriority - bPriority;
      return a.localeCompare(b);
    });
  }, [versionsByLanguage]);

  // Obter categorias do idioma selecionado (apenas para grego)
  const currentLanguageCategories = useMemo(() => {
    if (!hoveredLanguage) return [];
    if (hoveredLanguage !== 'grc') return [];
    return Object.keys(versionsByLanguage[hoveredLanguage] || {});
  }, [hoveredLanguage, versionsByLanguage]);

  // Obter versões do idioma/categoria selecionado
  const currentVersions = useMemo(() => {
    if (!hoveredLanguage) return [];
    
    // Para grego: precisa de categoria selecionada
    if (hoveredLanguage === 'grc') {
      if (!hoveredCategory) return [];
      return versionsByLanguage[hoveredLanguage]?.[hoveredCategory] || [];
    }
    
    // Para outros idiomas: retornar lista direta
    return versionsByLanguage[hoveredLanguage]?.['_direct'] || [];
  }, [hoveredLanguage, hoveredCategory, versionsByLanguage]);

  // Filtrar versões por busca
  const filteredVersions = useMemo(() => {
    if (!searchQuery.trim()) return null;
    const query = searchQuery.toLowerCase();
    const results: { lang: string; version: Version }[] = [];
    
    for (const [lang, data] of Object.entries(versionsByLanguage)) {
      if (lang === 'grc') {
        // Para grego: percorrer categorias
        for (const [category, versions] of Object.entries(data)) {
          for (const version of versions as Version[]) {
            if (
              version.code.toLowerCase().includes(query) ||
              version.name.toLowerCase().includes(query)
            ) {
              results.push({ lang, version });
            }
          }
        }
      } else {
        // Para outros idiomas: lista direta
        const versions = data['_direct'] as Version[];
        if (versions) {
          for (const version of versions) {
            if (
              version.code.toLowerCase().includes(query) ||
              version.name.toLowerCase().includes(query)
            ) {
              results.push({ lang, version });
            }
          }
        }
      }
    }
    return results;
  }, [searchQuery, versionsByLanguage]);

  const handleVersionClick = (code: string) => {
    if (selectedVersions && selectedVersions.includes(code)) {
      onVersionDeselect(code);
    } else {
      onVersionSelect(code);
    }
    if (!multiSelect) {
      setOpen(false);
    }
  };

  // Exibir apenas código quando fechado
  const displayValue = selectedVersions && selectedVersions.length > 0 
    ? selectedVersions[selectedVersions.length - 1]
    : "Versão";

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
        className={cn("w-[700px] p-0 bg-popover border-border", className)}
        align="start"
        side="bottom"
        sideOffset={8}
      >
        {/* Campo de busca */}
        <div className="p-2 border-b border-border">
          <div className="relative">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar versões..."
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
          <ScrollArea className="h-[500px]">
            <div className="p-2">
              {filteredVersions.length === 0 ? (
                <div className="text-muted-foreground text-center py-4">
                  Nenhuma versão encontrada
                </div>
              ) : (
                filteredVersions.map(({ lang, version }) => (
                  <button
                    key={version.code}
                    onClick={() => handleVersionClick(version.code)}
                    className="w-full flex items-center gap-2 px-3 py-2 text-left text-foreground hover:bg-accent rounded"
                  >
                    <div className="w-4 h-4 flex items-center justify-center">
                      {selectedVersions && selectedVersions.includes(version.code) && (
                        <Check className="h-4 w-4 text-green-500" />
                      )}
                    </div>
                    <span className="font-mono text-sm text-primary font-bold">{version.code}</span>
                    <span className="text-sm text-foreground">{version.name}</span>
                    <span className="text-xs text-muted-foreground ml-auto">
                      {languageNames[lang] || lang}
                    </span>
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
          /* Menu hierárquico */
          <div className="flex">
            {/* Coluna 1: Idiomas */}
            <ScrollArea className="h-[500px] w-[140px] border-r border-border">
              <div className="py-1">
                {availableLanguages.map((lang) => (
                  <div
                    key={lang}
                    onMouseEnter={() => {
                      setHoveredLanguage(lang);
                      setHoveredCategory(null);
                    }}
                    className={cn(
                      "flex items-center justify-between px-3 py-2 cursor-pointer text-foreground hover:bg-accent",
                      hoveredLanguage === lang && "bg-accent"
                    )}
                  >
                    <span className="text-sm font-medium">{languageNames[lang] || lang}</span>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Coluna 2: Categorias (apenas para grego) ou Versões (outros idiomas) */}
            {hoveredLanguage === 'grc' ? (
              <>
                {/* Para Grego: Coluna de Categorias */}
                <ScrollArea className="h-[500px] w-[200px] border-r border-border">
                  <div className="py-1">
                    {currentLanguageCategories.length > 0 ? (
                      currentLanguageCategories.map((category) => (
                        <div
                          key={category}
                          onMouseEnter={() => setHoveredCategory(category)}
                          className={cn(
                            "flex items-center justify-between px-3 py-2 cursor-pointer text-foreground hover:bg-accent",
                            hoveredCategory === category && "bg-accent"
                          )}
                        >
                          <span className="text-sm">{category}</span>
                          <ChevronRight className="h-4 w-4 text-muted-foreground" />
                        </div>
                      ))
                    ) : (
                      <div className="text-muted-foreground text-center py-4 text-sm">
                        Nenhuma categoria
                      </div>
                    )}
                  </div>
                </ScrollArea>

                {/* Coluna 3: Versões do Grego */}
                <ScrollArea className="h-[500px] flex-1">
                  <div className="py-1">
                    {currentVersions.length > 0 ? (
                      currentVersions.map((version: Version) => (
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
                          <span className="font-mono text-sm text-primary font-bold">{version.code}</span>
                          <span className="text-sm">{version.name}</span>
                        </button>
                      ))
                    ) : (
                      <div className="text-muted-foreground text-center py-4 text-sm">
                        Selecione uma categoria
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </>
            ) : (
              /* Para outros idiomas: Coluna de Versões diretamente */
              <ScrollArea className="h-[500px] flex-1">
                <div className="py-1">
                  {hoveredLanguage && currentVersions.length > 0 ? (
                    currentVersions.map((version: Version) => (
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
                        <span className="font-mono text-sm text-primary font-bold">{version.code}</span>
                        <span className="text-sm">{version.name}</span>
                      </button>
                    ))
                  ) : (
                    <div className="text-muted-foreground text-center py-4 text-sm">
                      Selecione um idioma
                    </div>
                  )}
                </div>
              </ScrollArea>
            )}
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}

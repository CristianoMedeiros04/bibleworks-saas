import { useState, useMemo } from "react";
import { X, Search, Check, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { trpc } from "@/lib/trpc";
import { useUIStore } from "@/stores/uiStore";

interface VersionSelectorSidebarProps {
  open: boolean;
  onClose: () => void;
  onVersionSelect?: (versionCode: string) => void;
}

interface Version {
  code: string;
  name: string;
  category: string | null;
  subcategory: string | null;
  has_morphology: boolean;
}

export function VersionSelectorSidebar({ open, onClose, onVersionSelect }: VersionSelectorSidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const { currentVersion, setCurrentVersion } = useUIStore();

  // Buscar versões do banco de dados
  const { data: versionsData } = trpc.bible.getVersions.useQuery();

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

        // Para Grego: agrupar por categoria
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
        // Para outros idiomas: lista direta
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
          for (const category of Object.keys(grouped[lang])) {
            grouped[lang][category].sort((a: Version, b: Version) => 
              a.name.localeCompare(b.name)
            );
          }
        } else {
          grouped[lang]['_direct']?.sort((a: Version, b: Version) => 
            a.name.localeCompare(b.name)
          );
        }
      }
    }
    
    return grouped;
  }, [versionsData]);

  // Idiomas ordenados por prioridade
  const sortedLanguages = useMemo(() => {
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

  // Nomes dos idiomas
  const languageNames: Record<string, string> = {
    'pt': 'Português',
    'grc': 'Grego',
    'heb': 'Hebraico',
    'arc': 'Aramaico',
    'syr': 'Siríaco',
  };

  // Categorias do idioma selecionado (apenas para grego)
  const currentLanguageCategories = useMemo(() => {
    if (!selectedLanguage) return [];
    if (selectedLanguage !== 'grc') return [];
    return Object.keys(versionsByLanguage[selectedLanguage] || {});
  }, [selectedLanguage, versionsByLanguage]);

  // Versões do idioma/categoria selecionado
  const currentVersions = useMemo(() => {
    if (!selectedLanguage) return [];
    
    // Para grego: precisa de categoria selecionada
    if (selectedLanguage === 'grc') {
      if (!selectedCategory) return [];
      return versionsByLanguage[selectedLanguage]?.[selectedCategory] || [];
    }
    
    // Para outros idiomas: retornar lista direta
    return versionsByLanguage[selectedLanguage]?.['_direct'] || [];
  }, [selectedLanguage, selectedCategory, versionsByLanguage]);

  // Filtrar versões por busca
  const filteredVersions = useMemo(() => {
    if (!searchQuery.trim()) return null;
    const query = searchQuery.toLowerCase();
    const results: Version[] = [];
    
    for (const [lang, data] of Object.entries(versionsByLanguage)) {
      if (lang === 'grc') {
        for (const [category, versions] of Object.entries(data)) {
          for (const version of versions as Version[]) {
            if (
              version.code.toLowerCase().includes(query) ||
              version.name.toLowerCase().includes(query)
            ) {
              results.push(version);
            }
          }
        }
      } else {
        const versions = data['_direct'] as Version[];
        if (versions) {
          for (const version of versions) {
            if (
              version.code.toLowerCase().includes(query) ||
              version.name.toLowerCase().includes(query)
            ) {
              results.push(version);
            }
          }
        }
      }
    }
    return results;
  }, [searchQuery, versionsByLanguage]);

  const handleVersionClick = (code: string) => {
    if (onVersionSelect) {
      onVersionSelect(code);
    } else {
      setCurrentVersion(code);
    }
    onClose();
  };

  if (!open) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/20 z-40"
        onClick={onClose}
      />

      {/* Sidebar */}
      <div className="fixed left-0 top-0 bottom-0 w-[520px] bg-background border-r border-border shadow-2xl z-50 flex flex-col">
        {/* Header */}
        <div className="flex-shrink-0 flex items-center justify-between px-4 py-3 bg-background border-b border-border">
          <h2 className="text-base font-semibold">Selecionar Versão</h2>
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Campo de busca */}
        <div className="flex-shrink-0 p-4 border-b border-border">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar versões..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-background border-border"
            />
          </div>
        </div>

        {/* Conteúdo - 3 colunas ou busca */}
        {filteredVersions ? (
          // Resultados da busca
          <ScrollArea className="flex-1">
            <div className="p-2">
              {filteredVersions.length > 0 ? (
                filteredVersions.map((version) => (
                  <button
                    key={version.code}
                    onClick={() => handleVersionClick(version.code)}
                    className="w-full flex items-center justify-between px-3 py-2 text-sm hover:bg-accent rounded-md text-left"
                  >
                    <div className="flex flex-col">
                      <span className="font-medium">{version.code}</span>
                      <span className="text-xs text-muted-foreground">{version.name}</span>
                    </div>
                    {currentVersion === version.code && (
                      <Check className="h-4 w-4 text-primary" />
                    )}
                  </button>
                ))
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  Nenhuma versão encontrada
                </div>
              )}
            </div>
          </ScrollArea>
        ) : (
          // 3 colunas: Idiomas → Categorias (só grego) → Versões
          <div className="flex-1 flex overflow-hidden">
            {/* Coluna 1: Idiomas */}
            <div className="w-[120px] border-r border-border flex-shrink-0">
              <ScrollArea className="h-full">
                {sortedLanguages.map((lang) => (
                  <button
                    key={lang}
                    onClick={() => {
                      setSelectedLanguage(lang);
                      setSelectedCategory(null);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2.5 text-sm hover:bg-accent text-left ${
                      selectedLanguage === lang ? 'bg-accent' : ''
                    }`}
                  >
                    <span>{languageNames[lang] || lang}</span>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </button>
                ))}
              </ScrollArea>
            </div>

            {/* Coluna 2: Categorias (apenas para grego) */}
            {selectedLanguage === 'grc' && (
              <div className="w-[180px] border-r border-border flex-shrink-0">
                <ScrollArea className="h-full">
                  {currentLanguageCategories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 text-sm hover:bg-accent text-left ${
                        selectedCategory === category ? 'bg-accent' : ''
                      }`}
                    >
                      <span>{category}</span>
                      <ChevronRight className="h-4 w-4 text-muted-foreground" />
                    </button>
                  ))}
                </ScrollArea>
              </div>
            )}

            {/* Coluna 3: Versões */}
            <div className="flex-1 flex flex-col">
              {selectedLanguage ? (
                currentVersions.length > 0 ? (
                  <ScrollArea className="flex-1">
                    <div className="p-2">
                      {currentVersions.map((version) => (
                        <button
                          key={version.code}
                          onClick={() => handleVersionClick(version.code)}
                          className="w-full flex items-center justify-between px-3 py-2 text-sm hover:bg-accent rounded-md text-left"
                        >
                          <div className="flex flex-col">
                            <span className="font-medium">{version.code}</span>
                            <span className="text-xs text-muted-foreground">{version.name}</span>
                          </div>
                          {currentVersion === version.code && (
                            <Check className="h-4 w-4 text-primary" />
                          )}
                        </button>
                      ))}
                    </div>
                  </ScrollArea>
                ) : (
                  <div className="flex-1 flex items-center justify-center text-muted-foreground">
                    {selectedLanguage === 'grc' && !selectedCategory
                      ? 'Selecione uma categoria'
                      : 'Nenhuma versão disponível'}
                  </div>
                )
              ) : (
                <div className="flex-1 flex items-center justify-center text-muted-foreground">
                  Selecione um idioma
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

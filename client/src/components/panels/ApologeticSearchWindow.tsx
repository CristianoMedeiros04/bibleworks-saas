import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, X, ChevronDown, ChevronRight, Tag } from "lucide-react";
import { useUIStore } from "@/stores/uiStore";
import { trpc } from "@/lib/trpc";

interface CategoryNode {
  id: number;
  name: string;
  parent_id: number | null;
  children?: CategoryNode[];
}

export function ApologeticSearchWindow() {
  const { setCurrentReference } = useUIStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<number[]>([]);
  const [expandedCategories, setExpandedCategories] = useState<number[]>([]);

  // Buscar categorias apologéticas
  const { data: categories = [] } = trpc.apologetics.getCategories.useQuery();
  
  // Buscar passagens filtradas (apenas quando houver filtros ou busca)
  const { data: passages = [] } = trpc.apologetics.getPassages.useQuery(
    {
      categoryIds: selectedCategories.length > 0 ? selectedCategories : undefined,
      searchQuery: searchQuery.trim() || undefined,
    },
    {
      enabled: selectedCategories.length > 0 || searchQuery.trim().length > 0,
    }
  );

  // Construir árvore de categorias
  const categoryTree = useMemo(() => {
    const buildTree = (parentId: number | null): CategoryNode[] => {
      return categories
        .filter(cat => cat.parent_id === parentId)
        .map(cat => ({
          ...cat,
          children: buildTree(cat.id),
        }));
    };
    return buildTree(null);
  }, [categories]);

  // Obter todos os IDs de filhos de uma categoria
  const getAllChildrenIds = (categoryId: number): number[] => {
    const category = categories.find(cat => cat.id === categoryId);
    if (!category) return [];
    
    const children = categories.filter(cat => cat.parent_id === categoryId);
    const childIds = children.map(child => child.id);
    const grandchildIds = children.flatMap(child => getAllChildrenIds(child.id));
    
    return [...childIds, ...grandchildIds];
  };

  // Toggle categoria selecionada (com lógica pai/filho)
  const toggleCategory = (categoryId: number) => {
    setSelectedCategories(prev => {
      const isCurrentlySelected = prev.includes(categoryId);
      const childrenIds = getAllChildrenIds(categoryId);
      
      if (isCurrentlySelected) {
        // Desmarcar categoria e todos os filhos
        return prev.filter(id => id !== categoryId && !childrenIds.includes(id));
      } else {
        // Marcar categoria e todos os filhos
        const newIds = [categoryId, ...childrenIds].filter(id => !prev.includes(id));
        return [...prev, ...newIds];
      }
    });
  };

  // Toggle categoria expandida
  const toggleExpanded = (categoryId: number) => {
    setExpandedCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  // ATENÇÃO: O banco de dados JÁ ESTÁ PADRONIZADO com códigos PT (2 letras)
  // Não é mais necessário converter códigos
  // Todos os book_code no banco já estão em português: Gn, Êx, Lv, Mt, Jo, etc.

  // Navegar para passagem clicada
  const handlePassageClick = (bookCode: string, chapter: number, verseStart: number) => {
    setCurrentReference({
      book: '', // Será preenchido se necessário
      bookAbbrev: bookCode, // Já está em PT (2 letras)
      chapter: chapter,
      verse: verseStart,
    });
  };

  // Renderizar árvore de categorias recursivamente
  const renderCategoryTree = (nodes: CategoryNode[], level = 0) => {
    return nodes.map(node => {
      const isExpanded = expandedCategories.includes(node.id);
      const isSelected = selectedCategories.includes(node.id);
      const hasChildren = node.children && node.children.length > 0;

      return (
        <div key={node.id} style={{ paddingLeft: `${level * 16}px` }}>
          <div className="flex items-center gap-2 py-1.5 hover:bg-accent rounded px-2">
            {hasChildren && (
              <Button
                variant="ghost"
                size="sm"
                className="h-5 w-5 p-0"
                onClick={() => toggleExpanded(node.id)}
              >
                {isExpanded ? (
                  <ChevronDown className="h-3 w-3" />
                ) : (
                  <ChevronRight className="h-3 w-3" />
                )}
              </Button>
            )}
            {!hasChildren && <div className="w-5" />}
            
            <Checkbox
              checked={isSelected}
              onCheckedChange={() => toggleCategory(node.id)}
              className="h-4 w-4"
            />
            <span className="text-sm flex-1">{node.name}</span>
          </div>
          
          {hasChildren && isExpanded && renderCategoryTree(node.children!, level + 1)}
        </div>
      );
    });
  };

  return (
    <div className="flex flex-col h-full bg-card overflow-hidden border border-border">
      {/* Campo de pesquisa com ícone de funil */}
      <div className="flex-shrink-0 flex items-center gap-2 px-4 h-16 border-b border-border bg-background">
        <div className="relative flex-1">
          <Input
            placeholder="Pesquisar passagens apologéticas..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-12 text-base pr-10"
          />
          {searchQuery && (
            <Button
              variant="ghost"
              size="sm"
              className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0"
              onClick={() => setSearchQuery("")}
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
        
        <Button
          variant="outline"
          size="icon"
          onClick={() => setFilterOpen(true)}
          className={selectedCategories.length > 0 ? "border-blue-500 text-blue-500" : ""}
          title="Filtrar por categorias"
        >
          <Filter className="h-4 w-4" />
        </Button>
      </div>

      {/* Lista de passagens */}
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        <div className="p-1">
          {selectedCategories.length === 0 && searchQuery.trim().length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
              <Search className="h-12 w-12 mb-4 opacity-20" />
              <p className="text-sm">Selecione categorias ou pesquise</p>
              <p className="text-xs mt-1">Use os filtros para explorar passagens apologéticas</p>
            </div>
          ) : passages.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
              <Search className="h-12 w-12 mb-4 opacity-20" />
              <p className="text-sm">Nenhuma passagem encontrada</p>
              <p className="text-xs mt-1">Tente ajustar os filtros</p>
            </div>
          ) : null}
          
          {passages.map((passage) => (
            <div
              key={passage.id}
              onClick={() => handlePassageClick(passage.book_code, passage.chapter_number, passage.verse_start)}
              className="flex flex-col gap-1 px-2 py-2 cursor-pointer hover:bg-accent rounded border-b border-border/50"
            >
              {/* Referência com etiqueta */}
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-sans font-medium text-xs text-primary">
                  {passage.verse_reference}
                </span>
                {passage.tag && (
                  <Badge variant="secondary" className="text-[9px] px-1 py-0 h-3.5 bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300">
                    <Tag className="w-2 h-2 mr-0.5" />
                    {passage.tag}
                  </Badge>
                )}
              </div>
              {/* Título do comentário */}
              <span className="text-xs font-medium text-foreground/80 line-clamp-1">
                {passage.title}
              </span>
              {/* Texto do versículo */}
              <span className="text-sm font-serif text-muted-foreground line-clamp-2">
                {passage.verse_text}
              </span>
              {/* Indicador de trecho */}
              {passage.verse_end && passage.verse_end !== passage.verse_start && (
                <span className="text-[10px] text-blue-600 dark:text-blue-400">
                  Trecho: {passage.verse_end - passage.verse_start + 1} versículos
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Rodapé */}
      <div className="flex-shrink-0 flex items-center justify-between px-2 py-1 bg-background border-t border-border text-[10px] text-muted-foreground">
        <span>Pesquisa</span>
        <span>{passages.length} passagens</span>
      </div>

      {/* Sidebar de filtros */}
      <Sheet open={filterOpen} onOpenChange={setFilterOpen}>
        <SheetContent side="left" className="w-80">
          <SheetHeader>
            <SheetTitle>Filtrar por Categorias</SheetTitle>
          </SheetHeader>
          
          <div className="mt-4 flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">
              {selectedCategories.length} selecionada(s)
            </span>
            {selectedCategories.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedCategories([])}
              >
                Limpar
              </Button>
            )}
          </div>

          <ScrollArea className="h-[calc(100vh-180px)] [&>div>div[style]]:!overflow-y-scroll [&>div>div[style]]:scrollbar-none">
            <div className="pr-4">
              {renderCategoryTree(categoryTree)}
            </div>
          </ScrollArea>

          <div className="absolute bottom-0 left-0 right-0 p-4 bg-background border-t">
            <Button
              className="w-full"
              onClick={() => setFilterOpen(false)}
            >
              Aplicar Filtros
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

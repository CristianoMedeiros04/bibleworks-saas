import { useState, useEffect, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";
import { useUIStore } from "@/stores/uiStore";
import { toast } from "sonner";
import { X, ChevronUp, Settings, Minimize2, Search, BookOpen, ChevronDown } from "lucide-react";
import { TextSettingsDialog } from "@/components/TextSettingsDialog";
import { trpc } from "@/lib/trpc";

// Tipos de pesquisa conforme documentação do BibleWorks (removidos: linear, wildcard, single, not)
const SEARCH_TYPES = [
  { value: "and", label: ".and", description: "Todos os termos precisam aparecer" },
  { value: "or", label: "/or", description: "Qualquer um dos termos pode aparecer" },
  { value: "phrase", label: "'frase", description: "Busca por frase exata" },
  { value: "morphology", label: "@morf", description: "Código morfológico ou Strong" },
  { value: "aramaic", label: "%aram", description: "Código morfológico aramaico" },
  { value: "proximity", label: "+prox", description: "Palavras próximas" },
  { value: "neutral", label: "-neut", description: "Strong sem etiqueta" },
  { value: "friberg", label: "&frib", description: "Padrão Friberg" },
  { value: "fuzzy", label: "=fuzzy", description: "Termos aproximados em inglês" },
];

interface SearchResult {
  verse_reference: string;
  verse_text: string;
  book_code?: string;
  chapter_number?: number;
  verse_number?: number;
}

export function SearchWindow() {
  const { 
    activeSearchTab, 
    searchQuery, 
    setSearchQuery,
    toggleSearchWindow,
    currentVersion,
    browseMode,
    parallelVersions,
    setCurrentReference,
    setSearchResults,
    searchResults,
    setHighlightedVerses,
    setCurrentSearchTerm,
    textSettings,
    setTextSettings,
  } = useUIStore();
  
  const [selectedResult, setSelectedResult] = useState<string | null>(null);
  const [searchType, setSearchType] = useState("and");
  const [controlsVisible, setControlsVisible] = useState(true);
  const [localSearchQuery, setLocalSearchQuery] = useState("");
  const [selectedBooks, setSelectedBooks] = useState<string[]>([]); // vazio = todos
  const [bookFilterOpen, setBookFilterOpen] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  
  // Buscar lista de livros
  const { data: booksData } = trpc.bible.getBooks.useQuery();
  const books = booksData || [];
  
  // Agrupar livros por testamento (usando book_order: AT=1-39, NT=40-66)
  // Filtrar apenas livros canônicos (testament_id === 2 no banco)
  const canonicalBooks = useMemo(() => 
    books.filter(b => b.testament_id === 2 && b.book_order >= 1 && b.book_order <= 66)
      .sort((a, b) => a.book_order - b.book_order), [books]);
  const oldTestamentBooks = useMemo(() => 
    canonicalBooks.filter(b => b.book_order >= 1 && b.book_order <= 39), [canonicalBooks]);
  const newTestamentBooks = useMemo(() => 
    canonicalBooks.filter(b => b.book_order >= 40 && b.book_order <= 66), [canonicalBooks]);
  
  // Determinar quais versões usar na busca
  const versionsToSearch = useMemo(() => {
    if (browseMode === 'single') {
      return [currentVersion];
    } else {
      return parallelVersions;
    }
  }, [browseMode, currentVersion, parallelVersions]);
  
  // Mutation para busca em múltiplas versões
  const searchMutation = trpc.bible.searchVersesMultiple.useMutation({
    onSuccess: (data) => {
      setIsSearching(false);
      if (data.results && data.results.length > 0) {
        // Atualizar resultados no store
        setSearchResults(data.results);
        // Salvar termo de busca para destaque
        setCurrentSearchTerm(localSearchQuery.trim());
        // Destacar versículos encontrados
        const refs = data.results.map(r => r.verse_reference);
        setHighlightedVerses(refs);
        // Selecionar primeiro resultado
        setSelectedResult(data.results[0].verse_reference);
        toast.success(`${data.results.length} resultados encontrados`);
      } else {
        setSearchResults([]);
        setHighlightedVerses([]);
        toast.info("Nenhum resultado encontrado");
      }
    },
    onError: (error) => {
      setIsSearching(false);
      toast.error("Erro na busca: " + error.message);
    },
  });
  
  // Executar busca
  const handleSearch = () => {
    if (!localSearchQuery.trim()) {
      toast.warning("Digite um termo para pesquisar");
      return;
    }
    
    setIsSearching(true);
    searchMutation.mutate({
      versionCodes: versionsToSearch,
      searchText: localSearchQuery.trim(),
      searchType,
      bookCodes: selectedBooks.length > 0 ? selectedBooks : undefined,
      limit: 500,
    });
  };
  
  // Buscar ao pressionar Enter
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };
  
  // Clicar em um resultado - navegar para o versículo no Browse Window
  const handleResultClick = (result: SearchResult) => {
    setSelectedResult(result.verse_reference);
    
    // Extrair book_code, chapter, verse da referência
    const match = result.verse_reference.match(/^(\w+)\s+(\d+):(\d+)/);
    if (match) {
      const [, bookAbbrev, chapter, verse] = match;
      // Encontrar o nome completo do livro
      const book = books.find(b => b.book_code === bookAbbrev);
      
      setCurrentReference({
        book: book?.book_name || bookAbbrev,
        chapter: parseInt(chapter),
        verse: parseInt(verse),
        bookAbbrev,
      });
    }
  };
  
  // Limpar pesquisa
  const handleClearSearch = () => {
    setLocalSearchQuery('');
    setSearchQuery('');
    setSearchResults([]);
    setHighlightedVerses([]);
    setCurrentSearchTerm('');
    setSelectedResult(null);
  };
  
  // Toggle seleção de livro
  const toggleBook = (bookCode: string) => {
    setSelectedBooks(prev => 
      prev.includes(bookCode)
        ? prev.filter(b => b !== bookCode)
        : [...prev, bookCode]
    );
  };
  
  // Selecionar todos os livros de um testamento
  const selectTestament = (testamentId: number) => {
    const testamentBooks = testamentId === 1 ? oldTestamentBooks : newTestamentBooks;
    const testamentCodes = testamentBooks.map(b => b.book_code);
    const allSelected = testamentCodes.every(code => selectedBooks.includes(code));
    
    if (allSelected) {
      setSelectedBooks(prev => prev.filter(code => !testamentCodes.includes(code)));
    } else {
      setSelectedBooks(prev => Array.from(new Set([...prev, ...testamentCodes])));
    }
  };
  
  // Limpar filtro de livros
  const clearBookFilter = () => {
    setSelectedBooks([]);
  };
  
  // Sincronizar searchQuery do store com localSearchQuery e executar busca automaticamente
  useEffect(() => {
    if (searchQuery && searchQuery !== localSearchQuery) {
      setLocalSearchQuery(searchQuery);
      // Executar busca automaticamente
      if (searchQuery.trim()) {
        setIsSearching(true);
        searchMutation.mutate({
          versionCodes: versionsToSearch,
          searchText: searchQuery.trim(),
          searchType,
          bookCodes: selectedBooks.length > 0 ? selectedBooks : undefined,
          limit: 500,
        });
      }
    }
  }, [searchQuery]); // Apenas searchQuery como dependência

  // Label do filtro de livros
  const bookFilterLabel = useMemo(() => {
    if (selectedBooks.length === 0) return "Todos os livros";
    if (selectedBooks.length === 1) {
      const book = books.find(b => b.book_code === selectedBooks[0]);
      return book?.book_name || selectedBooks[0];
    }
    return `${selectedBooks.length} livros selecionados`;
  }, [selectedBooks, books]);

  // Usar resultados do store ou array vazio
  const displayResults = searchResults || [];

  return (
    <div className="flex flex-col h-full bg-card overflow-hidden border border-border">
      {/* Faixa única consolidada - campo de pesquisa full width */}
      {controlsVisible && (
        <>
          <div className="flex-shrink-0 flex items-center gap-3 px-4 h-16 border-b border-border bg-background relative z-20">
            {/* Campo de pesquisa com X interno */}
            <div className="relative flex-1">
              <Input
                placeholder="Digite palavras ou referência bíblica... (pressione ENTER)"
                value={localSearchQuery}
                onChange={(e) => setLocalSearchQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                className="h-12 text-base font-medium pr-10"
              />
              
              {/* Botão X sutil dentro do campo à direita */}
              {displayResults.length > 0 && (
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0 text-muted-foreground/50 hover:text-muted-foreground hover:bg-transparent"
                  onClick={handleClearSearch}
                  title="Limpar pesquisa"
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </>
      )}

      {/* Search results list - overflow controlado e fonte padronizada com Browse Window */}
      <div className="flex-1 min-h-0 relative z-10 overflow-y-auto scrollbar-hide">
        <div className="p-1">
          {displayResults.length === 0 && !isSearching && (
            <div className="flex flex-col items-center justify-center h-full py-12 text-muted-foreground">
              <Search className="h-12 w-12 mb-4 opacity-20" />
              <p className="text-sm font-serif">Pesquise na Bíblia</p>
              <p className="text-xs mt-1">Digite um termo acima e clique na lupa</p>
            </div>
          )}
          {isSearching && (
            <div className="text-center text-muted-foreground text-sm py-4 font-serif">
              Pesquisando...
            </div>
          )}
          {displayResults.map((result, index) => (
            <div
              key={index}
              onClick={() => handleResultClick(result)}
              className={`flex items-start gap-2 px-2 py-1.5 cursor-pointer text-sm font-serif ${
                selectedResult === result.verse_reference
                  ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white"
                  : "bg-card hover:bg-accent"
              }`}
            >
              <span className={`font-sans font-medium whitespace-nowrap text-xs ${
                selectedResult === result.verse_reference ? "text-white" : "text-primary"
              }`}>
                {result.verse_reference}
              </span>
              <span className="truncate">{result.verse_text.substring(0, 50)}...</span>
            </div>
          ))}
        </div>
      </div>

      {/* Status bar */}
      <div className="flex-shrink-0 flex items-center justify-between px-2 py-1 bg-background border-t border-border text-[10px] text-muted-foreground">
        <span>{displayResults.length} results</span>
        <span>
          {browseMode === 'single' ? currentVersion : `${parallelVersions.length} versões`}
        </span>
      </div>
    </div>
  );
}

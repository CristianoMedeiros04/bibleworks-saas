import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { useUIStore } from "@/stores/uiStore";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Loader2 } from "lucide-react";

type FrequencyScope = "version" | "testament" | "book" | "chapter" | "verse" | "pericope";

const SCOPE_OPTIONS = [
  { value: "version", label: "Versão" },
  { value: "testament", label: "Testamento" },
  { value: "book", label: "Livro" },
  { value: "chapter", label: "Capítulo" },
  { value: "verse", label: "Versículo" },
  { value: "pericope", label: "Contexto Imediato" },
] as const;

export function FrequencyTab() {
  const { currentReference, currentVersion, searchQuery, setCurrentReference } = useUIStore();
  const [scope, setScope] = useState<FrequencyScope>("book");
  
  // Usar palavra do searchQuery (vem do clique na palavra)
  const word = searchQuery.trim();
  const versionCode = currentVersion || "ARA";
  
  // Query de frequência
  const { data, isLoading } = trpc.frequency.searchWord.useQuery(
    {
      word,
      versionCode,
      scope,
      bookCode: currentReference.bookAbbrev,
      chapter: currentReference.chapter,
      verse: currentReference.verse,
    },
    { enabled: !!word && !!currentReference.bookAbbrev }
  );
  
  // Handler para clicar em resultado
  const handleResultClick = (bookCode: string, chapter: number, verse: number) => {
    setCurrentReference({
      bookAbbrev: bookCode,
      chapter,
      verse,
    });
  };
  
  // Se não há palavra selecionada
  if (!word) {
    return (
      <div className="h-full flex items-center justify-center p-4">
        <div className="text-center text-muted-foreground">
          <p className="text-sm">Clique em uma palavra no Browse Window</p>
          <p className="text-xs mt-1">para ver sua frequência</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-3 border-b">
        {/* Linha única: Dropdown + Estatísticas */}
        <div className="flex items-center gap-3">
          {/* Dropdown de escopo */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="text-xs text-muted-foreground">Escopo:</span>
            <Select value={scope} onValueChange={(v) => setScope(v as FrequencyScope)}>
              <SelectTrigger className="h-7 text-xs w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {SCOPE_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value} className="text-xs">
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          {/* Estatísticas ao lado */}
          {isLoading ? (
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Loader2 className="h-3 w-3 animate-spin" />
              <span>Buscando...</span>
            </div>
          ) : data ? (
            <div className="flex-1 text-xs">
              <span className="font-semibold text-blue-900 dark:text-blue-100">
                "{word}" em {data.scopeLabel} ({versionCode})
              </span>
              <span className="text-muted-foreground mx-2">•</span>
              <span className="text-blue-700 dark:text-blue-300">
                {data.totalHits} {data.totalHits === 1 ? "ocorrência" : "ocorrências"} em{" "}
                {data.versesWithHits}/{data.totalVerses}{" "}
                {data.totalVerses === 1 ? "versículo" : "versículos"}
              </span>
            </div>
          ) : null}
        </div>
      </div>
      
      {/* Lista de resultados */}
      <ScrollArea className="flex-1">
        <div className="p-3 space-y-2">
          {isLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : data && data.results.length > 0 ? (
            data.results.map((result, idx) => (
              <button
                key={idx}
                onClick={() => handleResultClick(result.bookCode, result.chapter, result.verse)}
                className="w-full text-left p-2 rounded hover:bg-accent transition-colors border border-border"
              >
                <div className="text-xs font-semibold text-primary mb-1">
                  {result.reference}
                </div>
                <div className="text-xs text-foreground leading-relaxed">
                  {highlightWord(result.text, word)}
                </div>
              </button>
            ))
          ) : (
            <div className="text-center py-8 text-sm text-muted-foreground">
              Nenhuma ocorrência encontrada
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}

/**
 * Destaca a palavra buscada no texto
 */
function highlightWord(text: string, word: string): React.ReactNode {
  if (!word) return text;
  
  // Normalizar para busca case-insensitive
  const normalizedWord = word.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const normalizedText = text.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let searchIndex = 0;
  
  while (searchIndex < normalizedText.length) {
    const foundIndex = normalizedText.toLowerCase().indexOf(normalizedWord, searchIndex);
    
    if (foundIndex === -1) {
      // Não há mais ocorrências
      parts.push(text.substring(lastIndex));
      break;
    }
    
    // Adicionar texto antes da palavra
    if (foundIndex > lastIndex) {
      parts.push(text.substring(lastIndex, foundIndex));
    }
    
    // Adicionar palavra destacada
    const wordEnd = foundIndex + word.length;
    parts.push(
      <span key={foundIndex} className="bg-yellow-200 dark:bg-yellow-900/50 font-semibold">
        {text.substring(foundIndex, wordEnd)}
      </span>
    );
    
    lastIndex = wordEnd;
    searchIndex = wordEnd;
  }
  
  return <>{parts}</>;
}

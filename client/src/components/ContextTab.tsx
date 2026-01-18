
import { trpc } from "@/lib/trpc";
import { useUIStore } from "@/stores/uiStore";
import { Loader2 } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface WordFrequency {
  word: string;
  count: number;
}

interface ContextStats {
  title: string;
  reference: string;
  versionCode: string;
  totalVerses: number;
  totalWords: number;
  wordFrequencies: WordFrequency[];
}

type ContextScope = "pericope" | "book" | "chapter";

const SCOPE_OPTIONS = [
  { value: "pericope", label: "Perícope" },
  { value: "book", label: "Livro" },
  { value: "chapter", label: "Capítulo" },
] as const;

function ContextSection({ 
  stats, 
  isLoading,
  onWordClick,
  scope
}: { 
  stats: ContextStats | null | undefined; 
  isLoading: boolean;
  onWordClick: (word: string) => void;
  scope: ContextScope;
}) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="text-sm text-muted-foreground text-center py-8">
        {scope === 'pericope' ? 'Outline não disponível para este livro' : 'Nenhum dado disponível'}
      </div>
    );
  }

  // Dividir palavras em duas colunas
  const midPoint = Math.ceil(stats.wordFrequencies.length / 2);
  const leftColumn = stats.wordFrequencies.slice(0, midPoint);
  const rightColumn = stats.wordFrequencies.slice(midPoint);

  return (
    <div className="space-y-3">
      {/* Cabeçalho */}
      <div className="bg-primary/10 px-3 py-2 rounded">
        <div className="text-sm font-medium">
          {stats.title} ({stats.reference}) ({stats.versionCode}) ({stats.totalVerses} versículos, {stats.totalWords} palavras)
        </div>
      </div>

      {/* Lista de palavras em duas colunas */}
      <ScrollArea className="h-[calc(100vh-280px)]">
        <div className="grid grid-cols-2 gap-x-4 px-2">
          {/* Coluna esquerda */}
          <div className="space-y-0.5">
            {leftColumn.map((item, idx) => (
              <div 
                key={idx} 
                className="flex justify-between text-xs py-0.5 hover:bg-accent px-1 rounded cursor-pointer transition-colors"
                onClick={() => onWordClick(item.word)}
                title="Clique para buscar esta palavra"
              >
                <span className="truncate">{item.word}</span>
                <span className="text-muted-foreground ml-2 flex-shrink-0">{item.count}</span>
              </div>
            ))}
          </div>

          {/* Coluna direita */}
          <div className="space-y-0.5">
            {rightColumn.map((item, idx) => (
              <div 
                key={idx} 
                className="flex justify-between text-xs py-0.5 hover:bg-accent px-1 rounded cursor-pointer transition-colors"
                onClick={() => onWordClick(item.word)}
                title="Clique para buscar esta palavra"
              >
                <span className="truncate">{item.word}</span>
                <span className="text-muted-foreground ml-2 flex-shrink-0">{item.count}</span>
              </div>
            ))}
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}

export function ContextTab() {
  const { currentReference, currentVersion, setSearchQuery, contextScope, setContextScope } = useUIStore();
  const scope = contextScope;

  const versionCode = currentVersion || "ARA";

  // Queries para cada escopo
  const pericopeQuery = trpc.context.analyzePericopeContext.useQuery(
    {
      bookCode: currentReference.bookAbbrev,
      chapter: currentReference.chapter,
      verse: currentReference.verse,
      versionCode,
    },
    { 
      enabled: !!currentReference.bookAbbrev,
      staleTime: 5 * 60 * 1000, // 5 minutos
    }
  );

  const bookQuery = trpc.context.analyzeBookContext.useQuery(
    {
      bookCode: currentReference.bookAbbrev,
      versionCode,
    },
    { 
      enabled: !!currentReference.bookAbbrev,
      staleTime: 5 * 60 * 1000, // 5 minutos
    }
  );

  const chapterQuery = trpc.context.analyzeChapterContext.useQuery(
    {
      bookCode: currentReference.bookAbbrev,
      chapter: currentReference.chapter,
      versionCode,
    },
    { 
      enabled: !!currentReference.bookAbbrev,
      staleTime: 5 * 60 * 1000, // 5 minutos
    }
  );

  // Handler para clicar em palavra
  const handleWordClick = (word: string) => {
    setSearchQuery(word);
    // Apenas ativa busca no Search Window, sem mudar de aba
  };

  // Selecionar query baseada no escopo
  const currentQuery = scope === "pericope" ? pericopeQuery : scope === "book" ? bookQuery : chapterQuery;

  if (!currentReference.bookAbbrev) {
    return (
      <div className="h-full flex items-center justify-center p-4">
        <div className="text-center text-muted-foreground">
          <p className="text-sm">Selecione um versículo</p>
          <p className="text-xs mt-1">para ver análise de contexto</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header com dropdown */}
      <div className="p-3 border-b">
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Escopo:</span>
          <Select value={scope} onValueChange={(v) => setContextScope(v as ContextScope)}>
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
      </div>

      {/* Seção de contexto */}
      <div className="flex-1 p-3">
        <ContextSection
          stats={currentQuery.data}
          isLoading={currentQuery.isLoading}
          onWordClick={handleWordClick}
          scope={scope}
        />
      </div>
    </div>
  );
}

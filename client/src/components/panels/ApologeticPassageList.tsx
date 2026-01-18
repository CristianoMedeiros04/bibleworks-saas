import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { trpc } from '@/lib/trpc';
import { BookOpen, Tag } from 'lucide-react';

interface ApologeticPassageListProps {
  selectedCategories: number[];
  onPassageSelect: (passageId: number) => void;
  selectedPassageId?: number;
}

export function ApologeticPassageList({
  selectedCategories,
  onPassageSelect,
  selectedPassageId,
}: ApologeticPassageListProps) {
  // Buscar passagens filtradas por categorias
  const { data: passages = [], isLoading } = trpc.apologetics.getPassagesByCategories.useQuery(
    { categoryIds: selectedCategories },
    { enabled: selectedCategories.length > 0 }
  );

  // Função para formatar a referência com trecho
  const formatReference = (passage: typeof passages[0]) => {
    const ref = `${passage.book_code} ${passage.chapter}:${passage.verse_start}`;
    if (passage.verse_end && passage.verse_end !== passage.verse_start) {
      return `${ref}-${passage.verse_end}`;
    }
    return ref;
  };

  return (
    <div className="flex flex-col h-full border border-border">
      {/* Header */}
      <div className="h-12 flex items-center justify-between px-3 bg-background border-b border-border">
        <h2 className="text-sm font-semibold">Passagens</h2>
        <span className="text-xs text-muted-foreground">
          {passages.length} resultado(s)
        </span>
      </div>

      {/* Lista de passagens */}
      <ScrollArea className="flex-1">
        {selectedCategories.length === 0 ? (
          <div className="flex items-center justify-center h-full text-center text-muted-foreground px-4">
            <div>
              <BookOpen className="w-12 h-12 mx-auto mb-3 text-muted-foreground/50" />
              <p className="text-sm">Selecione categorias para ver as passagens</p>
            </div>
          </div>
        ) : isLoading ? (
          <div className="p-4 text-center text-sm text-muted-foreground">
            Carregando passagens...
          </div>
        ) : passages.length === 0 ? (
          <div className="p-4 text-center text-sm text-muted-foreground">
            Nenhuma passagem encontrada para as categorias selecionadas
          </div>
        ) : (
          <div className="py-2">
            {passages.map((passage) => (
              <button
                key={passage.id}
                onClick={() => onPassageSelect(passage.id)}
                className={`w-full text-left px-3 py-2.5 hover:bg-accent transition-colors border-b border-border/50 ${
                  selectedPassageId === passage.id
                    ? 'bg-blue-50 dark:bg-blue-900/20 border-l-4 border-l-blue-500'
                    : ''
                }`}
              >
                <div className="flex items-start gap-2">
                  <BookOpen className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    {/* Referência com etiqueta */}
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-semibold text-foreground">
                        {formatReference(passage)}
                      </span>
                      {passage.tag && (
                        <Badge variant="secondary" className="text-[10px] px-1.5 py-0 h-4 bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300">
                          <Tag className="w-2.5 h-2.5 mr-1" />
                          {passage.tag}
                        </Badge>
                      )}
                    </div>
                    {/* Título */}
                    <div className="text-xs text-muted-foreground mt-1 line-clamp-2">
                      {passage.title}
                    </div>
                    {/* Indicador de trecho */}
                    {passage.verse_end && passage.verse_end !== passage.verse_start && (
                      <div className="text-[10px] text-blue-600 dark:text-blue-400 mt-1">
                        Trecho: {passage.verse_end - passage.verse_start + 1} versículos
                      </div>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </ScrollArea>

      {/* Footer */}
      <div className="h-8 flex items-center justify-between px-3 bg-muted border-t border-border">
        <span className="text-xs text-muted-foreground">
          {passages.length > 0
            ? `${passages.length} passagem(ns)`
            : 'Nenhuma passagem'}
        </span>
      </div>
    </div>
  );
}

import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { trpc } from '@/lib/trpc';
import { AlertCircle, Shield, Tag, BookOpen } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface ApologeticCommentaryWindowProps {
  selectedPassageId?: number;
}

export function ApologeticCommentaryWindow({ selectedPassageId }: ApologeticCommentaryWindowProps) {
  // Buscar comentário da passagem selecionada
  const { data: commentary, isLoading } = trpc.apologetics.getCommentaryByPassage.useQuery(
    { passageId: selectedPassageId! },
    { enabled: !!selectedPassageId }
  );

  // Função para formatar a referência com trecho
  const formatReference = () => {
    if (!commentary) return '';
    const ref = `${commentary.book_code} ${commentary.chapter}:${commentary.verse_start}`;
    if (commentary.verse_end && commentary.verse_end !== commentary.verse_start) {
      return `${ref}-${commentary.verse_end}`;
    }
    return ref;
  };

  // Verificar se é um trecho (múltiplos versículos)
  const isRange = commentary?.verse_end && commentary.verse_end !== commentary.verse_start;
  const verseCount = isRange ? (commentary!.verse_end! - commentary!.verse_start + 1) : 1;

  return (
    <div className="flex flex-col h-full bg-white dark:bg-gray-900">
      {/* Header */}
      <div className="h-12 flex items-center justify-between px-4 bg-background border-b border-border">
        <h2 className="text-sm font-semibold">Comentário Apologético</h2>
      </div>

      {/* Conteúdo */}
      <ScrollArea className="flex-1">
        {!selectedPassageId ? (
          <div className="flex items-center justify-center h-full text-center text-muted-foreground px-4">
            <div>
              <Shield className="w-12 h-12 mx-auto mb-3 text-muted-foreground/50" />
              <p className="text-sm">Selecione uma passagem para ver o comentário apologético</p>
            </div>
          </div>
        ) : isLoading ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center text-muted-foreground">
              <p className="text-sm">Carregando comentário...</p>
            </div>
          </div>
        ) : !commentary ? (
          <div className="flex items-center justify-center h-full text-center text-muted-foreground px-4">
            <div>
              <AlertCircle className="w-12 h-12 mx-auto mb-3 text-muted-foreground/50" />
              <p className="text-sm">Nenhum comentário disponível para esta passagem</p>
            </div>
          </div>
        ) : (
          <div className="p-6 space-y-6">
            {/* Cabeçalho com Referência e Etiqueta */}
            <div className="bg-gradient-to-r from-blue-50 to-amber-50 dark:from-blue-900/20 dark:to-amber-900/20 rounded-lg p-4 border border-blue-100 dark:border-blue-800">
              {/* Referência e Etiqueta */}
              <div className="flex items-center gap-3 flex-wrap mb-2">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <span className="text-lg font-bold text-blue-700 dark:text-blue-300">
                    {formatReference()}
                  </span>
                </div>
                {commentary.tag && (
                  <Badge className="bg-amber-500 hover:bg-amber-600 text-white text-xs px-2 py-0.5">
                    <Tag className="w-3 h-3 mr-1" />
                    {commentary.tag}
                  </Badge>
                )}
              </div>
              
              {/* Indicador de trecho */}
              {isRange && (
                <div className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                  Este comentário abrange um trecho de {verseCount} versículos
                </div>
              )}
            </div>

            {/* Título do comentário */}
            <div>
              <h3 className="text-xl font-bold text-foreground">
                {commentary.title}
              </h3>
            </div>

            {/* Seção: Problema */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-orange-500" />
                <h4 className="text-lg font-semibold text-foreground">Problema</h4>
              </div>
              <div className="pl-7 text-sm leading-relaxed text-foreground/90 prose prose-sm dark:prose-invert max-w-none">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{commentary.problem}</ReactMarkdown>
              </div>
            </div>

            {/* Divisor */}
            <div className="border-t border-border" />

            {/* Seção: Resposta Apologética */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-blue-500" />
                <h4 className="text-lg font-semibold text-foreground">Resposta Apologética</h4>
              </div>
              <div className="pl-7 text-sm leading-relaxed text-foreground/90 prose prose-sm dark:prose-invert max-w-none">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{commentary.apologetic_response}</ReactMarkdown>
              </div>
            </div>

            {/* Referências (se houver) */}
            {commentary.bible_references && (
              <>
                <div className="border-t border-border" />
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-muted-foreground">
                    Referências Bíblicas
                  </h4>
                  <div className="text-xs text-muted-foreground">
                    {commentary.bible_references}
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </ScrollArea>

      {/* Footer */}
      {commentary && (
        <div className="h-8 flex items-center justify-between px-4 bg-muted border-t border-border">
          <span className="text-xs text-muted-foreground">
            Atualizado em {new Date(commentary.updated_at).toLocaleDateString('pt-BR')}
          </span>
          {commentary.tag && (
            <span className="text-xs text-amber-600 dark:text-amber-400">
              Etiqueta: {commentary.tag}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

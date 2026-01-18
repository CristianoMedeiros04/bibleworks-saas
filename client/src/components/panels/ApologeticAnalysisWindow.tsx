import { useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AlertCircle, Shield, BookOpen, Tag } from "lucide-react";
import { useUIStore } from "@/stores/uiStore";
import { trpc } from "@/lib/trpc";
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export function ApologeticAnalysisWindow() {
  const { currentReference } = useUIStore();

  // Buscar comentários apologéticos para a referência atual
  const { data: commentary } = trpc.apologetics.getCommentary.useQuery(
    {
      bookCode: currentReference.bookAbbrev,
      chapterNumber: currentReference.chapter,
      verseNumber: currentReference.verse,
    },
    {
      enabled: !!currentReference.bookAbbrev,
    }
  );

  return (
    <div className="flex flex-col h-full bg-card overflow-hidden border border-border rounded">
      {/* Área de conteúdo */}
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        <div className="p-4 space-y-6">
          {!commentary && (
            <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
              <BookOpen className="h-12 w-12 mb-4 opacity-20" />
              <p className="text-sm">Nenhum comentário disponível</p>
              <p className="text-xs mt-1">Selecione uma passagem apologética</p>
            </div>
          )}

          {commentary && (
            <>
              {/* Seção: Problema/Questão */}
              {commentary.problem && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-amber-600 dark:text-amber-500">
                    <AlertCircle className="h-5 w-5" />
                    <h3 className="font-semibold text-base">Problema / Questão</h3>
                    {commentary.tag && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-medium rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300">
                        <Tag className="w-2.5 h-2.5" />
                        {commentary.tag}
                      </span>
                    )}
                  </div>
                  <div className="pl-7 text-sm leading-relaxed text-foreground/90 font-serif prose prose-sm dark:prose-invert max-w-none">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{commentary.problem}</ReactMarkdown>
                  </div>
                </div>
              )}

              {/* Seção: Resposta Apologética */}
              {commentary.response && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-blue-600 dark:text-blue-500">
                    <Shield className="h-5 w-5" />
                    <h3 className="font-semibold text-base">Resposta Apologética</h3>
                  </div>
                  <div className="pl-7 text-sm leading-relaxed text-foreground/90 font-serif prose prose-sm dark:prose-invert max-w-none">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{commentary.response}</ReactMarkdown>
                  </div>
                </div>
              )}

              {/* Passagens Relacionadas */}
              {commentary.related_passages && commentary.related_passages.length > 0 && (
                <div className="space-y-2">
                  <h3 className="font-semibold text-sm text-muted-foreground">Passagens Relacionadas</h3>
                  <div className="pl-4 space-y-1">
                    {commentary.related_passages.map((ref: string, idx: number) => (
                      <div key={idx} className="text-xs text-primary hover:underline cursor-pointer">
                        {ref}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Rodapé */}
      <div className="flex-shrink-0 flex items-center justify-between px-2 py-1 bg-background border-t border-border text-[10px] text-muted-foreground">
        <span>Comentários</span>
        <span>
          {currentReference.bookAbbrev
            ? `${currentReference.bookAbbrev} ${currentReference.chapter}:${currentReference.verse}`
            : "Nenhuma referência"}
        </span>
      </div>
    </div>
  );
}

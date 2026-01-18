import { trpc } from "@/lib/trpc";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { BookOpen, User } from "lucide-react";
import { useUIStore } from "@/stores/uiStore";

export function CommentaryTab() {
  const { currentReference } = useUIStore();
  
  const { data: commentaries, isLoading } = trpc.commentaries.getByReference.useQuery(
    {
      bookCode: currentReference.bookAbbrev,
      chapter: currentReference.chapter,
      verse: currentReference.verse,
    },
    { enabled: !!currentReference.bookAbbrev }
  );

  if (!currentReference.bookAbbrev) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground">
        <div className="text-center space-y-2">
          <BookOpen className="w-12 h-12 mx-auto opacity-20" />
          <p>Navegue para um versículo para ver os comentários</p>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="space-y-4 p-4">
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-32 w-full" />
      </div>
    );
  }

  if (!commentaries || commentaries.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground">
        <div className="text-center space-y-2">
          <BookOpen className="w-12 h-12 mx-auto opacity-20" />
          <p>Nenhum comentário disponível para este versículo</p>
        </div>
      </div>
    );
  }

  return (
    <ScrollArea className="h-full">
      <div className="space-y-4 p-4">
        {commentaries.map((commentary) => (
          <Card key={commentary.entry_id} className="border-l-4 border-l-primary">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    {commentary.commentary_name}
                  </CardTitle>
                  {commentary.author && (
                    <CardDescription className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      {commentary.author}
                    </CardDescription>
                  )}
                </div>
                <div className="text-xs text-muted-foreground font-mono bg-muted px-2 py-1 rounded">
                  {commentary.book_code} {commentary.chapter}:{commentary.verse}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div 
                className="prose prose-sm dark:prose-invert max-w-none text-sm leading-relaxed"
                dangerouslySetInnerHTML={{ 
                  __html: commentary.content
                    .split('\n\n')
                    .map(p => `<p>${p.replace(/\n/g, '<br>')}</p>`)
                    .join('') 
                }}
              />
            </CardContent>
          </Card>
        ))}
      </div>
    </ScrollArea>
  );
}

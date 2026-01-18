import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { useUIStore } from "@/stores/uiStore";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { ReferenceTreeView } from "./ReferenceTreeView";

interface CrossReference {
  id: number;
  fromBook: string;
  fromChapter: number;
  fromVerseStart: number;
  fromVerseEnd: number;
  toBook: string;
  toChapter: number;
  toVerseStart: number;
  toVerseEnd: number;
  votes: number;
}

export function ReferencesTab() {
  const { currentReference, setCurrentReference } = useUIStore();
  const currentBook = currentReference.book;
  const currentChapter = currentReference.chapter;
  const currentVerse = currentReference.verse;
  const [selectedTab, setSelectedTab] = useState<"outgoing" | "incoming" | "all">("all");
  
  // Buscar referências bidirecionais
  const { data: refsData, isLoading, error } = trpc.crossReferences.getBidirectional.useQuery(
    {
      book: currentBook || "",
      chapter: currentChapter || 1,
      verse: currentVerse || 1,
    },
    {
      enabled: !!currentBook && !!currentChapter && !!currentVerse,
    }
  );

  const handleNavigateToVerse = (book: string, chapter: number, verse: number) => {
    setCurrentReference({
      book: book,
      chapter: chapter,
      verse: verse,
      bookAbbrev: book.substring(0, 3),
    });
    toast.success(`Navegado para ${book} ${chapter}:${verse}`);
  };

  const outgoingRefs = refsData?.outgoing || [];
  const incomingRefs = refsData?.incoming || [];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-full text-destructive">
        Erro ao carregar referências: {error.message}
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header com abas */}
      <Tabs value={selectedTab} onValueChange={(v) => setSelectedTab(v as any)} className="flex-1 flex flex-col">
        <TabsList className="w-full justify-start rounded-none border-b">
          <TabsTrigger value="all">
            Todas ({outgoingRefs.length + incomingRefs.length})
          </TabsTrigger>
          <TabsTrigger value="outgoing">
            Saindo ({outgoingRefs.length})
          </TabsTrigger>
          <TabsTrigger value="incoming">
            Entrando ({incomingRefs.length})
          </TabsTrigger>
        </TabsList>

        {/* Visualização em árvore */}
        <TabsContent value="all" className="flex-1 mt-0">
          <ReferenceTreeView
            currentBook={currentBook}
            currentChapter={currentChapter}
            currentVerse={currentVerse}
            outgoingRefs={outgoingRefs}
            incomingRefs={incomingRefs}
            mode="all"
            onNavigate={handleNavigateToVerse}
          />
        </TabsContent>

        <TabsContent value="outgoing" className="flex-1 mt-0">
          <ReferenceTreeView
            currentBook={currentBook}
            currentChapter={currentChapter}
            currentVerse={currentVerse}
            outgoingRefs={outgoingRefs}
            incomingRefs={incomingRefs}
            mode="outgoing"
            onNavigate={handleNavigateToVerse}
          />
        </TabsContent>

        <TabsContent value="incoming" className="flex-1 mt-0">
          <ReferenceTreeView
            currentBook={currentBook}
            currentChapter={currentChapter}
            currentVerse={currentVerse}
            outgoingRefs={outgoingRefs}
            incomingRefs={incomingRefs}
            mode="incoming"
            onNavigate={handleNavigateToVerse}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}

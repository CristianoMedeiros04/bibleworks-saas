import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ChevronRight, Search, Loader2, ArrowLeft } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { trpc } from "@/lib/trpc";

interface ReferenceSelectorProps {
  selectedBookCode: string;
  selectedChapter: number;
  selectedVerse: number;
  onReferenceChange: (bookCode: string, chapter: number, verse: number) => void;
  className?: string;
  triggerClassName?: string;
}

type Step = 'book' | 'chapter' | 'verse';

export function ReferenceSelector({
  selectedBookCode,
  selectedChapter,
  selectedVerse,
  onReferenceChange,
  className,
  triggerClassName,
}: ReferenceSelectorProps) {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentStep, setCurrentStep] = useState<Step>('book');
  const [tempBookCode, setTempBookCode] = useState(selectedBookCode);
  const [tempChapter, setTempChapter] = useState(selectedChapter);

  // Buscar livros do banco de dados
  const { data: booksData, isLoading: isLoadingBooks } = trpc.bible.getBooks.useQuery();

  // Buscar capítulos do livro temporário selecionado
  const selectedBook = booksData?.find(b => b.book_code === tempBookCode);
  const { data: chaptersData, isLoading: isLoadingChapters } = trpc.bible.getChapters.useQuery(
    { bookId: selectedBook?.book_id ?? 0 },
    { enabled: !!selectedBook?.book_id && currentStep === 'chapter' }
  );

  // Buscar versículos do capítulo temporário selecionado
  const { data: versesData, isLoading: isLoadingVerses } = trpc.bible.getChapterText.useQuery(
    {
      versionCode: 'ARA', // Usar qualquer versão para contar versículos
      bookCode: tempBookCode,
      chapterNumber: tempChapter,
    },
    { enabled: currentStep === 'verse' }
  );

  // Filtrar livros por busca
  const filteredBooks = useMemo(() => {
    if (!booksData || !searchQuery.trim()) return booksData || [];
    const query = searchQuery.toLowerCase();
    return booksData.filter(book =>
      book.book_name.toLowerCase().includes(query) ||
      book.book_code.toLowerCase().includes(query)
    );
  }, [searchQuery, booksData]);

  // Obter abreviação do livro (primeiras 2 letras)
  const getBookAbbrev = (bookCode: string) => {
    const book = booksData?.find(b => b.book_code === bookCode);
    if (!book) return bookCode;
    // Usar book_code se tiver 2-3 caracteres, senão pegar primeiras 2 letras do nome
    if (book.book_code.length <= 3) return book.book_code;
    return book.book_name.substring(0, 2);
  };

  // Valor exibido quando fechado: "Gn 1:1"
  const displayValue = `${getBookAbbrev(selectedBookCode)} ${selectedChapter}:${selectedVerse}`;

  const handleBookSelect = (bookCode: string) => {
    setTempBookCode(bookCode);
    setTempChapter(1);
    setSearchQuery("");
    setCurrentStep('chapter');
  };

  const handleChapterSelect = (chapter: number) => {
    setTempChapter(chapter);
    setCurrentStep('verse');
  };

  const handleVerseSelect = (verse: number) => {
    onReferenceChange(tempBookCode, tempChapter, verse);
    setOpen(false);
    setCurrentStep('book'); // Reset para próxima abertura
  };

  const handleBack = () => {
    if (currentStep === 'chapter') {
      setCurrentStep('book');
    } else if (currentStep === 'verse') {
      setCurrentStep('chapter');
    }
  };

  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen);
    if (newOpen) {
      // Reset ao abrir
      setCurrentStep('book');
      setTempBookCode(selectedBookCode);
      setTempChapter(selectedChapter);
      setSearchQuery("");
    }
  };

  const isLoading = isLoadingBooks || isLoadingChapters || isLoadingVerses;

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            "justify-between bg-secondary text-foreground border-border hover:bg-accent",
            triggerClassName
          )}
        >
          <span className="truncate font-mono">{displayValue}</span>
          <ChevronRight className="ml-2 h-4 w-4 shrink-0 opacity-50 rotate-90" />
        </Button>
      </PopoverTrigger>
      <PopoverContent 
        className={cn("w-[400px] p-0 bg-popover border-border", className)}
        align="start"
      >
        {/* Header com título e botão voltar */}
        <div className="flex items-center justify-between p-3 border-b border-border bg-muted/30">
          {currentStep !== 'book' && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleBack}
              className="h-7 px-2"
            >
              <ArrowLeft className="h-4 w-4 mr-1" />
              Voltar
            </Button>
          )}
          <span className="text-sm font-medium text-foreground ml-auto">
            {currentStep === 'book' && 'Selecione o Livro'}
            {currentStep === 'chapter' && `${selectedBook?.book_name || tempBookCode} - Capítulo`}
            {currentStep === 'verse' && `${selectedBook?.book_name || tempBookCode} ${tempChapter} - Versículo`}
          </span>
        </div>

        {/* Campo de busca (apenas para livros) */}
        {currentStep === 'book' && (
          <div className="p-2 border-b border-border">
            <div className="relative">
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar livro..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 bg-secondary border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>
        )}

        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            <span className="ml-2 text-muted-foreground">Carregando...</span>
          </div>
        ) : (
          <ScrollArea className="h-[300px]">
            <div className="p-2">
              {/* Etapa 1: Selecionar Livro */}
              {currentStep === 'book' && (
                <>
                  {filteredBooks.length === 0 ? (
                    <div className="text-muted-foreground text-center py-4">
                      Nenhum livro encontrado
                    </div>
                  ) : (
                    filteredBooks.map((book) => (
                      <button
                        key={book.book_code}
                        onClick={() => handleBookSelect(book.book_code)}
                        className="w-full flex items-center justify-between px-3 py-2 text-left text-foreground hover:bg-accent rounded"
                      >
                        <span className="font-medium">{book.book_name}</span>
                        <span className="text-xs text-muted-foreground">{book.chapter_count} cap.</span>
                      </button>
                    ))
                  )}
                </>
              )}

              {/* Etapa 2: Selecionar Capítulo */}
              {currentStep === 'chapter' && (
                <div className="grid grid-cols-5 gap-2">
                  {Array.from({ length: selectedBook?.chapter_count || 50 }, (_, i) => i + 1).map((chapter) => (
                    <button
                      key={chapter}
                      onClick={() => handleChapterSelect(chapter)}
                      className={cn(
                        "h-10 rounded border border-border hover:bg-accent hover:border-primary transition-colors",
                        chapter === tempChapter ? "bg-primary text-primary-foreground" : "bg-background text-foreground"
                      )}
                    >
                      {chapter}
                    </button>
                  ))}
                </div>
              )}

              {/* Etapa 3: Selecionar Versículo */}
              {currentStep === 'verse' && (
                <div className="grid grid-cols-5 gap-2">
                  {Array.from({ length: versesData?.verses?.length || 31 }, (_, i) => i + 1).map((verse) => (
                    <button
                      key={verse}
                      onClick={() => handleVerseSelect(verse)}
                      className={cn(
                        "h-10 rounded border border-border hover:bg-accent hover:border-primary transition-colors",
                        verse === selectedVerse && tempChapter === selectedChapter && tempBookCode === selectedBookCode
                          ? "bg-primary text-primary-foreground"
                          : "bg-background text-foreground"
                      )}
                    >
                      {verse}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </ScrollArea>
        )}
      </PopoverContent>
    </Popover>
  );
}

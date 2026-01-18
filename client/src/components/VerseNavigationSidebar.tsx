import { useState, useEffect, useMemo } from "react";
import { X, ChevronRight, Search } from "lucide-react";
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
import { trpc } from "@/lib/trpc";
import { useUIStore } from "@/stores/uiStore";
import { toast } from "sonner";

interface VerseNavigationSidebarProps {
  open: boolean;
  onClose: () => void;
}

// Mapeamento de abreviações em português
// Chaves correspondem aos book_code do banco: Gen, Exo, Lev, etc.
export const BOOK_ABBREV_PT: Record<string, string> = {
  // Antigo Testamento
  "Gen": "Gn", "Exo": "Êx", "Lev": "Lv", "Num": "Nm", "Deu": "Dt",
  "Jos": "Js", "Jdg": "Jz", "Rut": "Rt", "1Sa": "1Sm", "2Sa": "2Sm",
  "1Ki": "1Rs", "2Ki": "2Rs", "1Ch": "1Cr", "2Ch": "2Cr",
  "Ezr": "Ed", "Neh": "Ne", "Est": "Et", "Job": "Jó", "Psa": "Sl",
  "Pro": "Pv", "Ecc": "Ec", "Son": "Ct", "Isa": "Is", "Jer": "Jr",
  "Lam": "Lm", "Eze": "Ez", "Dan": "Dn", "Hos": "Os", "Joe": "Jl",
  "Amo": "Am", "Oba": "Ob", "Jon": "Jn", "Mic": "Mq", "Nah": "Na",
  "Hab": "Hc", "Zep": "Sf", "Hag": "Ag", "Zac": "Zc", "Mal": "Ml",
  // Novo Testamento
  "Mat": "Mt", "Mar": "Mc", "Luk": "Lc", "Joh": "Jo", "Act": "At",
  "Rom": "Rm", "1Co": "1Co", "2Co": "2Co", "Gal": "Gl", "Eph": "Ef",
  "Phi": "Fp", "Col": "Cl", "1Th": "1Ts", "2Th": "2Ts", "1Ti": "1Tm",
  "2Ti": "2Tm", "Tit": "Tt", "Phm": "Fm", "Heb": "Hb", "Jam": "Tg",
  "1Pe": "1Pe", "2Pe": "2Pe", "1Jo": "1Jo", "2Jo": "2Jo", "3Jo": "3Jo",
  "Jud": "Jd", "Rev": "Ap"
};

// Cores por categoria de livros (baseado na imagem de referência)
// Chaves correspondem aos book_code do banco: Gen, Exo, Mat, etc.
const BOOK_COLORS: Record<string, string> = {
  // Pentateuco (laranja/marrom) - suavizado
  "Gen": "text-orange-500",
  "Exo": "text-orange-500",
  "Lev": "text-orange-500",
  "Num": "text-orange-500",
  "Deu": "text-orange-500",
  
  // Históricos (amarelo/dourado) - suavizado
  "Jos": "text-yellow-600",
  "Jdg": "text-yellow-600",
  "Rut": "text-yellow-600",
  "1Sa": "text-yellow-600",
  "2Sa": "text-yellow-600",
  "1Ki": "text-yellow-600",
  "2Ki": "text-yellow-600",
  "1Ch": "text-yellow-600",
  "2Ch": "text-yellow-600",
  
  // Poéticos (verde) - suavizado
  "Ezr": "text-green-500",
  "Neh": "text-green-500",
  "Est": "text-green-500",
  "Job": "text-green-600",
  "Psa": "text-green-500",
  "Pro": "text-green-600",
  "Ecc": "text-green-500",
  
  // Profetas (azul/ciano/roxo) - suavizado
  "Son": "text-cyan-500",
  "Isa": "text-blue-500",
  "Jer": "text-blue-500",
  "Lam": "text-blue-400",
  "Eze": "text-blue-500",
  "Dan": "text-blue-600",
  "Hos": "text-purple-500",
  "Joe": "text-purple-500",
  "Amo": "text-purple-500",
  "Oba": "text-purple-500",
  "Jon": "text-purple-500",
  "Mic": "text-purple-500",
  "Nah": "text-purple-500",
  "Hab": "text-purple-500",
  "Zep": "text-purple-500",
  "Hag": "text-purple-500",
  "Zac": "text-purple-500",
  "Mal": "text-purple-500",
  
  // Evangelhos (vermelho/marrom) - suavizado
  "Mat": "text-red-500",
  "Mar": "text-red-500",
  "Luk": "text-red-500",
  "Joh": "text-red-500",
  
  // Atos e Epístolas Paulinas (laranja/verde) - suavizado
  "Act": "text-orange-500",
  "Rom": "text-green-600",
  "1Co": "text-green-500",
  "2Co": "text-green-600",
  "Gal": "text-green-500",
  "Eph": "text-green-600",
  "Phi": "text-green-500",
  "Col": "text-cyan-500",
  "1Th": "text-cyan-600",
  "2Th": "text-cyan-500",
  "1Ti": "text-green-600",
  "2Ti": "text-green-500",
  "Tit": "text-green-600",
  "Phm": "text-green-500",
  
  // Epístolas Gerais (azul) - suavizado
  "Heb": "text-blue-500",
  "Jam": "text-blue-600",
  "1Pe": "text-blue-500",
  "2Pe": "text-blue-600",
  "1Jo": "text-blue-500",
  "2Jo": "text-blue-600",
  "3Jo": "text-blue-500",
  "Jud": "text-blue-600",
  
  // Apocalipse (roxo) - suavizado
  "Rev": "text-purple-600",
};

export function VerseNavigationSidebar({ open, onClose }: VerseNavigationSidebarProps) {
  const { setCurrentReference, currentReference } = useUIStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBook, setSelectedBook] = useState<string | null>(currentReference.bookAbbrev || null);
  const [selectedChapter, setSelectedChapter] = useState<number>(currentReference.chapter || 1);
  const [selectedVerse, setSelectedVerse] = useState<number>(currentReference.verse || 1);

  // Buscar lista de livros
  const { data: booksData } = trpc.bible.getBooks.useQuery();
  const books = booksData || [];

  // Filtrar apenas livros canônicos (AT + NT)
  const canonicalBooks = useMemo(
    () =>
      books
        .filter((b) => (b.testament_id === 1 || b.testament_id === 2) && b.book_order >= 1 && b.book_order <= 66)
        .sort((a, b) => a.book_order - b.book_order),
    [books]
  );

  // Separar por testamento
  const oldTestamentBooks = useMemo(
    () => canonicalBooks.filter((b) => b.book_order >= 1 && b.book_order <= 39),
    [canonicalBooks]
  );

  const newTestamentBooks = useMemo(
    () => canonicalBooks.filter((b) => b.book_order >= 40 && b.book_order <= 66),
    [canonicalBooks]
  );

  // Buscar capítulos do livro selecionado
  const { data: chaptersData } = trpc.bible.getChapters.useQuery(
    { bookCode: selectedBook! },
    { enabled: !!selectedBook }
  );
  const chapters = chaptersData || [];

  // Buscar versículos do capítulo selecionado
  const { data: versesData } = trpc.bible.getVerses.useQuery(
    { bookCode: selectedBook!, chapterNumber: selectedChapter },
    { enabled: !!selectedBook && !!selectedChapter }
  );
  const verses = versesData || [];

  // Atualizar estado quando currentReference mudar
  useEffect(() => {
    if (currentReference.bookAbbrev) {
      setSelectedBook(currentReference.bookAbbrev);
      setSelectedChapter(currentReference.chapter || 1);
      setSelectedVerse(currentReference.verse || 1);
    }
  }, [currentReference]);

  // Selecionar livro
  const handleBookSelect = (bookCode: string) => {
    setSelectedBook(bookCode);
    setSelectedChapter(1);
    setSelectedVerse(1);
    
    // Navegar imediatamente
    const book = books.find((b) => b.book_code === bookCode);
    if (book) {
      setCurrentReference({
        book: book.book_name,
        chapter: 1,
        verse: 1,
        bookAbbrev: bookCode,
      });
    }
  };

  // Mudar capítulo rapidamente
  const handleChapterChange = (chapter: number) => {
    setSelectedChapter(chapter);
    setSelectedVerse(1);
    
    const book = books.find((b) => b.book_code === selectedBook);
    if (book) {
      setCurrentReference({
        book: book.book_name,
        chapter,
        verse: 1,
        bookAbbrev: selectedBook!,
      });
    }
  };

  // Mudar versículo rapidamente
  const handleVerseChange = (verse: number) => {
    setSelectedVerse(verse);
    
    const book = books.find((b) => b.book_code === selectedBook);
    if (book) {
      setCurrentReference({
        book: book.book_name,
        chapter: selectedChapter,
        verse,
        bookAbbrev: selectedBook!,
      });
    }
  };

  if (!open) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/20 z-40"
        onClick={onClose}
      />

      {/* Sidebar */}
      <div className="fixed right-0 top-0 bottom-0 w-[450px] bg-background border-l border-border shadow-2xl z-50 flex flex-col">
        {/* Header azul - Primeira faixa (mais larga) */}
        <div className="flex-shrink-0 flex items-center justify-between px-4 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white">
          <h2 className="text-2xl font-bold">
            {selectedBook ? books.find(b => b.book_code === selectedBook)?.book_name : "Selecione um livro"}
          </h2>
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0 text-white hover:bg-white/20"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Linha horizontal divisória fina entre nome do livro e controles */}
        <div className="h-[1px] bg-white/50" />
        
        {/* Controles rápidos no topo - Segunda faixa (mais fina) */}
        <div className="flex-shrink-0 flex items-center px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white">
          {/* CAPÍTULO */}
          <div className="flex items-center gap-2 flex-1">
            <span className="text-xs font-medium text-white uppercase tracking-wide">Capítulo:</span>
            <Select
              value={selectedChapter.toString()}
              onValueChange={(val) => handleChapterChange(parseInt(val))}
              disabled={!selectedBook}
            >
              <SelectTrigger className="h-7 flex-1 border-0 bg-transparent text-white hover:bg-white/10 focus:ring-0 focus:ring-offset-0 px-2 rounded [&>svg]:hidden">
                <SelectValue>{selectedChapter}</SelectValue>
              </SelectTrigger>
              <SelectContent className="max-h-[300px]">
                {chapters.length > 0 ? (
                  chapters.map((ch) => (
                    <SelectItem key={ch.chapter_number} value={ch.chapter_number.toString()}>
                      {ch.chapter_number}
                    </SelectItem>
                  ))
                ) : (
                  <div className="px-2 py-1 text-sm text-muted-foreground">Carregando...</div>
                )}
              </SelectContent>
            </Select>
            <ChevronRight className="h-4 w-4 text-white" />
          </div>
          
          {/* Divisor vertical */}
          <div className="h-6 w-px bg-white/30 mx-2" />
          
          {/* VERSÍCULO */}
          <div className="flex items-center gap-2 flex-1">
            <span className="text-xs font-medium text-white uppercase tracking-wide">Versículo:</span>
            <Select
              value={selectedVerse.toString()}
              onValueChange={(val) => handleVerseChange(parseInt(val))}
              disabled={!selectedBook || !selectedChapter}
            >
              <SelectTrigger className="h-7 flex-1 border-0 bg-transparent text-white hover:bg-white/10 focus:ring-0 focus:ring-offset-0 px-2 rounded [&>svg]:hidden">
                <SelectValue>{selectedVerse}</SelectValue>
              </SelectTrigger>
              <SelectContent className="max-h-[300px]">
                {verses.length > 0 ? (
                  verses.map((v) => (
                    <SelectItem key={v.verse_number} value={v.verse_number.toString()}>
                      {v.verse_number}
                    </SelectItem>
                  ))
                ) : (
                  <div className="px-2 py-1 text-sm text-muted-foreground">Carregando...</div>
                )}
              </SelectContent>
            </Select>
            <ChevronRight className="h-4 w-4 text-white" />
          </div>
        </div>

        {/* Campo de busca */}
        <div className="flex-shrink-0 px-4 py-3 border-b border-border">
          <div className="relative">
            <Input
              placeholder="Inserir Versículo da Bíblia"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pr-10"
            />
            <Button
              variant="ghost"
              size="sm"
              className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 p-0"
            >
              <Search className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Grade de livros */}
        <ScrollArea className="flex-1 overflow-y-auto">
          <div className="p-4 space-y-6 pb-8">
            {/* Antigo Testamento */}
            <div>
              <h3 className="text-sm font-semibold mb-3 text-foreground">Antigo Testamento</h3>
              <div className="grid grid-cols-7 gap-2">
                {oldTestamentBooks.map((book) => (
                  <button
                    key={book.book_code}
                    onClick={() => handleBookSelect(book.book_code)}
                    className={`
                      text-sm font-medium py-2 px-1 rounded transition-all
                      ${selectedBook === book.book_code 
                        ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-md' 
                        : 'text-foreground hover:bg-accent'
                      }
                    `}
                  >
                    {BOOK_ABBREV_PT[book.book_code] || book.book_code}
                  </button>
                ))}
              </div>
            </div>

            {/* Novo Testamento */}
            <div>
              <h3 className="text-sm font-semibold mb-3 text-foreground">Novo Testamento</h3>
              <div className="grid grid-cols-7 gap-2">
                {newTestamentBooks.map((book) => (
                  <button
                    key={book.book_code}
                    onClick={() => handleBookSelect(book.book_code)}
                    className={`
                      text-sm font-medium py-2 px-1 rounded transition-all
                      ${selectedBook === book.book_code 
                        ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-md' 
                        : 'text-foreground hover:bg-accent'
                      }
                    `}
                  >
                    {BOOK_ABBREV_PT[book.book_code] || book.book_code}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </ScrollArea>
      </div>
    </>
  );
}

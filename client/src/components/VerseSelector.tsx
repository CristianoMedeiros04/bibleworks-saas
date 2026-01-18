import { useState, useEffect, useMemo } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
import { Search, ChevronRight } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useUIStore } from "@/stores/uiStore";
import { toast } from "sonner";

interface VerseSelectorProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

// Mapeamento de abreviações para nomes completos
const BOOK_ABBREVIATIONS: Record<string, string> = {
  // Antigo Testamento
  "GN": "Gênesis", "EX": "Êxodo", "LV": "Levítico", "NM": "Números", "DT": "Deuteronômio",
  "JS": "Josué", "JZ": "Juízes", "RT": "Rute", "1SM": "1 Samuel", "2SM": "2 Samuel",
  "1RS": "1 Reis", "2RS": "2 Reis", "1CR": "1 Crônicas", "2CR": "2 Crônicas",
  "ES": "Esdras", "NE": "Neemias", "ET": "Ester", "JO": "Jó", "SL": "Salmos",
  "PV": "Provérbios", "EC": "Eclesiastes", "CT": "Cânticos", "IS": "Isaías",
  "JR": "Jeremias", "LM": "Lamentações", "EZ": "Ezequiel", "DN": "Daniel",
  "OS": "Oséias", "JL": "Joel", "AM": "Amós", "OB": "Obadias", "JN": "Jonas",
  "MQ": "Miquéias", "NA": "Naum", "HC": "Habacuque", "SF": "Sofonias",
  "AG": "Ageu", "ZC": "Zacarias", "ML": "Malaquias",
  // Novo Testamento
  "MT": "Mateus", "MC": "Marcos", "LC": "Lucas", "JO": "João", "AT": "Atos",
  "RM": "Romanos", "1CO": "1 Coríntios", "2CO": "2 Coríntios", "GL": "Gálatas",
  "EF": "Efésios", "FP": "Filipenses", "CL": "Colossenses", "1TS": "1 Tessalonicenses",
  "2TS": "2 Tessalonicenses", "1TM": "1 Timóteo", "2TM": "2 Timóteo", "TT": "Tito",
  "FM": "Filemom", "HB": "Hebreus", "TG": "Tiago", "1PE": "1 Pedro", "2PE": "2 Pedro",
  "1JO": "1 João", "2JO": "2 João", "3JO": "3 João", "JD": "Judas", "AP": "Apocalipse",
};

export function VerseSelector({ open, onOpenChange }: VerseSelectorProps) {
  const { setCurrentReference } = useUIStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBook, setSelectedBook] = useState<string | null>(null);
  const [selectedChapter, setSelectedChapter] = useState<number | null>(null);
  const [selectedVerse, setSelectedVerse] = useState<number | null>(null);

  // Buscar lista de livros
  const { data: booksData } = trpc.bible.getBooks.useQuery();
  const books = booksData || [];

  // Filtrar apenas livros canônicos (testament_id === 2, book_order 1-66)
  const canonicalBooks = useMemo(
    () =>
      books
        .filter((b) => b.testament_id === 2 && b.book_order >= 1 && b.book_order <= 66)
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
    { bookCode: selectedBook!, chapterNumber: selectedChapter! },
    { enabled: !!selectedBook && !!selectedChapter }
  );
  const verses = versesData || [];

  // Selecionar livro
  const handleBookSelect = (bookCode: string) => {
    setSelectedBook(bookCode);
    setSelectedChapter(null);
    setSelectedVerse(null);
  };

  // Navegar para versículo
  const handleNavigate = () => {
    if (!selectedBook || !selectedChapter) {
      toast.warning("Selecione um livro e capítulo");
      return;
    }

    const book = books.find((b) => b.book_code === selectedBook);
    if (!book) return;

    setCurrentReference({
      book: book.book_name,
      chapter: selectedChapter,
      verse: selectedVerse || 1,
      bookAbbrev: selectedBook,
    });

    toast.success(`Navegando para ${book.book_name} ${selectedChapter}:${selectedVerse || 1}`);
    onOpenChange(false);
  };

  // Parse de referência digitada (ex: "João 3:16", "Gn 1:1", "Salmos 23")
  const handleSearchSubmit = () => {
    if (!searchQuery.trim()) return;

    // Implementar parser de referências aqui
    // Por enquanto, apenas mostra mensagem
    toast.info("Parser de referências será implementado");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[80vh] p-0">
        <DialogHeader className="px-6 py-4 border-b bg-green-600 text-white">
          <DialogTitle className="text-lg font-semibold">Seletor de Versículos</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-4 p-6">
          {/* Campo de busca */}
          <div className="flex gap-2">
            <Input
              placeholder="Inserir Versículo da Bíblia (ex: João 3:16, Gn 1:1)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearchSubmit()}
              className="flex-1"
            />
            <Button onClick={handleSearchSubmit} className="bg-blue-500 hover:bg-blue-600">
              <Search className="h-4 w-4" />
            </Button>
          </div>

          {/* Navegação por Livro → Capítulo → Versículo */}
          <div className="flex items-center gap-2 text-sm">
            <span className="font-medium">LIVRO:</span>
            <span className="text-blue-500">{selectedBook || "—"}</span>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium">CAPÍTULO:</span>
            <Select
              value={selectedChapter?.toString() || ""}
              onValueChange={(val) => {
                setSelectedChapter(parseInt(val));
                setSelectedVerse(null);
              }}
              disabled={!selectedBook}
            >
              <SelectTrigger className="w-24">
                <SelectValue placeholder="—" />
              </SelectTrigger>
              <SelectContent>
                {chapters.map((ch) => (
                  <SelectItem key={ch.chapter_number} value={ch.chapter_number.toString()}>
                    {ch.chapter_number}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium">VERSÍCULO:</span>
            <Select
              value={selectedVerse?.toString() || ""}
              onValueChange={(val) => setSelectedVerse(parseInt(val))}
              disabled={!selectedChapter}
            >
              <SelectTrigger className="w-24">
                <SelectValue placeholder="—" />
              </SelectTrigger>
              <SelectContent>
                {verses.map((v) => (
                  <SelectItem key={v.verse_number} value={v.verse_number.toString()}>
                    {v.verse_number}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Grade de livros */}
          <ScrollArea className="h-[400px]">
            <div className="space-y-6">
              {/* Antigo Testamento */}
              <div>
                <h3 className="text-sm font-semibold mb-2 text-green-700">Antigo Testamento</h3>
                <div className="grid grid-cols-6 gap-2">
                  {oldTestamentBooks.map((book) => (
                    <Button
                      key={book.book_code}
                      variant={selectedBook === book.book_code ? "default" : "outline"}
                      size="sm"
                      className={`text-xs h-8 ${
                        selectedBook === book.book_code
                          ? "bg-blue-500 hover:bg-blue-600 text-white"
                          : "hover:bg-green-50"
                      }`}
                      onClick={() => handleBookSelect(book.book_code)}
                    >
                      {book.book_code}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Novo Testamento */}
              <div>
                <h3 className="text-sm font-semibold mb-2 text-blue-700">Novo Testamento</h3>
                <div className="grid grid-cols-6 gap-2">
                  {newTestamentBooks.map((book) => (
                    <Button
                      key={book.book_code}
                      variant={selectedBook === book.book_code ? "default" : "outline"}
                      size="sm"
                      className={`text-xs h-8 ${
                        selectedBook === book.book_code
                          ? "bg-blue-500 hover:bg-blue-600 text-white"
                          : "hover:bg-blue-50"
                      }`}
                      onClick={() => handleBookSelect(book.book_code)}
                    >
                      {book.book_code}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </ScrollArea>

          {/* Botão de navegação */}
          <div className="flex justify-end gap-2 pt-4 border-t">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button
              onClick={handleNavigate}
              disabled={!selectedBook || !selectedChapter}
              className="bg-blue-500 hover:bg-blue-600"
            >
              Ir para Versículo
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

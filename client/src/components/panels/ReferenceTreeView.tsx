import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { List, Network } from "lucide-react";

interface CrossReference {
  id: number;
  fromBook: string;
  fromChapter: number;
  fromVerse: number;
  toBook: string;
  toChapter: number;
  toVerseStart: number;
  toVerseEnd: number;
  votes: number;
}

interface ReferenceTreeViewProps {
  currentBook: string;
  currentChapter: number;
  currentVerse: number;
  outgoingRefs: CrossReference[];
  incomingRefs: CrossReference[];
  mode: "outgoing" | "incoming" | "all";
  onNavigate: (book: string, chapter: number, verse: number) => void;
}

// Mapeamento completo de nomes de livros em inglês para português
const bookNameMap: Record<string, string> = {
  "Genesis": "Gênesis", "Exodus": "Êxodo", "Leviticus": "Levítico", "Numbers": "Números",
  "Deuteronomy": "Deuteronômio", "Joshua": "Josué", "Judges": "Juízes", "Ruth": "Rute",
  "1 Samuel": "1 Samuel", "2 Samuel": "2 Samuel", "1 Kings": "1 Reis", "2 Kings": "2 Reis",
  "1 Chronicles": "1 Crônicas", "2 Chronicles": "2 Crônicas", "Ezra": "Esdras", "Nehemiah": "Neemias",
  "Esther": "Ester", "Job": "Jó", "Psalms": "Salmos", "Proverbs": "Provérbios",
  "Ecclesiastes": "Eclesiastes", "Song of Solomon": "Cantares", "Isaiah": "Isaías",
  "Jeremiah": "Jeremias", "Lamentations": "Lamentações", "Ezekiel": "Ezequiel", "Daniel": "Daniel",
  "Hosea": "Oséias", "Joel": "Joel", "Amos": "Amós", "Obadiah": "Obadias", "Jonah": "Jonas",
  "Micah": "Miquéias", "Nahum": "Naum", "Habakkuk": "Habacuque", "Zephaniah": "Sofonias",
  "Haggai": "Ageu", "Zechariah": "Zacarias", "Malachi": "Malaquias", "Matthew": "Mateus",
  "Mark": "Marcos", "Luke": "Lucas", "John": "João", "Acts": "Atos", "Romans": "Romanos",
  "1 Corinthians": "1 Coríntios", "2 Corinthians": "2 Coríntios", "Galatians": "Gálatas",
  "Ephesians": "Efésios", "Philippians": "Filipenses", "Colossenses": "Colossenses",
  "1 Thessalonians": "1 Tessalonicenses", "2 Thessalonians": "2 Tessalonicenses",
  "1 Timothy": "1 Timóteo", "2 Timothy": "2 Timóteo", "Titus": "Tito", "Philemon": "Filemom",
  "Hebrews": "Hebreus", "James": "Tiago", "1 Peter": "1 Pedro", "2 Peter": "2 Pedro",
  "1 John": "1 João", "2 John": "2 João", "3 John": "3 João", "Jude": "Judas", "Revelation": "Apocalipse",
};

// Função para abreviar nomes de livros
const abbreviateBook = (book: string): string => {
  const abbreviations: Record<string, string> = {
    "Genesis": "Gn", "Exodus": "Êx", "Leviticus": "Lv", "Numbers": "Nm", "Deuteronomy": "Dt",
    "Joshua": "Js", "Judges": "Jz", "Ruth": "Rt", "1 Samuel": "1Sm", "2 Samuel": "2Sm",
    "1 Kings": "1Rs", "2 Kings": "2Rs", "1 Chronicles": "1Cr", "2 Chronicles": "2Cr",
    "Ezra": "Ed", "Nehemiah": "Ne", "Esther": "Et", "Job": "Jó", "Psalms": "Sl",
    "Proverbs": "Pv", "Ecclesiastes": "Ec", "Song of Solomon": "Ct", "Isaiah": "Is",
    "Jeremiah": "Jr", "Lamentations": "Lm", "Ezekiel": "Ez", "Daniel": "Dn", "Hosea": "Os",
    "Joel": "Jl", "Amos": "Am", "Obadiah": "Ob", "Jonah": "Jn", "Micah": "Mq", "Nahum": "Na",
    "Habakkuk": "Hc", "Zephaniah": "Sf", "Haggai": "Ag", "Zechariah": "Zc", "Malachi": "Ml",
    "Matthew": "Mt", "Mark": "Mc", "Luke": "Lc", "John": "Jo", "Acts": "At", "Romans": "Rm",
    "1 Corinthians": "1Co", "2 Corinthians": "2Co", "Galatians": "Gl", "Ephesians": "Ef",
    "Philippians": "Fp", "Colossians": "Cl", "1 Thessalonians": "1Ts", "2 Thessalonians": "2Ts",
    "1 Timothy": "1Tm", "2 Timothy": "2Tm", "Titus": "Tt", "Philemon": "Fm", "Hebrews": "Hb",
    "James": "Tg", "1 Peter": "1Pe", "2 Peter": "2Pe", "1 John": "1Jo", "2 John": "2Jo",
    "3 John": "3Jo", "Jude": "Jd", "Revelation": "Ap",
  };
  
  if (!book) return "?";
  return abbreviations[book] || book.substring(0, 3);
};

const formatReference = (book: string, chapter: number, verseStart: number, verseEnd: number): string => {
  if (!book || !chapter || !verseStart) return "?";
  const abbrev = abbreviateBook(book);
  const verse = verseStart === verseEnd ? `${verseStart}` : `${verseStart}-${verseEnd}`;
  return `${abbrev} ${chapter}:${verse}`;
};

// Converter nome de livro inglês para português
const toPortugueseBook = (englishBook: string): string => {
  return bookNameMap[englishBook] || englishBook;
};

export function ReferenceTreeView({
  currentBook,
  currentChapter,
  currentVerse,
  outgoingRefs,
  incomingRefs,
  mode,
  onNavigate,
}: ReferenceTreeViewProps) {
  const [hoveredRef, setHoveredRef] = useState<{ book: string; chapter: number; verse: number } | null>(null);
  const [viewMode, setViewMode] = useState<"tree" | "list">("tree");
  
  // Buscar texto do versículo quando hover
  const { data: verseText } = trpc.bible.getVerseText.useQuery(
    {
      book: hoveredRef?.book || "",
      chapter: hoveredRef?.chapter || 0,
      verse: hoveredRef?.verse || 0,
      version: "ARA",
    },
    {
      enabled: !!hoveredRef,
    }
  );
  
  // Pegar top 30 referências únicas mais relevantes para modo árvore (sem duplicatas)
  const topOutgoingRefs = useMemo(() => {
    const uniqueRefs = new Map<string, CrossReference>();
    outgoingRefs
      .sort((a, b) => b.votes - a.votes)
      .forEach(ref => {
        const key = `${ref.toBook}:${ref.toChapter}:${ref.toVerseStart}`;
        if (!uniqueRefs.has(key)) {
          uniqueRefs.set(key, ref);
        }
      });
    return Array.from(uniqueRefs.values()).slice(0, 30);
  }, [outgoingRefs]);

  const topIncomingRefs = useMemo(() => {
    const uniqueRefs = new Map<string, CrossReference>();
    incomingRefs
      .sort((a, b) => b.votes - a.votes)
      .forEach(ref => {
        const key = `${ref.fromBook}:${ref.fromChapter}:${ref.fromVerse}`;
        if (!uniqueRefs.has(key)) {
          uniqueRefs.set(key, ref);
        }
      });
    return Array.from(uniqueRefs.values()).slice(0, 30);
  }, [incomingRefs]);

  // Todas as referências únicas para modo lista
  const allOutgoingRefs = useMemo(() => {
    const uniqueRefs = new Map<string, CrossReference>();
    outgoingRefs
      .sort((a, b) => b.votes - a.votes)
      .forEach(ref => {
        const key = `${ref.toBook}:${ref.toChapter}:${ref.toVerseStart}`;
        if (!uniqueRefs.has(key)) {
          uniqueRefs.set(key, ref);
        }
      });
    return Array.from(uniqueRefs.values());
  }, [outgoingRefs]);

  const allIncomingRefs = useMemo(() => {
    const uniqueRefs = new Map<string, CrossReference>();
    incomingRefs
      .sort((a, b) => b.votes - a.votes)
      .forEach(ref => {
        const key = `${ref.fromBook}:${ref.fromChapter}:${ref.fromVerse}`;
        if (!uniqueRefs.has(key)) {
          uniqueRefs.set(key, ref);
        }
      });
    return Array.from(uniqueRefs.values());
  }, [incomingRefs]);

  const currentRef = formatReference(currentBook, currentChapter, currentVerse, currentVerse);

  if (mode === "outgoing" && outgoingRefs.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground">
        Nenhuma referência saindo deste versículo
      </div>
    );
  }

  if (mode === "incoming" && incomingRefs.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground">
        Nenhuma referência entrando neste versículo
      </div>
    );
  }

  if (mode === "all" && outgoingRefs.length === 0 && incomingRefs.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground">
        Nenhuma referência encontrada
      </div>
    );
  }

  // Modo Lista
  if (viewMode === "list") {
    return (
      <div className="flex flex-col h-full overflow-auto p-4">
        {/* Botão para voltar ao modo árvore */}
        <div className="flex justify-end mb-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setViewMode("tree")}
            className="text-xs text-muted-foreground hover:text-foreground"
          >
            <Network className="w-3 h-3 mr-1" />
            Ver em modo de árvore
          </Button>
        </div>

        {mode === "all" ? (
          <div className="grid grid-cols-2 gap-4">
            {/* Coluna Entrando */}
            <div>
              <h3 className="font-semibold text-sm mb-2 text-green-600">Entrando ({allIncomingRefs.length})</h3>
              <div className="space-y-1">
                {allIncomingRefs.map((ref) => {
                  const refText = formatReference(ref.fromBook, ref.fromChapter, ref.fromVerse, ref.fromVerse);
                  return (
                    <Button
                      key={ref.id}
                      variant="ghost"
                      size="sm"
                      className="w-full justify-start text-xs h-7 hover:bg-green-50"
                      onClick={() => onNavigate(toPortugueseBook(ref.fromBook), ref.fromChapter, ref.fromVerse)}
                    >
                      {refText}
                    </Button>
                  );
                })}
              </div>
            </div>

            {/* Coluna Saindo */}
            <div>
              <h3 className="font-semibold text-sm mb-2 text-blue-600">Saindo ({allOutgoingRefs.length})</h3>
              <div className="space-y-1">
                {allOutgoingRefs.map((ref) => {
                  const refText = formatReference(ref.toBook, ref.toChapter, ref.toVerseStart, ref.toVerseEnd);
                  return (
                    <Button
                      key={ref.id}
                      variant="ghost"
                      size="sm"
                      className="w-full justify-start text-xs h-7 hover:bg-blue-50"
                      onClick={() => onNavigate(toPortugueseBook(ref.toBook), ref.toChapter, ref.toVerseStart)}
                    >
                      {refText}
                    </Button>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-1">
            {(mode === "outgoing" ? allOutgoingRefs : allIncomingRefs).map((ref) => {
              const refText = mode === "outgoing"
                ? formatReference(ref.toBook, ref.toChapter, ref.toVerseStart, ref.toVerseEnd)
                : formatReference(ref.fromBook, ref.fromChapter, ref.fromVerse, ref.fromVerse);
              
              return (
                <Button
                  key={ref.id}
                  variant="ghost"
                  size="sm"
                  className="w-full justify-start text-xs h-7 hover:bg-accent"
                  onClick={() => {
                    if (mode === "outgoing") {
                      onNavigate(toPortugueseBook(ref.toBook), ref.toChapter, ref.toVerseStart);
                    } else {
                      onNavigate(toPortugueseBook(ref.fromBook), ref.fromChapter, ref.fromVerse);
                    }
                  }}
                >
                  {refText}
                </Button>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // Modo Árvore (visualização atual)
  if (mode === "all") {
    return (
      <div className="flex flex-col items-center justify-center h-full p-6 overflow-auto relative">
        {/* Tooltip flutuante */}
        {hoveredRef && verseText && (
          <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 max-w-2xl">
            <Card className="p-4 bg-popover text-popover-foreground shadow-lg border-2">
              <p className="text-sm font-semibold mb-1">
                {toPortugueseBook(hoveredRef.book)} {hoveredRef.chapter}:{hoveredRef.verse}
              </p>
              <p className="text-sm">{verseText}</p>
            </Card>
          </div>
        )}

        {/* Botão Ver tudo */}
        <div className="absolute top-2 right-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setViewMode("list")}
            className="text-xs text-muted-foreground hover:text-foreground"
          >
            <List className="w-3 h-3 mr-1" />
            Ver tudo
          </Button>
        </div>

        <div className="flex flex-col items-center gap-0.5 w-full max-w-6xl">
          {/* Referências Entrando (topo) */}
          {topIncomingRefs.length > 0 && (
            <div className="relative w-full">
              <div className="flex justify-center gap-1.5 flex-wrap mb-1">
                {topIncomingRefs.map((ref) => {
                  const refText = formatReference(ref.fromBook, ref.fromChapter, ref.fromVerse, ref.fromVerse);
                  return (
                    <Button
                      key={ref.id}
                      variant="outline"
                      size="sm"
                      className="px-2 py-0.5 h-6 hover:bg-green-50 hover:border-green-500 hover:scale-105 transition-all text-[10px]"
                      onClick={() => onNavigate(toPortugueseBook(ref.fromBook), ref.fromChapter, ref.fromVerse)}
                      onMouseEnter={() => setHoveredRef({ book: ref.fromBook, chapter: ref.fromChapter, verse: ref.fromVerse })}
                      onMouseLeave={() => setHoveredRef(null)}
                    >
                      {refText}
                    </Button>
                  );
                })}
              </div>

              {/* SVG com curvas Bézier para referências entrando */}
              <svg className="w-full" height="25" preserveAspectRatio="none">
                {topIncomingRefs.map((ref, index) => {
                  const total = topIncomingRefs.length;
                  const startX = ((index + 0.5) / total) * 100;
                  const endX = 50;
                  
                  return (
                    <path
                      key={ref.id}
                      d={`M ${startX}% 0 Q ${startX}% 20, ${endX}% 40`}
                      stroke="hsl(var(--border))"
                      strokeWidth="1.5"
                      fill="none"
                      opacity="0.4"
                    />
                  );
                })}
              </svg>
              {/* Seta indicando direção */}
              <div className="flex justify-center -mt-1.5 mb-0.5">
                <span className="text-muted-foreground text-[10px]">▼</span>
              </div>
            </div>
          )}

          {/* Versículo atual (centro) */}
          <Card className="px-4 py-2 bg-primary text-primary-foreground font-semibold text-sm shadow-lg z-10">
            {currentRef}
          </Card>

          {/* Referências Saindo (baixo) */}
          {topOutgoingRefs.length > 0 && (
            <div className="relative w-full">
              {/* Seta indicando direção */}
              <div className="flex justify-center mt-0.5 -mb-1.5">
                <span className="text-muted-foreground text-[10px]">▼</span>
              </div>
              {/* SVG com curvas Bézier para referências saindo */}
              <svg className="w-full" height="25" preserveAspectRatio="none">
                {topOutgoingRefs.map((ref, index) => {
                  const total = topOutgoingRefs.length;
                  const startX = 50;
                  const endX = ((index + 0.5) / total) * 100;
                  
                  return (
                    <path
                      key={ref.id}
                      d={`M ${startX}% 0 Q ${endX}% 20, ${endX}% 40`}
                      stroke="hsl(var(--border))"
                      strokeWidth="1.5"
                      fill="none"
                      opacity="0.4"
                    />
                  );
                })}
              </svg>

              <div className="flex justify-center gap-1.5 flex-wrap mt-1">
                {topOutgoingRefs.map((ref) => {
                  const refText = formatReference(ref.toBook, ref.toChapter, ref.toVerseStart, ref.toVerseEnd);
                  return (
                    <Button
                      key={ref.id}
                      variant="outline"
                      size="sm"
                      className="px-2 py-0.5 h-6 hover:bg-blue-50 hover:border-blue-500 hover:scale-105 transition-all text-[10px]"
                      onClick={() => onNavigate(toPortugueseBook(ref.toBook), ref.toChapter, ref.toVerseStart)}
                      onMouseEnter={() => setHoveredRef({ book: ref.toBook, chapter: ref.toChapter, verse: ref.toVerseStart })}
                      onMouseLeave={() => setHoveredRef(null)}
                    >
                      {refText}
                    </Button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Modos individuais (outgoing ou incoming) com curvas
  const refs = mode === "outgoing" ? topOutgoingRefs : topIncomingRefs;
  const isOutgoing = mode === "outgoing";

  return (
    <div className="flex flex-col items-center justify-center h-full p-6 overflow-auto relative">
      {/* Tooltip flutuante */}
      {hoveredRef && verseText && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 max-w-2xl">
          <Card className="p-4 bg-popover text-popover-foreground shadow-lg border-2">
            <p className="text-sm font-semibold mb-1">
              {toPortugueseBook(hoveredRef.book)} {hoveredRef.chapter}:{hoveredRef.verse}
            </p>
            <p className="text-sm">{verseText}</p>
          </Card>
        </div>
      )}

      {/* Botão Ver tudo */}
      <div className="absolute top-2 right-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setViewMode("list")}
          className="text-xs text-muted-foreground hover:text-foreground"
        >
          <List className="w-3 h-3 mr-1" />
          Ver tudo
        </Button>
      </div>

      <div className="flex flex-col items-center gap-0.5 w-full max-w-6xl">
        {isOutgoing ? (
          <>
            {/* Versículo atual */}
            <Card className="px-4 py-2 bg-primary text-primary-foreground font-semibold text-sm shadow-lg z-10">
              {currentRef}
            </Card>

            {/* Seta indicando direção */}
            <div className="flex justify-center mt-0.5 -mb-1.5">
              <span className="text-muted-foreground text-[10px]">▼</span>
            </div>
            {/* SVG com curvas */}
            <svg className="w-full" height="25" preserveAspectRatio="none">
              {refs.map((ref, index) => {
                const total = refs.length;
                const startX = 50;
                const endX = ((index + 0.5) / total) * 100;
                
                return (
                  <path
                    key={ref.id}
                    d={`M ${startX}% 0 Q ${endX}% 20, ${endX}% 40`}
                    stroke="hsl(var(--border))"
                    strokeWidth="1.5"
                    fill="none"
                    opacity="0.4"
                  />
                );
              })}
            </svg>

            {/* Referências */}
            <div className="flex justify-center gap-1.5 flex-wrap">
              {refs.map((ref) => {
                const refText = formatReference(ref.toBook, ref.toChapter, ref.toVerseStart, ref.toVerseEnd);
                return (
                  <Button
                    key={ref.id}
                    variant="outline"
                    size="sm"
                    className="px-2 py-0.5 h-6 hover:bg-accent hover:scale-105 transition-all text-[10px]"
                    onClick={() => onNavigate(toPortugueseBook(ref.toBook), ref.toChapter, ref.toVerseStart)}
                    onMouseEnter={() => setHoveredRef({ book: ref.toBook, chapter: ref.toChapter, verse: ref.toVerseStart })}
                    onMouseLeave={() => setHoveredRef(null)}
                  >
                    {refText}
                  </Button>
                );
              })}
            </div>
          </>
        ) : (
          <>
            {/* Referências */}
            <div className="flex justify-center gap-1.5 flex-wrap">
              {refs.map((ref) => {
                const refText = formatReference(ref.fromBook, ref.fromChapter, ref.fromVerse, ref.fromVerse);
                return (
                  <Button
                    key={ref.id}
                    variant="outline"
                    size="sm"
                    className="px-2 py-0.5 h-6 hover:bg-accent hover:scale-105 transition-all text-[10px]"
                    onClick={() => onNavigate(toPortugueseBook(ref.fromBook), ref.fromChapter, ref.fromVerse)}
                    onMouseEnter={() => setHoveredRef({ book: ref.fromBook, chapter: ref.fromChapter, verse: ref.fromVerse })}
                    onMouseLeave={() => setHoveredRef(null)}
                  >
                    {refText}
                  </Button>
                );
              })}
            </div>

            {/* SVG com curvas */}
            <svg className="w-full" height="25" preserveAspectRatio="none">
              {refs.map((ref, index) => {
                const total = refs.length;
                const startX = ((index + 0.5) / total) * 100;
                const endX = 50;
                
                return (
                  <path
                    key={ref.id}
                    d={`M ${startX}% 0 Q ${startX}% 20, ${endX}% 40`}
                    stroke="hsl(var(--border))"
                    strokeWidth="1.5"
                    fill="none"
                    opacity="0.4"
                  />
                );
              })}
            </svg>
            {/* Seta indicando direção */}
            <div className="flex justify-center -mt-1.5 mb-0.5">
              <span className="text-muted-foreground text-[10px]">▼</span>
            </div>

            {/* Versículo atual */}
            <Card className="px-4 py-2 bg-primary text-primary-foreground font-semibold text-sm shadow-lg z-10">
              {currentRef}
            </Card>
          </>
        )}
      </div>
    </div>
  );
}

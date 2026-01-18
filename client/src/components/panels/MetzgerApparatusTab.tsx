import { useUIStore } from "@/lib/store";
import { AlertCircle, BookOpen } from "lucide-react";

/**
 * Mapeamento de nomes de livros em português para códigos do Metzger
 */
const BOOK_CODE_MAP: Record<string, string> = {
  // Evangelhos
  "Mateus": "Mat",
  "Marcos": "Mrk",
  "Lucas": "Luk",
  "João": "Jhn",
  
  // História
  "Atos": "Act",
  
  // Epístolas Paulinas
  "Romanos": "Rom",
  "1 Coríntios": "1Co",
  "2 Coríntios": "2Co",
  "Gálatas": "Gal",
  "Efésios": "Eph",
  "Filipenses": "Php",
  "Colossenses": "Col",
  "1 Tessalonicenses": "1Th",
  "2 Tessalonicenses": "2Th",
  "1 Timóteo": "1Ti",
  "2 Timóteo": "2Ti",
  "Tito": "Tit",
  "Filemom": "Phm",
  
  // Epístolas Gerais
  "Hebreus": "Heb",
  "Tiago": "Jas",
  "1 Pedro": "1Pe",
  "2 Pedro": "2Pe",
  "1 João": "1Jn",
  "2 João": "2Jn",
  "3 João": "3Jn",
  "Judas": "Jud",
  
  // Apocalipse
  "Apocalipse": "Rev",
};

/**
 * Gera o caminho do arquivo HTML do aparato crítico do Metzger
 */
function getMetzgerFilePath(bookName: string, chapter: number, verse: number): string | null {
  const bookCode = BOOK_CODE_MAP[bookName];
  
  if (!bookCode) {
    return null; // Livro não mapeado (provavelmente AT)
  }
  
  // Formato: data2/{BookCode}{Chapter:02d}.{Verse:02d}.htm
  const chapterPadded = chapter.toString().padStart(2, '0');
  const versePadded = verse.toString().padStart(2, '0');
  
  return `/aparatos/metzger/data2/${bookCode}${chapterPadded}.${versePadded}.htm`;
}

/**
 * Componente para exibir o aparato crítico do Metzger
 */
export function MetzgerApparatusTab() {
  const { currentReference } = useUIStore();
  
  const { book, chapter, verse } = currentReference;
  
  // Gerar caminho do arquivo
  const filePath = getMetzgerFilePath(book, chapter, verse);
  
  // Mensagem de fallback para livros do AT ou não mapeados
  if (!filePath) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
        <BookOpen className="w-16 h-16 text-muted-foreground/30 mb-4" />
        <h3 className="text-lg font-semibold text-foreground mb-2">
          Aparato Não Disponível
        </h3>
        <p className="text-sm text-muted-foreground max-w-md">
          O comentário textual de Metzger cobre apenas o Novo Testamento.
          Este livro não possui aparato crítico disponível.
        </p>
      </div>
    );
  }
  
  return (
    <div className="relative w-full h-full">
      {/* Iframe para exibir HTML original do Metzger */}
      <iframe
        src={filePath}
        className="w-full h-full border-0"
        title={`Metzger's Textual Commentary - ${book} ${chapter}:${verse}`}
        sandbox="allow-same-origin allow-scripts"
      />
      
      {/* Mensagem de erro caso arquivo não carregue */}
      <noscript>
        <div className="absolute inset-0 flex items-center justify-center bg-background/95 p-8">
          <div className="text-center max-w-md">
            <AlertCircle className="w-12 h-12 text-destructive mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Erro ao Carregar Aparato</h3>
            <p className="text-sm text-muted-foreground">
              Não foi possível carregar o aparato crítico para este versículo.
              O arquivo pode não existir ou estar temporariamente indisponível.
            </p>
          </div>
        </div>
      </noscript>
    </div>
  );
}

import { useMemo } from "react";
import { useUIStore } from "@/stores/uiStore";
import { FileText, ChevronRight, Bookmark } from "lucide-react";
import { cn } from "@/lib/utils";
import bibleOutlines from "@/data/bibleOutlines.json";
import {
  BibleOutlines,
  OutlineSection,
  findStructuralPosition,
  formatReference,
  isVerseInRange,
} from "@/types/bibleOutline";

// Mapeamento de nomes de livros em português para inglês
const bookNameMapping: Record<string, string> = {
  "Gênesis": "Genesis",
  "Êxodo": "Exodus",
  "Levítico": "Leviticus",
  "Números": "Numbers",
  "Deuteronômio": "Deuteronomy",
  "Josué": "Joshua",
  "Juízes": "Judges",
  "Rute": "Ruth",
  "1 Samuel": "1 Samuel",
  "2 Samuel": "2 Samuel",
  "1 Reis": "1 Kings",
  "2 Reis": "2 Kings",
  "1 Crônicas": "1 Chronicles",
  "2 Crônicas": "2 Chronicles",
  "Esdras": "Ezra",
  "Neemias": "Nehemiah",
  "Ester": "Esther",
  "Jó": "Job",
  "Salmos": "Psalms",
  "Provérbios": "Proverbs",
  "Eclesiastes": "Ecclesiastes",
  "Cântico dos Cânticos": "Song of Solomon",
  "Isaías": "Isaiah",
  "Jeremias": "Jeremiah",
  "Lamentações": "Lamentations",
  "Ezequiel": "Ezekiel",
  "Daniel": "Daniel",
  "Oséias": "Hosea",
  "Joel": "Joel",
  "Amós": "Amos",
  "Obadias": "Obadiah",
  "Jonas": "Jonah",
  "Miqueias": "Micah",
  "Naum": "Nahum",
  "Habacuque": "Habakkuk",
  "Sofonias": "Zephaniah",
  "Ageu": "Haggai",
  "Zacarias": "Zechariah",
  "Malaquias": "Malachi",
  "Mateus": "Matthew",
  "Marcos": "Mark",
  "Lucas": "Luke",
  "João": "John",
  "Atos": "Acts",
  "Romanos": "Romans",
  "1 Coríntios": "1 Corinthians",
  "2 Coríntios": "2 Corinthians",
  "Gálatas": "Galatians",
  "Efésios": "Ephesians",
  "Filipenses": "Philippians",
  "Colossenses": "Colossians",
  "1 Tessalonicenses": "1 Thessalonians",
  "2 Tessalonicenses": "2 Thessalonians",
  "1 Timóteo": "1 Timothy",
  "2 Timóteo": "2 Timothy",
  "Tito": "Titus",
  "Filemon": "Philemon",
  "Hebreus": "Hebrews",
  "Tiago": "James",
  "1 Pedro": "1 Peter",
  "2 Pedro": "2 Peter",
  "1 João": "1 John",
  "2 João": "2 John",
  "3 João": "3 John",
  "Judas": "Jude",
  "Apocalipse": "Revelation",
};

interface SectionDisplayProps {
  section: OutlineSection;
  depth: number;
  currentChapter: number;
  currentVerse: number;
  onNavigate: (chapter: number, verse: number) => void;
}

function SectionDisplay({ section, depth, currentChapter, currentVerse, onNavigate }: SectionDisplayProps) {
  const isCurrentVerse = isVerseInRange(currentChapter, currentVerse, section.reference);
  const hasChildren = section.subsections && section.subsections.length > 0;
  
  // Verificar se é a menor unidade que contém o versículo
  const isSmallestUnit = isCurrentVerse && 
    (!hasChildren || !section.subsections.some(s => isVerseInRange(currentChapter, currentVerse, s.reference)));

  const indentClass = depth === 0 ? "pl-0" : depth === 1 ? "pl-4" : "pl-8";

  return (
    <div>
      <div
        className={cn(
          "py-1.5 px-2 rounded text-xs transition-colors cursor-pointer hover:bg-muted",
          indentClass,
          isSmallestUnit
            ? "bg-blue-100 dark:bg-blue-900/50 text-blue-900 dark:text-blue-100 font-medium border-l-2 border-blue-500"
            : isCurrentVerse
            ? "bg-amber-50 dark:bg-amber-900/20 text-amber-900 dark:text-amber-100"
            : ""
        )}
        onClick={() => {
          if (section.reference) {
            onNavigate(section.reference.start.chapter, section.reference.start.verse);
          }
        }}
      >
        <div className="flex items-start gap-2">
          {isSmallestUnit && <Bookmark className="h-3 w-3 mt-0.5 text-blue-500" />}
          <div className="flex-1">
            <span className={cn(
              depth === 0 && "font-semibold",
              depth === 1 && "font-medium",
            )}>
              {section.title}
            </span>
            {section.reference && (
              <span className="text-muted-foreground ml-1">
                ({formatReference(section.reference)})
              </span>
            )}
          </div>
        </div>
      </div>
      
      {hasChildren && (
        <div className="ml-2 border-l border-border/50 mt-1">
          {section.subsections.map((subsection, index) => (
            <SectionDisplay
              key={`${subsection.title}-${index}`}
              section={subsection}
              depth={depth + 1}
              currentChapter={currentChapter}
              currentVerse={currentVerse}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function ChapterOutlineTab() {
  const { currentReference, setCurrentReference } = useUIStore();

  // Função para navegar para um versículo específico
  const handleNavigate = (chapter: number, verse: number) => {
    setCurrentReference({
      ...currentReference,
      chapter,
      verse,
    });
  };

  // Converter nome do livro para inglês
  const englishBookName = bookNameMapping[currentReference.book] || currentReference.book;
  
  // Obter outline do livro atual
  const bookOutline = (bibleOutlines as BibleOutlines)[englishBookName];

  // Encontrar posição estrutural atual
  const structuralPosition = useMemo(() => {
    if (!bookOutline) return null;
    return findStructuralPosition(
      englishBookName,
      currentReference.chapter,
      currentReference.verse,
      bibleOutlines as BibleOutlines
    );
  }, [englishBookName, currentReference.chapter, currentReference.verse, bookOutline]);

  // Encontrar a menor unidade estrutural que contém o versículo
  // Esta é a "seção contextual" que pode atravessar múltiplos capítulos
  const contextualSection = useMemo(() => {
    if (!structuralPosition?.path || structuralPosition.path.length === 0) {
      return null;
    }
    
    // A menor unidade é o último item do path
    // Mas queremos mostrar a unidade narrativa completa, não apenas a perícope
    // Vamos pegar a seção de nível 1 ou 2 que contém o versículo
    
    // Se temos apenas 1 nível, retornar ele
    if (structuralPosition.path.length === 1) {
      return structuralPosition.path[0];
    }
    
    // Se temos 2 ou mais níveis, retornar o segundo nível (subseção principal)
    // que representa a unidade narrativa completa
    return structuralPosition.path[1] || structuralPosition.path[0];
  }, [structuralPosition]);

  // Encontrar seções irmãs (contexto anterior e posterior)
  const siblingContext = useMemo(() => {
    if (!bookOutline || !contextualSection) return { before: [], after: [] };
    
    const before: OutlineSection[] = [];
    const after: OutlineSection[] = [];
    let foundCurrent = false;
    
    // Função para buscar na árvore
    function searchInParent(sections: OutlineSection[]) {
      for (let i = 0; i < sections.length; i++) {
        const section = sections[i];
        
        if (contextualSection && section.title === contextualSection.title) {
          foundCurrent = true;
          // Pegar até 2 seções antes
          for (let j = Math.max(0, i - 2); j < i; j++) {
            before.push(sections[j]);
          }
          // Pegar até 2 seções depois
          for (let j = i + 1; j < Math.min(sections.length, i + 3); j++) {
            after.push(sections[j]);
          }
          return true;
        }
        
        // Buscar em subseções
        if (section.subsections && section.subsections.length > 0) {
          if (searchInParent(section.subsections)) {
            return true;
          }
        }
      }
      return false;
    }
    
    searchInParent(bookOutline.sections);
    
    return { before, after };
  }, [bookOutline, contextualSection]);

  if (!bookOutline) {
    return (
      <div className="p-4 text-center text-muted-foreground">
        <FileText className="h-8 w-8 mx-auto mb-2 opacity-50" />
        <p className="text-sm">Outline não disponível para {currentReference.book}</p>
      </div>
    );
  }

  if (!contextualSection) {
    return (
      <div className="p-4 text-center text-muted-foreground">
        <FileText className="h-8 w-8 mx-auto mb-2 opacity-50" />
        <p className="text-sm">Não foi possível identificar a unidade estrutural</p>
        <p className="text-xs mt-1">
          {currentReference.book} {currentReference.chapter}:{currentReference.verse}
        </p>
      </div>
    );
  }

  return (
    <div key={`${currentReference.book}-${currentReference.chapter}-${currentReference.verse}`} className="space-y-3">
      {/* Cabeçalho com informação da unidade atual */}
      <div className="p-3 bg-primary/5 rounded-lg border border-primary/20">
        <div className="flex items-center gap-2 mb-1">
          <FileText className="h-4 w-4 text-primary" />
          <span className="font-semibold text-sm">Unidade Narrativa</span>
        </div>
        <p className="text-xs text-muted-foreground">
          O texto selecionado ({currentReference.book} {currentReference.chapter}:{currentReference.verse}) 
          faz parte da seguinte unidade estrutural:
        </p>
      </div>

      {/* Breadcrumb do caminho */}
      {structuralPosition?.path && structuralPosition.path.length > 1 && (
        <div className="flex flex-wrap items-center gap-1 text-xs text-muted-foreground px-2 py-1 bg-muted/30 rounded">
          <span className="font-medium">Contexto:</span>
          {structuralPosition.path.slice(0, -1).map((section, index) => (
            <span key={section.title} className="flex items-center">
              {index > 0 && <ChevronRight className="h-3 w-3 mx-1" />}
              <span>{section.title.length > 20 ? section.title.substring(0, 20) + "..." : section.title}</span>
            </span>
          ))}
        </div>
      )}

      {/* Seções anteriores (contexto) */}
      {siblingContext.before.length > 0 && (
        <div className="space-y-1 opacity-60">
          <div className="text-[10px] uppercase tracking-wide text-muted-foreground px-2">
            Seções anteriores
          </div>
          {siblingContext.before.map((section, index) => (
            <div key={`before-${index}`} className="px-2 py-1 text-xs text-muted-foreground">
              <span className="font-medium">{section.title}</span>
              {section.reference && (
                <span className="ml-1">({formatReference(section.reference)})</span>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Seção atual com detalhes */}
      <div className="border border-primary/30 rounded-lg p-2 bg-background">
        <div className="text-[10px] uppercase tracking-wide text-primary mb-2 px-2">
          Seção atual
        </div>
        <SectionDisplay
          section={contextualSection}
          depth={0}
          currentChapter={currentReference.chapter}
          currentVerse={currentReference.verse}
          onNavigate={handleNavigate}
        />
      </div>

      {/* Seções posteriores (contexto) */}
      {siblingContext.after.length > 0 && (
        <div className="space-y-1 opacity-60">
          <div className="text-[10px] uppercase tracking-wide text-muted-foreground px-2">
            Seções seguintes
          </div>
          {siblingContext.after.map((section, index) => (
            <div key={`after-${index}`} className="px-2 py-1 text-xs text-muted-foreground">
              <span className="font-medium">{section.title}</span>
              {section.reference && (
                <span className="ml-1">({formatReference(section.reference)})</span>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Nota explicativa */}
      <div className="text-[10px] text-muted-foreground px-2 pt-2 border-t border-border/50">
        <p className="italic">
          A unidade narrativa pode atravessar múltiplos capítulos, respeitando a estrutura 
          literária do texto bíblico em vez da divisão artificial por capítulos.
        </p>
      </div>
    </div>
  );
}

import { useState, useEffect, useMemo } from "react";
import { useUIStore } from "@/stores/uiStore";
import { ChevronRight, ChevronDown, BookOpen } from "lucide-react";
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

interface OutlineSectionItemProps {
  section: OutlineSection;
  depth: number;
  isHighlighted: boolean;
  currentChapter: number;
  currentVerse: number;
  expandedSections: Set<string>;
  toggleSection: (title: string) => void;
  onNavigate: (chapter: number, verse: number) => void;
}

function OutlineSectionItem({
  section,
  depth,
  isHighlighted,
  currentChapter,
  currentVerse,
  expandedSections,
  toggleSection,
  onNavigate,
}: OutlineSectionItemProps) {
  const hasChildren = section.subsections && section.subsections.length > 0;
  const isExpanded = expandedSections.has(section.title);
  const isCurrentInSection = isVerseInRange(currentChapter, currentVerse, section.reference);

  // Nota: A expansão automática é gerenciada pelo componente pai

  const indentClass = depth === 0 ? "pl-0" : depth === 1 ? "pl-4" : "pl-8";
  
  return (
    <div className="select-none">
      <div
        className={cn(
          "flex items-start gap-1 py-1 px-2 rounded cursor-pointer transition-colors text-xs",
          indentClass,
          isHighlighted
            ? "bg-blue-100 dark:bg-blue-900/50 text-blue-900 dark:text-blue-100 font-medium"
            : isCurrentInSection
            ? "bg-amber-50 dark:bg-amber-900/20 text-amber-900 dark:text-amber-100"
            : "hover:bg-muted"
        )}
        onClick={(e) => {
          // Se clicar no chevron, apenas expande/colapsa
          if (hasChildren && (e.target as HTMLElement).closest('span.text-muted-foreground')) {
            toggleSection(section.title);
            return;
          }
          
          // Se clicar no título/referência, navega para o versículo
          if (section.reference) {
            // Usar onNavigate se disponível
            if (onNavigate) {
              onNavigate(section.reference.start.chapter, section.reference.start.verse);
            }
          }
          
          // Se tiver filhos, também expande
          if (hasChildren) {
            toggleSection(section.title);
          }
        }}
      >
        {hasChildren ? (
          <span className="mt-0.5 text-muted-foreground">
            {isExpanded ? (
              <ChevronDown className="h-3 w-3" />
            ) : (
              <ChevronRight className="h-3 w-3" />
            )}
          </span>
        ) : (
          <span className="w-3" />
        )}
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
      
      {hasChildren && isExpanded && (
        <div className="ml-2">
          {section.subsections.map((subsection, index) => (
            <OutlineSectionItem
              key={`${subsection.title}-${index}`}
              section={subsection}
              depth={depth + 1}
              isHighlighted={isVerseInRange(currentChapter, currentVerse, subsection.reference) && 
                !subsection.subsections.some(s => isVerseInRange(currentChapter, currentVerse, s.reference))}
              currentChapter={currentChapter}
              currentVerse={currentVerse}
              expandedSections={expandedSections}
              toggleSection={toggleSection}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function BookOutlineTab() {
  const { currentReference, setCurrentReference } = useUIStore();
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());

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

  // Expandir automaticamente seções que contêm o versículo atual
  useEffect(() => {
    if (structuralPosition?.path && structuralPosition.path.length > 0) {
      setExpandedSections(prev => {
        const newExpanded = new Set(prev);
        structuralPosition.path.forEach(section => {
          newExpanded.add(section.title);
        });
        return newExpanded;
      });
    }
  }, [currentReference.book, currentReference.chapter, currentReference.verse, structuralPosition]);

  const toggleSection = (title: string) => {
    setExpandedSections(prev => {
      const newSet = new Set(prev);
      if (newSet.has(title)) {
        newSet.delete(title);
      } else {
        newSet.add(title);
      }
      return newSet;
    });
  };

  if (!bookOutline) {
    return (
      <div className="p-4 text-center text-muted-foreground">
        <BookOpen className="h-8 w-8 mx-auto mb-2 opacity-50" />
        <p className="text-sm">Outline não disponível para {currentReference.book}</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {/* Cabeçalho com informação da posição atual */}
      <div className="p-2 bg-muted/50 rounded-lg border border-border/50">
        <div className="flex items-center gap-2 mb-1">
          <BookOpen className="h-4 w-4 text-primary" />
          <span className="font-semibold text-sm">{currentReference.book}</span>
        </div>
        {structuralPosition?.smallestUnit && (
          <div className="text-xs text-muted-foreground">
            <span className="font-medium">Posição atual:</span>{" "}
            {structuralPosition.smallestUnit.title}
            {structuralPosition.smallestUnit.reference && (
              <span className="ml-1">
                ({formatReference(structuralPosition.smallestUnit.reference)})
              </span>
            )}
          </div>
        )}
      </div>

      {/* Breadcrumb do caminho estrutural */}
      {structuralPosition?.path && structuralPosition.path.length > 0 && (
        <div className="flex flex-wrap items-center gap-1 text-xs text-muted-foreground px-2">
          {structuralPosition.path.map((section, index) => (
            <span key={section.title} className="flex items-center">
              {index > 0 && <ChevronRight className="h-3 w-3 mx-1" />}
              <span className={cn(
                index === structuralPosition.path.length - 1 && "text-primary font-medium"
              )}>
                {section.title.length > 25 ? section.title.substring(0, 25) + "..." : section.title}
              </span>
            </span>
          ))}
        </div>
      )}

      {/* Árvore de outline */}
      <div className="space-y-0.5">
        {bookOutline.sections.map((section, index) => (
          <OutlineSectionItem
            key={`${section.title}-${index}`}
            section={section}
            depth={0}
            isHighlighted={
              isVerseInRange(currentReference.chapter, currentReference.verse, section.reference) &&
              !section.subsections.some(s => 
                isVerseInRange(currentReference.chapter, currentReference.verse, s.reference)
              )
            }
            currentChapter={currentReference.chapter}
            currentVerse={currentReference.verse}
            expandedSections={expandedSections}
            toggleSection={toggleSection}
            onNavigate={handleNavigate}
          />
        ))}
      </div>
    </div>
  );
}

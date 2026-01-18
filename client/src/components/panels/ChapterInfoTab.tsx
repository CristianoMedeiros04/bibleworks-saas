import { useState } from "react";
import { useUIStore } from "@/stores/uiStore";
import { 
  BookOpen, 
  Link2, 
  Lightbulb, 
  Target, 
  Users, 
  MapPin, 
  Calendar,
  GraduationCap,
  Tag,
  Palette,
  Heart,
  HelpCircle,
  MessageSquare,
  ChevronDown,
  ChevronRight,
  Info,
  TreePine
} from "lucide-react";
import chaptersInfo from "@/data/chaptersInfo.json";
import { ChaptersInfo, ChapterInfo } from "@/types/chapterInfo";
import { ChapterOutlineTab } from "./ChapterOutlineTab";

// Mapeamento de nomes de livros em português para inglês
const bookNameMapping: Record<string, string> = {
  "Gênesis": "Genesis",
  "Êxodo": "Exodus",
  "Levítico": "Leviticus",
  "Números": "Numbers",
  "Deuteronômio": "Deuteronomy",
  // ... adicionar outros conforme necessário
};

interface SectionProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

function Section({ title, icon, children, defaultOpen = false }: SectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  
  return (
    <div className="border border-border/50 rounded-lg overflow-hidden mb-2">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center gap-2 p-3 bg-muted/30 hover:bg-muted/50 transition-colors text-left"
      >
        <span className="text-primary">{icon}</span>
        <span className="font-medium text-sm flex-1">{title}</span>
        {isOpen ? (
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        ) : (
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
        )}
      </button>
      {isOpen && (
        <div className="p-3 text-sm space-y-2 bg-background">
          {children}
        </div>
      )}
    </div>
  );
}

export function ChapterInfoTab() {
  const { currentReference } = useUIStore();
  
  // Converter nome do livro para inglês
  const englishBookName = bookNameMapping[currentReference.book] || currentReference.book;
  
  // Obter informações do capítulo atual
  const chapterData = (chaptersInfo as ChaptersInfo)[englishBookName]?.[currentReference.chapter.toString()] as ChapterInfo | undefined;

  if (!chapterData) {
    return (
      <div className="p-4 text-center text-muted-foreground">
        <Info className="h-8 w-8 mx-auto mb-2 opacity-50" />
        <p className="text-sm font-medium">{currentReference.book} {currentReference.chapter}</p>
        <p className="text-xs mt-1">Informações detalhadas em desenvolvimento</p>
        <p className="text-xs mt-2 text-muted-foreground/70">
          Atualmente disponível apenas para Gênesis 1
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-1 pb-4">
      {/* Cabeçalho do Capítulo */}
      <div className="p-3 bg-primary/5 rounded-lg border border-primary/20 mb-3">
        <div className="flex items-center gap-2 mb-1">
          <BookOpen className="h-5 w-5 text-primary" />
          <span className="font-bold text-lg">{currentReference.book} {currentReference.chapter}</span>
        </div>
        <p className="text-xs text-muted-foreground">
          {chapterData.summary.title}
        </p>
      </div>

      {/* 0. Outline do Capítulo */}
      <Section title="0. Outline do Capítulo" icon={<TreePine className="h-4 w-4" />} defaultOpen={false}>
        <ChapterOutlineTab />
      </Section>

      {/* 1. Resumo */}
      <Section title="1. Resumo" icon={<BookOpen className="h-4 w-4" />} defaultOpen={false}>
        <div className="space-y-3">
          {chapterData.summary.sections.map((section, index) => (
            <div key={index} className="space-y-1">
              <p className="font-medium text-orange-600 dark:text-orange-400">{section.subtitle}</p>
              <p className="text-foreground">{section.content}</p>
            </div>
          ))}
          
          {chapterData.summary.additionalSections && chapterData.summary.additionalSections.map((section, index) => (
            <div key={`add-${index}`} className="space-y-1 mt-4">
              <p className="font-medium text-muted-foreground">{section.subtitle}</p>
              {section.content && <p className="text-foreground">{section.content}</p>}
              {section.items && (
                <ul className="list-disc list-inside space-y-1 text-foreground">
                  {section.items.map((item, i) => (
                    <li key={i} className="text-sm">{item}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* 2. Conexões com Outras Escrituras */}
      <Section title="2. Conexões com Outras Escrituras" icon={<Link2 className="h-4 w-4" />} defaultOpen={false}>
        <div className="space-y-2">
          {chapterData.connections.items.map((item, index) => (
            <div key={index} className="p-2 bg-muted/30 rounded">
              <p className="font-medium text-sm">{item.reference} → {item.connection}</p>
              <p className="text-xs text-muted-foreground mt-1">{item.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 3. Pontos de Ensino */}
      <Section title="3. Pontos de Ensino" icon={<Lightbulb className="h-4 w-4" />} defaultOpen={false}>
        <div className="space-y-2">
          {chapterData.teachingPoints.items.map((item, index) => (
            <div key={index} className="space-y-1">
              <p className="font-medium text-sm">{item.title}</p>
              <p className="text-xs text-muted-foreground">{item.reference}</p>
              <p className="text-sm text-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 4. Aplicações Práticas */}
      <Section title="4. Aplicações Práticas" icon={<Target className="h-4 w-4" />} defaultOpen={false}>
        <div className="space-y-2">
          {chapterData.applications.items.map((item, index) => (
            <div key={index} className="space-y-1">
              <p className="font-medium text-sm">{item.title}</p>
              <p className="text-sm text-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 5. Pessoas */}
      <Section title="5. Pessoas" icon={<Users className="h-4 w-4" />} defaultOpen={false}>
        <div className="space-y-2">
          {chapterData.people.items.map((item, index) => (
            <div key={index} className="space-y-1">
              <p className="font-medium text-sm">{item.name}</p>
              <p className="text-xs text-muted-foreground">{item.reference}</p>
              <p className="text-sm text-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 6. Lugares */}
      <Section title="6. Lugares" icon={<MapPin className="h-4 w-4" />} defaultOpen={false}>
        <div className="space-y-2">
          {chapterData.places.items.map((item, index) => (
            <div key={index} className="space-y-1">
              <p className="font-medium text-sm">{item.name}</p>
              <p className="text-xs text-muted-foreground">{item.reference}</p>
              <p className="text-sm text-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 7. Eventos */}
      <Section title="7. Eventos" icon={<Calendar className="h-4 w-4" />} defaultOpen={false}>
        <div className="space-y-2">
          {chapterData.events.items.map((item, index) => (
            <div key={index} className="space-y-1">
              {item.day && <p className="text-xs font-medium text-primary">{item.day}</p>}
              <p className="font-medium text-sm">{item.event}</p>
              <p className="text-xs text-muted-foreground">{item.reference}</p>
              <p className="text-sm text-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 8. Lições */}
      <Section title="8. Lições" icon={<GraduationCap className="h-4 w-4" />} defaultOpen={false}>
        <div className="space-y-2">
          {chapterData.lessons.items.map((item, index) => (
            <div key={index} className="space-y-1">
              <p className="font-medium text-sm">{item.lesson}</p>
              <p className="text-sm text-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 9. Tópicos */}
      <Section title="9. Tópicos" icon={<Tag className="h-4 w-4" />} defaultOpen={false}>
        <div className="flex flex-wrap gap-2">
          {chapterData.topics.items.map((topic, index) => (
            <span key={index} className="px-2 py-1 bg-primary/10 text-primary rounded text-xs">
              {topic}
            </span>
          ))}
        </div>
      </Section>

      {/* 10. Temas */}
      <Section title="10. Temas" icon={<Palette className="h-4 w-4" />} defaultOpen={false}>
        <div className="space-y-2">
          {chapterData.themes.items.map((item, index) => (
            <div key={index} className="space-y-1">
              <p className="font-medium text-sm">{item.theme}</p>
              <p className="text-sm text-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 11. Pontos de Oração */}
      <Section title="11. Pontos de Oração" icon={<Heart className="h-4 w-4" />} defaultOpen={false}>
        <div className="space-y-2">
          {chapterData.prayerPoints.items.map((item, index) => (
            <div key={index} className="space-y-1">
              <p className="font-medium text-sm">{item.title}</p>
              <p className="text-sm text-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 12. Questões Difíceis */}
      <Section title="12. Respondendo Questões Difíceis" icon={<HelpCircle className="h-4 w-4" />} defaultOpen={false}>
        <div className="space-y-3">
          {chapterData.toughQuestions.items.map((item, index) => (
            <div key={index} className="space-y-1">
              <p className="font-medium text-sm text-orange-600 dark:text-orange-400">
                {index + 1}. {item.question}
              </p>
              <p className="text-sm text-foreground">{item.answer}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 13. Questões para Discussão */}
      <Section title="13. Questões para Estudo Bíblico" icon={<MessageSquare className="h-4 w-4" />} defaultOpen={false}>
        <ol className="list-decimal list-inside space-y-2 text-foreground">
          {chapterData.discussionQuestions.items.map((question, index) => (
            <li key={index} className="text-sm">{question}</li>
          ))}
        </ol>
      </Section>
    </div>
  );
}

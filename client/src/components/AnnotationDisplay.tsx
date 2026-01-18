import { Button } from "@/components/ui/button";
import { Edit2, Trash2, MessageSquare, BookOpen, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

interface FormattingJson {
  version?: string;
  content_type?: string;
  html?: string;
  plain_text?: string;
  alignment?: string;
}

interface Annotation {
  annotation_id: number;
  verse_id: number;
  char_start: number;
  char_end: number;
  annotation_text: string;
  annotation_type: string;
  formatting_json: string | null;
  created_at: string;
  updated_at: string;
  verse_reference?: string;
}

interface AnnotationDisplayProps {
  annotation: Annotation;
  onEdit?: () => void;
  onDelete?: () => void;
  showVerseReference?: boolean;
  compact?: boolean;
}

const annotationTypeIcons: Record<string, React.ReactNode> = {
  note: <FileText className="h-3 w-3" />,
  study: <BookOpen className="h-3 w-3" />,
  comment: <MessageSquare className="h-3 w-3" />,
};

const annotationTypeLabels: Record<string, string> = {
  note: "Nota",
  study: "Estudo",
  comment: "Comentário",
};

const annotationTypeColors: Record<string, string> = {
  note: "border-l-blue-500",
  study: "border-l-green-500",
  comment: "border-l-purple-500",
};

export function AnnotationDisplay({
  annotation,
  onEdit,
  onDelete,
  showVerseReference = false,
  compact = false,
}: AnnotationDisplayProps) {
  // Parse formatting_json se existir
  let formattingData: FormattingJson | null = null;
  if (annotation.formatting_json) {
    try {
      formattingData = JSON.parse(annotation.formatting_json);
    } catch {
      // Ignore parse errors
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div
      className={cn(
        "bg-card border border-border rounded-lg overflow-hidden border-l-4",
        annotationTypeColors[annotation.annotation_type] || "border-l-gray-500",
        compact ? "p-2" : "p-3"
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium",
              annotation.annotation_type === "note" && "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
              annotation.annotation_type === "study" && "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
              annotation.annotation_type === "comment" && "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300"
            )}
          >
            {annotationTypeIcons[annotation.annotation_type]}
            {annotationTypeLabels[annotation.annotation_type] || annotation.annotation_type}
          </span>
          {showVerseReference && annotation.verse_reference && (
            <span className="text-xs font-semibold text-primary">
              {annotation.verse_reference}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1">
          {onEdit && (
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6"
              onClick={onEdit}
              title="Editar"
            >
              <Edit2 className="h-3 w-3" />
            </Button>
          )}
          {onDelete && (
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 text-destructive hover:text-destructive"
              onClick={onDelete}
              title="Excluir"
            >
              <Trash2 className="h-3 w-3" />
            </Button>
          )}
        </div>
      </div>

      {/* Texto selecionado */}
      <div className="mb-2 px-2 py-1 bg-muted/50 rounded text-xs italic text-muted-foreground">
        "{annotation.annotation_text}"
      </div>

      {/* Conteúdo da anotação */}
      <div className="text-sm">
        {formattingData?.html ? (
          <div
            className="prose prose-sm max-w-none dark:prose-invert"
            dangerouslySetInnerHTML={{ __html: formattingData.html }}
          />
        ) : formattingData?.plain_text ? (
          <p className="text-foreground">{formattingData.plain_text}</p>
        ) : (
          <p className="text-muted-foreground italic">Sem conteúdo</p>
        )}
      </div>

      {/* Footer */}
      <div className="mt-2 pt-2 border-t border-border flex items-center justify-between">
        <span className="text-[10px] text-muted-foreground">
          Criado em {formatDate(annotation.created_at)}
        </span>
        {annotation.updated_at !== annotation.created_at && (
          <span className="text-[10px] text-muted-foreground">
            Atualizado em {formatDate(annotation.updated_at)}
          </span>
        )}
      </div>
    </div>
  );
}

export default AnnotationDisplay;

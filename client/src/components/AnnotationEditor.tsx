import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";
import Highlight from "@tiptap/extension-highlight";
import { TextStyle } from "@tiptap/extension-text-style";
import Color from "@tiptap/extension-color";
import { Button } from "@/components/ui/button";
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  List,
  ListOrdered,
  Highlighter,
  X,
  Save,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface AnnotationEditorProps {
  verseReference: string;
  selectedText: string;
  initialContent?: string;
  onSave: (html: string, plainText: string) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

const highlightColors = [
  { name: "Amarelo", color: "#fef08a", class: "bg-yellow-200" },
  { name: "Verde", color: "#bbf7d0", class: "bg-green-200" },
  { name: "Azul", color: "#bfdbfe", class: "bg-blue-200" },
  { name: "Rosa", color: "#fbcfe8", class: "bg-pink-200" },
  { name: "Roxo", color: "#ddd6fe", class: "bg-purple-200" },
  { name: "Laranja", color: "#fed7aa", class: "bg-orange-200" },
];

export function AnnotationEditor({
  verseReference,
  selectedText,
  initialContent,
  onSave,
  onCancel,
  isLoading = false,
}: AnnotationEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      Highlight.configure({
        multicolor: true,
      }),
      TextStyle,
      Color,
    ],
    content: initialContent || "",
    editorProps: {
      attributes: {
        class:
          "prose prose-sm max-w-none focus:outline-none min-h-[120px] p-3 text-foreground",
      },
    },
  });

  const handleSave = () => {
    if (editor) {
      const html = editor.getHTML();
      const plainText = editor.getText();
      onSave(html, plainText);
    }
  };

  if (!editor) {
    return null;
  }

  return (
    <div className="bg-card border border-border rounded-lg shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-primary/10 px-4 py-2 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs text-muted-foreground">Anotação para:</span>
            <span className="ml-2 text-sm font-semibold text-primary">
              {verseReference}
            </span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6"
            onClick={onCancel}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
        <div className="mt-1 text-xs text-muted-foreground italic truncate">
          "{selectedText}"
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-1 px-2 py-1.5 border-b border-border bg-muted/30">
        {/* Formatação de texto */}
        <div className="flex items-center gap-0.5 border-r border-border pr-2 mr-1">
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleBold().run()}
            isActive={editor.isActive("bold")}
            title="Negrito (Ctrl+B)"
          >
            <Bold className="h-3.5 w-3.5" />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleItalic().run()}
            isActive={editor.isActive("italic")}
            title="Itálico (Ctrl+I)"
          >
            <Italic className="h-3.5 w-3.5" />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleUnderline().run()}
            isActive={editor.isActive("underline")}
            title="Sublinhado (Ctrl+U)"
          >
            <UnderlineIcon className="h-3.5 w-3.5" />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleStrike().run()}
            isActive={editor.isActive("strike")}
            title="Tachado"
          >
            <Strikethrough className="h-3.5 w-3.5" />
          </ToolbarButton>
        </div>

        {/* Alinhamento */}
        <div className="flex items-center gap-0.5 border-r border-border pr-2 mr-1">
          <ToolbarButton
            onClick={() => editor.chain().focus().setTextAlign("left").run()}
            isActive={editor.isActive({ textAlign: "left" })}
            title="Alinhar à esquerda"
          >
            <AlignLeft className="h-3.5 w-3.5" />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().setTextAlign("center").run()}
            isActive={editor.isActive({ textAlign: "center" })}
            title="Centralizar"
          >
            <AlignCenter className="h-3.5 w-3.5" />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().setTextAlign("right").run()}
            isActive={editor.isActive({ textAlign: "right" })}
            title="Alinhar à direita"
          >
            <AlignRight className="h-3.5 w-3.5" />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().setTextAlign("justify").run()}
            isActive={editor.isActive({ textAlign: "justify" })}
            title="Justificar"
          >
            <AlignJustify className="h-3.5 w-3.5" />
          </ToolbarButton>
        </div>

        {/* Listas */}
        <div className="flex items-center gap-0.5 border-r border-border pr-2 mr-1">
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            isActive={editor.isActive("bulletList")}
            title="Lista com marcadores"
          >
            <List className="h-3.5 w-3.5" />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
            isActive={editor.isActive("orderedList")}
            title="Lista numerada"
          >
            <ListOrdered className="h-3.5 w-3.5" />
          </ToolbarButton>
        </div>

        {/* Cores de destaque */}
        <div className="flex items-center gap-0.5">
          <Highlighter className="h-3.5 w-3.5 text-muted-foreground mr-1" />
          {highlightColors.map((color) => (
            <button
              key={color.name}
              onClick={() =>
                editor.chain().focus().toggleHighlight({ color: color.color }).run()
              }
              className={cn(
                "w-5 h-5 rounded border border-border hover:scale-110 transition-transform",
                color.class
              )}
              title={color.name}
            />
          ))}
          <button
            onClick={() => editor.chain().focus().unsetHighlight().run()}
            className="w-5 h-5 rounded border border-border bg-background hover:bg-muted flex items-center justify-center"
            title="Remover destaque"
          >
            <X className="h-3 w-3 text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* Editor Content */}
      <div className="bg-background">
        <EditorContent editor={editor} />
      </div>

      {/* Footer */}
      <div className="flex items-center justify-end gap-2 px-3 py-2 border-t border-border bg-muted/30">
        <Button variant="outline" size="sm" onClick={onCancel} disabled={isLoading}>
          Cancelar
        </Button>
        <Button size="sm" onClick={handleSave} disabled={isLoading}>
          {isLoading ? (
            <>Salvando...</>
          ) : (
            <>
              <Save className="h-4 w-4 mr-1" />
              Salvar
            </>
          )}
        </Button>
      </div>
    </div>
  );
}

function ToolbarButton({
  onClick,
  isActive,
  title,
  children,
}: {
  onClick: () => void;
  isActive: boolean;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "p-1.5 rounded hover:bg-accent transition-colors",
        isActive && "bg-accent text-accent-foreground"
      )}
      title={title}
    >
      {children}
    </button>
  );
}

export default AnnotationEditor;

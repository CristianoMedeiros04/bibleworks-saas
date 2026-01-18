import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";

// Definição completa de todas as abas disponíveis (implementadas + futuras)
export const ALL_AVAILABLE_TABS = [
  { id: "Livro", label: "Livro", hasData: true, description: "Informações gerais sobre o livro bíblico" },
  { id: "Capitulo", label: "Capítulo", hasData: true, description: "Estrutura e contexto do capítulo" },
  { id: "Analise", label: "Análise", hasData: true, description: "Análise morfológica e sintática" },
  { id: "NotasPessoais", label: "Notas", hasData: false, description: "Suas anotações pessoais" },
  { id: "NotasCompartilhadas", label: "Frequência", hasData: true, description: "Frequência de palavras" },
  { id: "AparatoCritico", label: "Aparato Crítico", hasData: true, description: "Variantes textuais e manuscritos" },
  { id: "AssistenteIA", label: "Assistente IA", hasData: false, description: "Assistente inteligente para estudos" },
  { id: "Comentarios", label: "Comentários", hasData: true, description: "Comentários bíblicos" },
  { id: "Referencias", label: "Referências", hasData: true, description: "Referências cruzadas" },
  { id: "Contexto", label: "Contexto", hasData: true, description: "Contexto histórico e cultural" },
  { id: "Manuscritos", label: "Manuscritos", hasData: false, description: "Manuscritos antigos" },
  { id: "Traducoes", label: "Traduções", hasData: false, description: "Comparação de traduções" },
  { id: "Paralelos", label: "Paralelos", hasData: false, description: "Passagens paralelas" },
  { id: "Mapas", label: "Mapas", hasData: false, description: "Mapas bíblicos" },
  { id: "Timeline", label: "Timeline", hasData: false, description: "Linha do tempo bíblica" },
];

// IDs das abas padrão do sistema
export const DEFAULT_VISIBLE_TAB_IDS = [
  "Livro",
  "Capitulo",
  "Analise",
  "NotasPessoais",
  "NotasCompartilhadas",
  "AparatoCritico",
  "AssistenteIA",
  "Comentarios",
  "Referencias",
  "Contexto",
  "Manuscritos",
  "Traducoes",
  "Paralelos",
  "Mapas",
  "Timeline",
];

interface TabsConfigDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  visibleTabIds: string[];
  onVisibleTabsChange: (tabIds: string[]) => void;
  onRestoreDefaults: () => void;
}

export function TabsConfigDialog({
  open,
  onOpenChange,
  visibleTabIds,
  onVisibleTabsChange,
  onRestoreDefaults,
}: TabsConfigDialogProps) {
  const [localVisibleIds, setLocalVisibleIds] = useState<string[]>(visibleTabIds);

  // Sincronizar com props quando dialog abre
  useEffect(() => {
    if (open) {
      setLocalVisibleIds(visibleTabIds);
    }
  }, [open, visibleTabIds]);

  const handleToggleTab = (tabId: string) => {
    setLocalVisibleIds((prev) => {
      if (prev.includes(tabId)) {
        // Não permitir desmarcar todas as abas (mínimo 1)
        if (prev.length === 1) {
          return prev;
        }
        return prev.filter((id) => id !== tabId);
      } else {
        return [...prev, tabId];
      }
    });
  };

  const handleApply = () => {
    onVisibleTabsChange(localVisibleIds);
    onOpenChange(false);
  };

  const handleCancel = () => {
    setLocalVisibleIds(visibleTabIds); // Reverter mudanças
    onOpenChange(false);
  };

  const handleRestoreDefaults = () => {
    setLocalVisibleIds(DEFAULT_VISIBLE_TAB_IDS);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle>Configurar Abas Visíveis</DialogTitle>
        </DialogHeader>

        <div className="text-sm text-muted-foreground mb-4">
          Selecione quais abas deseja exibir no Analysis Window. A ordem pode ser personalizada arrastando as abas.
        </div>

        <ScrollArea className="h-[400px] pr-4">
          <div className="space-y-3">
            {ALL_AVAILABLE_TABS.map((tab) => {
              const isVisible = localVisibleIds.includes(tab.id);
              const isImplemented = tab.hasData;

              return (
                <div
                  key={tab.id}
                  className={`flex items-start space-x-3 p-3 rounded-md border ${
                    isVisible ? "bg-accent/50 border-primary/20" : "bg-background border-border"
                  }`}
                >
                  <Checkbox
                    id={tab.id}
                    checked={isVisible}
                    onCheckedChange={() => handleToggleTab(tab.id)}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <Label
                      htmlFor={tab.id}
                      className={`font-medium cursor-pointer ${
                        !isImplemented ? "text-muted-foreground" : ""
                      }`}
                    >
                      {tab.label}
                      {!isImplemented && (
                        <span className="ml-2 text-xs bg-muted px-2 py-0.5 rounded">
                          Em desenvolvimento
                        </span>
                      )}
                    </Label>
                    <p className="text-xs text-muted-foreground mt-1">{tab.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollArea>

        <DialogFooter className="flex justify-between items-center">
          <Button
            variant="outline"
            onClick={handleRestoreDefaults}
            className="mr-auto"
          >
            Restaurar Padrão
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleCancel}>
              Cancelar
            </Button>
            <Button onClick={handleApply}>
              Aplicar
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

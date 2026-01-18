import { useState, useEffect, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Settings, Type, AlignJustify, ScrollText, RotateCcw, Check } from "lucide-react";

// Fontes disponíveis - priorizando serifadas para leitura agradável
const AVAILABLE_FONTS = [
  // Serifadas - Excelentes para leitura
  { name: "Georgia", family: "Georgia, serif", category: "Serifada" },
  { name: "Times New Roman", family: "'Times New Roman', Times, serif", category: "Serifada" },
  { name: "Palatino", family: "'Palatino Linotype', Palatino, serif", category: "Serifada" },
  { name: "Garamond", family: "Garamond, serif", category: "Serifada" },
  { name: "Baskerville", family: "Baskerville, serif", category: "Serifada" },
  { name: "Cambria", family: "Cambria, serif", category: "Serifada" },
  { name: "Didot", family: "Didot, serif", category: "Serifada" },
  { name: "Bodoni", family: "'Bodoni MT', Bodoni, serif", category: "Serifada" },
  { name: "Bookman", family: "'Bookman Old Style', Bookman, serif", category: "Serifada" },
  { name: "Century", family: "'Century Schoolbook', Century, serif", category: "Serifada" },
  
  // Google Fonts - Serifadas
  { name: "Merriweather", family: "'Merriweather', serif", category: "Serifada", googleFont: true },
  { name: "Lora", family: "'Lora', serif", category: "Serifada", googleFont: true },
  { name: "Playfair Display", family: "'Playfair Display', serif", category: "Serifada", googleFont: true },
  { name: "Libre Baskerville", family: "'Libre Baskerville', serif", category: "Serifada", googleFont: true },
  { name: "Crimson Text", family: "'Crimson Text', serif", category: "Serifada", googleFont: true },
  { name: "EB Garamond", family: "'EB Garamond', serif", category: "Serifada", googleFont: true },
  { name: "Cormorant Garamond", family: "'Cormorant Garamond', serif", category: "Serifada", googleFont: true },
  { name: "Spectral", family: "'Spectral', serif", category: "Serifada", googleFont: true },
  { name: "Source Serif Pro", family: "'Source Serif Pro', serif", category: "Serifada", googleFont: true },
  { name: "Noto Serif", family: "'Noto Serif', serif", category: "Serifada", googleFont: true },
  { name: "PT Serif", family: "'PT Serif', serif", category: "Serifada", googleFont: true },
  { name: "Cardo", family: "'Cardo', serif", category: "Serifada", googleFont: true },
  { name: "Gentium Book Basic", family: "'Gentium Book Basic', serif", category: "Serifada", googleFont: true },
  
  // Sans-Serif - Para quem prefere
  { name: "Arial", family: "Arial, sans-serif", category: "Sans-Serif" },
  { name: "Helvetica", family: "Helvetica, sans-serif", category: "Sans-Serif" },
  { name: "Verdana", family: "Verdana, sans-serif", category: "Sans-Serif" },
  { name: "Trebuchet MS", family: "'Trebuchet MS', sans-serif", category: "Sans-Serif" },
  { name: "Open Sans", family: "'Open Sans', sans-serif", category: "Sans-Serif", googleFont: true },
  { name: "Roboto", family: "'Roboto', sans-serif", category: "Sans-Serif", googleFont: true },
  { name: "Lato", family: "'Lato', sans-serif", category: "Sans-Serif", googleFont: true },
  
  // Monospace - Para estudo detalhado
  { name: "Courier New", family: "'Courier New', Courier, monospace", category: "Monospace" },
  { name: "Source Code Pro", family: "'Source Code Pro', monospace", category: "Monospace", googleFont: true },
  
  // Especiais para textos bíblicos
  { name: "Ezra SIL", family: "'Ezra SIL', serif", category: "Bíblica" },
  { name: "SBL Hebrew", family: "'SBL Hebrew', serif", category: "Bíblica" },
  { name: "SBL Greek", family: "'SBL Greek', serif", category: "Bíblica" },
];

// Agrupar fontes por categoria
const groupedFonts = AVAILABLE_FONTS.reduce((acc, font) => {
  if (!acc[font.category]) {
    acc[font.category] = [];
  }
  acc[font.category].push(font);
  return acc;
}, {} as Record<string, typeof AVAILABLE_FONTS>);

export interface TextSettings {
  fontFamily: string;
  fontSize: number;
  lineSpacing: number;
  verseSpacing: number;
  scrollMode: boolean;
}

// Configurações padrão do sistema
export const defaultTextSettings: TextSettings = {
  fontFamily: "Georgia, serif",
  fontSize: 16,
  lineSpacing: 1.6,
  verseSpacing: 8,
  scrollMode: false,
};

interface TextSettingsDialogProps {
  settings: TextSettings;
  onSettingsChange: (settings: TextSettings) => void;
  simplifiedMode?: boolean;
}

export function TextSettingsDialog({ settings, onSettingsChange, simplifiedMode = false }: TextSettingsDialogProps) {
  const [open, setOpen] = useState(false);
  // Garantir que settings sempre tenha valores válidos
  const validSettings = {
    ...defaultTextSettings,
    ...settings,
  };
  const [localSettings, setLocalSettings] = useState(validSettings);
  const originalSettingsRef = useRef<TextSettings>(validSettings);

  // Carregar Google Fonts dinamicamente
  useEffect(() => {
    const googleFonts = AVAILABLE_FONTS.filter(f => f.googleFont).map(f => f.name.replace(/ /g, '+'));
    if (googleFonts.length > 0) {
      const link = document.createElement('link');
      link.href = `https://fonts.googleapis.com/css2?family=${googleFonts.join('&family=')}&display=swap`;
      link.rel = 'stylesheet';
      document.head.appendChild(link);
    }
  }, []);

  // Quando o dialog abre, salvar as configurações originais
  useEffect(() => {
    if (open) {
      const validSettings = { ...defaultTextSettings, ...settings };
      originalSettingsRef.current = { ...validSettings };
      setLocalSettings({ ...validSettings });
    }
  }, [open, settings]);

  const handleChange = (key: keyof TextSettings, value: number | string | boolean) => {
    const newSettings = { ...localSettings, [key]: value };
    setLocalSettings(newSettings);
  };

  // Aplicar configurações
  const handleApply = () => {
    onSettingsChange(localSettings);
    setOpen(false);
  };

  // Restaurar modo padrão
  const handleResetToDefault = () => {
    setLocalSettings({ ...defaultTextSettings });
  };

  // Cancelar - voltar às configurações originais
  const handleCancel = () => {
    setLocalSettings(originalSettingsRef.current);
    setOpen(false);
  };

  // Ao fechar sem aplicar, restaurar configurações originais
  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen) {
      // Fechando o dialog - não aplicar mudanças
      setLocalSettings(originalSettingsRef.current);
    }
    setOpen(newOpen);
  };

  const selectedFont = AVAILABLE_FONTS.find(f => f.family === localSettings.fontFamily) || AVAILABLE_FONTS[0];

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className={`h-6 w-6 p-0 hover:bg-accent ${simplifiedMode ? 'text-white hover:bg-white/20' : 'text-muted-foreground'}`}
          title="Configurações de Texto"
        >
          <Settings className="h-3 w-3" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Configurações de Texto
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          {/* Seleção de Fonte */}
          <div className="space-y-3">
            <Label className="flex items-center gap-2 text-sm font-medium">
              <Type className="h-4 w-4" />
              Fonte: {selectedFont.name}
            </Label>
            <ScrollArea className="h-[150px] border rounded-md p-2">
              {Object.entries(groupedFonts).map(([category, fonts]) => (
                <div key={category} className="mb-4">
                  <div className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">
                    {category}
                  </div>
                  <div className="grid grid-cols-2 gap-1">
                    {fonts.map((font) => (
                      <button
                        key={font.name}
                        onClick={() => handleChange('fontFamily', font.family)}
                        className={`text-left px-2 py-1.5 rounded text-sm transition-colors ${
                          localSettings.fontFamily === font.family
                            ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white'
                            : 'hover:bg-accent'
                        }`}
                        style={{ fontFamily: font.family }}
                      >
                        {font.name}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </ScrollArea>
          </div>

          {/* Tamanho da Fonte */}
          <div className="space-y-3">
            <Label className="flex items-center justify-between text-sm font-medium">
              <span className="flex items-center gap-2">
                <Type className="h-4 w-4" />
                Tamanho da Fonte
              </span>
              <span className="text-muted-foreground">{localSettings.fontSize}px</span>
            </Label>
            <Slider
              value={[localSettings.fontSize]}
              onValueChange={([value]) => handleChange('fontSize', value)}
              min={12}
              max={32}
              step={1}
              className="w-full [&_[role=slider]]:bg-gradient-to-r [&_[role=slider]]:from-blue-500 [&_[role=slider]]:to-cyan-500 [&_.bg-primary]:bg-gradient-to-r [&_.bg-primary]:from-blue-500 [&_.bg-primary]:to-cyan-500"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Pequeno (12px)</span>
              <span>Grande (32px)</span>
            </div>
          </div>

          {/* Espaçamento entre Versículos */}
          <div className="space-y-3">
            <Label className="flex items-center justify-between text-sm font-medium">
              <span className="flex items-center gap-2">
                <AlignJustify className="h-4 w-4" />
                Espaçamento entre Versículos
              </span>
              <span className="text-muted-foreground">{localSettings.verseSpacing}px</span>
            </Label>
            <Slider
              value={[localSettings.verseSpacing]}
              onValueChange={([value]) => handleChange('verseSpacing', value)}
              min={0}
              max={32}
              step={2}
              className="w-full [&_[role=slider]]:bg-gradient-to-r [&_[role=slider]]:from-blue-500 [&_[role=slider]]:to-cyan-500 [&_.bg-primary]:bg-gradient-to-r [&_.bg-primary]:from-blue-500 [&_.bg-primary]:to-cyan-500"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Compacto (0px)</span>
              <span>Espaçado (32px)</span>
            </div>
          </div>

          {/* Modo Rolagem Vertical */}
          <div className="flex items-center justify-between py-2 border-t pt-4">
            <Label className="flex items-center gap-2 text-sm font-medium cursor-pointer">
              <ScrollText className="h-4 w-4" />
              <div>
                <div>Modo Rolagem Vertical</div>
                <div className="text-xs text-muted-foreground font-normal">
                  Desativa paginação e permite rolagem contínua
                </div>
              </div>
            </Label>
            <Switch
              checked={localSettings.scrollMode}
              onCheckedChange={(checked) => handleChange('scrollMode', checked)}
              className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-blue-500 data-[state=checked]:to-cyan-500"
            />
          </div>

          {/* Preview */}
          <div className="border rounded-md p-4 bg-muted/30">
            <div className="text-xs text-muted-foreground mb-2">Prévia:</div>
            <p 
              style={{ 
                fontFamily: localSettings.fontFamily,
                fontSize: `${localSettings.fontSize}px`,
                marginBottom: `${localSettings.verseSpacing}px`,
              }}
            >
              <sup className="text-primary text-xs mr-1">1</sup>
              No princípio, criou Deus os céus e a terra.
            </p>
            <p 
              style={{ 
                fontFamily: localSettings.fontFamily,
                fontSize: `${localSettings.fontSize}px`,
              }}
            >
              <sup className="text-primary text-xs mr-1">2</sup>
              A terra, porém, estava sem forma e vazia.
            </p>
          </div>
        </div>

        <DialogFooter className="flex justify-between sm:justify-between">
          <Button
            variant="outline"
            onClick={handleResetToDefault}
            className="flex items-center gap-2"
          >
            <RotateCcw className="h-4 w-4" />
            Modo Padrão
          </Button>
          <div className="flex gap-2">
            <Button variant="ghost" onClick={handleCancel}>
              Cancelar
            </Button>
            <Button onClick={handleApply} className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white">
              <Check className="h-4 w-4" />
              Aplicar
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

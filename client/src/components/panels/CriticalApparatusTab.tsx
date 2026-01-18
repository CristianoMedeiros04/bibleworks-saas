import { useState } from 'react';
import { useUIStore } from '@/stores/uiStore';
import { BookOpen } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

/**
 * Mapeamento de nomes de livros em português para códigos do CNTTS
 * APENAS NOVO TESTAMENTO (CNTTS não cobre AT)
 */
const BOOK_CODE_MAP: Record<string, string> = {
  // Evangelhos
  'Mateus': 'Mat',
  'Marcos': 'Mrk',
  'Lucas': 'Luk',
  'João': 'Joh',
  
  // História
  'Atos': 'Act',
  
  // Epístolas Paulinas
  'Romanos': 'Rom',
  '1 Coríntios': '1Co',
  '2 Coríntios': '2Co',
  'Gálatas': 'Gal',
  'Efésios': 'Eph',
  'Filipenses': 'Php',
  'Colossenses': 'Col',
  '1 Tessalonicenses': '1Th',
  '2 Tessalonicenses': '2Th',
  '1 Timóteo': '1Ti',
  '2 Timóteo': '2Ti',
  'Tito': 'Tit',
  'Filemom': 'Phm',
  
  // Epístolas Gerais
  'Hebreus': 'Heb',
  'Tiago': 'Jas',
  '1 Pedro': '1Pe',
  '2 Pedro': '2Pe',
  '1 João': '1Jn',
  '2 João': '2Jn',
  '3 João': '3Jn',
  'Judas': 'Jud',
  
  // Apocalipse
  'Apocalipse': 'Rev',
};

/**
 * Tipos de aparatos críticos (preparado para expansão futura)
 */
type ApparatusType = 'cntts' | 'na28' | 'tischendorf' | 'ubs5' | 'bhs';

interface ApparatusOption {
  id: ApparatusType;
  name: string;
  enabled: boolean;
}

const APPARATUS_OPTIONS: ApparatusOption[] = [
  { id: 'cntts', name: 'CNTTS Apparatus', enabled: true },
  { id: 'na28', name: 'Nestle-Aland 28', enabled: false },
  { id: 'tischendorf', name: 'Tischendorf 8th', enabled: false },
  { id: 'ubs5', name: 'UBS 5th Edition', enabled: false },
  { id: 'bhs', name: 'Biblia Hebraica', enabled: false },
];

/**
 * Gera o caminho do arquivo HTML do aparato crítico CNTTS
 * Formato: /aparatos/metzger/data2/{BookCode}{Chapter:02d}.{Verse:02d}.htm
 */
function getCNTTSFilePath(bookName: string, chapter: number, verse: number): string | null {
  const bookCode = BOOK_CODE_MAP[bookName];
  
  if (!bookCode) {
    return null; // Livro não mapeado (provavelmente AT)
  }
  
  const chapterPadded = chapter.toString().padStart(2, '0');
  const versePadded = verse.toString().padStart(2, '0');
  
  return `/aparatos/metzger/data2/${bookCode}${chapterPadded}.${versePadded}.htm`;
}

/**
 * Componente para exibir o aparato crítico
 */
export function CriticalApparatusTab() {
  const currentReference = useUIStore((state) => state.currentReference);
  const [selectedApparatus, setSelectedApparatus] = useState<ApparatusType>('cntts');
  
  if (!currentReference) {
    return (
      <div className="flex items-center justify-center h-full bg-muted/10">
        <div className="text-center space-y-3 p-8">
          <BookOpen className="w-16 h-16 mx-auto text-muted-foreground" />
          <p className="text-base font-medium text-foreground">
            Selecione um versículo para ver o aparato crítico
          </p>
        </div>
      </div>
    );
  }
  
  const { book, chapter, verse } = currentReference;
  
  // Apenas CNTTS está implementado por enquanto
  const filePath = selectedApparatus === 'cntts' 
    ? getCNTTSFilePath(book, chapter, verse)
    : null;
  
  // Mensagem de fallback
  if (!filePath) {
    const selectedOption = APPARATUS_OPTIONS.find(opt => opt.id === selectedApparatus);
    const isNotEnabled = selectedOption && !selectedOption.enabled;
    
    return (
      <div className="flex flex-col h-full">
        {/* Header compacto com dropdown */}
        <div className="flex-shrink-0 px-3 py-1.5 border-b border-border bg-background">
          <Select 
            value={selectedApparatus} 
            onValueChange={(value) => setSelectedApparatus(value as ApparatusType)}
          >
            <SelectTrigger className="h-7 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {APPARATUS_OPTIONS.map((option) => (
                <SelectItem 
                  key={option.id} 
                  value={option.id} 
                  className="text-xs"
                  disabled={!option.enabled}
                >
                  {option.name} {!option.enabled && '(Em breve)'}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        {/* Mensagem de fallback */}
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-muted/10">
          <BookOpen className="w-16 h-16 text-muted-foreground/30 mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Aparato Não Disponível
          </h3>
          <p className="text-sm text-foreground max-w-md">
            {isNotEnabled 
              ? `O aparato ${selectedOption?.name} ainda não foi implementado. Em breve estará disponível.`
              : 'O aparato crítico CNTTS cobre apenas o Novo Testamento. Este livro não possui aparato crítico disponível.'
            }
          </p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="flex flex-col h-full">
      {/* Header compacto com dropdown - ALTURA MÍNIMA */}
      <div className="flex-shrink-0 px-3 py-1.5 border-b border-border bg-background">
        <Select 
          value={selectedApparatus} 
          onValueChange={(value) => setSelectedApparatus(value as ApparatusType)}
        >
          <SelectTrigger className="h-7 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {APPARATUS_OPTIONS.map((option) => (
              <SelectItem 
                key={option.id} 
                value={option.id} 
                className="text-xs"
                disabled={!option.enabled}
              >
                {option.name} {!option.enabled && '(Em breve)'}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      
      {/* Iframe - OCUPA TODO O ESPAÇO RESTANTE */}
      <div className="flex-1 min-h-0">
        <iframe
          key={filePath}
          src={filePath}
          className="w-full h-full border-0"
          title={`CNTTS Apparatus - ${book} ${chapter}:${verse}`}
          sandbox="allow-same-origin allow-scripts"
        />
      </div>
    </div>
  );
}

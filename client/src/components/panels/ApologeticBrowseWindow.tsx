import { useState } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { trpc } from '@/lib/trpc';
import { Tag, BookOpen } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface ApologeticBrowseWindowProps {
  selectedPassageId?: number;
  onPassageSelect: (passageId: number) => void;
}

interface Verse {
  verse_number: number;
  verse_text: string;
}

export function ApologeticBrowseWindow({ selectedPassageId, onPassageSelect }: ApologeticBrowseWindowProps) {
  const [selectedVersion, setSelectedVersion] = useState('ARA');
  const [displayMode, setDisplayMode] = useState<'verses' | 'text'>('verses');
  
  // Buscar passagem selecionada (com etiqueta)
  const { data: passage } = trpc.apologetics.getPassageById.useQuery(
    { passageId: selectedPassageId! },
    { enabled: !!selectedPassageId }
  );

  // Buscar versículos da passagem
  const { data: chapterData } = trpc.bible.getChapterText.useQuery(
    {
      versionCode: selectedVersion,
      bookCode: passage?.book_code || '',
      chapterNumber: passage?.chapter || 0,
    },
    { enabled: !!passage }
  );

  const verses = chapterData?.verses || [];

  // Verificar se versículo está na perícope
  const isInPericope = (verseNumber: number): boolean => {
    if (!passage) return false;
    const start = passage.verse_start;
    const end = passage.verse_end || start;
    return verseNumber >= start && verseNumber <= end;
  };

  // Formatar referência com trecho
  const formatReference = () => {
    if (!passage) return '';
    const ref = `${passage.book_code} ${passage.chapter}:${passage.verse_start}`;
    if (passage.verse_end && passage.verse_end !== passage.verse_start) {
      return `${ref}-${passage.verse_end}`;
    }
    return ref;
  };

  // Verificar se é um trecho
  const isRange = passage?.verse_end && passage.verse_end !== passage.verse_start;
  const verseCount = isRange ? (passage!.verse_end! - passage!.verse_start + 1) : 1;

  return (
    <div className="flex flex-col h-full border border-border">
      {/* Header */}
      <div className="h-12 flex items-center justify-between px-3 bg-background border-b border-border">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-blue-500" />
          <h2 className="text-sm font-semibold">
            {passage ? formatReference() : 'Texto Bíblico'}
          </h2>
          {passage?.tag && (
            <Badge variant="secondary" className="text-[10px] px-1.5 py-0 h-4 bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300">
              <Tag className="w-2.5 h-2.5 mr-1" />
              {passage.tag}
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-2">
          {/* Seletor de versão */}
          <Select value={selectedVersion} onValueChange={setSelectedVersion}>
            <SelectTrigger className="h-7 w-24 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ARA">ARA</SelectItem>
              <SelectItem value="ARC">ARC</SelectItem>
            </SelectContent>
          </Select>

          {/* Seletor de modo de exibição */}
          <Select value={displayMode} onValueChange={(v) => setDisplayMode(v as 'verses' | 'text')}>
            <SelectTrigger className="h-7 w-28 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="verses">Versículos</SelectItem>
              <SelectItem value="text">Texto</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Indicador de trecho */}
      {passage && isRange && (
        <div className="px-3 py-1.5 bg-blue-50 dark:bg-blue-900/20 border-b border-blue-100 dark:border-blue-800">
          <span className="text-xs text-blue-600 dark:text-blue-400">
            Trecho destacado: {verseCount} versículos ({passage.verse_start} a {passage.verse_end})
          </span>
        </div>
      )}

      {/* Conteúdo */}
      <ScrollArea className="flex-1 p-4">
        {!passage ? (
          <div className="text-center text-sm text-muted-foreground py-8">
            Selecione uma passagem no painel esquerdo
          </div>
        ) : verses.length === 0 ? (
          <div className="text-center text-sm text-muted-foreground py-8">
            Carregando versículos...
          </div>
        ) : displayMode === 'verses' ? (
          // Modo versículos
          <div className="space-y-2">
            {verses.map((verse: Verse) => {
              const inPericope = isInPericope(verse.verse_number);
              return (
                <div
                  key={verse.verse_number}
                  className={`p-2 rounded transition-colors ${
                    inPericope
                      ? 'bg-amber-100 dark:bg-amber-900/30 border-l-4 border-l-amber-500'
                      : 'hover:bg-accent'
                  }`}
                >
                  <span className={`font-semibold mr-2 ${
                    inPericope 
                      ? 'text-amber-700 dark:text-amber-400' 
                      : 'text-blue-600 dark:text-blue-400'
                  }`}>
                    {verse.verse_number}
                  </span>
                  <span className="text-sm">{verse.verse_text}</span>
                </div>
              );
            })}
          </div>
        ) : (
          // Modo texto corrido
          <div className="text-sm leading-relaxed">
            {verses.map((verse: Verse, index: number) => {
              const inPericope = isInPericope(verse.verse_number);
              return (
                <span
                  key={verse.verse_number}
                  className={inPericope ? 'bg-amber-100 dark:bg-amber-900/30 px-1 rounded' : ''}
                >
                  <sup className={`font-semibold mr-1 ${
                    inPericope 
                      ? 'text-amber-700 dark:text-amber-400' 
                      : 'text-blue-600 dark:text-blue-400'
                  }`}>
                    {verse.verse_number}
                  </sup>
                  {verse.verse_text}
                  {index < verses.length - 1 && ' '}
                </span>
              );
            })}
          </div>
        )}
      </ScrollArea>

      {/* Footer */}
      <div className="h-8 flex items-center justify-between px-3 bg-muted border-t border-border">
        <span className="text-xs text-muted-foreground">
          {passage && formatReference()}
          {passage?.tag && ` — ${passage.tag}`}
        </span>
        <span className="text-xs text-muted-foreground">
          {verses.length} versículo(s)
        </span>
      </div>
    </div>
  );
}

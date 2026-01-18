import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useUIStore } from "@/stores/uiStore";
import { toast } from "sonner";
import { ChevronLeft, ChevronRight, ChevronUp, Minimize2, Columns, FileText, Loader2, BookOpen, GripVertical, Plus, Navigation, LayoutPanelLeft } from "lucide-react";
import { TextSettingsDialog } from "@/components/TextSettingsDialog";
import { BibleVersionSelectorV2 as BibleVersionSelector } from "@/components/BibleVersionSelectorV2";
import { ReferenceSelector } from "@/components/ReferenceSelector";
import { VerseNavigationSidebar, BOOK_ABBREV_PT } from "@/components/VerseNavigationSidebar";
import { VersionSelectorSidebar } from "@/components/VersionSelectorSidebar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import { Highlighter, StickyNote } from "lucide-react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  horizontalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

const showDevelopmentToast = (feature: string) => {
  toast.info(`${feature} - Em desenvolvimento`, {
    description: "Esta funcionalidade será implementada em breve.",
    duration: 2000,
  });
};

type ViewMode = 'single' | 'multiple' | 'parallel';

// Componente de versão arrastável
interface SortableVersionProps {
  version: string;
  onRemove: (version: string) => void;
}

function SortableVersion({ version, onRemove }: SortableVersionProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: version });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex items-center gap-1 h-7 px-2 text-xs bg-accent border border-border rounded"
    >
      {/* Handle de arraste - apenas ele arrasta */}
      <div
        {...attributes}
        {...listeners}
        className="cursor-grab active:cursor-grabbing text-muted-foreground/40 hover:text-muted-foreground/60 transition-colors flex-shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        <GripVertical className="h-3 w-3" />
      </div>
      
      {/* Nome da versão */}
      <span className="flex-1">{version}</span>
      
      {/* Botão remover */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onRemove(version);
        }}
        className="hover:text-red-500 transition-colors flex-shrink-0"
      >
        ×
      </button>
    </div>
  );
}

interface BrowseWindowProps {
  simplifiedMode?: boolean;
  title?: string;
}

export function BrowseWindow({ simplifiedMode = false, title = 'Painel Exegético' }: BrowseWindowProps = {}) {
  const { 
    currentVersion, 
    setCurrentVersion, 
    toggleBrowseWindow,
    currentReference,
    setCurrentReference,
    highlightedVerses,
    currentSearchTerm,
    browseMode,
    setBrowseMode,
    parallelVersions,
    setParallelVersions,
    textSettings,
    setTextSettings,
  } = useUIStore();
  const [selectedBookCode, setSelectedBookCode] = useState(currentReference.bookAbbrev || "Mat");
  const [selectedChapter, setSelectedChapter] = useState(currentReference.chapter || 1);
  const [selectedVerse, setSelectedVerse] = useState(currentReference.verse || 1);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [viewMode, setViewMode] = useState<ViewMode>('single');
  const [selectedVersions, setSelectedVersions] = useState<string[]>([currentVersion]);
  const [showVersionSelector, setShowVersionSelector] = useState(false);
  const [verseSelectorOpen, setVerseSelectorOpen] = useState(false);
  const [verseNavSidebarOpen, setVerseNavSidebarOpen] = useState(false);
  const [versionSidebarOpen, setVersionSidebarOpen] = useState(false);
  
  // Configurar sensores para drag-and-drop de versões
  const versionSensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );
  
  // Handler para quando o arraste de versões termina
  const handleVersionDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = selectedVersions.findIndex(v => v === active.id);
      const newIndex = selectedVersions.findIndex(v => v === over.id);
      
      const newOrder = arrayMove(selectedVersions, oldIndex, newIndex);
      setSelectedVersions(newOrder);
      setParallelVersions(newOrder);
      
      toast.success("Ordem das versões atualizada", {
        description: "A nova ordem foi salva automaticamente.",
        duration: 2000,
      });
    }
  };
  
  // Refs para modo rolagem vertical
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const verseRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const isScrollingProgrammatically = useRef(false);

  // Buscar versões disponíveis do banco de dados
  const { data: versionsData } = trpc.bible.getVersions.useQuery();
  
  // Buscar livros do banco de dados
  const { data: booksData } = trpc.bible.getBooks.useQuery();

  // Buscar capítulos do livro selecionado
  const selectedBook = booksData?.find(b => b.book_code === selectedBookCode);
  const { data: chaptersData } = trpc.bible.getChapters.useQuery(
    { bookId: selectedBook?.book_id ?? 0 },
    { enabled: !!selectedBook?.book_id }
  );

  // Buscar texto do capítulo para modo versão única (quando NÃO está em scrollMode)
  const { data: chapterTextData, isLoading: isLoadingSingle } = trpc.bible.getChapterText.useQuery(
    {
      versionCode: selectedVersions[selectedVersions.length - 1] || currentVersion,
      bookCode: selectedBookCode,
      chapterNumber: selectedChapter,
    },
    { enabled: viewMode === 'single' && !textSettings.scrollMode }
  );

  // Buscar texto do livro inteiro para modo rolagem vertical
  const { data: bookTextData, isLoading: isLoadingBook } = trpc.bible.getBookText.useQuery(
    {
      versionCode: selectedVersions[selectedVersions.length - 1] || currentVersion,
      bookCode: selectedBookCode,
    },
    { enabled: viewMode === 'single' && textSettings.scrollMode }
  );

  // Buscar texto do capítulo para modo múltiplas versões
  const { data: multipleVersionsData, isLoading: isLoadingMultiple } = trpc.bible.getChapterTextMultiple.useQuery(
    {
      versionCodes: selectedVersions,
      bookCode: selectedBookCode,
      chapterNumber: selectedChapter,
    },
    { enabled: viewMode === 'multiple' && selectedVersions.length >= 1 }
  );

  // Sincronizar com currentReference do store (quando clica em resultado da busca)
  useEffect(() => {
    if (currentReference.bookAbbrev && currentReference.bookAbbrev !== selectedBookCode) {
      setSelectedBookCode(currentReference.bookAbbrev);
    }
    if (currentReference.chapter && currentReference.chapter !== selectedChapter) {
      setSelectedChapter(currentReference.chapter);
    }
    if (currentReference.verse && currentReference.verse !== selectedVerse) {
      setSelectedVerse(currentReference.verse);
    }
  }, [currentReference]);

  // Sincronizar viewMode com browseMode do store
  useEffect(() => {
    if (browseMode !== viewMode) {
      setViewMode(browseMode);
    }
  }, [browseMode]);

  // Ativar modo rolagem vertical por padrão no simplifiedMode
  useEffect(() => {
    if (simplifiedMode && !textSettings.scrollMode) {
      setTextSettings({ ...textSettings, scrollMode: true });
    }
  }, [simplifiedMode]);

  // Sincronizar selectedVersions com parallelVersions do store
  // Filtra versões inválidas que não existem no banco de dados
  useEffect(() => {
    if (viewMode === 'multiple' && parallelVersions.length > 0 && versionsData) {
      const validVersionCodes = versionsData.map(v => v.version_code);
      const validParallelVersions = parallelVersions.filter(v => validVersionCodes.includes(v));
      if (validParallelVersions.length > 0) {
        setSelectedVersions(validParallelVersions);
      } else {
        // Se nenhuma versão válida, usar a versão atual
        setSelectedVersions([currentVersion]);
      }
    }
  }, [parallelVersions, viewMode, versionsData, currentVersion]);

  // Scroll para o versículo selecionado no modo rolagem vertical
  // Ativado quando o usuário clica em um resultado da Search Window
  const [shouldScrollToVerse, setShouldScrollToVerse] = useState(false);
  const lastClickedRef = useRef<string | null>(null);

  // Detectar quando currentReference muda (clique na Search Window)
  useEffect(() => {
    if (textSettings.scrollMode && currentReference.bookAbbrev && currentReference.chapter && currentReference.verse) {
      const newRef = `${currentReference.bookAbbrev}:${currentReference.chapter}:${currentReference.verse}`;
      if (lastClickedRef.current !== newRef) {
        lastClickedRef.current = newRef;
        setShouldScrollToVerse(true);
      }
    }
  }, [currentReference, textSettings.scrollMode]);

  // Executar scroll quando bookTextData estiver carregado e shouldScrollToVerse for true
  useEffect(() => {
    // Desabilitar scroll automático no modo simplificado
    if (simplifiedMode) return;
    
    if (shouldScrollToVerse && textSettings.scrollMode && bookTextData?.verses) {
      const verseKey = `${selectedChapter}:${selectedVerse}`;
      const element = verseRefs.current.get(verseKey);
      if (element && scrollContainerRef.current) {
        // Marcar que estamos fazendo scroll programático
        isScrollingProgrammatically.current = true;
        
        // Scroll com o versículo no TOPO da tela usando scrollTop direto
        const container = scrollContainerRef.current.querySelector('[data-radix-scroll-area-viewport]');
        if (container) {
          const containerRect = container.getBoundingClientRect();
          const elementRect = element.getBoundingClientRect();
          const scrollTop = container.scrollTop + (elementRect.top - containerRect.top) - 20; // 20px de margem do topo
          container.scrollTo({ top: scrollTop, behavior: 'smooth' });
        } else {
          // Fallback para scrollIntoView
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        
        // Desmarcar após 1 segundo (tempo suficiente para o scroll completar)
        setTimeout(() => {
          isScrollingProgrammatically.current = false;
        }, 1000);
        
        setShouldScrollToVerse(false);
      }
    }
  }, [shouldScrollToVerse, textSettings.scrollMode, bookTextData, selectedChapter, selectedVerse]);

  // Estado para seleção de texto e menu de contexto
  const [selectedText, setSelectedText] = useState('');
  const [selectionRange, setSelectionRange] = useState<{
    startVerse: { chapter: number; verse: number };
    endVerse: { chapter: number; verse: number };
    text: string;
  } | null>(null);
  const { user } = useAuth();

  // Mutações para anotações e destaques
  const createAnnotation = trpc.annotations.create.useMutation({
    onSuccess: () => {
      toast.success('Anotação criada com sucesso!');
    },
    onError: (error) => {
      toast.error('Erro ao criar anotação: ' + error.message);
    }
  });

  const createHighlight = trpc.highlights.create.useMutation({
    onSuccess: () => {
      toast.success('Destaque criado com sucesso!');
    },
    onError: (error) => {
      toast.error('Erro ao criar destaque: ' + error.message);
    }
  });

  // Função para capturar seleção de texto
  const handleTextSelection = useCallback(() => {
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed) {
      setSelectedText('');
      setSelectionRange(null);
      return;
    }

    const text = selection.toString().trim();
    if (!text) {
      setSelectedText('');
      setSelectionRange(null);
      return;
    }

    setSelectedText(text);

    // Encontrar versículos de início e fim da seleção
    const range = selection.getRangeAt(0);
    const startContainer = range.startContainer;
    const endContainer = range.endContainer;

    // Encontrar o elemento de versículo mais próximo
    const findVerseElement = (node: Node): HTMLElement | null => {
      let current: Node | null = node;
      while (current) {
        if (current instanceof HTMLElement && current.hasAttribute('data-verse-key')) {
          return current;
        }
        current = current.parentElement;
      }
      return null;
    };

    const startVerseEl = findVerseElement(startContainer);
    const endVerseEl = findVerseElement(endContainer);

    if (startVerseEl && endVerseEl) {
      const startKey = startVerseEl.getAttribute('data-verse-key');
      const endKey = endVerseEl.getAttribute('data-verse-key');

      if (startKey && endKey) {
        const [startChapter, startVerse] = startKey.split(':').map(Number);
        const [endChapter, endVerse] = endKey.split(':').map(Number);

        setSelectionRange({
          startVerse: { chapter: startChapter, verse: startVerse },
          endVerse: { chapter: endChapter, verse: endVerse },
          text,
        });
      }
    }
  }, []);

  // Função para criar destaque
  const handleCreateHighlight = useCallback((color: string = '#FFFF00') => {
    if (!user || !selectionRange) {
      toast.error('Selecione um texto primeiro');
      return;
    }

    createHighlight.mutate({
      bookCode: selectedBookCode,
      startChapter: selectionRange.startVerse.chapter,
      startVerse: selectionRange.startVerse.verse,
      endChapter: selectionRange.endVerse.chapter,
      endVerse: selectionRange.endVerse.verse,
      highlightedText: selectionRange.text,
      color,
    });

    // Limpar seleção
    window.getSelection()?.removeAllRanges();
    setSelectedText('');
    setSelectionRange(null);
  }, [user, selectionRange, selectedBook, createHighlight]);

  // Função para criar anotação
  const handleCreateAnnotation = useCallback(() => {
    if (!user || !selectionRange) {
      toast.error('Selecione um texto primeiro');
      return;
    }

    // Criar anotação com texto vazio (o usuário editará depois)
    createAnnotation.mutate({
      bookCode: selectedBookCode,
      startChapter: selectionRange.startVerse.chapter,
      startVerse: selectionRange.startVerse.verse,
      endChapter: selectionRange.endVerse.chapter,
      endVerse: selectionRange.endVerse.verse,
      selectedText: selectionRange.text,
      annotationText: '',
      annotationType: 'note',
    });

    // Limpar seleção
    window.getSelection()?.removeAllRanges();
    setSelectedText('');
    setSelectionRange(null);
  }, [user, selectionRange, selectedBook, createAnnotation]);

  // Intersection Observer para detectar versículo visível no modo rolagem vertical
  useEffect(() => {
    if (!textSettings.scrollMode || !bookTextData?.verses) return;

    // Usar o container de scroll como root
    const scrollViewport = scrollContainerRef.current;
    if (!scrollViewport) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Ignorar durante scroll programático
        if (isScrollingProgrammatically.current) return;
        
        // Encontrar o versículo mais visível (maior ratio)
        const visibleEntries = entries.filter(e => e.isIntersecting);
        if (visibleEntries.length > 0) {
          // Ordenar por posição vertical (mais próximo do topo)
          const topEntry = visibleEntries.reduce((prev, curr) => {
            return curr.boundingClientRect.top < prev.boundingClientRect.top ? curr : prev;
          });
          
          const key = topEntry.target.getAttribute('data-verse-key');
          if (key) {
            const [chapter, verse] = key.split(':').map(Number);
            if (chapter !== selectedChapter) {
              setSelectedChapter(chapter);
            }
            if (verse !== selectedVerse) {
              setSelectedVerse(verse);
            }
          }
        }
      },
      {
        root: scrollViewport,
        rootMargin: '0px 0px -90% 0px', // Linha de detecção no topo (mais rápido)
        threshold: 0.01,
      }
    );

    // Observar todos os versículos
    verseRefs.current.forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, [textSettings.scrollMode, bookTextData]);

  // Atualizar currentReference no store quando seleção mudar
  useEffect(() => {
    const book = booksData?.find(b => b.book_code === selectedBookCode);
    if (book) {
      setCurrentReference({
        book: book.book_name,
        chapter: selectedChapter,
        verse: selectedVerse,
        bookAbbrev: selectedBookCode,
      });
    }
  }, [selectedBookCode, selectedChapter, selectedVerse, booksData, setCurrentReference]);

  // Filtrar livros com capítulos (que têm dados)
  const booksWithData = booksData?.filter(b => b.chapter_count > 0) || [];

  // Verificar se um versículo está destacado (resultado da busca)
  const isVerseHighlighted = (verseNum: number) => {
    const ref = `${selectedBookCode} ${selectedChapter}:${verseNum}`;
    return highlightedVerses.includes(ref);
  };

  // Handlers para o seletor de versões
  const handleVersionSelect = (version: string) => {
    if (viewMode === 'single') {
      setSelectedVersions([version]);
      setCurrentVersion(version);
    } else {
      if (!selectedVersions.includes(version)) {
        const newVersions = [...selectedVersions, version];
        setSelectedVersions(newVersions);
        // Salvar preferências no store (persiste no localStorage)
        setParallelVersions(newVersions);
      }
    }
  };

  const handleVersionDeselect = (version: string) => {
    if (viewMode === 'multiple' && selectedVersions.length > 1) {
      const newVersions = selectedVersions.filter(v => v !== version);
      setSelectedVersions(newVersions);
      // Salvar preferências no store (persiste no localStorage)
      setParallelVersions(newVersions);
    }
  };

  const toggleViewMode = () => {
    if (viewMode === 'single') {
      setViewMode('multiple');
    } else {
      setViewMode('single');
      // Manter apenas a última versão selecionada
      if (selectedVersions.length > 0) {
        const lastVersion = selectedVersions[selectedVersions.length - 1];
        setSelectedVersions([lastVersion]);
        setCurrentVersion(lastVersion);
      }
    }
  };

  // D  // Determinar se é texto hebraico/aramaico (RTL)
  // Nota: SMP usa transliteração latina, não hebraico, então não deve ser RTL
  const isHebrewVersion = (version: string) => {
    return ['BHS', 'WTT', 'WTM', 'DHE', 'HNT', 'MHT', 'TAR', 'PES', 'TAM', 'NFM', 'PJM', 'PEM', 'PMH', 'CGM', 'JDP'].includes(version);
  };

  // Determinar se é texto grego (verifica prefixo ou código exato)
  const isGreekVersion = (version: string) => {
    const greekCodes = ['BGT', 'GNT', 'LXX', 'LXXRH', 'GNM', 'LXT', 'NA28', 'NA27', 'BYZ', 'UBS5', 'UBS4', 'WHT', 'TIS', 'STE', 'SCR', 'BLM'];
    // Verifica código exato ou se começa com algum dos prefixos
    return greekCodes.some(code => version === code || version.startsWith(code + '-') || version.startsWith(code + '_'));
  };

  // Função para destacar palavras pesquisadas no texto
  // Função para tornar palavras gregas/hebraicas clicáveis
  const makeWordsClickable = (
    text: string, 
    verseId: number, 
    isGreek: boolean, 
    isHebrew: boolean
  ): React.ReactNode => {
    // Dividir texto em palavras (preservando espaços e pontuação)
    const words = text.split(/(\s+)/);
    
    // Contador de palavras reais (ignorando espaços)
    let wordCount = 0;
    
    return words.map((word, index) => {
      // Se é espaço, retornar como está sem incrementar contador
      if (/^\s+$/.test(word) || word.length === 0) {
        return word;
      }

      // Remover pontuação para verificar se é palavra válida
      const cleanWord = word.replace(/[.,;:!?·•–—\[\](){}"'“”‘’]/g, '');
      if (cleanWord.length === 0) {
        return word;
      }

      // Esta é uma palavra real, calcular posição morfológica
      // Nota: todas as posições começam em 0 no banco de dados
      const wordPosition = wordCount;
      
      // Incrementar contador DEPOIS de calcular posição
      wordCount++;
      
      // Aplicar destaque de busca se necessário
      const wordWithHighlight = highlightSearchTerm(word);
      
      return (
        <span
          key={index}
          onClick={(e) => {
            // Se Ctrl/Cmd pressionado, ativa aba Frequência
            if (e.ctrlKey || e.metaKey) {
              useUIStore.getState().setSearchQuery(cleanWord);
              useUIStore.getState().setActiveAnalysisTab('NotasCompartilhadas');
            } else {
              // Comportamento padrão: aba Análise (apenas para grego/hebraico)
              if (isGreek || isHebrew) {
                useUIStore.getState().setSelectedWord({
                  word: cleanWord,
                  verseId: verseId,
                  position: wordPosition,
                  language: isGreek ? 'grc' : 'heb',
                });
                useUIStore.getState().setActiveAnalysisTab('Analise');
              } else {
                // Para português/outras línguas, clique simples ativa Frequência
                useUIStore.getState().setSearchQuery(cleanWord);
                useUIStore.getState().setActiveAnalysisTab('NotasCompartilhadas');
              }
            }
          }}
          className="cursor-pointer hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded px-0.5 transition-colors"
          title={isGreek || isHebrew ? "Clique para ver análise morfológica | Ctrl+Clique para frequência" : "Clique para ver frequência da palavra"}
        >
          {wordWithHighlight}
        </span>
      );
    });
  };

  const highlightSearchTerm = (text: string): React.ReactNode => {
    if (!currentSearchTerm || currentSearchTerm.trim() === '') {
      return text;
    }
    
    // Dividir termos de busca (para AND e OR)
    const terms = currentSearchTerm.split(/\s+/).filter(t => t.length > 0);
    if (terms.length === 0) return text;
    
    // Criar regex para encontrar os termos (case insensitive)
    const escapedTerms = terms.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const regex = new RegExp(`(${escapedTerms.join('|')})`, 'gi');
    
    // Dividir o texto e destacar os termos
    const parts = text.split(regex);
    
    return parts.map((part, index) => {
      if (terms.some(term => part.toLowerCase() === term.toLowerCase())) {
        return (
          <span key={index} className="bg-gradient-to-r from-blue-200 to-cyan-200 dark:from-blue-700 dark:to-cyan-700 text-blue-900 dark:text-blue-100 px-0.5 rounded">
            {part}
          </span>
        );
      }
      return part;
    });
  };

  // Navegação de capítulos
  const goToPreviousChapter = () => {
    if (selectedChapter > 1) {
      setSelectedChapter(selectedChapter - 1);
      setSelectedVerse(1);
    }
  };

  const goToNextChapter = () => {
    const maxChapter = selectedBook?.chapter_count || 50;
    if (selectedChapter < maxChapter) {
      setSelectedChapter(selectedChapter + 1);
      setSelectedVerse(1);
    }
  };

  // Obter título do capítulo
  const getChapterTitle = () => {
    const bookName = selectedBook?.book_name || selectedBookCode;
    return `${bookName} ${selectedChapter}`;
  };

  const isLoading = textSettings.scrollMode 
    ? isLoadingBook 
    : (viewMode === 'single' ? isLoadingSingle : isLoadingMultiple);

  // Registrar ref de versículo para modo rolagem
  const setVerseRef = useCallback((key: string, element: HTMLDivElement | null) => {
    if (element) {
      verseRefs.current.set(key, element);
    } else {
      verseRefs.current.delete(key);
    }
  }, []);

  return (
    <div className="flex flex-col h-full bg-card overflow-hidden border border-border">
      {/* Faixa única consolidada - altura maior */}
      {controlsVisible && (
        <>
          <div className={`flex-shrink-0 flex items-center gap-2 px-4 border-b border-border flex-wrap ${simplifiedMode ? 'h-10 bg-gradient-to-r from-blue-500 to-cyan-500' : 'h-16 bg-background'}`}>
            {/* Título - apenas no modo normal */}
            {!simplifiedMode && (
              <div className="flex items-center gap-2 mr-4">
                <LayoutPanelLeft className="h-6 w-6 text-blue-500" />
                <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">{title}</h2>
              </div>
            )}
            
            {/* Texto "Selecione o verso" - apenas no modo simplificado */}
            {simplifiedMode && (
              <span className="text-sm font-medium text-white mr-2">Selecione o verso</span>
            )}

            {/* Caixa-resumo clicável: NVI · Gn 4:17 - logo após o título */}
            <div className={`flex items-center gap-2 rounded border ${simplifiedMode ? 'h-6 px-3 bg-transparent border-white' : 'h-8 px-4 bg-background border-transparent bg-clip-padding'}`} style={!simplifiedMode ? { borderImage: 'linear-gradient(to right, #3b82f6, #06b6d4) 1' } : {}}>
              <button
                onClick={() => setVersionSidebarOpen(true)}
                className={`font-semibold transition-all ${simplifiedMode ? 'text-[10px] text-white' : 'text-xs bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent hover:from-blue-600 hover:to-cyan-600'}`}
              >
                {selectedVersions[selectedVersions.length - 1] || currentVersion}
              </button>
              <span className={`${simplifiedMode ? 'text-[10px] text-white' : 'text-xs text-muted-foreground'}`}>·</span>
              <button
                onClick={() => setVerseNavSidebarOpen(true)}
                className={`font-medium transition-colors ${simplifiedMode ? 'text-[10px] text-white' : 'text-xs text-foreground hover:text-blue-600'}`}
              >
                {BOOK_ABBREV_PT[selectedBookCode] || selectedBookCode} {selectedChapter}:{selectedVerse}
              </button>
            </div>
            
            {/* Dois botões separados para modo de visualização - apenas ícones */}
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className={`p-0 ${simplifiedMode ? 'h-6 w-6 border-white hover:bg-white/20' : 'h-8 w-8'} ${viewMode === 'single' && !simplifiedMode ? 'bg-muted' : ''}`}
                  onClick={() => {
                    if (viewMode === 'multiple') {
                      // Ao voltar para visualização única: usar PRIMEIRA versão da lista
                      const firstVersion = selectedVersions[0] || currentVersion;
                      setViewMode('single');
                      setSelectedVersions([firstVersion]);
                      setCurrentVersion(firstVersion);
                      setBrowseMode('single');
                    }
                  }}
                >
                  <FileText className={`${simplifiedMode ? 'h-3 w-3' : 'h-4 w-4'} ${viewMode === 'single' && simplifiedMode ? 'text-blue-500' : simplifiedMode ? 'text-white' : ''}`} />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Versão Única (Leitura)</p>
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className={`p-0 ${simplifiedMode ? 'h-6 w-6 border-white hover:bg-white/20' : 'h-8 w-8'} ${viewMode === 'multiple' && !simplifiedMode ? 'bg-muted' : ''}`}
                  onClick={() => {
                    if (viewMode === 'single') {
                      // Ao entrar no modo comparação: adicionar versão atual + versão padrão inteligente
                      const currentBook = booksData?.find(b => b.book_code === selectedBookCode);
                      const isOT = currentBook && currentBook.book_order <= 39;
                      const defaultVersion = isOT ? 'WTT' : 'NA28';
                      
                      // Se já tem preferências salvas, usar elas
                      if (parallelVersions.length > 0) {
                        setSelectedVersions(parallelVersions);
                      } else {
                        // Senão, usar versão atual + padrão
                        const newVersions = [currentVersion];
                        if (currentVersion !== defaultVersion) {
                          newVersions.push(defaultVersion);
                        }
                        setSelectedVersions(newVersions);
                        setParallelVersions(newVersions);
                      }
                      
                      setViewMode('multiple');
                      setBrowseMode('multiple');
                    }
                  }}
                >
                  <Columns className={`${simplifiedMode ? 'h-3 w-3' : 'h-4 w-4'} ${viewMode === 'multiple' && simplifiedMode ? 'text-blue-500' : simplifiedMode ? 'text-white' : ''}`} />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Múltiplas Versões (Comparação)</p>
              </TooltipContent>
            </Tooltip>

            {/* Engrenagem após os botões de modo */}
            <div>
              <TextSettingsDialog
                settings={textSettings}
                onSettingsChange={setTextSettings}
                simplifiedMode={simplifiedMode}
              />
            </div>

            {/* Setas de navegação - ocultas no modo rolagem vertical */}
            {!textSettings.scrollMode && (
              <div className="flex items-center gap-0.5 ml-auto">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-6 w-6 p-0"
                  onClick={goToPreviousChapter}
                  disabled={selectedChapter <= 1}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-6 w-6 p-0"
                  onClick={goToNextChapter}
                  disabled={selectedChapter >= (selectedBook?.chapter_count || 50)}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>

          {/* Versões selecionadas (modo múltiplas versões) - altura fixa */}
          {viewMode === 'multiple' && selectedVersions.length > 1 && (
            <DndContext
              sensors={versionSensors}
              collisionDetection={closestCenter}
              onDragEnd={handleVersionDragEnd}
            >
              <div className="flex-shrink-0 flex items-center gap-2 px-4 py-3 border-b border-border bg-background flex-wrap">
                <span className="text-[10px] text-muted-foreground">Comparando:</span>
                <SortableContext
                  items={selectedVersions}
                  strategy={horizontalListSortingStrategy}
                >
                  {selectedVersions.map((version) => (
                    <SortableVersion
                      key={version}
                      version={version}
                      onRemove={handleVersionDeselect}
                    />
                  ))}
                </SortableContext>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-5 w-5 p-0 text-[10px] bg-accent border-border hover:bg-muted text-muted-foreground hover:text-foreground"
                  onClick={() => setShowVersionSelector(true)}
                  title="Adicionar versão"
                >
                  <Plus className="h-3 w-3" />
                </Button>
              </div>
            </DndContext>
          )}
        </>
      )}

      {/* Bible text display - área flexível com scroll */}
      <div className="flex-1 min-h-0 overflow-y-auto scrollbar-hide bg-white" ref={scrollContainerRef}>
          <ContextMenu>
            <ContextMenuTrigger asChild>
              <div 
                className="px-8 py-4 select-text cursor-text text-foreground" 
                onMouseUp={handleTextSelection}
              >
            {isLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-6 w-6 animate-spin text-slate-400" />
                <span className="ml-2 text-slate-500">Carregando...</span>
              </div>
            ) : textSettings.scrollMode && viewMode === 'single' ? (
              // Modo Rolagem Vertical - Livro inteiro
              <div>
                {bookTextData?.verses && bookTextData.verses.length > 0 ? (
                  (() => {
                    const version = selectedVersions[selectedVersions.length - 1] || currentVersion;
                    const isHebrew = isHebrewVersion(version);
                    const isGreek = isGreekVersion(version);
                    let currentChapter = 0;
                    
                    return bookTextData.verses.map((verse, index) => {
                      const showChapterHeader = verse.chapter_number !== currentChapter;
                      currentChapter = verse.chapter_number;
                      const verseKey = `${verse.chapter_number}:${verse.verse_number}`;
                      
                      return (
                        <div key={index}>
                          {showChapterHeader && (
                            <div className="text-lg font-bold bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent mt-6 mb-3 first:mt-0">
                              {selectedBook?.book_name || (BOOK_ABBREV_PT[selectedBookCode] || selectedBookCode)} {verse.chapter_number}
                            </div>
                          )}
                          <div 
                            ref={(el) => setVerseRef(verseKey, el)}
                            data-verse-key={verseKey}
                            className={`leading-relaxed ${isHebrew ? 'text-right font-hebrew' : ''} ${isGreek ? 'font-greek' : ''}`}
                            dir={isHebrew ? 'rtl' : 'ltr'}
                            style={{
                              fontFamily: textSettings.fontFamily,
                              fontSize: `${textSettings.fontSize}px`,
                              marginBottom: `${textSettings.verseSpacing}px`,
                            }}
                          >
                            <sup className="text-primary mr-1" style={{ fontSize: `${textSettings.fontSize * 0.7}px` }}>{verse.verse_number}</sup>
                            <span 
                              className={`${
                              !simplifiedMode && verse.chapter_number === selectedChapter && verse.verse_number === selectedVerse 
                                ? 'bg-accent' 
                                : ''
                            }`}
                              style={{
                                wordBreak: 'keep-all',
                                whiteSpace: 'pre-wrap',
                                unicodeBidi: 'plaintext'
                              }}
                            >
                              {makeWordsClickable(verse.verse_text, verse.verse_id, isGreek, isHebrew)}
                            </span>
                          </div>
                        </div>
                      );
                    });
                  })()
                ) : (
                  <div className="text-center text-slate-500 py-8">
                    <p>Nenhum versículo encontrado para esta seleção.</p>
                    <p className="text-xs mt-2">Versão: {selectedVersions[selectedVersions.length - 1] || currentVersion}</p>
                    <p className="text-xs">Livro: {BOOK_ABBREV_PT[selectedBookCode] || selectedBookCode}</p>
                  </div>
                )}
              </div>
            ) : viewMode === 'single' ? (
              // Modo Versão Única - Leitura integral (paginado)
              <div>
                {chapterTextData?.verses && chapterTextData.verses.length > 0 ? (
                  chapterTextData.verses.map((verse, index) => {
                    const version = selectedVersions[selectedVersions.length - 1] || currentVersion;
                    const isHebrew = isHebrewVersion(version);
                    const isGreek = isGreekVersion(version);
                    
                    return (
                      <div 
                        key={index} 
                        className={`leading-relaxed ${isHebrew ? 'text-right font-hebrew' : ''} ${isGreek ? 'font-greek' : ''}`}
                        dir={isHebrew ? 'rtl' : 'ltr'}
                        style={{
                          fontFamily: textSettings.fontFamily,
                          fontSize: `${textSettings.fontSize}px`,
                          marginBottom: `${textSettings.verseSpacing}px`,
                        }}
                      >
                        <sup className="text-primary mr-1" style={{ fontSize: `${textSettings.fontSize * 0.7}px` }}>{verse.verse_number}</sup>
                        <span 
                          className={`${
                          !simplifiedMode && verse.verse_number === selectedVerse 
                            ? 'bg-accent' 
                            : ''
                        }`}
                          style={{
                            wordBreak: 'keep-all',
                            whiteSpace: 'pre-wrap',
                            unicodeBidi: 'plaintext'
                          }}
                        >
                          {makeWordsClickable(verse.verse_text, verse.verse_id, isGreek, isHebrew)}
                        </span>
                      </div>
                    );
                  })
                ) : (
                  <div className="text-center text-slate-500 py-8">
                    <p>Nenhum versículo encontrado para esta seleção.</p>
                    <p className="text-xs mt-2">Versão: {selectedVersions[selectedVersions.length - 1] || currentVersion}</p>
                    <p className="text-xs">Livro: {BOOK_ABBREV_PT[selectedBookCode] || selectedBookCode} | Capítulo: {selectedChapter}</p>
                  </div>
                )}
              </div>
            ) : (
              // Modo Múltiplas Versões - Comparação
              <div className="space-y-4">
                {multipleVersionsData?.groupedVerses && Object.keys(multipleVersionsData.groupedVerses).length > 0 ? (
                  Object.entries(multipleVersionsData.groupedVerses)
                    .sort(([a], [b]) => Number(a) - Number(b))
                    .map(([verseNum, versions]) => (
                      <div key={verseNum} className="border-b pb-3 last:border-b-0">
                        <div className="text-xs text-muted-foreground mb-2">
                          {BOOK_ABBREV_PT[selectedBookCode] || selectedBookCode} {selectedChapter}:{verseNum}
                        </div>
                        {/* Ordenar versões conforme selectedVersions */}
                        {selectedVersions.map((versionCode) => {
                          const v = versions.find(ver => ver.version_code === versionCode);
                          if (!v) return null;
                          
                          const isHebrew = isHebrewVersion(v.version_code);
                          const isGreek = isGreekVersion(v.version_code);
                          
                          return (
                            <div key={versionCode} className="flex items-start gap-2 mb-2">
                              <span className="text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded shrink-0">
                                {v.version_code}
                              </span>
                              <span 
                                className={`flex-1 ${isHebrew ? 'font-hebrew text-right' : ''} ${isGreek ? 'font-greek' : ''}`}
                                dir={isHebrew ? 'rtl' : 'ltr'}
                               style={{
                                 fontFamily: textSettings.fontFamily,
                                 fontSize: `${textSettings.fontSize}px`,
                                 wordBreak: 'keep-all',
                                 whiteSpace: 'pre-wrap',
                                 unicodeBidi: 'plaintext'
                               }}
                             >
                               {makeWordsClickable(v.verse_text, v.verse_id, isGreek, isHebrew)}
                             </span>
                            </div>
                          );
                        })}
                      </div>
                    ))
                ) : (
                  <div className="text-center text-slate-500 py-8">
                    <p>Nenhum versículo encontrado para comparação.</p>
                    <p className="text-xs mt-2">Versões: {selectedVersions.join(', ')}</p>
                    <p className="text-xs">Livro: {BOOK_ABBREV_PT[selectedBookCode] || selectedBookCode} | Capítulo: {selectedChapter}</p>
                  </div>
                )}
              </div>
            )}
              </div>
            </ContextMenuTrigger>
            <ContextMenuContent className="w-48">
              <ContextMenuItem 
                onClick={() => handleCreateHighlight('#FFFF00')}
                disabled={!selectedText || !user}
                className="flex items-center gap-2"
              >
                <Highlighter className="h-4 w-4" />
                <span>Realçar (Amarelo)</span>
              </ContextMenuItem>
              <ContextMenuItem 
                onClick={() => handleCreateHighlight('#90EE90')}
                disabled={!selectedText || !user}
                className="flex items-center gap-2"
              >
                <Highlighter className="h-4 w-4 text-green-500" />
                <span>Realçar (Verde)</span>
              </ContextMenuItem>
              <ContextMenuItem 
                onClick={() => handleCreateHighlight('#ADD8E6')}
                disabled={!selectedText || !user}
                className="flex items-center gap-2"
              >
                <Highlighter className="h-4 w-4 text-blue-500" />
                <span>Realçar (Azul)</span>
              </ContextMenuItem>
              <ContextMenuItem 
                onClick={() => handleCreateHighlight('#FFB6C1')}
                disabled={!selectedText || !user}
                className="flex items-center gap-2"
              >
                <Highlighter className="h-4 w-4 text-pink-500" />
                <span>Realçar (Rosa)</span>
              </ContextMenuItem>
              <ContextMenuItem 
                onClick={handleCreateAnnotation}
                disabled={!selectedText || !user}
                className="flex items-center gap-2"
              >
                <StickyNote className="h-4 w-4" />
                <span>Anotar</span>
              </ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
      </div>

      {/* Status bar - altura fixa */}
      <div className="flex-shrink-0 flex items-center justify-between px-2 py-1 bg-background border-t border-border text-[10px] text-muted-foreground">
        <span>{selectedVersions[selectedVersions.length - 1] || currentVersion}</span>
        <span>{selectedBook?.book_name || (BOOK_ABBREV_PT[selectedBookCode] || selectedBookCode)} {selectedChapter}:{selectedVerse}</span>
      </div>
      
      {/* Sidebars de navegação */}
      <VerseNavigationSidebar 
        open={verseNavSidebarOpen} 
        onClose={() => setVerseNavSidebarOpen(false)}
      />
      <VersionSelectorSidebar 
        open={versionSidebarOpen || showVersionSelector} 
        onClose={() => {
          setVersionSidebarOpen(false);
          setShowVersionSelector(false);
        }}
        onVersionSelect={handleVersionSelect}
      />
    </div>
  );
}

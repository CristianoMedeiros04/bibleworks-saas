import { useState, useEffect, useRef } from 'react';
import { Link, useParams } from 'wouter';
import { LibraryLayout } from '@/components/LibraryLayout';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  BookOpen,
  ChevronRight,
  ChevronLeft,
  List,
  Play,
  Pause,
  Volume2,
  VolumeX,
  SkipBack,
  SkipForward,
  Headphones,
  PanelLeftClose,
  PanelLeft,
  User
} from 'lucide-react';
import {
  getBookById,
  getBookChapter,
  formatDuration,
  type BookDetail,
  type BookChapter
} from '@/services/sermonIndexApi';

export default function BookReaderPage() {
  const params = useParams<{ id: string }>();
  const [book, setBook] = useState<BookDetail | null>(null);
  const [chapter, setChapter] = useState<BookChapter | null>(null);
  const [loading, setLoading] = useState(true);
  const [chapterLoading, setChapterLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeChapter, setActiveChapter] = useState(1);
  const [indexOpen, setIndexOpen] = useState(true);
  
  // Audio player state
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    if (params.id) {
      loadBook(params.id);
    }
  }, [params.id]);

  async function loadBook(id: string) {
    setLoading(true);
    setError(null);
    try {
      const data = await getBookById(id);
      setBook(data);
      // Carregar primeiro capítulo automaticamente
      if (data.chapters && data.chapters.length > 0) {
        await loadChapter(id, 1);
      }
    } catch (err) {
      console.error('Error loading book:', err);
      setError('Não foi possível carregar o livro. Tente novamente.');
    } finally {
      setLoading(false);
    }
  }

  async function loadChapter(bookId: string, chapterNum: number) {
    setChapterLoading(true);
    try {
      const data = await getBookChapter(bookId, chapterNum);
      setChapter(data);
      setActiveChapter(chapterNum);
      // Reset audio when chapter changes
      setIsPlaying(false);
      setCurrentTime(0);
      // Scroll to top of content
      const contentArea = document.getElementById('chapter-content');
      if (contentArea) {
        contentArea.scrollTop = 0;
      }
    } catch (err) {
      console.error('Error loading chapter:', err);
    } finally {
      setChapterLoading(false);
    }
  }

  function selectChapter(chapterNum: number) {
    if (params.id && chapterNum !== activeChapter) {
      loadChapter(params.id, chapterNum);
    }
  }

  // Audio player functions
  function togglePlay() {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  }

  function handleTimeUpdate() {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  }

  function handleLoadedMetadata() {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  }

  function handleSeek(e: React.ChangeEvent<HTMLInputElement>) {
    const time = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  }

  function handleVolumeChange(e: React.ChangeEvent<HTMLInputElement>) {
    const vol = parseFloat(e.target.value);
    setVolume(vol);
    if (audioRef.current) {
      audioRef.current.volume = vol;
    }
    setIsMuted(vol === 0);
  }

  function toggleMute() {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.volume = volume || 0.5;
        setIsMuted(false);
      } else {
        audioRef.current.volume = 0;
        setIsMuted(true);
      }
    }
  }

  function skip(seconds: number) {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.max(0, Math.min(duration, currentTime + seconds));
    }
  }

  const totalChapters = book?.chapters?.length || 0;
  const hasPrevious = activeChapter > 1;
  const hasNext = activeChapter < totalChapters;

  function goToPrevious() {
    if (hasPrevious && params.id) {
      loadChapter(params.id, activeChapter - 1);
    }
  }

  function goToNext() {
    if (hasNext && params.id) {
      loadChapter(params.id, activeChapter + 1);
    }
  }

  // Formatar texto removendo tags <p> e convertendo para parágrafos
  function formatText(text: string): string {
    if (!text) return '';
    // Substituir <p> por quebras de linha duplas
    return text
      .replace(/<p>/gi, '\n\n')
      .replace(/<\/p>/gi, '')
      .replace(/<br\s*\/?>/gi, '\n')
      .trim();
  }

  if (loading) {
    return (
      <LibraryLayout>
        <div className="space-y-6">
          <Skeleton className="h-8 w-64" />
          <div className="flex gap-4 h-[calc(100vh-200px)]">
            <Skeleton className="w-64 h-full" />
            <Skeleton className="flex-1 h-full" />
          </div>
        </div>
      </LibraryLayout>
    );
  }

  if (error || !book) {
    return (
      <LibraryLayout>
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <BookOpen className="w-16 h-16 text-muted-foreground mb-4" />
          <h2 className="text-xl font-semibold text-foreground mb-2">
            {error || 'Livro não encontrado'}
          </h2>
          <p className="text-muted-foreground mb-4">
            O livro que você está procurando não está disponível.
          </p>
          <Link href="/library/books">
            <Button>Voltar para Livros</Button>
          </Link>
        </div>
      </LibraryLayout>
    );
  }

  const isAudioBook = book?.mediaType === 'AUDIO' && chapter?.streamUrl;

  return (
    <LibraryLayout>
      <div className="flex flex-col h-[calc(100vh-120px)]">
        {/* Header com breadcrumb e informações do livro */}
        <div className="flex-shrink-0 pb-4 border-b border-border">
          <nav className="flex items-center text-sm text-muted-foreground mb-3 flex-wrap">
            <Link href="/library" className="hover:text-foreground transition-colors">
              Biblioteca
            </Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <Link href="/library/books" className="hover:text-foreground transition-colors">
              Livros
            </Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-foreground line-clamp-1">{book.title}</span>
          </nav>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIndexOpen(!indexOpen)}
                className="text-muted-foreground hover:text-foreground"
                title={indexOpen ? 'Recolher índice' : 'Expandir índice'}
              >
                {indexOpen ? <PanelLeftClose className="w-5 h-5" /> : <PanelLeft className="w-5 h-5" />}
              </Button>
              <div>
                <h1 className="text-lg font-semibold text-foreground line-clamp-1">
                  {book.title}
                </h1>
                <Link href={`/library/speaker/${book.contributorSlug}`}>
                  <p className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {book.contributorFullName}
                  </p>
                </Link>
              </div>
            </div>
            <div className="text-sm text-muted-foreground">
              Capítulo {activeChapter} de {totalChapters}
            </div>
          </div>
        </div>

        {/* Layout principal com índice e conteúdo */}
        <div className="flex flex-1 overflow-hidden mt-4 gap-4">
          {/* Painel de índice (recolhível) */}
          <div 
            className={`flex-shrink-0 transition-all duration-300 ease-in-out ${
              indexOpen ? 'w-72' : 'w-0'
            } overflow-hidden`}
          >
            <div className="w-72 h-full bg-muted/30 border border-border rounded-lg overflow-hidden flex flex-col">
              {/* Header do índice */}
              <div className="flex-shrink-0 p-3 border-b border-border bg-muted/50">
                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <List className="w-4 h-4 text-emerald-500" />
                  Índice
                </div>
              </div>
              
              {/* Lista de capítulos */}
              <ScrollArea className="flex-1">
                <div className="p-2">
                  {book.chapters?.map((ch) => (
                    <button
                      key={ch.number}
                      onClick={() => selectChapter(ch.number)}
                      className={`w-full text-left px-3 py-2.5 rounded-md text-sm transition-colors mb-1 ${
                        activeChapter === ch.number
                          ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 font-medium'
                          : 'hover:bg-muted text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className={`w-6 h-6 flex-shrink-0 rounded-full flex items-center justify-center text-xs ${
                          activeChapter === ch.number
                            ? 'bg-emerald-500 text-white'
                            : 'bg-muted text-muted-foreground'
                        }`}>
                          {ch.number}
                        </span>
                        <span className="line-clamp-2">{ch.title || `Capítulo ${ch.number}`}</span>
                      </span>
                    </button>
                  ))}
                </div>
              </ScrollArea>
            </div>
          </div>

          {/* Painel de conteúdo principal */}
          <div className="flex-1 flex flex-col overflow-hidden bg-background border border-border rounded-lg">
            {/* Player de áudio (se for audiobook) */}
            {isAudioBook && (
              <div className="flex-shrink-0 p-4 border-b border-border bg-muted/30">
                <audio
                  ref={audioRef}
                  src={chapter.streamUrl}
                  onTimeUpdate={handleTimeUpdate}
                  onLoadedMetadata={handleLoadedMetadata}
                  onEnded={() => setIsPlaying(false)}
                />
                
                <div className="flex items-center gap-2 mb-3 text-sm text-muted-foreground">
                  <Headphones className="w-4 h-4 text-purple-500" />
                  <span>Versão em Áudio</span>
                </div>

                {/* Progress bar */}
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs text-muted-foreground w-12 text-right">
                    {formatDuration(Math.floor(currentTime))}
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={duration || 100}
                    value={currentTime}
                    onChange={handleSeek}
                    className="flex-1 h-2 bg-muted rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-purple-500 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer"
                  />
                  <span className="text-xs text-muted-foreground w-12">
                    {formatDuration(Math.floor(duration))}
                  </span>
                </div>

                {/* Controls */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={toggleMute}
                      className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                    </button>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.1}
                      value={isMuted ? 0 : volume}
                      onChange={handleVolumeChange}
                      className="w-20 h-1.5 bg-muted rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-purple-500 [&::-webkit-slider-thumb]:rounded-full"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => skip(-10)}
                      className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <SkipBack className="w-5 h-5" />
                    </button>
                    <button
                      onClick={togglePlay}
                      className="w-10 h-10 rounded-full bg-purple-500 hover:bg-purple-600 text-white flex items-center justify-center transition-colors"
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                    </button>
                    <button
                      onClick={() => skip(10)}
                      className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <SkipForward className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="w-24" />
                </div>
              </div>
            )}

            {/* Header do capítulo */}
            <div className="flex-shrink-0 p-4 border-b border-border">
              <h2 className="text-lg font-semibold text-foreground">
                {chapter?.title || `Capítulo ${activeChapter}`}
              </h2>
            </div>

            {/* Conteúdo do capítulo */}
            <ScrollArea id="chapter-content" className="flex-1">
              <div className="p-6 md:p-8">
                {chapterLoading ? (
                  <div className="space-y-4">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                  </div>
                ) : (
                  <div 
                    className="prose prose-lg dark:prose-invert max-w-none"
                    style={{ 
                      fontFamily: 'Georgia, "Times New Roman", serif',
                      fontSize: '1.1rem',
                      lineHeight: '1.9'
                    }}
                  >
                    {chapter?.text ? (
                      formatText(chapter.text).split('\n\n').map((paragraph, index) => (
                        paragraph.trim() && (
                          <p key={index} className="mb-4 text-foreground">
                            {paragraph.trim()}
                          </p>
                        )
                      ))
                    ) : (
                      <p className="text-muted-foreground italic">
                        Conteúdo do capítulo não disponível em texto.
                      </p>
                    )}
                  </div>
                )}
              </div>
            </ScrollArea>

            {/* Navegação entre capítulos */}
            <div className="flex-shrink-0 p-4 border-t border-border bg-muted/30 flex items-center justify-between">
              <Button
                variant="outline"
                size="sm"
                onClick={goToPrevious}
                disabled={!hasPrevious}
                className="flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" />
                Anterior
              </Button>
              
              <span className="text-sm text-muted-foreground">
                {activeChapter} / {totalChapters}
              </span>

              <Button
                variant="outline"
                size="sm"
                onClick={goToNext}
                disabled={!hasNext}
                className="flex items-center gap-1"
              >
                Próximo
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </LibraryLayout>
  );
}

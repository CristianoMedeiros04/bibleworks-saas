import { useState, useEffect, useRef } from 'react';
import { Link, useParams, useLocation } from 'wouter';
import { LibraryLayout } from '@/components/LibraryLayout';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  BookOpen,
  ChevronRight,
  ChevronLeft,
  ArrowLeft,
  List,
  Play,
  Pause,
  Volume2,
  VolumeX,
  SkipBack,
  SkipForward,
  Headphones
} from 'lucide-react';
import {
  getBookById,
  getBookChapter,
  formatDuration,
  type BookDetail,
  type BookChapter
} from '@/services/sermonIndexApi';

export default function BookChapterPage() {
  const params = useParams<{ id: string; number: string }>();
  const [, setLocation] = useLocation();
  const [book, setBook] = useState<BookDetail | null>(null);
  const [chapter, setChapter] = useState<BookChapter | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Audio player state
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);

  const chapterNumber = parseInt(params.number || '1', 10);

  useEffect(() => {
    if (params.id) {
      loadBook(params.id);
    }
  }, [params.id]);

  useEffect(() => {
    if (params.id && params.number) {
      loadChapter(params.id, chapterNumber);
    }
  }, [params.id, params.number]);

  async function loadBook(id: string) {
    try {
      const data = await getBookById(id);
      setBook(data);
    } catch (err) {
      console.error('Error loading book:', err);
    }
  }

  async function loadChapter(bookId: string, chapterNum: number) {
    setLoading(true);
    setError(null);
    try {
      const data = await getBookChapter(bookId, chapterNum);
      setChapter(data);
      // Reset audio when chapter changes
      setIsPlaying(false);
      setCurrentTime(0);
    } catch (err) {
      console.error('Error loading chapter:', err);
      setError('Não foi possível carregar o capítulo. Tente novamente.');
    } finally {
      setLoading(false);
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
  const hasPrevious = chapterNumber > 1;
  const hasNext = chapterNumber < totalChapters;

  function goToPrevious() {
    if (hasPrevious && params.id) {
      setLocation(`/library/book/${params.id}/chapter/${chapterNumber - 1}`);
    }
  }

  function goToNext() {
    if (hasNext && params.id) {
      setLocation(`/library/book/${params.id}/chapter/${chapterNumber + 1}`);
    }
  }

  if (loading) {
    return (
      <LibraryLayout>
        <div className="space-y-6">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-96 w-full" />
        </div>
      </LibraryLayout>
    );
  }

  if (error || !chapter) {
    return (
      <LibraryLayout>
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <BookOpen className="w-16 h-16 text-muted-foreground mb-4" />
          <h2 className="text-xl font-semibold text-foreground mb-2">
            {error || 'Capítulo não encontrado'}
          </h2>
          <p className="text-muted-foreground mb-4">
            O capítulo que você está procurando não está disponível.
          </p>
          <Link href={`/library/book/${params.id}`}>
            <Button>Voltar para o Livro</Button>
          </Link>
        </div>
      </LibraryLayout>
    );
  }

  const isAudioBook = book?.mediaType === 'AUDIO' && chapter.streamUrl;

  return (
    <LibraryLayout>
      <div className="space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center text-sm text-muted-foreground flex-wrap">
          <Link href="/library" className="hover:text-foreground transition-colors">
            Biblioteca
          </Link>
          <ChevronRight className="w-4 h-4 mx-2" />
          <Link href="/library/books" className="hover:text-foreground transition-colors">
            Livros
          </Link>
          <ChevronRight className="w-4 h-4 mx-2" />
          <Link href={`/library/book/${params.id}`} className="hover:text-foreground transition-colors line-clamp-1">
            {book?.title || 'Livro'}
          </Link>
          <ChevronRight className="w-4 h-4 mx-2" />
          <span className="text-foreground">Capítulo {chapterNumber}</span>
        </nav>

        {/* Header do capítulo */}
        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-xl p-5 border border-emerald-100 dark:border-emerald-800">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <Link href={`/library/book/${params.id}`}>
                <Button variant="ghost" size="icon" className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-100">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <div>
                <p className="text-sm text-muted-foreground">{book?.title}</p>
                <h1 className="text-xl font-semibold text-foreground">
                  {chapter.title || `Capítulo ${chapterNumber}`}
                </h1>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <List className="w-4 h-4" />
              Capítulo {chapterNumber} de {totalChapters}
            </div>
          </div>
        </div>

        {/* Player de áudio (se for audiobook) */}
        {isAudioBook && (
          <div className="bg-background border border-border rounded-xl p-5">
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
            <div className="flex items-center gap-3 mb-4">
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
                  className="w-12 h-12 rounded-full bg-purple-500 hover:bg-purple-600 text-white flex items-center justify-center transition-colors"
                >
                  {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                </button>
                <button
                  onClick={() => skip(10)}
                  className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <SkipForward className="w-5 h-5" />
                </button>
              </div>

              <div className="w-24" /> {/* Spacer for centering */}
            </div>
          </div>
        )}

        {/* Conteúdo do capítulo */}
        <div className="bg-background border border-border rounded-xl p-6 md:p-8">
          <div 
            className="prose prose-lg dark:prose-invert max-w-none leading-relaxed"
            style={{ 
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontSize: '1.1rem',
              lineHeight: '1.8'
            }}
          >
            {chapter.text ? (
              <div className="whitespace-pre-wrap">
                {chapter.text}
              </div>
            ) : (
              <p className="text-muted-foreground italic">
                Conteúdo do capítulo não disponível em texto.
              </p>
            )}
          </div>
        </div>

        {/* Navegação entre capítulos */}
        <div className="flex items-center justify-between py-4">
          <Button
            variant="outline"
            onClick={goToPrevious}
            disabled={!hasPrevious}
            className="flex items-center gap-2"
          >
            <ChevronLeft className="w-4 h-4" />
            Capítulo Anterior
          </Button>
          
          <Link href={`/library/book/${params.id}`}>
            <Button variant="ghost" className="flex items-center gap-2">
              <List className="w-4 h-4" />
              Ver Todos os Capítulos
            </Button>
          </Link>

          <Button
            variant="outline"
            onClick={goToNext}
            disabled={!hasNext}
            className="flex items-center gap-2"
          >
            Próximo Capítulo
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </LibraryLayout>
  );
}

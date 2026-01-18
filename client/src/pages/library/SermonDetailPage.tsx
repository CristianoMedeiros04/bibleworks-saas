import { useState, useEffect, useRef } from 'react';
import { Link, useParams } from 'wouter';
import { LibraryLayout } from '@/components/LibraryLayout';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  Play,
  Pause,
  Volume2,
  VolumeX,
  SkipBack,
  SkipForward,
  Download,
  Share2,
  User,
  Clock,
  Eye,
  BookOpen,
  Tag,
  FileText,
  ChevronRight
} from 'lucide-react';
import {
  getSermonById,
  formatDuration,
  formatViews,
  type SermonDetail
} from '@/services/sermonIndexApi';
import { useAudioPlayer } from '@/contexts/AudioPlayerContext';
import { ListMusic } from 'lucide-react';

export default function SermonDetailPage() {
  const params = useParams<{ id: string }>();
  const [sermon, setSermon] = useState<SermonDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { playTrack, currentTrack, isPlaying: globalIsPlaying, togglePlay: globalTogglePlay } = useAudioPlayer();
  
  // Audio player state
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    if (params.id) {
      loadSermon(params.id);
    }
  }, [params.id]);

  async function loadSermon(id: string) {
    setLoading(true);
    setError(null);
    try {
      const data = await getSermonById(id);
      setSermon(data);
    } catch (err) {
      console.error('Error loading sermon:', err);
      setError('Não foi possível carregar o sermão. Tente novamente.');
    } finally {
      setLoading(false);
    }
  }

  // Audio player functions
  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vol = parseFloat(e.target.value);
    setVolume(vol);
    if (audioRef.current) {
      audioRef.current.volume = vol;
    }
    setIsMuted(vol === 0);
  };

  const toggleMute = () => {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.volume = volume || 1;
        setIsMuted(false);
      } else {
        audioRef.current.volume = 0;
        setIsMuted(true);
      }
    }
  };

  const skipBackward = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.max(0, currentTime - 10);
    }
  };

  const skipForward = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.min(duration, currentTime + 10);
    }
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (loading) {
    return (
      <LibraryLayout>
        <div className="space-y-6">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-24 w-full rounded-xl" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <Skeleton className="h-48 w-full" />
              <Skeleton className="h-96 w-full" />
            </div>
            <div className="space-y-6">
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-32 w-full" />
            </div>
          </div>
        </div>
      </LibraryLayout>
    );
  }

  if (error || !sermon) {
    return (
      <LibraryLayout>
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <FileText className="w-16 h-16 text-muted-foreground mb-4" />
          <h2 className="text-xl font-semibold text-foreground mb-2">
            {error || 'Sermão não encontrado'}
          </h2>
          <p className="text-muted-foreground mb-4">
            O sermão que você está procurando não está disponível.
          </p>
          <Link href="/library/sermons">
            <Button>Voltar para Sermões</Button>
          </Link>
        </div>
      </LibraryLayout>
    );
  }

  return (
    <LibraryLayout>
      <div className="space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center text-sm text-muted-foreground">
          <Link href="/library" className="hover:text-foreground transition-colors">
            Biblioteca
          </Link>
          <ChevronRight className="w-4 h-4 mx-2" />
          <Link href="/library/sermons" className="hover:text-foreground transition-colors">
            Sermões
          </Link>
          <ChevronRight className="w-4 h-4 mx-2" />
          <Link href={`/library/speaker/${sermon.contributorSlug}`} className="hover:text-foreground transition-colors">
            {sermon.contributorFullName}
          </Link>
          <ChevronRight className="w-4 h-4 mx-2" />
          <span className="text-foreground truncate max-w-[200px]">{sermon.title}</span>
        </nav>

        {/* Header com título e metadados */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">{sermon.title}</h1>
            <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
              <Link href={`/library/speaker/${sermon.contributorSlug}`} className="hover:text-blue-600 transition-colors">
                {sermon.contributorFullName}
              </Link>
              {sermon.views > 0 && (
                <span className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  {formatViews(sermon.views)}
                </span>
              )}
              {sermon.duration > 0 && (
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {formatDuration(sermon.duration)}
                </span>
              )}
            </div>
          </div>
          <Button variant="outline" size="sm" className="gap-2">
            <Share2 className="w-4 h-4" />
            Compartilhar
          </Button>
        </div>

        {/* Audio Player */}
        {sermon.audio?.streamUrl && (
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-6 border border-blue-100 dark:border-blue-800">
            <audio
              ref={audioRef}
              src={sermon.audio.streamUrl}
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleLoadedMetadata}
              onEnded={() => setIsPlaying(false)}
            />
            
            {/* Progress bar */}
            <div className="mb-4">
              <input
                type="range"
                min={0}
                max={duration || 100}
                value={currentTime}
                onChange={handleSeek}
                className="w-full h-2 bg-blue-200 dark:bg-blue-800 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={toggleMute}
                  className="text-blue-600 hover:text-blue-700 hover:bg-blue-100"
                >
                  {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                </Button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.1}
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  className="w-24 h-1 bg-blue-200 dark:bg-blue-800 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={skipBackward}
                  className="text-blue-600 hover:text-blue-700 hover:bg-blue-100"
                >
                  <SkipBack className="w-5 h-5" />
                </Button>
                <Button
                  size="icon"
                  onClick={togglePlay}
                  className="w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-700 text-white"
                >
                  {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={skipForward}
                  className="text-blue-600 hover:text-blue-700 hover:bg-blue-100"
                >
                  <SkipForward className="w-5 h-5" />
                </Button>
              </div>

              <div className="flex items-center gap-2">
                {sermon.audio.downloadUrl && (
                  <a href={sermon.audio.downloadUrl} download>
                    <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700 hover:bg-blue-100 gap-2">
                      <Download className="w-4 h-4" />
                      MP3
                    </Button>
                  </a>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  className="text-blue-600 border-blue-600 hover:bg-blue-50 gap-2"
                  onClick={() => {
                    if (currentTrack?.id === sermon.id) {
                      globalTogglePlay();
                    } else {
                      playTrack({
                        id: sermon.id,
                        title: sermon.title,
                        artist: sermon.contributorFullName,
                        artistSlug: sermon.contributorSlug,
                        streamUrl: sermon.audio?.streamUrl || '',
                        thumbnail: sermon.contributorImageUrl,
                        duration: formatDuration(sermon.duration || 0),
                        type: 'sermon'
                      });
                    }
                  }}
                >
                  <ListMusic className="w-4 h-4" />
                  {currentTrack?.id === sermon.id && globalIsPlaying ? 'Pausar' : 'Player Global'}
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left column - Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Contributor Info */}
            <div className="bg-background border border-border rounded-lg p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <User className="w-5 h-5 text-blue-500" />
                Sobre o Pregador
              </h2>
              <div className="flex items-start gap-4">
                {sermon.contributorImageUrl ? (
                  <img
                    src={sermon.contributorImageUrl}
                    alt={sermon.contributorFullName}
                    className="w-20 h-20 rounded-full object-cover border-2 border-blue-100"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 flex items-center justify-center">
                    <User className="w-10 h-10 text-blue-500" />
                  </div>
                )}
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">{sermon.contributorFullName}</h3>
                  <Link href={`/library/speaker/${sermon.contributorSlug}`}>
                    <Button variant="link" className="p-0 h-auto text-blue-600 hover:text-blue-700">
                      Ver todos os sermões deste pregador
                    </Button>
                  </Link>
                </div>
              </div>
            </div>

            {/* Sermon Summary */}
            {sermon.description && (
              <div className="bg-background border border-border rounded-lg p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-blue-500" />
                  Resumo do Sermão
                </h2>
                <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                  {sermon.description}
                </p>
              </div>
            )}

            {/* Sermon Transcription */}
            {sermon.transcript && (
              <div className="bg-background border border-border rounded-lg p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-blue-500" />
                  Transcrição do Sermão
                </h2>
                <div className="prose prose-sm dark:prose-invert max-w-none text-muted-foreground leading-relaxed">
                  {sermon.transcript.split('\n\n').map((paragraph, index) => (
                    <p key={index} className="mb-4">{paragraph}</p>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right column - Sidebar */}
          <div className="space-y-6">
            {/* Download options */}
            <div className="bg-background border border-border rounded-lg p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <Download className="w-5 h-5 text-blue-500" />
                Download
              </h2>
              <div className="space-y-2">
                {sermon.audio?.downloadUrl && (
                  <a href={sermon.audio.downloadUrl} download className="block">
                    <Button variant="outline" className="w-full justify-start gap-2">
                      <Download className="w-4 h-4" />
                      Download MP3
                    </Button>
                  </a>
                )}
                {sermon.transcript && (
                  <Button variant="outline" className="w-full justify-start gap-2" disabled>
                    <FileText className="w-4 h-4" />
                    Download TXT
                  </Button>
                )}
              </div>
            </div>

            {/* Topics */}
            {sermon.topics && sermon.topics.length > 0 && (
              <div className="bg-background border border-border rounded-lg p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Tag className="w-5 h-5 text-blue-500" />
                  Tópicos
                </h2>
                <div className="flex flex-wrap gap-2">
                  {sermon.topics.map((topic) => (
                    <Link key={topic.slug} href={`/library/topic/${topic.slug}`}>
                      <span className="inline-flex items-center px-3 py-1.5 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-full text-sm hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors cursor-pointer">
                        {topic.name}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Scriptures */}
            {sermon.bibleReferences && sermon.bibleReferences.length > 0 && (
              <div className="bg-background border border-border rounded-lg p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-blue-500" />
                  Referências Bíblicas
                </h2>
                <div className="space-y-2">
                  {sermon.bibleReferences.map((ref, index) => (
                    <Link key={index} href={`/bible/${ref.book}/${ref.startChapter}/${ref.startVerse}`}>
                      <span className="block px-3 py-2 bg-amber-50 dark:bg-amber-900/20 text-amber-800 dark:text-amber-300 rounded-lg text-sm hover:bg-amber-100 dark:hover:bg-amber-900/40 transition-colors cursor-pointer">
                        {ref.text}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </LibraryLayout>
  );
}

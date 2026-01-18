import { useState, useEffect, useRef } from 'react';
import { Link, useParams } from 'wouter';
import { LibraryLayout } from '@/components/LibraryLayout';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  ChevronRight,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Shuffle,
  Repeat,
  Music,
  Download,
  Eye,
  Clock,
  User
} from 'lucide-react';
import {
  getHymns,
  getContributorBySlug,
  formatDuration,
  type HymnInfo,
  type ContributorDetail
} from '@/services/sermonIndexApi';

export default function ArtistSongsPage() {
  const params = useParams<{ slug: string }>();
  const [contributor, setContributor] = useState<ContributorDetail | null>(null);
  const [hymns, setHymns] = useState<HymnInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [isShuffled, setIsShuffled] = useState(false);
  const [repeatMode, setRepeatMode] = useState<'none' | 'all' | 'one'>('none');
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (params.slug) {
      loadData();
    }
  }, [params.slug]);

  async function loadData() {
    setLoading(true);
    try {
      // Carregar informações do contribuidor
      const contributorData = await getContributorBySlug(params.slug!);
      setContributor(contributorData);

      // Carregar hinos do contribuidor
      const hymnsRes = await getHymns({
        contributorSlug: params.slug,
        limit: 100
      });
      setHymns(hymnsRes.values);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  }

  const currentTrack = hymns[currentTrackIndex];

  // Audio controls
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    const handleEnded = () => {
      if (repeatMode === 'one') {
        audio.currentTime = 0;
        audio.play();
      } else if (repeatMode === 'all' || currentTrackIndex < hymns.length - 1) {
        playNext();
      } else {
        setIsPlaying(false);
      }
    };

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentTrackIndex, repeatMode, hymns.length]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const togglePlay = () => {
    if (!audioRef.current || !currentTrack?.audio?.streamUrl) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const playTrack = (index: number) => {
    setCurrentTrackIndex(index);
    setIsPlaying(true);
    setTimeout(() => {
      audioRef.current?.play();
    }, 100);
  };

  const playNext = () => {
    if (isShuffled) {
      const randomIndex = Math.floor(Math.random() * hymns.length);
      playTrack(randomIndex);
    } else {
      const nextIndex = (currentTrackIndex + 1) % hymns.length;
      playTrack(nextIndex);
    }
  };

  const playPrevious = () => {
    if (currentTime > 3) {
      // Se passou mais de 3 segundos, volta ao início da música
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
      }
    } else {
      const prevIndex = currentTrackIndex === 0 ? hymns.length - 1 : currentTrackIndex - 1;
      playTrack(prevIndex);
    }
  };

  const handleSeek = (value: number[]) => {
    if (audioRef.current) {
      audioRef.current.currentTime = value[0];
      setCurrentTime(value[0]);
    }
  };

  const toggleRepeat = () => {
    const modes: ('none' | 'all' | 'one')[] = ['none', 'all', 'one'];
    const currentIndex = modes.indexOf(repeatMode);
    setRepeatMode(modes[(currentIndex + 1) % modes.length]);
  };

  const formatTime = (time: number) => {
    if (!time || isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  if (loading) {
    return (
      <LibraryLayout>
        <div className="space-y-6">
          <Skeleton className="h-8 w-64" />
          <div className="flex gap-6">
            <Skeleton className="w-48 h-48 rounded-lg" />
            <div className="flex-1 space-y-4">
              <Skeleton className="h-6 w-48" />
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-20 w-full" />
            </div>
          </div>
          <div className="space-y-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-16 w-full" />
            ))}
          </div>
        </div>
      </LibraryLayout>
    );
  }

  if (!contributor) {
    return (
      <LibraryLayout>
        <div className="text-center py-12">
          <Music className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
          <p className="text-muted-foreground">Artista não encontrado.</p>
        </div>
      </LibraryLayout>
    );
  }

  return (
    <LibraryLayout>
      <div className="space-y-6">
        {/* Audio element */}
        {currentTrack?.audio?.streamUrl && (
          <audio ref={audioRef} src={currentTrack.audio.streamUrl} preload="metadata" />
        )}

        {/* Breadcrumb */}
        <nav className="flex items-center text-sm text-muted-foreground">
          <Link href="/library" className="hover:text-foreground transition-colors">
            Biblioteca
          </Link>
          <ChevronRight className="w-4 h-4 mx-2" />
          <Link href="/library/songs" className="hover:text-foreground transition-colors">
            Músicas
          </Link>
          <ChevronRight className="w-4 h-4 mx-2" />
          <span className="text-foreground">{contributor.fullName}</span>
        </nav>

        {/* Header do artista */}
        <div className="flex gap-6">
          {/* Imagem do artista */}
          <div className="flex-shrink-0">
            {contributor.imageUrl ? (
              <img
                src={contributor.imageUrl}
                alt={contributor.fullName}
                className="w-48 h-48 rounded-lg object-cover shadow-lg"
              />
            ) : (
              <div className="w-48 h-48 rounded-lg bg-gradient-to-br from-purple-100 to-indigo-100 flex items-center justify-center shadow-lg">
                <Music className="w-16 h-16 text-purple-500" />
              </div>
            )}
          </div>

          {/* Informações do artista */}
          <div className="flex-1">
            <h1 className="text-2xl font-semibold text-foreground">
              {contributor.fullName}
            </h1>
            <p className="text-muted-foreground mt-1">
              {hymns.length} músicas disponíveis
            </p>
            {contributor.bio && (
              <p className="text-sm text-muted-foreground mt-4 line-clamp-3">
                {contributor.bio}
              </p>
            )}
          </div>
        </div>

        {/* Player de áudio */}
        {currentTrack && (
          <div className="bg-gradient-to-r from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-xl p-6 shadow-sm border border-border">
            {/* Info da música atual */}
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-medium text-foreground">{currentTrack.title}</h3>
                <p className="text-sm text-muted-foreground">{contributor.fullName}</p>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                {currentTrack.views && (
                  <span className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    {currentTrack.views.toLocaleString()}
                  </span>
                )}
                {currentTrack.audio?.downloadUrl && (
                  <a
                    href={currentTrack.audio.downloadUrl}
                    download
                    className="p-2 hover:bg-background rounded-full transition-colors"
                    title="Download"
                  >
                    <Download className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>

            {/* Barra de progresso */}
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs text-muted-foreground w-10 text-right">
                {formatTime(currentTime)}
              </span>
              <Slider
                value={[currentTime]}
                max={duration || 100}
                step={1}
                onValueChange={handleSeek}
                className="flex-1"
              />
              <span className="text-xs text-muted-foreground w-10">
                {formatTime(duration)}
              </span>
            </div>

            {/* Controles */}
            <div className="flex items-center justify-between">
              {/* Volume */}
              <div className="flex items-center gap-2 w-32">
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-2 hover:bg-background rounded-full transition-colors"
                >
                  {isMuted ? (
                    <VolumeX className="w-5 h-5 text-muted-foreground" />
                  ) : (
                    <Volume2 className="w-5 h-5 text-muted-foreground" />
                  )}
                </button>
                <Slider
                  value={[isMuted ? 0 : volume * 100]}
                  max={100}
                  step={1}
                  onValueChange={(v) => setVolume(v[0] / 100)}
                  className="w-20"
                />
              </div>

              {/* Controles principais */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsShuffled(!isShuffled)}
                  className={`p-2 rounded-full transition-colors ${
                    isShuffled ? 'text-blue-600 bg-blue-100 dark:bg-blue-900/30' : 'text-muted-foreground hover:bg-background'
                  }`}
                  title="Shuffle"
                >
                  <Shuffle className="w-5 h-5" />
                </button>
                <button
                  onClick={playPrevious}
                  className="p-2 hover:bg-background rounded-full transition-colors"
                  title="Anterior"
                >
                  <SkipBack className="w-6 h-6 text-foreground" />
                </button>
                <button
                  onClick={togglePlay}
                  className="w-12 h-12 rounded-full bg-blue-500 hover:bg-blue-600 flex items-center justify-center text-white transition-colors"
                  title={isPlaying ? 'Pausar' : 'Reproduzir'}
                >
                  {isPlaying ? (
                    <Pause className="w-6 h-6" />
                  ) : (
                    <Play className="w-6 h-6 ml-1" />
                  )}
                </button>
                <button
                  onClick={playNext}
                  className="p-2 hover:bg-background rounded-full transition-colors"
                  title="Próxima"
                >
                  <SkipForward className="w-6 h-6 text-foreground" />
                </button>
                <button
                  onClick={toggleRepeat}
                  className={`p-2 rounded-full transition-colors ${
                    repeatMode !== 'none' ? 'text-blue-600 bg-blue-100 dark:bg-blue-900/30' : 'text-muted-foreground hover:bg-background'
                  }`}
                  title={repeatMode === 'one' ? 'Repetir uma' : repeatMode === 'all' ? 'Repetir todas' : 'Repetir'}
                >
                  <Repeat className="w-5 h-5" />
                  {repeatMode === 'one' && (
                    <span className="absolute text-[10px] font-bold">1</span>
                  )}
                </button>
              </div>

              {/* Espaço para balancear */}
              <div className="w-32" />
            </div>
          </div>
        )}

        {/* Playlist */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground">Músicas</h2>
          
          {hymns.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Music className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Nenhuma música encontrada para este artista.</p>
            </div>
          ) : (
            <div className="space-y-1">
              {hymns.map((hymn, index) => (
                <button
                  key={hymn.id}
                  onClick={() => playTrack(index)}
                  className={`w-full flex items-center gap-4 p-3 rounded-lg transition-all text-left ${
                    currentTrackIndex === index
                      ? 'bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800'
                      : 'hover:bg-muted/50 border border-transparent'
                  }`}
                >
                  {/* Número ou ícone de play */}
                  <div className="w-8 h-8 flex items-center justify-center flex-shrink-0">
                    {currentTrackIndex === index && isPlaying ? (
                      <div className="flex items-center gap-0.5">
                        <div className="w-1 h-4 bg-blue-500 rounded-full animate-pulse" />
                        <div className="w-1 h-3 bg-blue-500 rounded-full animate-pulse delay-75" />
                        <div className="w-1 h-5 bg-blue-500 rounded-full animate-pulse delay-150" />
                      </div>
                    ) : (
                      <span className="text-sm text-muted-foreground group-hover:hidden">
                        {index + 1}
                      </span>
                    )}
                  </div>

                  {/* Informações da música */}
                  <div className="flex-1 min-w-0">
                    <h4 className={`font-medium truncate ${
                      currentTrackIndex === index ? 'text-blue-600' : 'text-foreground'
                    }`}>
                      {hymn.title}
                    </h4>
                    <p className="text-sm text-muted-foreground truncate">
                      {hymn.contributorFullName}
                    </p>
                  </div>

                  {/* Visualizações e duração */}
                  <div className="flex items-center gap-4 text-sm text-muted-foreground flex-shrink-0">
                    {hymn.views && (
                      <span className="flex items-center gap-1">
                        <Eye className="w-3.5 h-3.5" />
                        {hymn.views >= 1000 
                          ? `${(hymn.views / 1000).toFixed(1)}K`
                          : hymn.views
                        }
                      </span>
                    )}
                    {hymn.duration && (
                      <span className="w-12 text-right">
                        {formatDuration(hymn.duration)}
                      </span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </LibraryLayout>
  );
}

import { useState, useEffect, useRef } from 'react';
import { Link } from 'wouter';
import { LibraryLayout } from '@/components/LibraryLayout';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Search, 
  Mic2, 
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Eye,
  Clock,
  ChevronDown,
  ChevronUp,
  X,
  Volume2,
  SkipBack,
  SkipForward
} from 'lucide-react';
import {
  getSermons,
  getFeaturedSermons,
  formatDuration,
  formatViews,
  type SermonInfo
} from '@/services/sermonIndexApi';

export default function SermonsPage() {
  const [sermons, setSermons] = useState<SermonInfo[]>([]);
  const [featuredSermons, setFeaturedSermons] = useState<SermonInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSearch, setActiveSearch] = useState('');
  const [mediaFilters, setMediaFilters] = useState<string[]>(['AUDIO', 'VIDEO', 'TEXT']);
  const [filterOpen, setFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState<'views' | 'createdAt'>('views');
  const [total, setTotal] = useState(0);
  const [offset, setOffset] = useState(0);
  const [playingSermon, setPlayingSermon] = useState<SermonInfo | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);
  const limit = 20;

  // Fechar dropdown ao clicar fora
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (filterRef.current && !filterRef.current.contains(event.target as Node)) {
        setFilterOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    loadFeatured();
  }, []);

  useEffect(() => {
    loadSermons();
  }, [offset, activeSearch, mediaFilters, sortBy]);

  async function loadFeatured() {
    try {
      const res = await getFeaturedSermons();
      setFeaturedSermons(res.values.slice(0, 3));
    } catch (error) {
      console.error('Error loading featured sermons:', error);
    }
  }

  async function loadSermons() {
    setLoading(true);
    try {
      // Se nenhum filtro selecionado, não buscar nada
      if (mediaFilters.length === 0) {
        setSermons([]);
        setTotal(0);
        setLoading(false);
        return;
      }
      
      // Se todos os filtros selecionados, não filtrar por tipo
      const mediaType = mediaFilters.length === 3 ? undefined : mediaFilters[0];
      
      const res = await getSermons({
        title: activeSearch || undefined,
        mediaType,
        sortBy,
        sortOrder: 'desc',
        limit,
        offset
      });
      
      // Filtrar localmente se múltiplos tipos selecionados (mas não todos)
      let filtered = res.values;
      if (mediaFilters.length > 0 && mediaFilters.length < 3) {
        filtered = res.values.filter(s => mediaFilters.includes(s.mediaType));
      }
      
      setSermons(filtered);
      setTotal(res.total);
    } catch (error) {
      console.error('Error loading sermons:', error);
    } finally {
      setLoading(false);
    }
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setOffset(0);
    setActiveSearch(searchQuery);
  };

  const toggleMediaFilter = (type: string) => {
    setMediaFilters(prev => 
      prev.includes(type) 
        ? prev.filter(t => t !== type)
        : [...prev, type]
    );
    setOffset(0);
  };

  const handlePlaySermon = (sermon: SermonInfo, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (playingSermon?.id === sermon.id) {
      setIsPlaying(!isPlaying);
    } else {
      setPlayingSermon(sermon);
      setIsPlaying(true);
    }
  };

  const totalPages = Math.ceil(total / limit);
  const currentPage = Math.floor(offset / limit) + 1;

  return (
    <LibraryLayout>
      <div className="space-y-6">
        {/* Header com título */}
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Sermões</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {total.toLocaleString()} sermões disponíveis
          </p>
        </div>

        {/* Barra de busca com filtro */}
        <div className="flex gap-3 items-center">
          <form onSubmit={handleSearch} className="flex-1">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Find a sermon..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 h-12 text-base bg-background border-border rounded-lg"
              />
            </div>
          </form>
          
          {/* Dropdown Filter Media */}
          <div className="relative" ref={filterRef}>
            <button
              onClick={() => setFilterOpen(!filterOpen)}
              className="flex items-center gap-2 px-4 h-12 bg-background border border-border rounded-lg hover:bg-muted transition-colors"
            >
              <span className="text-sm font-medium text-foreground">Filter Media</span>
              {filterOpen ? (
                <ChevronUp className="w-4 h-4 text-muted-foreground" />
              ) : (
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              )}
            </button>
            
            {filterOpen && (
              <div className="absolute right-0 top-full mt-2 bg-background border border-border rounded-lg shadow-lg z-50 py-2 min-w-[160px]">
                <div 
                  className="flex items-center gap-3 px-4 py-2.5 hover:bg-muted cursor-pointer"
                  onClick={() => toggleMediaFilter('AUDIO')}
                >
                  <Checkbox 
                    checked={mediaFilters.includes('AUDIO')}
                    className="data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500"
                  />
                  <span className="text-sm font-medium text-foreground">AUDIO</span>
                </div>
                <div 
                  className="flex items-center gap-3 px-4 py-2.5 hover:bg-muted cursor-pointer"
                  onClick={() => toggleMediaFilter('VIDEO')}
                >
                  <Checkbox 
                    checked={mediaFilters.includes('VIDEO')}
                    className="data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500"
                  />
                  <span className="text-sm font-medium text-foreground">VIDEO</span>
                </div>
                <div 
                  className="flex items-center gap-3 px-4 py-2.5 hover:bg-muted cursor-pointer"
                  onClick={() => toggleMediaFilter('TEXT')}
                >
                  <Checkbox 
                    checked={mediaFilters.includes('TEXT')}
                    className="data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500"
                  />
                  <span className="text-sm font-medium text-foreground">TEXT</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Lista de sermões */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-medium text-foreground">
              {activeSearch ? `Resultados para "${activeSearch}"` : 'Todos os Sermões'}
            </h2>
            <span className="text-xs text-muted-foreground">
              Página {currentPage} de {totalPages}
            </span>
          </div>

          {loading ? (
            <div className="space-y-6">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="bg-background border border-border rounded-lg p-5">
                  <div className="flex gap-4">
                    <Skeleton className="w-14 h-14 rounded-full" />
                    <div className="flex-1 space-y-3">
                      <Skeleton className="h-5 w-3/4" />
                      <Skeleton className="h-4 w-1/4" />
                      <Skeleton className="h-4 w-full" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <>
              <div className="space-y-5">
                {sermons.map(sermon => (
                  <Link key={sermon.id} href={`/library/sermon/${sermon.id}`}>
                    <div className={`bg-background border rounded-lg p-5 hover:border-blue-300 hover:shadow-sm transition-all cursor-pointer group ${
                      playingSermon?.id === sermon.id ? 'border-blue-400 bg-blue-50/50 dark:bg-blue-900/10' : 'border-border'
                    }`}>
                      <div className="flex gap-4">
                        {/* Avatar do pregador */}
                        <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center flex-shrink-0 overflow-hidden">
                          {sermon.contributorImageUrl ? (
                            <img 
                              src={sermon.contributorImageUrl} 
                              alt={sermon.contributorFullName}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <Mic2 className="w-6 h-6 text-muted-foreground" />
                          )}
                        </div>
                        
                        {/* Conteúdo */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold text-foreground group-hover:text-blue-600 line-clamp-1 transition-colors">
                                {sermon.title}
                              </h3>
                              <p className="text-sm text-muted-foreground mt-0.5">
                                By {sermon.contributorFullName}
                              </p>
                            </div>
                            
                            {/* Views */}
                            <span className="text-sm text-amber-600 dark:text-amber-500 font-medium flex-shrink-0">
                              {formatViews(sermon.views)}
                            </span>
                          </div>
                          
                          {/* Tags */}
                          <div className="flex flex-wrap gap-2 mt-3">
                            {sermon.topics.slice(0, 1).map(topic => (
                              <span key={topic.slug} className="px-2.5 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300 text-xs rounded-full font-medium">
                                {topic.name}
                              </span>
                            ))}
                            {sermon.bibleReferences.slice(0, 1).map((ref, i) => (
                              <span key={i} className="px-2.5 py-1 bg-muted text-muted-foreground text-xs rounded-full">
                                {ref.text}
                              </span>
                            ))}
                          </div>
                          
                          {/* Descrição */}
                          {sermon.description && (
                            <p className="text-sm text-muted-foreground line-clamp-2 mt-3 leading-relaxed">
                              {sermon.description}
                            </p>
                          )}
                          
                          {/* Metadados */}
                          <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Eye className="w-3.5 h-3.5" />
                              {formatViews(sermon.views)}
                            </span>
                            {sermon.duration > 0 && (
                              <span className="flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5" />
                                {formatDuration(sermon.duration)}
                              </span>
                            )}
                          </div>
                        </div>
                        
                        {/* Botão play */}
                        <div className="flex items-center">
                          <button 
                            onClick={(e) => handlePlaySermon(sermon, e)}
                            className={`w-11 h-11 rounded-full flex items-center justify-center transition-colors flex-shrink-0 ${
                              playingSermon?.id === sermon.id && isPlaying
                                ? 'bg-blue-500 text-white'
                                : 'bg-muted text-muted-foreground hover:bg-blue-500 hover:text-white'
                            }`}
                          >
                            {playingSermon?.id === sermon.id && isPlaying ? (
                              <Pause className="w-5 h-5" />
                            ) : (
                              <Play className="w-5 h-5 ml-0.5" />
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Paginação */}
              <div className="flex items-center justify-center gap-2 pt-6">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setOffset(Math.max(0, offset - limit))}
                  disabled={offset === 0}
                  className="h-9"
                >
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  Anterior
                </Button>
                <span className="text-sm text-muted-foreground px-4">
                  {currentPage} / {totalPages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setOffset(offset + limit)}
                  disabled={offset + limit >= total}
                  className="h-9"
                >
                  Próximo
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Player de áudio fixo na parte inferior */}
      {playingSermon && (
        <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border shadow-lg z-50">
          <div className="container py-3">
            <div className="flex items-center gap-4">
              {/* Info do sermão */}
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center flex-shrink-0 overflow-hidden">
                  {playingSermon.contributorImageUrl ? (
                    <img 
                      src={playingSermon.contributorImageUrl} 
                      alt={playingSermon.contributorFullName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Mic2 className="w-4 h-4 text-muted-foreground" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {playingSermon.title}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {playingSermon.contributorFullName}
                  </p>
                </div>
              </div>
              
              {/* Controles */}
              <div className="flex items-center gap-2">
                <button className="w-8 h-8 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
                  <SkipBack className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-10 h-10 rounded-full bg-blue-500 hover:bg-blue-600 text-white flex items-center justify-center transition-colors"
                >
                  {isPlaying ? (
                    <Pause className="w-5 h-5" />
                  ) : (
                    <Play className="w-5 h-5 ml-0.5" />
                  )}
                </button>
                <button className="w-8 h-8 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>
              
              {/* Barra de progresso */}
              <div className="hidden sm:flex items-center gap-3 flex-1">
                <span className="text-xs text-muted-foreground">0:00</span>
                <div className="flex-1 h-1 bg-muted rounded-full overflow-hidden">
                  <div className="h-full w-1/3 bg-blue-500 rounded-full" />
                </div>
                <span className="text-xs text-muted-foreground">
                  {formatDuration(playingSermon.duration)}
                </span>
              </div>
              
              {/* Volume */}
              <div className="hidden md:flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-muted-foreground" />
                <div className="w-20 h-1 bg-muted rounded-full overflow-hidden">
                  <div className="h-full w-3/4 bg-muted-foreground rounded-full" />
                </div>
              </div>
              
              {/* Fechar */}
              <button 
                onClick={() => { setPlayingSermon(null); setIsPlaying(false); }}
                className="w-8 h-8 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Espaçamento para o player fixo */}
      {playingSermon && <div className="h-20" />}
    </LibraryLayout>
  );
}

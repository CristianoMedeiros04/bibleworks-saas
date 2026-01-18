import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { LibraryLayout } from '@/components/LibraryLayout';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { TopicCloud } from '@/components/TopicCloud';
import { 
  Search, 
  Tag, 
  ChevronLeft,
  ChevronRight,
  X,
  Grid,
  Circle
} from 'lucide-react';
import {
  getTopics,
  type TopicDetail
} from '@/services/sermonIndexApi';

type ViewMode = 'cloud' | 'list';

export default function TopicsPage() {
  const [topics, setTopics] = useState<TopicDetail[]>([]);
  const [allTopicsForCloud, setAllTopicsForCloud] = useState<TopicDetail[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSearch, setActiveSearch] = useState('');
  const [total, setTotal] = useState(0);
  const [offset, setOffset] = useState(0);
  const [viewMode, setViewMode] = useState<ViewMode>('cloud');
  const limit = 100;

  useEffect(() => {
    loadTopics();
  }, [offset, activeSearch]);

  useEffect(() => {
    // Carregar tópicos para a nuvem (top 30 por quantidade de sermões)
    loadTopicsForCloud();
  }, []);

  async function loadTopics() {
    setLoading(true);
    try {
      const res = await getTopics({
        name: activeSearch || undefined,
        limit,
        offset
      });
      setTopics(res.values);
      setTotal(res.total);
    } catch (error) {
      console.error('Error loading topics:', error);
    } finally {
      setLoading(false);
    }
  }

  async function loadTopicsForCloud() {
    try {
      // Carregar tópicos ordenados por quantidade de sermões (descendente)
      const res = await getTopics({ 
        limit: 100, 
        sortBy: 'sermons', 
        sortOrder: 'desc' 
      });
      setAllTopicsForCloud(res.values);
    } catch (error) {
      console.error('Error loading topics for cloud:', error);
    }
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setOffset(0);
    setActiveSearch(searchQuery);
    // Mudar para modo lista quando buscar
    if (searchQuery) {
      setViewMode('list');
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
    setActiveSearch('');
    setOffset(0);
  };

  const totalPages = Math.ceil(total / limit);
  const currentPage = Math.floor(offset / limit) + 1;

  return (
    <LibraryLayout>
      <div className="space-y-6">
        {/* Header com título e toggle de visualização */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Tópicos Teológicos</h1>
            <p className="text-sm text-muted-foreground mt-1">
              {total.toLocaleString()} tópicos disponíveis
            </p>
          </div>
          
          {/* Toggle de visualização */}
          <div className="flex items-center gap-1 bg-muted rounded-lg p-1">
            <Button
              variant={viewMode === 'cloud' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('cloud')}
              className="h-8 px-3"
            >
              <Circle className="w-4 h-4 mr-1" />
              Nuvem
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('list')}
              className="h-8 px-3"
            >
              <Grid className="w-4 h-4 mr-1" />
              Lista
            </Button>
          </div>
        </div>

        {/* Barra de busca */}
        <form onSubmit={handleSearch} className="flex gap-3 items-center">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Find a topic..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-10 h-12 text-base bg-background border-border rounded-lg"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={clearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
          <Button type="submit" size="sm" className="h-12 px-6 bg-blue-500 hover:bg-blue-600">
            <Search className="w-5 h-5" />
          </Button>
        </form>

        {/* Visualização em Nuvem */}
        {viewMode === 'cloud' && !activeSearch && (
          <div className="bg-gradient-to-br from-gray-50 to-blue-50/30 dark:from-gray-900 dark:to-blue-900/10 rounded-2xl border border-border p-4">
            <TopicCloud topics={allTopicsForCloud} maxTopics={30} />
          </div>
        )}

        {/* Lista de tópicos (modo lista ou quando há busca ativa) */}
        {(viewMode === 'list' || activeSearch) && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-medium text-foreground">
                {activeSearch ? `Resultados para "${activeSearch}"` : 'Todos os Tópicos'}
              </h2>
              <span className="text-xs text-muted-foreground">
                Página {currentPage} de {totalPages}
              </span>
            </div>

            {loading ? (
              <div className="flex flex-wrap gap-3">
                {Array.from({ length: 30 }).map((_, i) => (
                  <Skeleton key={i} className="h-10 w-32 rounded-full" />
                ))}
              </div>
            ) : (
              <>
                <div className="flex flex-wrap gap-3">
                  {topics.map(topic => (
                    <Link key={topic.id} href={`/library/topic/${topic.slug}`}>
                      <span className="inline-flex items-center px-4 py-2.5 bg-background border border-border rounded-full text-sm hover:border-blue-300 hover:bg-blue-50/50 dark:hover:bg-blue-900/10 transition-all cursor-pointer group">
                        <span className="text-foreground group-hover:text-blue-600 transition-colors">
                          {topic.name}
                        </span>
                        <span className="ml-2 text-xs text-muted-foreground">
                          {topic.sermonCount}
                        </span>
                      </span>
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
        )}
      </div>
    </LibraryLayout>
  );
}

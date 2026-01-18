import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { LibraryLayout } from '@/components/LibraryLayout';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  Search, 
  Users, 
  ChevronLeft,
  ChevronRight,
  X,
  Mic2
} from 'lucide-react';
import {
  getContributors,
  getFeaturedContributors,
  type ContributorInfo
} from '@/services/sermonIndexApi';

export default function SpeakersPage() {
  const [speakers, setSpeakers] = useState<ContributorInfo[]>([]);
  const [featuredSpeakers, setFeaturedSpeakers] = useState<ContributorInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSearch, setActiveSearch] = useState('');
  const [total, setTotal] = useState(0);
  const [offset, setOffset] = useState(0);
  const limit = 48;

  useEffect(() => {
    loadFeatured();
  }, []);

  useEffect(() => {
    loadSpeakers();
  }, [offset, activeSearch]);

  async function loadFeatured() {
    try {
      const res = await getFeaturedContributors('SERMONS');
      setFeaturedSpeakers(res.values.slice(0, 8));
    } catch (error) {
      console.error('Error loading featured speakers:', error);
    }
  }

  async function loadSpeakers() {
    setLoading(true);
    try {
      const res = await getContributors({
        fullName: activeSearch || undefined,
        sortBy: 'sermons',
        sortOrder: 'desc',
        limit,
        offset
      });
      setSpeakers(res.values);
      setTotal(res.total);
    } catch (error) {
      console.error('Error loading speakers:', error);
    } finally {
      setLoading(false);
    }
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setOffset(0);
    setActiveSearch(searchQuery);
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
        {/* Header com título */}
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Pregadores</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {total.toLocaleString()} pregadores disponíveis
          </p>
        </div>

        {/* Barra de busca */}
        <form onSubmit={handleSearch} className="flex gap-3 items-center">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Find a speaker..."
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

        {/* Pregadores em destaque (apenas na primeira página sem busca) */}
        {!activeSearch && offset === 0 && featuredSpeakers.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-sm font-medium text-foreground">Em Destaque</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
              {featuredSpeakers.map(speaker => (
                <Link key={speaker.id} href={`/library/speaker/${speaker.slug}`}>
                  <div className="bg-background border border-border rounded-lg p-4 hover:border-blue-300 hover:shadow-sm transition-all cursor-pointer group text-center">
                    <div className="relative mx-auto w-16 h-16 mb-3">
                      {speaker.imageUrl ? (
                        <img 
                          src={speaker.imageUrl} 
                          alt={speaker.fullName}
                          className="w-full h-full rounded-full object-cover border-2 border-muted group-hover:border-blue-400 transition-colors"
                        />
                      ) : (
                        <div className="w-full h-full rounded-full bg-muted flex items-center justify-center group-hover:bg-blue-100 dark:group-hover:bg-blue-900/30 transition-colors">
                          <Users className="w-7 h-7 text-muted-foreground group-hover:text-blue-600" />
                        </div>
                      )}
                      <span className="absolute -bottom-1 -right-1 bg-blue-500 text-white text-[10px] font-medium px-1.5 py-0.5 rounded-full">
                        {speaker.sermonCount}
                      </span>
                    </div>
                    <h3 className="font-medium text-xs text-foreground group-hover:text-blue-600 line-clamp-2 transition-colors">
                      {speaker.fullName}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Lista de pregadores */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-medium text-foreground">
              {activeSearch ? `Resultados para "${activeSearch}"` : 'Todos os Pregadores'}
            </h2>
            <span className="text-xs text-muted-foreground">
              Página {currentPage} de {totalPages}
            </span>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="bg-background border border-border rounded-lg p-4">
                  <div className="flex flex-col items-center">
                    <Skeleton className="w-20 h-20 rounded-full mb-3" />
                    <Skeleton className="h-4 w-24 mb-1" />
                    <Skeleton className="h-3 w-16" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
                {speakers.map(speaker => (
                  <Link key={speaker.id} href={`/library/speaker/${speaker.slug}`}>
                    <div className="bg-background border border-border rounded-lg p-5 hover:border-blue-300 hover:shadow-sm transition-all cursor-pointer group text-center">
                      <div className="relative mx-auto w-20 h-20 mb-3">
                        {speaker.imageUrl ? (
                          <img 
                            src={speaker.imageUrl} 
                            alt={speaker.fullName}
                            className="w-full h-full rounded-full object-cover border-2 border-muted group-hover:border-blue-400 transition-colors"
                          />
                        ) : (
                          <div className="w-full h-full rounded-full bg-muted flex items-center justify-center group-hover:bg-blue-100 dark:group-hover:bg-blue-900/30 transition-colors">
                            <Mic2 className="w-8 h-8 text-muted-foreground group-hover:text-blue-600" />
                          </div>
                        )}
                      </div>
                      <h3 className="font-medium text-sm text-foreground group-hover:text-blue-600 line-clamp-2 transition-colors mb-1">
                        {speaker.fullName}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {speaker.sermonCount} sermões
                      </p>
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
    </LibraryLayout>
  );
}

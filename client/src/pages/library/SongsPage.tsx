import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { LibraryLayout } from '@/components/LibraryLayout';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  Search, 
  Music, 
  ChevronLeft,
  ChevronRight,
  X,
  Play,
  User
} from 'lucide-react';
import {
  getHymns,
  getContributors,
  type HymnInfo,
  type ContributorInfo
} from '@/services/sermonIndexApi';

export default function SongsPage() {
  const [hymns, setHymns] = useState<HymnInfo[]>([]);
  const [artists, setArtists] = useState<ContributorInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSearch, setActiveSearch] = useState('');
  const [total, setTotal] = useState(0);
  const [offset, setOffset] = useState(0);
  const limit = 30;

  useEffect(() => {
    loadArtists();
  }, []);

  useEffect(() => {
    loadHymns();
  }, [offset, activeSearch]);

  async function loadArtists() {
    try {
      const res = await getContributors({
        content: 'HYMNS',
        sortBy: 'fullName',
        sortOrder: 'asc',
        limit: 12
      });
      setArtists(res.values);
    } catch (error) {
      console.error('Error loading artists:', error);
    }
  }

  async function loadHymns() {
    setLoading(true);
    try {
      const res = await getHymns({
        title: activeSearch || undefined,
        limit,
        offset
      });
      setHymns(res.values);
      setTotal(res.total);
    } catch (error) {
      console.error('Error loading hymns:', error);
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

  const totalPages = total > 0 ? Math.ceil(total / limit) : 1;
  const currentPage = Math.floor(offset / limit) + 1;

  return (
    <LibraryLayout>
      <div className="space-y-6">
        {/* Header com título */}
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Hinos e Músicas</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {(total || 0).toLocaleString()} hinos disponíveis
          </p>
        </div>

        {/* Barra de busca */}
        <form onSubmit={handleSearch} className="flex gap-3 items-center">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Find a hymn..."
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

        {/* Artistas em destaque (apenas na primeira página sem busca) */}
        {!activeSearch && offset === 0 && artists.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-sm font-medium text-foreground">Artistas em Destaque</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {artists.map(artist => (
                <Link key={artist.id} href={`/library/artist/${artist.slug}`}>
                  <div className="bg-background border border-border rounded-lg p-3 hover:border-blue-300 hover:shadow-sm transition-all cursor-pointer group text-center">
                    <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 flex items-center justify-center">
                      <User className="w-6 h-6 text-blue-500" />
                    </div>
                    <h3 className="text-sm font-medium text-foreground group-hover:text-blue-600 line-clamp-1 transition-colors">
                      {artist.fullName}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {artist.hymnCount} hinos
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Lista de hinos */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-medium text-foreground">
              {activeSearch ? `Resultados para "${activeSearch}"` : 'Todos os Hinos'}
            </h2>
            <span className="text-xs text-muted-foreground">
              Página {currentPage} de {totalPages || 1}
            </span>
          </div>

          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="flex items-center gap-4 p-4 bg-background border border-border rounded-lg">
                  <Skeleton className="w-12 h-12 rounded-full" />
                  <div className="flex-1">
                    <Skeleton className="h-4 w-48 mb-2" />
                    <Skeleton className="h-3 w-32" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {hymns.map(hymn => (
                  <Link key={hymn.id} href={`/library/artist/${hymn.contributorSlug}`}>
                    <div className="flex items-center gap-4 p-4 bg-background border border-border rounded-lg hover:border-blue-300 hover:shadow-sm transition-all cursor-pointer group">
                      <div className="w-12 h-12 flex-shrink-0 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 flex items-center justify-center group-hover:from-blue-200 group-hover:to-indigo-200 transition-colors">
                        <Music className="w-5 h-5 text-blue-500" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-foreground group-hover:text-blue-600 line-clamp-1 transition-colors">
                          {hymn.title}
                        </h3>
                        <p className="text-sm text-muted-foreground line-clamp-1">
                          {hymn.contributorFullName}
                        </p>
                      </div>
                      <Button 
                        size="icon" 
                        variant="ghost" 
                        className="text-blue-500 hover:text-blue-600 hover:bg-blue-100 dark:hover:bg-blue-900/30 flex-shrink-0"
                        onClick={(e) => e.preventDefault()}
                      >
                        <Play className="w-5 h-5" />
                      </Button>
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

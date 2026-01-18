import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { LibraryLayout } from '@/components/LibraryLayout';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  Search, 
  BookOpen, 
  ChevronLeft,
  ChevronRight,
  X,
  Headphones,
  FileText
} from 'lucide-react';
import {
  getBooks,
  type BookInfo
} from '@/services/sermonIndexApi';

export default function BooksPage() {
  const [books, setBooks] = useState<BookInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSearch, setActiveSearch] = useState('');
  const [total, setTotal] = useState(0);
  const [offset, setOffset] = useState(0);
  const limit = 24;

  useEffect(() => {
    loadBooks();
  }, [offset, activeSearch]);

  async function loadBooks() {
    setLoading(true);
    try {
      const res = await getBooks({
        title: activeSearch || undefined,
        limit,
        offset
      });
      setBooks(res.values);
      setTotal(res.total);
    } catch (error) {
      console.error('Error loading books:', error);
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
          <h1 className="text-2xl font-semibold text-foreground">Livros Cristãos</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {total.toLocaleString()} livros disponíveis
          </p>
        </div>

        {/* Barra de busca */}
        <form onSubmit={handleSearch} className="flex gap-3 items-center">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Find a book..."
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

        {/* Lista de livros */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-medium text-foreground">
              {activeSearch ? `Resultados para "${activeSearch}"` : 'Todos os Livros'}
            </h2>
            <span className="text-xs text-muted-foreground">
              Página {currentPage} de {totalPages}
            </span>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="bg-background border border-border rounded-lg p-4">
                  <Skeleton className="aspect-[3/4] w-full rounded-lg mb-3" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-3 w-2/3" />
                </div>
              ))}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
                {books.map(book => (
                  <Link key={book.id} href={`/library/book/${book.id}`}>
                    <div className="bg-background border border-border rounded-lg p-4 hover:border-blue-300 hover:shadow-sm transition-all cursor-pointer group h-full flex flex-col">
                      {/* Book Cover Placeholder */}
                      <div className="aspect-[3/4] bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg mb-3 flex items-center justify-center border border-muted group-hover:border-blue-300 transition-colors">
                        <BookOpen className="w-10 h-10 text-blue-400 dark:text-blue-500" />
                      </div>
                      
                      <h3 className="font-medium text-sm text-foreground group-hover:text-blue-600 line-clamp-2 mb-1 flex-1 transition-colors">
                        {book.title}
                      </h3>
                      
                      <p className="text-xs text-muted-foreground line-clamp-1 mb-2">
                        {book.contributorFullName}
                      </p>
                      
                      <div className="flex items-center">
                        {book.mediaType === 'AUDIO' ? (
                          <span className="inline-flex items-center px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs rounded-full">
                            <Headphones className="w-3 h-3 mr-1" />
                            Áudio
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs rounded-full">
                            <FileText className="w-3 h-3 mr-1" />
                            Texto
                          </span>
                        )}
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
    </LibraryLayout>
  );
}

import { useState, useEffect } from 'react';
import { Link, useParams } from 'wouter';
import { LibraryLayout } from '@/components/LibraryLayout';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  BookOpen,
  User,
  ChevronRight,
  FileText,
  Headphones,
  List
} from 'lucide-react';
import {
  getBookById,
  type BookDetail
} from '@/services/sermonIndexApi';

export default function BookDetailPage() {
  const params = useParams<{ id: string }>();
  const [book, setBook] = useState<BookDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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
    } catch (err) {
      console.error('Error loading book:', err);
      setError('Não foi possível carregar o livro. Tente novamente.');
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <LibraryLayout>
        <div className="space-y-6">
          <Skeleton className="h-8 w-64" />
          <div className="flex gap-6">
            <Skeleton className="w-48 h-64 rounded-lg" />
            <div className="flex-1 space-y-4">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-4 w-full" />
            </div>
          </div>
          <Skeleton className="h-96 w-full" />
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

  const isAudioBook = book.mediaType === 'AUDIO';

  return (
    <LibraryLayout>
      <div className="space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center text-sm text-muted-foreground">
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

        {/* Header com capa e informações */}
        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-xl p-6 border border-emerald-100 dark:border-emerald-800">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Capa do livro */}
            <div className="flex-shrink-0">
              <div className="w-40 h-56 md:w-48 md:h-64 rounded-lg bg-gradient-to-br from-emerald-200 to-teal-200 dark:from-emerald-800 dark:to-teal-800 flex flex-col items-center justify-center shadow-lg border-4 border-white">
                <BookOpen className="w-16 h-16 text-emerald-600 dark:text-emerald-400 mb-2" />
                {isAudioBook ? (
                  <span className="px-3 py-1 bg-purple-500 text-white text-xs font-medium rounded-full flex items-center gap-1">
                    <Headphones className="w-3 h-3" />
                    Áudio
                  </span>
                ) : (
                  <span className="px-3 py-1 bg-blue-500 text-white text-xs font-medium rounded-full flex items-center gap-1">
                    <FileText className="w-3 h-3" />
                    Texto
                  </span>
                )}
              </div>
            </div>

            {/* Informações */}
            <div className="flex-1">
              <h1 className="text-2xl md:text-3xl font-semibold text-foreground mb-3">
                {book.title}
              </h1>
              
              {/* Autor */}
              <Link href={`/library/speaker/${book.contributorSlug}`}>
                <div className="flex items-center gap-3 mb-4 hover:opacity-80 transition-opacity">
                  {book.contributorImageUrl ? (
                    <img
                      src={book.contributorImageUrl}
                      alt={book.contributorFullName}
                      className="w-10 h-10 rounded-full object-cover border-2 border-white shadow"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-200 to-teal-200 flex items-center justify-center">
                      <User className="w-5 h-5 text-emerald-600" />
                    </div>
                  )}
                  <div>
                    <p className="text-sm text-muted-foreground">Autor</p>
                    <p className="font-medium text-foreground">{book.contributorFullName}</p>
                  </div>
                </div>
              </Link>

              {/* Estatísticas */}
              <div className="flex flex-wrap gap-4 mb-4">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <List className="w-5 h-5 text-emerald-500" />
                  <span className="font-medium">{book.chapters?.length || 0}</span>
                  <span>capítulos</span>
                </div>
              </div>

              {/* Botão de começar a ler */}
              {book.chapters && book.chapters.length > 0 && (
                <Link href={`/library/book/${book.id}/chapter/1`}>
                  <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">
                    <BookOpen className="w-4 h-4 mr-2" />
                    {isAudioBook ? 'Começar a Ouvir' : 'Começar a Ler'}
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Lista de capítulos */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
            <List className="w-5 h-5 text-emerald-500" />
            Capítulos
          </h2>

          {!book.chapters || book.chapters.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Nenhum capítulo disponível para este livro.</p>
            </div>
          ) : (
            <div className="space-y-2">
              {book.chapters.map((chapter, index) => (
                <Link key={chapter.number} href={`/library/book/${book.id}/chapter/${chapter.number}`}>
                  <div className="bg-background border border-border rounded-lg p-4 hover:border-emerald-300 hover:shadow-sm transition-all cursor-pointer group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 flex-shrink-0 rounded-full bg-gradient-to-br from-emerald-100 to-teal-100 dark:from-emerald-900/30 dark:to-teal-900/30 flex items-center justify-center group-hover:from-emerald-200 group-hover:to-teal-200 transition-colors">
                        <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                          {chapter.number}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-foreground group-hover:text-emerald-600 transition-colors">
                          {chapter.title || `Capítulo ${chapter.number}`}
                        </h3>
                      </div>
                      <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-emerald-500 transition-colors" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </LibraryLayout>
  );
}

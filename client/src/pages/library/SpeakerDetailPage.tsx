import { useState, useEffect } from 'react';
import { Link, useParams } from 'wouter';
import { LibraryLayout } from '@/components/LibraryLayout';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  User,
  Mic2,
  Eye,
  Clock,
  ChevronRight,
  ChevronLeft,
  Play,
  BookOpen,
  Music
} from 'lucide-react';
import {
  getContributorBySlug,
  getSermons,
  formatDuration,
  formatViews,
  type ContributorDetail,
  type SermonInfo
} from '@/services/sermonIndexApi';

export default function SpeakerDetailPage() {
  const params = useParams<{ slug: string }>();
  const [speaker, setSpeaker] = useState<ContributorDetail | null>(null);
  const [sermons, setSermons] = useState<SermonInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [sermonsLoading, setSermonsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const [offset, setOffset] = useState(0);
  const limit = 20;

  useEffect(() => {
    if (params.slug) {
      loadSpeaker(params.slug);
    }
  }, [params.slug]);

  useEffect(() => {
    if (params.slug) {
      loadSermons(params.slug);
    }
  }, [params.slug, offset]);

  async function loadSpeaker(slug: string) {
    setLoading(true);
    setError(null);
    try {
      const data = await getContributorBySlug(slug);
      setSpeaker(data);
    } catch (err) {
      console.error('Error loading speaker:', err);
      setError('Não foi possível carregar o pregador. Tente novamente.');
    } finally {
      setLoading(false);
    }
  }

  async function loadSermons(slug: string) {
    setSermonsLoading(true);
    try {
      const res = await getSermons({
        contributorSlug: slug,
        sortBy: 'views',
        sortOrder: 'desc',
        limit,
        offset
      });
      setSermons(res.values);
      setTotal(res.total);
    } catch (err) {
      console.error('Error loading sermons:', err);
    } finally {
      setSermonsLoading(false);
    }
  }

  const totalPages = total > 0 ? Math.ceil(total / limit) : 1;
  const currentPage = Math.floor(offset / limit) + 1;

  if (loading) {
    return (
      <LibraryLayout>
        <div className="space-y-6">
          <Skeleton className="h-8 w-64" />
          <div className="flex gap-6">
            <Skeleton className="w-32 h-32 rounded-full" />
            <div className="flex-1 space-y-4">
              <Skeleton className="h-8 w-48" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          </div>
          <Skeleton className="h-96 w-full" />
        </div>
      </LibraryLayout>
    );
  }

  if (error || !speaker) {
    return (
      <LibraryLayout>
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <User className="w-16 h-16 text-muted-foreground mb-4" />
          <h2 className="text-xl font-semibold text-foreground mb-2">
            {error || 'Pregador não encontrado'}
          </h2>
          <p className="text-muted-foreground mb-4">
            O pregador que você está procurando não está disponível.
          </p>
          <Link href="/library/speakers">
            <Button>Voltar para Pregadores</Button>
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
          <Link href="/library/speakers" className="hover:text-foreground transition-colors">
            Pregadores
          </Link>
          <ChevronRight className="w-4 h-4 mx-2" />
          <span className="text-foreground">{speaker.fullName}</span>
        </nav>

        {/* Header com foto e informações */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-6 border border-blue-100 dark:border-blue-800">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Foto */}
            <div className="flex-shrink-0">
              {speaker.imageUrl ? (
                <img
                  src={speaker.imageUrl}
                  alt={speaker.fullName}
                  className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-white shadow-lg"
                />
              ) : (
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-blue-200 to-indigo-200 dark:from-blue-800 dark:to-indigo-800 flex items-center justify-center border-4 border-white shadow-lg">
                  <User className="w-16 h-16 md:w-20 md:h-20 text-blue-500" />
                </div>
              )}
            </div>

            {/* Informações */}
            <div className="flex-1">
              <h1 className="text-2xl md:text-3xl font-semibold text-foreground mb-2">
                {speaker.fullName}
              </h1>
              
              {/* Estatísticas */}
              <div className="flex flex-wrap gap-4 mb-4">
                {speaker.sermonCount > 0 && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Mic2 className="w-5 h-5 text-blue-500" />
                    <span className="font-medium">{speaker.sermonCount}</span>
                    <span>sermões</span>
                  </div>
                )}
                {speaker.bookCount > 0 && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <BookOpen className="w-5 h-5 text-green-500" />
                    <span className="font-medium">{speaker.bookCount}</span>
                    <span>livros</span>
                  </div>
                )}
                {speaker.hymnCount > 0 && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Music className="w-5 h-5 text-purple-500" />
                    <span className="font-medium">{speaker.hymnCount}</span>
                    <span>hinos</span>
                  </div>
                )}
              </div>

              {/* Biografia */}
              {speaker.bio && (
                <div className="text-muted-foreground leading-relaxed">
                  <p className="whitespace-pre-wrap">{speaker.bio}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Lista de sermões */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">
              Sermões de {speaker.fullName}
            </h2>
            <span className="text-sm text-muted-foreground">
              {total} sermões · Página {currentPage} de {totalPages}
            </span>
          </div>

          {sermonsLoading ? (
            <div className="space-y-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="bg-background border border-border rounded-lg p-4">
                  <div className="flex gap-4">
                    <Skeleton className="w-12 h-12 rounded-full" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-5 w-3/4" />
                      <Skeleton className="h-4 w-full" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : sermons.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Mic2 className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Nenhum sermão encontrado para este pregador.</p>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {sermons.map(sermon => (
                  <Link key={sermon.id} href={`/library/sermon/${sermon.id}`}>
                    <div className="bg-background border border-border rounded-lg p-4 hover:border-blue-300 hover:shadow-sm transition-all cursor-pointer group">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 flex-shrink-0 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 flex items-center justify-center group-hover:from-blue-200 group-hover:to-indigo-200 transition-colors">
                          <Mic2 className="w-5 h-5 text-blue-500" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-foreground group-hover:text-blue-600 line-clamp-1 transition-colors">
                            {sermon.title}
                          </h3>
                          
                          {/* Tags de tópicos e referências */}
                          <div className="flex flex-wrap gap-2 mt-1.5 mb-2">
                            {sermon.topics?.slice(0, 2).map(topic => (
                              <span 
                                key={topic.slug}
                                className="px-2 py-0.5 bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300 rounded text-xs"
                              >
                                {topic.name}
                              </span>
                            ))}
                            {sermon.bibleReferences?.slice(0, 1).map((ref, i) => (
                              <span 
                                key={i}
                                className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded text-xs"
                              >
                                {ref.text}
                              </span>
                            ))}
                          </div>

                          {sermon.description && (
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {sermon.description}
                            </p>
                          )}
                          
                          <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                            {sermon.views > 0 && (
                              <span className="flex items-center gap-1">
                                <Eye className="w-3.5 h-3.5" />
                                {formatViews(sermon.views)}
                              </span>
                            )}
                            {sermon.duration > 0 && (
                              <span className="flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5" />
                                {formatDuration(sermon.duration)}
                              </span>
                            )}
                          </div>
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

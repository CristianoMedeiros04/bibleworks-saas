import { useState, useEffect } from 'react';
import { Link, useParams } from 'wouter';
import { LibraryLayout } from '@/components/LibraryLayout';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  Tag,
  ChevronRight,
  ChevronLeft,
  Play,
  User,
  Clock,
  Eye,
  BookOpen
} from 'lucide-react';
import {
  getSermons,
  formatDuration,
  type SermonInfo
} from '@/services/sermonIndexApi';

export default function TopicDetailPage() {
  const params = useParams<{ slug: string }>();
  const [sermons, setSermons] = useState<SermonInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [offset, setOffset] = useState(0);
  const limit = 20;

  // Decodificar o slug para obter o nome do tópico
  const topicName = params.slug ? decodeURIComponent(params.slug.replace(/-/g, ' ')) : '';

  useEffect(() => {
    if (params.slug) {
      loadSermons();
    }
  }, [params.slug, offset]);

  async function loadSermons() {
    setLoading(true);
    try {
      const res = await getSermons({
        topic: topicName,
        limit,
        offset
      });
      setSermons(res.values);
      setTotal(res.total);
    } catch (error) {
      console.error('Error loading sermons:', error);
    } finally {
      setLoading(false);
    }
  }

  const totalPages = Math.ceil(total / limit);
  const currentPage = Math.floor(offset / limit) + 1;

  return (
    <LibraryLayout>
      <div className="space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center text-sm text-muted-foreground">
          <Link href="/library" className="hover:text-foreground transition-colors">
            Biblioteca
          </Link>
          <ChevronRight className="w-4 h-4 mx-2" />
          <Link href="/library/topics" className="hover:text-foreground transition-colors">
            Tópicos
          </Link>
          <ChevronRight className="w-4 h-4 mx-2" />
          <span className="text-foreground capitalize">{topicName}</span>
        </nav>

        {/* Header do tópico */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-6 border border-blue-100 dark:border-blue-800">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center">
              <Tag className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-semibold text-foreground capitalize">
                {topicName}
              </h1>
              <p className="text-muted-foreground mt-1">
                {total.toLocaleString()} sermões sobre este tópico
              </p>
            </div>
          </div>
        </div>

        {/* Lista de sermões */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">
              Sermões sobre {topicName}
            </h2>
            <span className="text-sm text-muted-foreground">
              Página {currentPage} de {totalPages}
            </span>
          </div>

          {loading ? (
            <div className="space-y-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="bg-background border border-border rounded-lg p-4">
                  <div className="flex gap-4">
                    <Skeleton className="w-12 h-12 rounded-full" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-5 w-3/4" />
                      <Skeleton className="h-4 w-1/2" />
                      <Skeleton className="h-3 w-full" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : sermons.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Tag className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Nenhum sermão encontrado para este tópico.</p>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {sermons.map(sermon => (
                  <Link key={sermon.id} href={`/library/sermon/${sermon.id}`}>
                    <div className="bg-background border border-border rounded-lg p-4 hover:border-blue-300 hover:shadow-sm transition-all cursor-pointer group">
                      <div className="flex gap-4">
                        {/* Avatar do pregador */}
                        <div className="flex-shrink-0">
                          {sermon.contributorImageUrl ? (
                            <img
                              src={sermon.contributorImageUrl}
                              alt={sermon.contributorFullName}
                              className="w-12 h-12 rounded-full object-cover border-2 border-muted"
                            />
                          ) : (
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center">
                              <User className="w-6 h-6 text-blue-500" />
                            </div>
                          )}
                        </div>

                        {/* Informações do sermão */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-medium text-foreground group-hover:text-blue-600 transition-colors line-clamp-1">
                              {sermon.title}
                            </h3>
                            <button className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 hover:bg-blue-200 transition-colors">
                              <Play className="w-4 h-4 ml-0.5" />
                            </button>
                          </div>
                          
                          <Link href={`/library/speaker/${sermon.contributorSlug}`}>
                            <p className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                              {sermon.contributorFullName}
                            </p>
                          </Link>

                          {/* Tags de tópicos */}
                          {sermon.topics && sermon.topics.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 mt-2">
                              {sermon.topics.slice(0, 3).map((topic, idx) => (
                                <span
                                  key={idx}
                                  className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs rounded-full"
                                >
                                  {topic.name}
                                </span>
                              ))}
                              {sermon.topics.length > 3 && (
                                <span className="px-2 py-0.5 bg-muted text-muted-foreground text-xs rounded-full">
                                  +{sermon.topics.length - 3}
                                </span>
                              )}
                            </div>
                          )}

                          {/* Referências bíblicas */}
                          {sermon.bibleReferences && sermon.bibleReferences.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 mt-1.5">
                              {sermon.bibleReferences.slice(0, 2).map((ref, idx) => (
                                <span
                                  key={idx}
                                  className="px-2 py-0.5 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 text-xs rounded-full flex items-center gap-1"
                                >
                                  <BookOpen className="w-3 h-3" />
                                  {ref.text}
                                </span>
                              ))}
                            </div>
                          )}

                          {/* Metadados */}
                          <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                            {sermon.duration && (
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {formatDuration(sermon.duration)}
                              </span>
                            )}
                            {sermon.views && (
                              <span className="flex items-center gap-1">
                                <Eye className="w-3 h-3" />
                                {sermon.views.toLocaleString()}
                              </span>
                            )}
                          </div>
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
    </LibraryLayout>
  );
}

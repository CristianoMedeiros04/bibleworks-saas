import { useState, useMemo } from 'react';
import { Search, ChevronRight, ChevronDown, Calendar, Folder } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { periodosBiblicos, getTotalTopicos, type Periodo, type Topico } from '../data/periodosBiblicos';

const totalTopicos = getTotalTopicos();

// Componente de item da árvore
function TreeItem({ 
  periodo, 
  isExpanded, 
  onToggle, 
  onSelectTopico,
  selectedTopicoId,
  searchTerm
}: { 
  periodo: Periodo;
  isExpanded: boolean;
  onToggle: () => void;
  onSelectTopico: (data: { periodo: Periodo; topico: Topico }) => void;
  selectedTopicoId: string | null;
  searchTerm: string;
}) {
  const filteredTopicos = useMemo(() => {
    if (!searchTerm) return periodo.topicos;
    const lowerTerm = searchTerm.toLowerCase();
    return periodo.topicos.filter((t: Topico) => 
      t.nome.toLowerCase().includes(lowerTerm) ||
      (t.descricao && t.descricao.toLowerCase().includes(lowerTerm))
    );
  }, [periodo.topicos, searchTerm]);

  if (searchTerm && filteredTopicos.length === 0) return null;

  return (
    <div className="mb-1">
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-2 px-3 py-2 text-left hover:bg-accent rounded-md transition-colors"
      >
        {isExpanded ? (
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        ) : (
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        )}
        <Folder className="w-4 h-4 text-blue-600" />
        <span className="font-medium text-foreground">{periodo.nome}</span>
        <span className="ml-auto text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
          {filteredTopicos.length}
        </span>
      </button>
      
      {isExpanded && (
        <div className="ml-6 mt-1 space-y-1">
          {filteredTopicos.map((topico: Topico) => (
            <button
              key={topico.id}
              onClick={() => onSelectTopico({ periodo, topico })}
              className={`w-full flex items-start gap-2 px-3 py-2 text-left rounded-md transition-colors ${
                selectedTopicoId === topico.id
                  ? 'bg-primary/10 text-primary'
                  : 'hover:bg-accent text-foreground'
              }`}
            >
              <Calendar className="w-4 h-4 mt-0.5 flex-shrink-0 text-muted-foreground" />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">{topico.nome}</div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function PeriodosBiblicos() {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedPeriodos, setExpandedPeriodos] = useState<Set<string>>(new Set());
  const [selectedTopico, setSelectedTopico] = useState<{ periodo: Periodo; topico: Topico } | null>(null);
  const [leftPanelWidth, setLeftPanelWidth] = useState(30);
  const [isResizing, setIsResizing] = useState(false);

  // Filtrar períodos com base na busca
  const filteredPeriodos = useMemo(() => {
    if (!searchTerm) return periodosBiblicos;
    
    const lowerTerm = searchTerm.toLowerCase();
    const periodosComResultados = periodosBiblicos.filter(periodo => {
      return periodo.nome.toLowerCase().includes(lowerTerm) ||
        periodo.topicos.some((t: Topico) => 
          t.nome.toLowerCase().includes(lowerTerm) ||
          (t.descricao && t.descricao.toLowerCase().includes(lowerTerm))
        );
    });
    
    // Auto-expandir períodos com resultados
    if (searchTerm && periodosComResultados.length > 0) {
      setExpandedPeriodos(new Set(periodosComResultados.map(p => p.id)));
    }
    
    return periodosComResultados;
  }, [searchTerm]);

  const togglePeriodo = (periodoId: string) => {
    setExpandedPeriodos(prev => {
      const next = new Set(prev);
      if (next.has(periodoId)) {
        next.delete(periodoId);
      } else {
        next.add(periodoId);
      }
      return next;
    });
  };

  const handleMouseDown = () => {
    setIsResizing(true);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isResizing) return;
    const container = e.currentTarget as HTMLElement;
    const rect = container.getBoundingClientRect();
    const newWidth = ((e.clientX - rect.left) / rect.width) * 100;
    setLeftPanelWidth(Math.min(Math.max(newWidth, 20), 50));
  };

  const handleMouseUp = () => {
    setIsResizing(false);
  };

  const searchResults = useMemo(() => {
    if (!searchTerm) return null;
    const lowerTerm = searchTerm.toLowerCase();
    const results: Topico[] = [];
    periodosBiblicos.forEach(periodo => {
      periodo.topicos.forEach(t => {
        if (t.nome.toLowerCase().includes(lowerTerm) ||
            (t.descricao && t.descricao.toLowerCase().includes(lowerTerm))) {
          results.push(t);
        }
      });
    });
    return results;
  }, [searchTerm]);

  return (
    <div 
      className="flex bg-background overflow-hidden" style={{ height: '100%', minHeight: '100%' }}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* Painel Esquerdo - Menu de Períodos */}
      <div 
        className="flex flex-col border-r border-border bg-card"
        style={{ width: `${leftPanelWidth}%` }}
      >
        {/* Header com título e campo de pesquisa */}
        <div className="flex-shrink-0 p-4 border-b border-border">
          <div className="flex items-center gap-2 mb-3">
            <Calendar className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-bold text-foreground">Períodos Bíblicos</h2>
            <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
              {totalTopicos}
            </span>
          </div>
          
          {/* Campo de pesquisa */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Buscar período ou tópico..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>
          
          {searchTerm && searchResults && (
            <div className="mt-2 text-xs text-muted-foreground">
              {searchResults.length} resultado{searchResults.length !== 1 ? 's' : ''} encontrado{searchResults.length !== 1 ? 's' : ''}
            </div>
          )}
        </div>

        {/* Lista de períodos e tópicos */}
        <ScrollArea className="flex-1">
          <div className="p-2">
            {filteredPeriodos.map((periodo: Periodo) => (
              <TreeItem
                key={periodo.id}
                periodo={periodo}
                isExpanded={expandedPeriodos.has(periodo.id)}
                onToggle={() => togglePeriodo(periodo.id)}
                onSelectTopico={setSelectedTopico}
                selectedTopicoId={selectedTopico?.topico.id || null}
                searchTerm={searchTerm}
              />
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Divisor redimensionável */}
      <div
        className={`w-1 cursor-col-resize hover:bg-blue-500 transition-colors ${isResizing ? 'bg-blue-500' : 'bg-border'}`}
        onMouseDown={handleMouseDown}
      />

      {/* Painel Direito - Detalhes do Tópico */}
      <div 
        className="flex-1 flex flex-col bg-muted/30"
        style={{ width: `${100 - leftPanelWidth}%` }}
      >
        {selectedTopico ? (
          <div className="flex-1 p-6 overflow-y-auto">
            {/* Header do Tópico */}
            <div className="mb-6">
              <p className="text-sm text-blue-600 font-medium mb-1">
                {selectedTopico.periodo.nome}
              </p>
              <h1 className="text-2xl font-bold text-foreground flex items-center gap-3">
                <Calendar className="w-7 h-7 text-blue-600" />
                {selectedTopico.topico.nome}
              </h1>
            </div>

            {/* Descrição */}
            {selectedTopico.topico.descricao && (
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-6">
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  {selectedTopico.topico.descricao}
                </p>
              </div>
            )}

            {/* Placeholder para conteúdo futuro */}
            <div className="bg-muted/50 rounded-lg p-8 text-center">
              <Calendar className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-muted-foreground">
                Conteúdo detalhado sobre "{selectedTopico.topico.nome}" será adicionado em breve.
              </p>
              <p className="text-sm text-muted-foreground/70 mt-2">
                Incluirá ilustrações, mapas, linha do tempo e referências bíblicas.
              </p>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <Calendar className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-muted-foreground mb-2">
                Selecione um Tópico
              </h3>
              <p className="text-muted-foreground max-w-md">
                Escolha um período e tópico no menu à esquerda para ver os detalhes.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

import { useState, useMemo } from 'react';
import { Search, ChevronRight, ChevronDown, Mountain, Folder } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { orografiaHidrografia, getTotalElementos, type CategoriaGeografica, type ElementoGeografico } from '../data/orografiaHidrografia';

const totalElementos = getTotalElementos();

// Componente de item da árvore
function TreeItem({ 
  categoria, 
  isExpanded, 
  onToggle, 
  onSelectElemento,
  selectedElementoId,
  searchTerm
}: { 
  categoria: CategoriaGeografica;
  isExpanded: boolean;
  onToggle: () => void;
  onSelectElemento: (elemento: ElementoGeografico) => void;
  selectedElementoId: string | null;
  searchTerm: string;
}) {
  const filteredElementos = useMemo(() => {
    if (!searchTerm) return categoria.elementos;
    const lowerTerm = searchTerm.toLowerCase();
    return categoria.elementos.filter((e: ElementoGeografico) => 
      e.nome.toLowerCase().includes(lowerTerm) ||
      (e.descricao && e.descricao.toLowerCase().includes(lowerTerm))
    );
  }, [categoria.elementos, searchTerm]);

  if (searchTerm && filteredElementos.length === 0) return null;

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
        <span className="font-medium text-foreground">{categoria.nome}</span>
        <span className="ml-auto text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
          {filteredElementos.length}
        </span>
      </button>
      
      {isExpanded && (
        <div className="ml-6 mt-1 space-y-1">
          {filteredElementos.map((elemento: ElementoGeografico) => (
            <button
              key={elemento.id}
              onClick={() => onSelectElemento(elemento)}
              className={`w-full flex items-start gap-2 px-3 py-2 text-left rounded-md transition-colors ${
                selectedElementoId === elemento.id
                  ? 'bg-primary/10 text-primary'
                  : 'hover:bg-accent text-foreground'
              }`}
            >
              <Mountain className="w-4 h-4 mt-0.5 flex-shrink-0 text-muted-foreground" />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">{elemento.nome}</div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function OrografiaHidrografia() {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());
  const [selectedElemento, setSelectedElemento] = useState<ElementoGeografico | null>(null);
  const [leftPanelWidth, setLeftPanelWidth] = useState(30);
  const [isResizing, setIsResizing] = useState(false);

  // Filtrar categorias com base na busca
  const filteredCategorias = useMemo(() => {
    if (!searchTerm) return orografiaHidrografia;
    
    const lowerTerm = searchTerm.toLowerCase();
    const categoriasComResultados = orografiaHidrografia.filter(categoria => {
      return categoria.nome.toLowerCase().includes(lowerTerm) ||
        categoria.elementos.some((e: ElementoGeografico) => 
          e.nome.toLowerCase().includes(lowerTerm) ||
          (e.descricao && e.descricao.toLowerCase().includes(lowerTerm))
        );
    });
    
    // Auto-expandir categorias com resultados
    if (searchTerm && categoriasComResultados.length > 0) {
      setExpandedCategories(new Set(categoriasComResultados.map(c => c.id)));
    }
    
    return categoriasComResultados;
  }, [searchTerm]);

  const toggleCategoria = (categoriaId: string) => {
    setExpandedCategories(prev => {
      const next = new Set(prev);
      if (next.has(categoriaId)) {
        next.delete(categoriaId);
      } else {
        next.add(categoriaId);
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
    const results: ElementoGeografico[] = [];
    orografiaHidrografia.forEach(categoria => {
      categoria.elementos.forEach(e => {
        if (e.nome.toLowerCase().includes(lowerTerm) ||
            (e.descricao && e.descricao.toLowerCase().includes(lowerTerm))) {
          results.push(e);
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
      {/* Painel Esquerdo - Menu de Orografia e Hidrografia */}
      <div 
        className="flex flex-col border-r border-border bg-card"
        style={{ width: `${leftPanelWidth}%` }}
      >
        {/* Header com título e campo de pesquisa */}
        <div className="flex-shrink-0 p-4 border-b border-border">
          <div className="flex items-center gap-2 mb-3">
            <Mountain className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-bold text-foreground">Orografia e Hidrografia</h2>
            <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
              {totalElementos}
            </span>
          </div>
          
          {/* Campo de pesquisa */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Buscar montanha, rio, vale..."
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

        {/* Lista de categorias e elementos */}
        <ScrollArea className="flex-1">
          <div className="p-2">
            {filteredCategorias.map((categoria: CategoriaGeografica) => (
              <TreeItem
                key={categoria.id}
                categoria={categoria}
                isExpanded={expandedCategories.has(categoria.id)}
                onToggle={() => toggleCategoria(categoria.id)}
                onSelectElemento={setSelectedElemento}
                selectedElementoId={selectedElemento?.id || null}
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

      {/* Painel Direito - Detalhes do Elemento */}
      <div 
        className="flex-1 flex flex-col bg-muted/30"
        style={{ width: `${100 - leftPanelWidth}%` }}
      >
        {selectedElemento ? (
          <div className="flex-1 p-6 overflow-y-auto">
            {/* Header do Elemento */}
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground flex items-center gap-3">
                <Mountain className="w-7 h-7 text-blue-600" />
                {selectedElemento.nome}
              </h1>
            </div>

            {/* Descrição */}
            {selectedElemento.descricao && (
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-6">
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  {selectedElemento.descricao}
                </p>
              </div>
            )}

            {/* Placeholder para conteúdo futuro */}
            <div className="bg-muted/50 rounded-lg p-8 text-center">
              <Mountain className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-muted-foreground">
                Conteúdo detalhado sobre {selectedElemento.nome} será adicionado em breve.
              </p>
              <p className="text-sm text-muted-foreground/70 mt-2">
                Incluirá mapas, fotos, descrição geográfica e referências bíblicas.
              </p>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <Mountain className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-muted-foreground mb-2">
                Selecione um Elemento
              </h3>
              <p className="text-muted-foreground max-w-md">
                Escolha uma montanha, rio, vale ou outro elemento no menu à esquerda.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

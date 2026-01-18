import { useState, useMemo } from 'react';
import { Search, ChevronRight, ChevronDown, MapPin, Folder } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { lugaresBiblicos, getTotalLugares, type CategoriaLugar, type Lugar } from '../data/lugaresBiblicos';

const totalLugares = getTotalLugares();

// Componente de item da árvore
function TreeItem({ 
  categoria, 
  isExpanded, 
  onToggle, 
  onSelectLugar,
  selectedLugarId,
  searchTerm
}: { 
  categoria: CategoriaLugar;
  isExpanded: boolean;
  onToggle: () => void;
  onSelectLugar: (lugar: Lugar) => void;
  selectedLugarId: string | null;
  searchTerm: string;
}) {
  const filteredLugares = useMemo(() => {
    if (!searchTerm) return categoria.lugares;
    const lowerTerm = searchTerm.toLowerCase();
    return categoria.lugares.filter((l: Lugar) => 
      l.nome.toLowerCase().includes(lowerTerm) ||
      (l.descricao && l.descricao.toLowerCase().includes(lowerTerm))
    );
  }, [categoria.lugares, searchTerm]);

  if (searchTerm && filteredLugares.length === 0) return null;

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
          {filteredLugares.length}
        </span>
      </button>
      
      {isExpanded && (
        <div className="ml-6 mt-1 space-y-1">
          {filteredLugares.map((lugar: Lugar) => (
            <button
              key={lugar.id}
              onClick={() => onSelectLugar(lugar)}
              className={`w-full flex items-start gap-2 px-3 py-2 text-left rounded-md transition-colors ${
                selectedLugarId === lugar.id
                  ? 'bg-primary/10 text-primary'
                  : 'hover:bg-accent text-foreground'
              }`}
            >
              <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-muted-foreground" />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">{lugar.nome}</div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function LugaresBiblicos() {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());
  const [selectedLugar, setSelectedLugar] = useState<Lugar | null>(null);
  const [leftPanelWidth, setLeftPanelWidth] = useState(30);
  const [isResizing, setIsResizing] = useState(false);

  // Filtrar categorias com base na busca
  const filteredCategorias = useMemo(() => {
    if (!searchTerm) return lugaresBiblicos;
    
    const lowerTerm = searchTerm.toLowerCase();
    const categoriasComResultados = lugaresBiblicos.filter(categoria => {
      return categoria.nome.toLowerCase().includes(lowerTerm) ||
        categoria.lugares.some((l: Lugar) => 
          l.nome.toLowerCase().includes(lowerTerm) ||
          (l.descricao && l.descricao.toLowerCase().includes(lowerTerm))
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
    const results: Lugar[] = [];
    lugaresBiblicos.forEach(categoria => {
      categoria.lugares.forEach(l => {
        if (l.nome.toLowerCase().includes(lowerTerm) ||
            (l.descricao && l.descricao.toLowerCase().includes(lowerTerm))) {
          results.push(l);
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
      {/* Painel Esquerdo - Menu de Lugares */}
      <div 
        className="flex flex-col border-r border-border bg-card"
        style={{ width: `${leftPanelWidth}%` }}
      >
        {/* Header com título e campo de pesquisa */}
        <div className="flex-shrink-0 p-4 border-b border-border">
          <div className="flex items-center gap-2 mb-3">
            <MapPin className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-bold text-foreground">Lugares Bíblicos</h2>
            <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
              {totalLugares}
            </span>
          </div>
          
          {/* Campo de pesquisa */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Buscar lugar..."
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

        {/* Lista de categorias e lugares */}
        <ScrollArea className="flex-1">
          <div className="p-2">
            {filteredCategorias.map((categoria: CategoriaLugar) => (
              <TreeItem
                key={categoria.id}
                categoria={categoria}
                isExpanded={expandedCategories.has(categoria.id)}
                onToggle={() => toggleCategoria(categoria.id)}
                onSelectLugar={setSelectedLugar}
                selectedLugarId={selectedLugar?.id || null}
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

      {/* Painel Direito - Detalhes do Lugar */}
      <div 
        className="flex-1 flex flex-col bg-muted/30"
        style={{ width: `${100 - leftPanelWidth}%` }}
      >
        {selectedLugar ? (
          <div className="flex-1 p-6 overflow-y-auto">
            {/* Header do Lugar */}
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground flex items-center gap-3">
                <MapPin className="w-7 h-7 text-blue-600" />
                {selectedLugar.nome}
              </h1>
            </div>

            {/* Descrição */}
            {selectedLugar.descricao && (
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-6">
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  {selectedLugar.descricao}
                </p>
              </div>
            )}

            {/* Placeholder para conteúdo futuro */}
            <div className="bg-muted/50 rounded-lg p-8 text-center">
              <MapPin className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-muted-foreground">
                Conteúdo detalhado sobre {selectedLugar.nome} será adicionado em breve.
              </p>
              <p className="text-sm text-muted-foreground/70 mt-2">
                Incluirá mapas, fotos, descrição histórica e referências bíblicas.
              </p>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-muted-foreground mb-2">
                Selecione um Lugar
              </h3>
              <p className="text-muted-foreground max-w-md">
                Escolha um lugar no menu à esquerda para ver os detalhes.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

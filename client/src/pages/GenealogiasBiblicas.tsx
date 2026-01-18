import { useState, useMemo } from 'react';
import { Search, ChevronRight, ChevronDown, Book, Users, GitBranch } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import GenealogyTree from '@/components/GenealogyTree';
import { 
  getGenealogiasPorLivro, 
  getGenealogiaById,
  livrosOrdem,
  type Genealogia 
} from '@/data/genealogiasData';

// Obter dados organizados
const genealogiasPorLivro = getGenealogiasPorLivro();

// Contar total de genealogias
const totalGenealogias = Array.from(genealogiasPorLivro.values()).reduce(
  (acc, arr) => acc + arr.length, 0
);

// Componente de item da árvore
function TreeItem({ 
  livro, 
  genealogias,
  isExpanded, 
  onToggle, 
  onSelectGenealogy,
  selectedGenealogyId,
  searchTerm
}: { 
  livro: string;
  genealogias: Genealogia[];
  isExpanded: boolean;
  onToggle: () => void;
  onSelectGenealogy: (genealogy: Genealogia) => void;
  selectedGenealogyId: string | null;
  searchTerm: string;
}) {
  const filteredGenealogies = useMemo(() => {
    if (!searchTerm) return genealogias;
    const lowerTerm = searchTerm.toLowerCase();
    return genealogias.filter((g: Genealogia) => 
      g.titulo.toLowerCase().includes(lowerTerm) ||
      g.referencia.toLowerCase().includes(lowerTerm)
    );
  }, [genealogias, searchTerm]);

  if (searchTerm && filteredGenealogies.length === 0) return null;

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
        <Book className="w-4 h-4 text-primary" />
        <span className="font-medium text-foreground">{livro}</span>
        <span className="ml-auto text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
          {filteredGenealogies.length}
        </span>
      </button>
      
      {isExpanded && (
        <div className="ml-6 mt-1 space-y-1">
          {filteredGenealogies.map((genealogy: Genealogia) => (
            <button
              key={genealogy.id}
              onClick={() => onSelectGenealogy(genealogy)}
              className={`w-full flex items-start gap-2 px-3 py-2 text-left rounded-md transition-colors ${
                selectedGenealogyId === genealogy.id
                  ? 'bg-primary/10 text-primary'
                  : 'hover:bg-accent text-foreground'
              }`}
            >
              <Users className="w-4 h-4 mt-0.5 flex-shrink-0 text-muted-foreground" />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">{genealogy.titulo}</div>
                <div className="text-xs text-muted-foreground">{genealogy.referencia}</div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function GenealogiasBiblicas() {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedBooks, setExpandedBooks] = useState<Set<string>>(new Set());
  const [selectedGenealogy, setSelectedGenealogy] = useState<Genealogia | null>(null);
  const [leftPanelWidth, setLeftPanelWidth] = useState(30);
  const [isResizing, setIsResizing] = useState(false);

  // Filtrar livros com base na busca
  const filteredLivros = useMemo(() => {
    const livrosComGenealogias = livrosOrdem.filter(livro => genealogiasPorLivro.has(livro));
    
    if (!searchTerm) return livrosComGenealogias;
    
    const lowerTerm = searchTerm.toLowerCase();
    const livrosComResultados = livrosComGenealogias.filter(livro => {
      const genealogias = genealogiasPorLivro.get(livro) || [];
      return livro.toLowerCase().includes(lowerTerm) ||
        genealogias.some((g: Genealogia) => 
          g.titulo.toLowerCase().includes(lowerTerm) ||
          g.referencia.toLowerCase().includes(lowerTerm)
        );
    });
    
    // Auto-expandir livros com resultados
    if (searchTerm && livrosComResultados.length > 0) {
      setExpandedBooks(new Set(livrosComResultados));
    }
    
    return livrosComResultados;
  }, [searchTerm]);

  const toggleBook = (livro: string) => {
    setExpandedBooks(prev => {
      const next = new Set(prev);
      if (next.has(livro)) {
        next.delete(livro);
      } else {
        next.add(livro);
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
    const results: Genealogia[] = [];
    genealogiasPorLivro.forEach(genealogias => {
      genealogias.forEach(g => {
        if (g.titulo.toLowerCase().includes(lowerTerm) ||
            g.referencia.toLowerCase().includes(lowerTerm)) {
          results.push(g);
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
      {/* Painel Esquerdo - Menu de Genealogias */}
      <div 
        className="flex flex-col border-r border-border bg-card"
        style={{ width: `${leftPanelWidth}%` }}
      >
        {/* Header com título e campo de pesquisa */}
        <div className="flex-shrink-0 p-4 border-b border-border">
          <div className="flex items-center gap-2 mb-3">
            <GitBranch className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-bold text-foreground">Genealogias</h2>
            <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
              {totalGenealogias}
            </span>
          </div>
          
          {/* Campo de pesquisa */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Buscar genealogia..."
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

        {/* Lista de livros e genealogias */}
        <ScrollArea className="flex-1">
          <div className="p-2">
            {filteredLivros.map((livro: string) => (
              <TreeItem
                key={livro}
                livro={livro}
                genealogias={genealogiasPorLivro.get(livro) || []}
                isExpanded={expandedBooks.has(livro)}
                onToggle={() => toggleBook(livro)}
                onSelectGenealogy={setSelectedGenealogy}
                selectedGenealogyId={selectedGenealogy?.id || null}
                searchTerm={searchTerm}
              />
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Divisor redimensionável */}
      <div
        className={`w-1 cursor-col-resize hover:bg-primary transition-colors ${isResizing ? 'bg-primary' : 'bg-border'}`}
        onMouseDown={handleMouseDown}
      />

      {/* Painel Direito - Visualização da Genealogia */}
      <div 
        className="flex-1 flex flex-col bg-muted/30"
        style={{ width: `${100 - leftPanelWidth}%` }}
      >
        {selectedGenealogy ? (
          <GenealogyTree genealogia={selectedGenealogy} />
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <GitBranch className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-muted-foreground mb-2">
                Selecione uma Genealogia
              </h3>
              <p className="text-muted-foreground max-w-md">
                Escolha uma genealogia no menu à esquerda para visualizar a árvore genealógica interativa.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

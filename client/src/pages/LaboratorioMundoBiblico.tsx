import { useState, useMemo } from 'react';
import { Search, ChevronRight, ChevronDown, Ruler, Scale, Coins, Beaker, Folder, BookOpen, Calendar, MapPin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { 
  lengthUnits, 
  volumeUnits, 
  weightUnits, 
  moneyUnits, 
  unitCategories,
  type BiblicalUnit 
} from '@/data/biblicalUnits';
import {
  HumanFigure,
  RulerScale,
  Amphora,
  Basket,
  Scale as ScaleComponent,
  Coin,
  CoinStack,
  Weight,
  GrainSack,
  Ark,
} from '@/components/BiblicalIcons';

// Tipo para categoria
interface UnitCategory {
  id: string;
  name: string;
  units: BiblicalUnit[];
}

// Ícones por categoria
const categoryIcons: Record<string, React.ReactNode> = {
  length: <Ruler className="w-4 h-4 text-amber-600" />,
  volume: <Beaker className="w-4 h-4 text-blue-600" />,
  weight: <Scale className="w-4 h-4 text-stone-600" />,
  money: <Coins className="w-4 h-4 text-yellow-600" />,
};

// Organizar unidades por categoria
const categoriesWithUnits: UnitCategory[] = [
  { id: 'length', name: 'Comprimento e Distância', units: lengthUnits },
  { id: 'volume', name: 'Volume e Capacidade', units: volumeUnits },
  { id: 'weight', name: 'Peso e Carga', units: weightUnits },
  { id: 'money', name: 'Dinheiro e Poder de Compra', units: moneyUnits },
];

// Componente de item da árvore
function TreeItem({ 
  category, 
  isExpanded, 
  onToggle, 
  onSelectUnit,
  selectedUnitId,
  searchTerm
}: { 
  category: UnitCategory;
  isExpanded: boolean;
  onToggle: () => void;
  onSelectUnit: (unit: BiblicalUnit, categoryId: string) => void;
  selectedUnitId: string | null;
  searchTerm: string;
}) {
  const filteredUnits = useMemo(() => {
    if (!searchTerm) return category.units;
    const lowerTerm = searchTerm.toLowerCase();
    return category.units.filter((u: BiblicalUnit) => 
      u.names.pt.toLowerCase().includes(lowerTerm) ||
      (u.names.he && u.names.he.toLowerCase().includes(lowerTerm)) ||
      (u.notes && u.notes.toLowerCase().includes(lowerTerm))
    );
  }, [category.units, searchTerm]);

  if (searchTerm && filteredUnits.length === 0) return null;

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
        <Folder className="w-4 h-4 text-amber-600" />
        <span className="font-medium text-foreground">{category.name}</span>
        <span className="ml-auto text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
          {filteredUnits.length}
        </span>
      </button>
      
      {isExpanded && (
        <div className="ml-6 mt-1 space-y-1">
          {filteredUnits.map((unit: BiblicalUnit) => (
            <button
              key={unit.id}
              onClick={() => onSelectUnit(unit, category.id)}
              className={`w-full flex items-start gap-2 px-3 py-2 text-left rounded-md transition-colors ${
                selectedUnitId === unit.id
                  ? 'bg-primary/10 text-primary'
                  : 'hover:bg-accent text-foreground'
              }`}
            >
              {categoryIcons[category.id]}
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">{unit.names.pt}</div>
                {unit.names.he && (
                  <div className="text-xs text-muted-foreground truncate">{unit.names.he}</div>
                )}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function LaboratorioMundoBiblico() {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set(['length']));
  const [selectedUnit, setSelectedUnit] = useState<BiblicalUnit | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('length');
  const [quantity, setQuantity] = useState(1);
  const [leftPanelWidth, setLeftPanelWidth] = useState(30);
  const [isResizing, setIsResizing] = useState(false);

  // Total de unidades
  const totalUnits = useMemo(() => {
    return categoriesWithUnits.reduce((acc, cat) => acc + cat.units.length, 0);
  }, []);

  // Filtrar categorias com base na busca
  const filteredCategories = useMemo(() => {
    if (!searchTerm) return categoriesWithUnits;
    
    const lowerTerm = searchTerm.toLowerCase();
    const categoriasComResultados = categoriesWithUnits.filter(categoria => {
      return categoria.name.toLowerCase().includes(lowerTerm) ||
        categoria.units.some((u: BiblicalUnit) => 
          u.names.pt.toLowerCase().includes(lowerTerm) ||
          (u.names.he && u.names.he.toLowerCase().includes(lowerTerm)) ||
          (u.notes && u.notes.toLowerCase().includes(lowerTerm))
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

  const handleSelectUnit = (unit: BiblicalUnit, categoryId: string) => {
    setSelectedUnit(unit);
    setSelectedCategory(categoryId);
    setQuantity(1);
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
    const results: BiblicalUnit[] = [];
    categoriesWithUnits.forEach(categoria => {
      categoria.units.forEach(u => {
        if (u.names.pt.toLowerCase().includes(lowerTerm) ||
            (u.names.he && u.names.he.toLowerCase().includes(lowerTerm)) ||
            (u.notes && u.notes.toLowerCase().includes(lowerTerm))) {
          results.push(u);
        }
      });
    });
    return results;
  }, [searchTerm]);

  // Calcular valor métrico
  const metricValue = selectedUnit ? selectedUnit.approxMetric.value * quantity : 0;
  const metricUnit = selectedUnit?.approxMetric.unit || '';

  return (
    <div 
      className="flex bg-background overflow-hidden" style={{ height: '100%', minHeight: '100%' }}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* Painel Esquerdo - Menu de Unidades */}
      <div 
        className="flex flex-col border-r border-border bg-card"
        style={{ width: `${leftPanelWidth}%` }}
      >
        {/* Header com título e campo de pesquisa */}
        <div className="flex-shrink-0 p-4 border-b border-border">
          <div className="flex items-center gap-2 mb-3">
            <Ruler className="w-5 h-5 text-amber-600" />
            <h2 className="text-lg font-bold text-foreground">Laboratório Bíblico</h2>
            <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
              {totalUnits}
            </span>
          </div>
          
          {/* Campo de pesquisa */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Buscar medida..."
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

        {/* Lista de categorias e unidades */}
        <ScrollArea className="flex-1">
          <div className="p-2">
            {filteredCategories.map((categoria: UnitCategory) => (
              <TreeItem
                key={categoria.id}
                category={categoria}
                isExpanded={expandedCategories.has(categoria.id)}
                onToggle={() => toggleCategoria(categoria.id)}
                onSelectUnit={handleSelectUnit}
                selectedUnitId={selectedUnit?.id || null}
                searchTerm={searchTerm}
              />
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Divisor redimensionável */}
      <div
        className={`w-1 cursor-col-resize hover:bg-amber-500 transition-colors ${isResizing ? 'bg-amber-500' : 'bg-border'}`}
        onMouseDown={handleMouseDown}
      />

      {/* Painel Direito - Detalhes da Unidade */}
      <div 
        className="flex-1 flex flex-col bg-muted/30 overflow-hidden"
        style={{ width: `${100 - leftPanelWidth}%` }}
      >
        {selectedUnit ? (
          <div className="flex-1 overflow-hidden p-4">
            <div className="h-full flex flex-col gap-3">
              {/* Header da Unidade */}
              <div className="flex-shrink-0">
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant={
                    selectedUnit.confidence === 'high' ? 'default' :
                    selectedUnit.confidence === 'medium' ? 'secondary' : 'outline'
                  } className={
                    selectedUnit.confidence === 'high' ? 'bg-green-100 text-green-700 hover:bg-green-100' :
                    selectedUnit.confidence === 'medium' ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-100' :
                    'bg-red-100 text-red-700 hover:bg-red-100'
                  }>
                    {selectedUnit.confidence === 'high' ? 'Alta confiança' :
                     selectedUnit.confidence === 'medium' ? 'Média confiança' : 'Baixa confiança'}
                  </Badge>
                </div>
                <h1 className="text-2xl font-bold text-foreground flex items-center gap-3">
                  {categoryIcons[selectedCategory]}
                  {selectedUnit.names.pt}
                </h1>
                {selectedUnit.names.he && (
                  <p className="text-lg text-muted-foreground mt-1">
                    {selectedUnit.names.he}
                  </p>
                )}
              </div>

              {/* Controle de Quantidade */}
              <div className="bg-card border border-border rounded-lg p-3 flex-shrink-0">
                <div className="flex items-center gap-4 mb-2">
                  <label className="text-sm font-medium text-foreground">Quantidade:</label>
                  <input
                    type="number"
                    min="1"
                    max="1000"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-24 px-3 py-2 border border-border rounded-md text-center bg-background"
                  />
                  <div className="flex-1">
                    <Slider
                      value={[quantity]}
                      onValueChange={([v]) => setQuantity(v)}
                      min={1}
                      max={100}
                      step={1}
                    />
                  </div>
                </div>
                
                {/* Resultado */}
                <div className="text-center py-2 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-amber-700 dark:text-amber-400">
                    {quantity} {selectedUnit.names.pt}
                  </div>
                  <div className="text-lg text-muted-foreground mt-1">
                    ≈ {metricValue.toLocaleString('pt-BR', { maximumFractionDigits: 2 })} {metricUnit}
                  </div>
                </div>
              </div>

              {/* Visualização SVG */}
              <div className="bg-card border border-border rounded-lg p-2 flex-shrink-0">
                <div className="flex justify-center items-end gap-6 py-3 bg-stone-50 dark:bg-stone-900/20 rounded-lg">
                  {selectedCategory === 'length' && (
                    <>
                      <div className="text-center">
                        <HumanFigure size={80} color="#8B4513" />
                        <p className="text-xs text-muted-foreground mt-2">Pessoa (~1,70m)</p>
                      </div>
                      <div className="text-center">
                        <RulerScale 
                          value={quantity} 
                          unit={selectedUnit.names.pt}
                          maxValue={10}
                          size={120}
                        />
                        <p className="text-xs text-muted-foreground mt-2">
                          {quantity} {selectedUnit.names.pt}
                        </p>
                      </div>
                      {selectedUnit.id === 'cubit' && quantity >= 5 && (
                        <div className="text-center">
                          <Ark type="noah" size={80} />
                          <p className="text-xs text-muted-foreground mt-2">Arca de Noé</p>
                        </div>
                      )}
                    </>
                  )}

                  {selectedCategory === 'volume' && (
                    <>
                      <div className="text-center">
                        <Amphora size={60} fillLevel={Math.min(quantity / 10, 1)} />
                        <p className="text-xs text-muted-foreground mt-2">Ânfora</p>
                      </div>
                      <div className="text-center">
                        <Basket size={60} fillLevel={Math.min(quantity / 10, 1)} />
                        <p className="text-xs text-muted-foreground mt-2">Cesta</p>
                      </div>
                      <div className="text-center">
                        <GrainSack size={60} fillLevel={quantity > 0 ? 1 : 0} />
                        <p className="text-xs text-muted-foreground mt-2">Saco de grãos</p>
                      </div>
                    </>
                  )}

                  {selectedCategory === 'weight' && (
                    <>
                      <div className="text-center">
                        <ScaleComponent 
                          size={80} 
                          leftWeight={quantity} 
                          rightWeight={1}
                        />
                        <p className="text-xs text-muted-foreground mt-2">Balança</p>
                      </div>
                      <div className="flex gap-2">
                        {Array.from({ length: Math.min(quantity, 5) }).map((_, i) => (
                          <Weight key={i} size={40} label={String(i + 1)} />
                        ))}
                      </div>
                    </>
                  )}

                  {selectedCategory === 'money' && (
                    <>
                      <div className="text-center">
                        <CoinStack count={Math.min(quantity, 10)} size={60} />
                        <p className="text-xs text-muted-foreground mt-2">
                          {quantity} moeda{quantity !== 1 ? 's' : ''}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        {Array.from({ length: Math.min(quantity, 5) }).map((_, i) => (
                          <Coin 
                            key={i} 
                            size={40} 
                            type={selectedUnit.id === 'shekel' ? 'shekel' : 
                                  selectedUnit.id === 'drachma' ? 'drachma' : 'denarius'} 
                          />
                        ))}
                      </div>
                      {selectedUnit.id === 'denarius' && (
                        <div className="text-center">
                          <div className="text-3xl font-bold text-amber-700 dark:text-amber-400">
                            {quantity} dia{quantity !== 1 ? 's' : ''}
                          </div>
                          <p className="text-xs text-muted-foreground mt-2">de trabalho</p>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>

              {/* Notas */}
              {selectedUnit.notes && (
                <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-2 flex-shrink-0">
                  <p className="text-xs text-amber-800 dark:text-amber-200 line-clamp-2">
                    {selectedUnit.notes}
                  </p>
                </div>
              )}

              {/* Grid de informações adicionais */}
              <div className="flex-1 grid grid-cols-2 gap-2 min-h-0 overflow-hidden">
                {/* Variantes e Comparações */}
                <div className="bg-card border border-border rounded-lg p-2 overflow-auto">
                  <h3 className="text-xs font-semibold text-foreground mb-2">Variantes</h3>
                  {selectedUnit.variants && selectedUnit.variants.length > 0 ? (
                    <div className="space-y-1">
                      {selectedUnit.variants.map((variant, idx) => (
                        <div key={idx} className="bg-muted/50 rounded p-1.5">
                          <div className="text-xs font-medium text-foreground">{variant.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {(quantity * variant.value).toLocaleString('pt-BR', { maximumFractionDigits: 2 })} {variant.unit}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-muted-foreground">Sem variantes</p>
                  )}
                  
                  {selectedUnit.comparisons && selectedUnit.comparisons.length > 0 && (
                    <div className="mt-2">
                      <h3 className="text-xs font-semibold text-foreground mb-1">Comparações</h3>
                      <div className="flex flex-wrap gap-1">
                        {selectedUnit.comparisons.map((comp, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs py-0">
                            {comp.description}: {comp.value} {comp.unit}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Referências Bíblicas */}
                <div className="bg-card border border-border rounded-lg p-2 overflow-auto">
                  <h3 className="text-xs font-semibold text-foreground mb-2 flex items-center gap-1">
                    <BookOpen className="w-3 h-3 text-blue-600" />
                    Referências ({selectedUnit.biblicalReferences?.length || 0})
                  </h3>
                  {selectedUnit.biblicalReferences && selectedUnit.biblicalReferences.length > 0 ? (
                    <div className="space-y-1">
                      {selectedUnit.biblicalReferences.slice(0, 3).map((ref, idx) => (
                        <div key={idx} className="border-l-2 border-blue-500 pl-2">
                          <div className="text-xs font-medium text-blue-600">{ref.ref}</div>
                          <div className="text-xs text-muted-foreground italic line-clamp-1">"{ref.text}"</div>
                        </div>
                      ))}
                      {selectedUnit.biblicalReferences.length > 3 && (
                        <div className="text-xs text-muted-foreground text-center">
                          + {selectedUnit.biblicalReferences.length - 3} mais
                        </div>
                      )}
                    </div>
                  ) : (
                    <p className="text-xs text-muted-foreground">Sem referências</p>
                  )}
                </div>

                {/* Eventos Bíblicos */}
                <div className="bg-card border border-border rounded-lg p-2 overflow-auto col-span-2">
                  <h3 className="text-xs font-semibold text-foreground mb-2 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-green-600" />
                    Eventos Bíblicos ({selectedUnit.events?.length || 0})
                  </h3>
                  {selectedUnit.events && selectedUnit.events.length > 0 ? (
                    <div className="flex flex-wrap gap-1">
                      {selectedUnit.events.map((event, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs py-0 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400">
                          {event.name}
                        </Badge>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-muted-foreground">Sem eventos relacionados</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <Ruler className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-muted-foreground mb-2">
                Selecione uma Medida
              </h3>
              <p className="text-muted-foreground max-w-md">
                Escolha uma unidade de medida no menu à esquerda para ver os detalhes, referências bíblicas e eventos relacionados.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { ChevronRight, ChevronDown, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { trpc } from '@/lib/trpc';

interface Category {
  id: number;
  name: string;
  parent_id: number | null;
  order_index: number;
  children?: Category[];
}

interface ApologeticCategorySelectorProps {
  onCategorySelect: (categoryIds: number[]) => void;
}

export function ApologeticCategorySelector({ onCategorySelect }: ApologeticCategorySelectorProps) {
  const [expandedCategories, setExpandedCategories] = useState<Set<number>>(new Set());
  const [selectedCategories, setSelectedCategories] = useState<Set<number>>(new Set());
  const [selectorOpen, setSelectorOpen] = useState(false);

  // Buscar categorias do banco SQLite3
  const { data: categories = [], isLoading } = trpc.apologetic.getCategories.useQuery();

  // Organizar categorias em estrutura hierárquica
  const buildCategoryTree = (cats: Category[]): Category[] => {
    const categoryMap = new Map<number, Category>();
    const rootCategories: Category[] = [];

    // Primeiro passo: criar mapa de categorias
    cats.forEach(cat => {
      categoryMap.set(cat.id, { ...cat, children: [] });
    });

    // Segundo passo: construir árvore
    cats.forEach(cat => {
      const category = categoryMap.get(cat.id)!;
      if (cat.parent_id === null) {
        rootCategories.push(category);
      } else {
        const parent = categoryMap.get(cat.parent_id);
        if (parent) {
          parent.children!.push(category);
        }
      }
    });

    // Ordenar por order_index
    const sortByOrder = (a: Category, b: Category) => a.order_index - b.order_index;
    rootCategories.sort(sortByOrder);
    rootCategories.forEach(cat => cat.children?.sort(sortByOrder));

    return rootCategories;
  };

  const categoryTree = buildCategoryTree(categories);

  // Toggle expansão de categoria
  const toggleExpand = (categoryId: number) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(categoryId)) {
      newExpanded.delete(categoryId);
    } else {
      newExpanded.add(categoryId);
    }
    setExpandedCategories(newExpanded);
  };

  // Toggle seleção de categoria
  const toggleSelect = (categoryId: number, hasChildren: boolean) => {
    const newSelected = new Set(selectedCategories);
    
    if (newSelected.has(categoryId)) {
      newSelected.delete(categoryId);
      // Se desmarcar categoria pai, desmarcar filhos também
      if (hasChildren) {
        const category = categories.find(c => c.id === categoryId);
        const children = categories.filter(c => c.parent_id === categoryId);
        children.forEach(child => newSelected.delete(child.id));
      }
    } else {
      newSelected.add(categoryId);
    }
    
    setSelectedCategories(newSelected);
    onCategorySelect(Array.from(newSelected));
  };

  // Renderizar categoria individual
  const renderCategory = (category: Category, level: number = 0) => {
    const hasChildren = category.children && category.children.length > 0;
    const isExpanded = expandedCategories.has(category.id);
    const isSelected = selectedCategories.has(category.id);

    return (
      <div key={category.id} className="select-none">
        <div
          className={`flex items-center gap-1 py-1.5 px-2 hover:bg-accent cursor-pointer ${
            isSelected ? 'bg-blue-50 dark:bg-blue-900/20' : ''
          }`}
          style={{ paddingLeft: `${level * 16 + 8}px` }}
        >
          {/* Ícone de expansão */}
          {hasChildren ? (
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleExpand(category.id);
              }}
              className="p-0 hover:bg-accent rounded"
            >
              {isExpanded ? (
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              ) : (
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              )}
            </button>
          ) : (
            <div className="w-4" />
          )}

          {/* Checkbox */}
          <input
            type="checkbox"
            checked={isSelected}
            onChange={() => toggleSelect(category.id, hasChildren)}
            className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />

          {/* Nome da categoria */}
          <span
            onClick={() => toggleSelect(category.id, hasChildren)}
            className={`flex-1 text-sm ${
              level === 0 ? 'font-semibold' : 'font-normal'
            }`}
          >
            {category.name}
          </span>
        </div>

        {/* Renderizar filhos se expandido */}
        {hasChildren && isExpanded && (
          <div>
            {category.children!.map(child => renderCategory(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full border border-border">
      {/* Header */}
      <div className="h-12 flex items-center justify-between px-3 bg-background border-b border-border">
        <h2 className="text-sm font-semibold">Categorias Apologéticas</h2>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setSelectedCategories(new Set());
              onCategorySelect([]);
            }}
            className="h-7 text-xs"
          >
            Limpar
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSelectorOpen(!selectorOpen)}
            className="h-7 w-7"
          >
            <Filter className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>

      {/* Caixa seletora (substitui campo de pesquisa) */}
      <div className="px-3 py-2 bg-accent/50 border-b border-border">
        <button
          onClick={() => setSelectorOpen(!selectorOpen)}
          className="w-full text-left px-3 py-2 text-sm bg-background border border-border rounded hover:bg-accent flex items-center justify-between"
        >
          <span className="text-muted-foreground">
            {selectedCategories.size === 0
              ? 'Selecione categorias...'
              : `${selectedCategories.size} categoria(s) selecionada(s)`}
          </span>
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>

      {/* Árvore de categorias */}
      <ScrollArea className="flex-1">
        {isLoading ? (
          <div className="p-4 text-center text-sm text-muted-foreground">
            Carregando categorias...
          </div>
        ) : categoryTree.length === 0 ? (
          <div className="p-4 text-center text-sm text-muted-foreground">
            Nenhuma categoria disponível
          </div>
        ) : (
          <div className="py-2">
            {categoryTree.map(category => renderCategory(category))}
          </div>
        )}
      </ScrollArea>

      {/* Footer */}
      <div className="h-8 flex items-center justify-between px-3 bg-muted border-t border-border">
        <span className="text-xs text-muted-foreground">
          {selectedCategories.size > 0
            ? `${selectedCategories.size} selecionada(s)`
            : 'Nenhuma seleção'}
        </span>
      </div>
    </div>
  );
}

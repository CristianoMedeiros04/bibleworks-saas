import { useState, useCallback } from 'react';
import { ChevronDown, ChevronRight, User, Users, Expand, Minimize2, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { Pessoa, Genealogia } from '@/data/genealogiasData';

interface TreeNodeProps {
  pessoa: Pessoa;
  level: number;
  expandedNodes: Set<string>;
  toggleNode: (nodeId: string) => void;
  parentId?: string;
}

// Gerar ID único para cada nó
function getNodeId(pessoa: Pessoa, parentId?: string): string {
  return parentId ? `${parentId}-${pessoa.nome}` : pessoa.nome;
}

// Componente de nó da árvore
function TreeNode({ pessoa, level, expandedNodes, toggleNode, parentId }: TreeNodeProps) {
  const nodeId = getNodeId(pessoa, parentId);
  const hasChildren = pessoa.filhos && pessoa.filhos.length > 0;
  const isExpanded = expandedNodes.has(nodeId);
  const isMale = pessoa.sexo === 'M';
  const isFemale = pessoa.sexo === 'F';

  return (
    <div className="relative">
      {/* Linha de conexão vertical */}
      {level > 0 && (
        <div 
          className="absolute left-3 -top-3 w-px h-3 bg-border"
          style={{ marginLeft: level > 1 ? '0' : '0' }}
        />
      )}
      
      {/* Nó da pessoa */}
      <div 
        className={cn(
          "flex items-start gap-2 py-1.5 px-2 rounded-lg transition-colors",
          "hover:bg-accent/50 cursor-pointer group",
          level === 0 && "bg-primary/5 border border-primary/20"
        )}
        style={{ marginLeft: level * 20 }}
        onClick={() => hasChildren && toggleNode(nodeId)}
      >
        {/* Ícone de expansão */}
        <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
          {hasChildren ? (
            isExpanded ? (
              <ChevronDown className="w-4 h-4 text-muted-foreground" />
            ) : (
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            )
          ) : (
            <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/30" />
          )}
        </div>

        {/* Ícone de pessoa */}
        <div className={cn(
          "w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0",
          isMale && "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400",
          isFemale && "bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400",
          !isMale && !isFemale && "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400"
        )}>
          <User className="w-4 h-4" />
        </div>

        {/* Informações da pessoa */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className={cn(
              "font-medium text-sm",
              level === 0 && "text-primary font-semibold"
            )}>
              {pessoa.nome}
            </span>
            {pessoa.titulo && (
              <span className="text-xs px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400">
                {pessoa.titulo}
              </span>
            )}
            {hasChildren && (
              <span className="text-xs text-muted-foreground">
                ({pessoa.filhos!.length})
              </span>
            )}
          </div>
          
          {/* Esposa(s) */}
          {pessoa.esposa && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
              <Users className="w-3 h-3" />
              <span>∞ {pessoa.esposa}</span>
            </div>
          )}
          {pessoa.esposas && pessoa.esposas.length > 0 && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
              <Users className="w-3 h-3" />
              <span>∞ {pessoa.esposas.map(e => typeof e === 'string' ? e : e.nome).join(', ')}</span>
            </div>
          )}
          
          {/* Mãe */}
          {pessoa.mae && (
            <div className="text-xs text-muted-foreground mt-0.5">
              Mãe: {pessoa.mae}
            </div>
          )}
          
          {/* Idade */}
          {pessoa.idade_total && (
            <div className="text-xs text-muted-foreground mt-0.5">
              Viveu {pessoa.idade_total} anos
              {pessoa.idade_ao_gerar && ` (gerou aos ${pessoa.idade_ao_gerar})`}
            </div>
          )}
          
          {/* Nota */}
          {pessoa.nota && (
            <div className="flex items-start gap-1 text-xs text-blue-600 dark:text-blue-400 mt-1 bg-blue-50 dark:bg-blue-900/20 px-2 py-1 rounded">
              <Info className="w-3 h-3 mt-0.5 flex-shrink-0" />
              <span>{pessoa.nota}</span>
            </div>
          )}
        </div>
      </div>

      {/* Filhos (recursivo) */}
      {hasChildren && isExpanded && (
        <div className="relative">
          {/* Linha de conexão vertical para os filhos */}
          <div 
            className="absolute left-3 top-0 w-px bg-border"
            style={{ 
              marginLeft: (level + 1) * 20,
              height: 'calc(100% - 12px)'
            }}
          />
          {pessoa.filhos!.map((filho, index) => (
            <TreeNode
              key={`${nodeId}-${filho.nome}-${index}`}
              pessoa={filho}
              level={level + 1}
              expandedNodes={expandedNodes}
              toggleNode={toggleNode}
              parentId={nodeId}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// Coletar todos os IDs de nós recursivamente
function collectAllNodeIds(pessoa: Pessoa, parentId?: string): string[] {
  const nodeId = getNodeId(pessoa, parentId);
  const ids = [nodeId];
  
  if (pessoa.filhos) {
    pessoa.filhos.forEach(filho => {
      ids.push(...collectAllNodeIds(filho, nodeId));
    });
  }
  
  return ids;
}

interface GenealogyTreeProps {
  genealogia: Genealogia;
}

export default function GenealogyTree({ genealogia }: GenealogyTreeProps) {
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set());

  // Obter a árvore (pode ser arvore, arvore_descendente, ou construir de arvore_ascendente)
  const arvore = genealogia.arvore || genealogia.arvore_descendente;

  // Toggle de um nó específico
  const toggleNode = useCallback((nodeId: string) => {
    setExpandedNodes(prev => {
      const next = new Set(prev);
      if (next.has(nodeId)) {
        next.delete(nodeId);
      } else {
        next.add(nodeId);
      }
      return next;
    });
  }, []);

  // Expandir todos
  const expandAll = useCallback(() => {
    if (!arvore) return;
    const allIds = collectAllNodeIds(arvore);
    setExpandedNodes(new Set(allIds));
  }, [arvore]);

  // Recolher todos
  const collapseAll = useCallback(() => {
    setExpandedNodes(new Set());
  }, []);

  if (!arvore) {
    // Se for árvore ascendente, mostrar de forma diferente
    if (genealogia.arvore_ascendente) {
      return (
        <div className="h-full flex flex-col bg-background">
          {/* Header */}
          <div className="flex-shrink-0 border-b border-border bg-card p-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-foreground">{genealogia.titulo}</h2>
                <p className="text-sm text-muted-foreground">{genealogia.referencia}</p>
                {genealogia.perspectiva && (
                  <p className="text-xs text-primary mt-1">{genealogia.perspectiva}</p>
                )}
              </div>
            </div>
            {genealogia.nota && (
              <p className="text-sm text-muted-foreground mt-2 italic">{genealogia.nota}</p>
            )}
          </div>

          {/* Árvore ascendente (lista vertical) */}
          <div className="flex-1 overflow-auto p-4">
            <div className="flex flex-col items-center gap-2">
              {genealogia.arvore_ascendente.map((pessoa, index) => (
                <div key={`${pessoa.nome}-${index}`} className="flex flex-col items-center">
                  {index > 0 && (
                    <div className="w-px h-4 bg-border" />
                  )}
                  <div className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-lg border",
                    index === 0 && "bg-primary/10 border-primary/30",
                    index === genealogia.arvore_ascendente!.length - 1 && "bg-amber-50 dark:bg-amber-900/20 border-amber-300 dark:border-amber-700"
                  )}>
                    <div className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center",
                      pessoa.sexo === 'M' && "bg-blue-100 dark:bg-blue-900/30 text-blue-600",
                      pessoa.sexo === 'F' && "bg-pink-100 dark:bg-pink-900/30 text-pink-600",
                      !pessoa.sexo && "bg-amber-100 dark:bg-amber-900/30 text-amber-600"
                    )}>
                      <User className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-medium">{pessoa.nome}</span>
                      {pessoa.titulo && (
                        <span className="text-xs ml-2 text-muted-foreground">({pessoa.titulo})</span>
                      )}
                      {pessoa.nota && (
                        <p className="text-xs text-muted-foreground">{pessoa.nota}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="h-full flex items-center justify-center text-muted-foreground">
        <p>Estrutura de árvore não disponível para esta genealogia.</p>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header com informações e botões */}
      <div className="flex-shrink-0 border-b border-border bg-card p-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-foreground">{genealogia.titulo}</h2>
            <p className="text-sm text-muted-foreground">{genealogia.referencia}</p>
            {genealogia.perspectiva && (
              <p className="text-xs text-primary mt-1">{genealogia.perspectiva}</p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={expandAll}
              className="gap-1"
            >
              <Expand className="w-4 h-4" />
              Expandir tudo
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={collapseAll}
              className="gap-1"
            >
              <Minimize2 className="w-4 h-4" />
              Recolher tudo
            </Button>
          </div>
        </div>
        {genealogia.nota && (
          <p className="text-sm text-muted-foreground mt-2 italic">{genealogia.nota}</p>
        )}
      </div>

      {/* Árvore */}
      <div className="flex-1 overflow-auto p-4">
        <TreeNode
          pessoa={arvore}
          level={0}
          expandedNodes={expandedNodes}
          toggleNode={toggleNode}
        />
      </div>
    </div>
  );
}

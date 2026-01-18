import { useState } from 'react';
import { MapPin, Flag, Route, Calendar, Search, X, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Checkbox } from '@/components/ui/checkbox';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';

interface MapToolbarProps {
  // Lugares
  visiblePlacesCount: number;
  totalPlacesCount: number;
  searchTermLugares: string;
  setSearchTermLugares: (term: string) => void;
  onSelectAllPlaces: () => void;
  onDeselectAllPlaces: () => void;
  lugaresContent: React.ReactNode;
  
  // Impérios
  visibleImperiosCount: number;
  useTimeline: boolean;
  setUseTimeline: (use: boolean) => void;
  timelineYear: number;
  setTimelineYear: (year: number) => void;
  timelineRange: { min: number; max: number };
  imperiosContent: React.ReactNode;
  
  // Rotas
  visibleRoutesCount: number;
  rotasContent: React.ReactNode;
  
  // Eventos
  visibleEventosCount: number;
  totalEventosCount: number;
  eventosContent: React.ReactNode;
  
  // Busca global
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  searchResults: React.ReactNode;
}

export function MapToolbar({
  visiblePlacesCount,
  totalPlacesCount,
  searchTermLugares,
  setSearchTermLugares,
  onSelectAllPlaces,
  onDeselectAllPlaces,
  lugaresContent,
  visibleImperiosCount,
  useTimeline,
  setUseTimeline,
  timelineYear,
  setTimelineYear,
  timelineRange,
  imperiosContent,
  visibleRoutesCount,
  rotasContent,
  visibleEventosCount,
  totalEventosCount,
  eventosContent,
  searchTerm,
  setSearchTerm,
  searchResults,
}: MapToolbarProps) {
  const formatYear = (year: number) => {
    return year < 0 ? `${Math.abs(year)} a.C.` : `${year} d.C.`;
  };

  return (
    <TooltipProvider>
      <div className="absolute top-4 left-4 z-[1000] flex items-center gap-2">
        {/* Botão Lugares Bíblicos */}
        <Popover>
          <Tooltip>
            <TooltipTrigger asChild>
              <PopoverTrigger asChild>
                <Button
                  variant="secondary"
                  size="icon"
                  className={cn(
                    "h-10 w-10 shadow-lg bg-card hover:bg-accent",
                    visiblePlacesCount > 0 && "ring-2 ring-blue-500"
                  )}
                >
                  <MapPin className="w-5 h-5 text-blue-500" />
                </Button>
              </PopoverTrigger>
            </TooltipTrigger>
            <TooltipContent side="bottom">
              <p>Lugares Bíblicos ({visiblePlacesCount} visíveis)</p>
            </TooltipContent>
          </Tooltip>
          <PopoverContent className="w-80 p-0" align="start">
            <div className="p-3 border-b border-border bg-blue-600 text-white">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                <h3 className="font-bold">Lugares Bíblicos</h3>
              </div>
              <p className="text-xs text-white/80 mt-1">{visiblePlacesCount} de {totalPlacesCount} lugares visíveis</p>
            </div>
            <div className="p-3">
              {/* Busca */}
              <div className="relative mb-3">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Buscar lugar..."
                  value={searchTermLugares}
                  onChange={(e) => setSearchTermLugares(e.target.value)}
                  className="pl-9 h-9"
                />
              </div>
              {/* Botões Todos/Nenhum */}
              <div className="flex gap-2 mb-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={onSelectAllPlaces}
                >
                  Todos
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={onDeselectAllPlaces}
                >
                  Nenhum
                </Button>
              </div>
            </div>
            <ScrollArea className="h-64">
              <div className="p-2">
                {lugaresContent}
              </div>
            </ScrollArea>
          </PopoverContent>
        </Popover>

        {/* Botão Impérios/Reinos */}
        <Popover>
          <Tooltip>
            <TooltipTrigger asChild>
              <PopoverTrigger asChild>
                <Button
                  variant="secondary"
                  size="icon"
                  className={cn(
                    "h-10 w-10 shadow-lg bg-card hover:bg-accent",
                    visibleImperiosCount > 0 && "ring-2 ring-red-500"
                  )}
                >
                  <Flag className="w-5 h-5 text-red-500" />
                </Button>
              </PopoverTrigger>
            </TooltipTrigger>
            <TooltipContent side="bottom">
              <p>Impérios e Reinos ({visibleImperiosCount} visíveis)</p>
            </TooltipContent>
          </Tooltip>
          <PopoverContent className="w-80 p-0" align="start">
            <div className="p-3 border-b border-border bg-red-600 text-white">
              <div className="flex items-center gap-2">
                <Flag className="w-5 h-5" />
                <h3 className="font-bold">Impérios e Reinos</h3>
              </div>
              <p className="text-xs text-white/80 mt-1">{visibleImperiosCount} impérios visíveis</p>
            </div>
            <div className="p-3">
              {/* Filtro por período */}
              <div className="flex items-center gap-2 mb-3">
                <Checkbox
                  checked={useTimeline}
                  onCheckedChange={(checked) => setUseTimeline(checked === true)}
                />
                <span className="text-sm">Filtrar por período</span>
              </div>
              {useTimeline && (
                <div className="mb-3">
                  <div className="text-xs text-center mb-2 font-medium">
                    {formatYear(timelineYear)}
                  </div>
                  <Slider
                    value={[timelineYear]}
                    onValueChange={([value]) => setTimelineYear(value)}
                    min={timelineRange.min}
                    max={timelineRange.max}
                    step={10}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>{Math.abs(timelineRange.min)} a.C.</span>
                    <span>{timelineRange.max} d.C.</span>
                  </div>
                </div>
              )}
            </div>
            <ScrollArea className="h-64">
              <div className="p-2">
                {imperiosContent}
              </div>
            </ScrollArea>
          </PopoverContent>
        </Popover>

        {/* Botão Rotas Bíblicas */}
        <Popover>
          <Tooltip>
            <TooltipTrigger asChild>
              <PopoverTrigger asChild>
                <Button
                  variant="secondary"
                  size="icon"
                  className={cn(
                    "h-10 w-10 shadow-lg bg-card hover:bg-accent",
                    visibleRoutesCount > 0 && "ring-2 ring-orange-500"
                  )}
                >
                  <Route className="w-5 h-5 text-orange-500" />
                </Button>
              </PopoverTrigger>
            </TooltipTrigger>
            <TooltipContent side="bottom">
              <p>Rotas Bíblicas ({visibleRoutesCount} visíveis)</p>
            </TooltipContent>
          </Tooltip>
          <PopoverContent className="w-80 p-0" align="start">
            <div className="p-3 border-b border-border bg-orange-600 text-white">
              <div className="flex items-center gap-2">
                <Route className="w-5 h-5" />
                <h3 className="font-bold">Rotas Bíblicas</h3>
              </div>
              <p className="text-xs text-white/80 mt-1">{visibleRoutesCount} rotas visíveis</p>
            </div>
            <ScrollArea className="h-72">
              <div className="p-2">
                {rotasContent}
              </div>
            </ScrollArea>
          </PopoverContent>
        </Popover>

        {/* Botão Eventos Históricos */}
        <Popover>
          <Tooltip>
            <TooltipTrigger asChild>
              <PopoverTrigger asChild>
                <Button
                  variant="secondary"
                  size="icon"
                  className={cn(
                    "h-10 w-10 shadow-lg bg-card hover:bg-accent",
                    visibleEventosCount > 0 && "ring-2 ring-green-500"
                  )}
                >
                  <Calendar className="w-5 h-5 text-green-500" />
                </Button>
              </PopoverTrigger>
            </TooltipTrigger>
            <TooltipContent side="bottom">
              <p>Eventos Históricos ({visibleEventosCount} visíveis)</p>
            </TooltipContent>
          </Tooltip>
          <PopoverContent className="w-80 p-0" align="start">
            <div className="p-3 border-b border-border bg-green-600 text-white">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <h3 className="font-bold">Eventos Históricos</h3>
              </div>
              <p className="text-xs text-white/80 mt-1">{visibleEventosCount} de {totalEventosCount} eventos visíveis</p>
            </div>
            <ScrollArea className="h-72">
              <div className="p-2">
                {eventosContent}
              </div>
            </ScrollArea>
          </PopoverContent>
        </Popover>

        {/* Busca Global */}
        <div className="relative">
          <div className="flex items-center bg-card rounded-lg shadow-lg border border-border">
            <Search className="w-4 h-4 text-muted-foreground ml-3" />
            <Input
              type="text"
              placeholder="Buscar..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border-0 h-10 w-48 focus-visible:ring-0"
            />
            {searchTerm && (
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 mr-1"
                onClick={() => setSearchTerm('')}
              >
                <X className="w-4 h-4" />
              </Button>
            )}
          </div>
          {/* Resultados da busca */}
          {searchResults}
        </div>
      </div>
    </TooltipProvider>
  );
}

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface BibleReference {
  book: string;
  chapter: number;
  verse: number;
  bookAbbrev: string;
}

export interface SearchResult {
  verse_reference: string;
  verse_text: string;
  book_code?: string;
  chapter_number?: number;
  verse_number?: number;
}

export interface SelectedWord {
  word: string;
  verseId: number;
  position: number;
  language: 'grc' | 'heb';
}

export interface UIState {
  // Panel visibility
  searchWindowVisible: boolean;
  browseWindowVisible: boolean;
  analysisWindowVisible: boolean;
  
  // Panel sizes (percentages)
  searchWindowSize: number;
  browseWindowSize: number;
  analysisWindowSize: number;
  
  // Current Bible reference
  currentReference: BibleReference;
  
  // Current Bible version
  currentVersion: string;
  searchVersion: string;
  
  // Search Window state
  activeSearchTab: number;
  searchQuery: string;
  searchResults: SearchResult[];
  highlightedVerses: string[];
  currentSearchTerm: string; // Termo atual da busca para destacar no Browse Window
  
  // Browse Window state
  browseMode: 'single' | 'parallel';
  parallelVersions: string[];
  
  // Text Settings
  textSettings: {
    fontFamily: string;
    fontSize: number;
    lineSpacing: number;
    verseSpacing: number;
    scrollMode: boolean;
  };
  
  // Analysis Window state
  activeAnalysisTab: string;
  selectedWord: SelectedWord | null;
  contextScope: 'pericope' | 'book' | 'chapter';
  analysisTabsOrder: string[]; // Ordem personalizada das abas
  visibleAnalysisTabIds: string[]; // IDs das abas visíveis
  
  // Toolbar visibility
  toolbarVisible: boolean;
  statusBarVisible: boolean;
  
  // Actions
  toggleSearchWindow: () => void;
  toggleBrowseWindow: () => void;
  toggleAnalysisWindow: () => void;
  toggleToolbar: () => void;
  toggleStatusBar: () => void;
  
  setSearchWindowSize: (size: number) => void;
  setBrowseWindowSize: (size: number) => void;
  setAnalysisWindowSize: (size: number) => void;
  
  setCurrentReference: (ref: BibleReference) => void;
  setCurrentVersion: (version: string) => void;
  setSearchVersion: (version: string) => void;
  
  setActiveSearchTab: (tab: number) => void;
  setSearchQuery: (query: string) => void;
  setSearchResults: (results: SearchResult[]) => void;
  setHighlightedVerses: (verses: string[]) => void;
  setCurrentSearchTerm: (term: string) => void;
  
  setBrowseMode: (mode: 'single' | 'parallel') => void;
  setParallelVersions: (versions: string[]) => void;
  setTextSettings: (settings: UIState['textSettings']) => void;
  
  setActiveAnalysisTab: (tab: string) => void;
  setSelectedWord: (word: SelectedWord | null) => void;
  setContextScope: (scope: 'pericope' | 'book' | 'chapter') => void;
  setAnalysisTabsOrder: (order: string[]) => void;
  setVisibleAnalysisTabIds: (ids: string[]) => void;
  
  resetLayout: () => void;
}

const defaultState = {
  searchWindowVisible: true,
  browseWindowVisible: true,
  analysisWindowVisible: true,
  searchWindowSize: 25,
  browseWindowSize: 40,
  analysisWindowSize: 35,
  currentReference: {
    book: 'Gênesis',
    chapter: 1,
    verse: 1,
    bookAbbrev: 'Gn',
  },
  currentVersion: 'ARA',
  searchVersion: 'ARA',
  activeSearchTab: 1,
  searchQuery: '',
  searchResults: [] as SearchResult[],
  highlightedVerses: [] as string[],
  currentSearchTerm: '',
  browseMode: 'single' as const,
  parallelVersions: ['ARA', 'ARC', 'NA28', 'WTT'],
  textSettings: {
    fontFamily: 'Georgia, serif',
    fontSize: 16,
    lineSpacing: 1.6,
    verseSpacing: 8,
    scrollMode: false,
  },
  activeAnalysisTab: 'Analysis',
  selectedWord: null,
  contextScope: 'book',
  analysisTabsOrder: [], // Vazio significa usar ordem padrão
  visibleAnalysisTabIds: [], // Vazio significa mostrar todas
  toolbarVisible: true,
  statusBarVisible: true,
};

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      ...defaultState,
      
      toggleSearchWindow: () => set((state) => ({ 
        searchWindowVisible: !state.searchWindowVisible 
      })),
      
      toggleBrowseWindow: () => set((state) => ({ 
        browseWindowVisible: !state.browseWindowVisible 
      })),
      
      toggleAnalysisWindow: () => set((state) => ({ 
        analysisWindowVisible: !state.analysisWindowVisible 
      })),
      
      toggleToolbar: () => set((state) => ({ 
        toolbarVisible: !state.toolbarVisible 
      })),
      
      toggleStatusBar: () => set((state) => ({ 
        statusBarVisible: !state.statusBarVisible 
      })),
      
      setSearchWindowSize: (size) => set({ searchWindowSize: size }),
      setBrowseWindowSize: (size) => set({ browseWindowSize: size }),
      setAnalysisWindowSize: (size) => set({ analysisWindowSize: size }),
      
      setCurrentReference: (ref) => set({ currentReference: ref }),
      setCurrentVersion: (version) => set({ currentVersion: version }),
      setSearchVersion: (version) => set({ searchVersion: version }),
      
      setActiveSearchTab: (tab) => set({ activeSearchTab: tab }),
      setSearchQuery: (query) => set({ searchQuery: query }),
      setSearchResults: (results) => set({ searchResults: results }),
      setHighlightedVerses: (verses) => set({ highlightedVerses: verses }),
      setCurrentSearchTerm: (term) => set({ currentSearchTerm: term }),
      
      setBrowseMode: (mode) => set({ browseMode: mode }),
      setParallelVersions: (versions) => set({ parallelVersions: versions }),
      setTextSettings: (settings) => set({ textSettings: settings }),
      
  setActiveAnalysisTab: (tab) => set({ activeAnalysisTab: tab }),
  setSelectedWord: (word) => set({ selectedWord: word }),
  setContextScope: (scope) => set({ contextScope: scope }),
  setAnalysisTabsOrder: (order) => set({ analysisTabsOrder: order }),
  setVisibleAnalysisTabIds: (ids) => set({ visibleAnalysisTabIds: ids }),
      
      resetLayout: () => set(defaultState),
    }),
    {
      name: 'bibleworks-ui-store',
    }
  )
);

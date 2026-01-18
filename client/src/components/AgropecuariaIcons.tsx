// Ícones SVG customizados para Produção Agropecuária de Canaã
// Inspirado no mapa de referência com símbolos distintos

import L from 'leaflet';
import { ProductionType } from '@/data/agropecuariaMarkers';

// Cores para cada tipo de produção
export const productionColors: Record<ProductionType, string> = {
  cereais: '#8B4513',   // Marrom (linhas diagonais)
  frutos: '#DC143C',    // Vermelho carmesim (círculos)
  vinhas: '#228B22',    // Verde floresta (V's)
  gado: '#654321',      // Marrom escuro (quadrados)
  sal: '#4A4A4A',       // Cinza escuro (S em círculo)
  purpura: '#8B008B',   // Roxo escuro (círculos roxos)
  cedro: '#006400',     // Verde escuro (árvore)
};

// SVGs para cada tipo de produção
const svgIcons: Record<ProductionType, string> = {
  // Cereais - Linhas diagonais hachuradas (como no mapa de referência)
  cereais: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20">
      <g fill="none" stroke="#8B4513" stroke-width="2.5" stroke-linecap="round">
        <line x1="4" y1="20" x2="10" y2="4"/>
        <line x1="9" y1="20" x2="15" y2="4"/>
        <line x1="14" y1="20" x2="20" y2="4"/>
      </g>
    </svg>
  `,
  
  // Frutos - Círculos vermelhos agrupados
  frutos: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20">
      <circle cx="8" cy="8" r="4" fill="#DC143C"/>
      <circle cx="16" cy="8" r="4" fill="#DC143C"/>
      <circle cx="12" cy="16" r="4" fill="#DC143C"/>
    </svg>
  `,
  
  // Vinhas - V's verdes (chevrons)
  vinhas: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20">
      <g fill="none" stroke="#228B22" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="4,8 8,14 12,8"/>
        <polyline points="12,8 16,14 20,8"/>
      </g>
    </svg>
  `,
  
  // Gado/Rebanhos - Quadrados marrons
  gado: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20">
      <rect x="2" y="2" width="8" height="8" fill="#654321"/>
      <rect x="14" y="2" width="8" height="8" fill="#654321"/>
      <rect x="2" y="14" width="8" height="8" fill="#654321"/>
      <rect x="14" y="14" width="8" height="8" fill="#654321"/>
    </svg>
  `,
  
  // Sal - S em círculo
  sal: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20">
      <circle cx="12" cy="12" r="10" fill="none" stroke="#4A4A4A" stroke-width="2"/>
      <text x="12" y="17" text-anchor="middle" font-size="14" font-weight="bold" fill="#4A4A4A">S</text>
    </svg>
  `,
  
  // Púrpura - Círculos roxos (tintura fenícia)
  purpura: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20">
      <circle cx="12" cy="12" r="8" fill="#8B008B"/>
    </svg>
  `,
  
  // Cedro - Árvore estilizada verde escuro
  cedro: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20">
      <polygon points="12,2 4,18 20,18" fill="#006400"/>
      <rect x="10" y="18" width="4" height="4" fill="#4A3728"/>
    </svg>
  `,
};

// Criar ícone Leaflet customizado para cada tipo de produção
export function createProductionIcon(type: ProductionType, size: number = 20): L.DivIcon {
  const svg = svgIcons[type];
  
  return L.divIcon({
    html: svg,
    className: 'production-marker',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2],
  });
}

// Componente React para renderizar ícone de legenda
export function ProductionLegendIcon({ type, size = 24 }: { type: ProductionType; size?: number }) {
  const svg = svgIcons[type];
  
  return (
    <div 
      dangerouslySetInnerHTML={{ __html: svg }}
      style={{ width: size, height: size }}
      className="inline-flex items-center justify-center"
    />
  );
}

// Nomes e descrições para legenda
export const productionLegendInfo: Record<ProductionType, { name: string; symbol: string; description: string }> = {
  cereais: {
    name: 'Cereais',
    symbol: '///',
    description: 'Trigo e cevada'
  },
  frutos: {
    name: 'Frutos',
    symbol: '●●●',
    description: 'Azeitonas, figos, tâmaras'
  },
  vinhas: {
    name: 'Vinhas',
    symbol: '∨∨∨',
    description: 'Uvas e vinho'
  },
  gado: {
    name: 'Rebanhos',
    symbol: '■■■',
    description: 'Bovinos e ovinos'
  },
  sal: {
    name: 'Sal',
    symbol: 'Ⓢ',
    description: 'Extração de sal'
  },
  purpura: {
    name: 'Púrpura',
    symbol: '●',
    description: 'Tintura fenícia'
  },
  cedro: {
    name: 'Cedro',
    symbol: '▲',
    description: 'Madeira do Líbano'
  },
};

// CSS para os marcadores (adicionar ao index.css)
export const productionMarkerStyles = `
  .production-marker {
    background: transparent !important;
    border: none !important;
  }
  
  .production-marker svg {
    filter: drop-shadow(1px 1px 1px rgba(0,0,0,0.3));
    transition: transform 0.2s ease;
  }
  
  .production-marker:hover svg {
    transform: scale(1.2);
  }
`;

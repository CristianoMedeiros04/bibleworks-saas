// Componentes SVG para o Laboratório do Mundo Bíblico
// Ícones elegantes e acadêmicos para medidas, pesos e valores

import React from 'react';

interface IconProps {
  className?: string;
  size?: number;
  color?: string;
}

// ========================================
// FIGURA HUMANA (referência de escala)
// ========================================
export const HumanFigure: React.FC<IconProps & { height?: number }> = ({ 
  className = '', 
  size = 100, 
  color = 'currentColor',
  height = 170 // altura em cm
}) => {
  const scale = height / 170; // normalizado para 170cm
  return (
    <svg 
      viewBox="0 0 40 100" 
      width={size * 0.4} 
      height={size} 
      className={className}
      style={{ transform: `scaleY(${scale})` }}
    >
      {/* Cabeça */}
      <circle cx="20" cy="10" r="8" fill={color} opacity="0.9" />
      {/* Corpo */}
      <path 
        d="M20 18 L20 55" 
        stroke={color} 
        strokeWidth="4" 
        strokeLinecap="round"
      />
      {/* Braços */}
      <path 
        d="M20 28 L8 42 M20 28 L32 42" 
        stroke={color} 
        strokeWidth="3" 
        strokeLinecap="round"
      />
      {/* Pernas */}
      <path 
        d="M20 55 L10 90 M20 55 L30 90" 
        stroke={color} 
        strokeWidth="3" 
        strokeLinecap="round"
      />
    </svg>
  );
};

// ========================================
// RÉGUA / ESCALA
// ========================================
export const RulerScale: React.FC<IconProps & { 
  value: number; 
  unit: string;
  maxValue?: number;
}> = ({ 
  className = '', 
  size = 300, 
  color = '#8B4513',
  value,
  unit,
  maxValue = 10
}) => {
  const segments = Math.min(value, maxValue);
  const segmentWidth = (size - 40) / maxValue;
  
  return (
    <svg viewBox={`0 0 ${size} 60`} width={size} height={60} className={className}>
      {/* Fundo da régua */}
      <rect 
        x="20" y="10" 
        width={size - 40} height="40" 
        fill="#F5E6D3" 
        stroke={color} 
        strokeWidth="2"
        rx="2"
      />
      
      {/* Marcações */}
      {Array.from({ length: maxValue + 1 }).map((_, i) => (
        <g key={i}>
          <line 
            x1={20 + i * segmentWidth} 
            y1="10" 
            x2={20 + i * segmentWidth} 
            y2={i % 5 === 0 ? "35" : "25"} 
            stroke={color} 
            strokeWidth={i % 5 === 0 ? "2" : "1"}
          />
          {i % 5 === 0 && (
            <text 
              x={20 + i * segmentWidth} 
              y="48" 
              textAnchor="middle" 
              fontSize="10" 
              fill={color}
            >
              {i}
            </text>
          )}
        </g>
      ))}
      
      {/* Preenchimento do valor */}
      <rect 
        x="20" y="10" 
        width={Math.min(segments, maxValue) * segmentWidth} 
        height="40" 
        fill={color} 
        opacity="0.3"
        rx="2"
      />
    </svg>
  );
};

// ========================================
// JARRO / ÂNFORA
// ========================================
export const Amphora: React.FC<IconProps & { fillLevel?: number }> = ({ 
  className = '', 
  size = 80, 
  color = '#8B4513',
  fillLevel = 0 // 0 a 1
}) => {
  const fillHeight = 45 * fillLevel;
  
  return (
    <svg viewBox="0 0 50 80" width={size * 0.625} height={size} className={className}>
      {/* Conteúdo (líquido) */}
      {fillLevel > 0 && (
        <path 
          d={`M15 ${70 - fillHeight} Q10 ${75 - fillHeight} 10 70 L10 70 Q10 75 25 75 Q40 75 40 70 L40 70 Q40 ${75 - fillHeight} 35 ${70 - fillHeight} Z`}
          fill="#D4A574"
          opacity="0.7"
        />
      )}
      
      {/* Corpo do jarro */}
      <path 
        d="M15 25 Q5 35 10 55 Q10 75 25 75 Q40 75 40 55 Q45 35 35 25 Z" 
        fill="none" 
        stroke={color} 
        strokeWidth="2"
      />
      
      {/* Pescoço */}
      <path 
        d="M18 25 L18 15 Q18 10 25 10 Q32 10 32 15 L32 25" 
        fill="none" 
        stroke={color} 
        strokeWidth="2"
      />
      
      {/* Alças */}
      <path 
        d="M15 30 Q5 30 8 45 Q10 50 12 50" 
        fill="none" 
        stroke={color} 
        strokeWidth="2"
      />
      <path 
        d="M35 30 Q45 30 42 45 Q40 50 38 50" 
        fill="none" 
        stroke={color} 
        strokeWidth="2"
      />
      
      {/* Borda */}
      <ellipse cx="25" cy="10" rx="7" ry="3" fill="none" stroke={color} strokeWidth="2" />
    </svg>
  );
};

// ========================================
// CESTA
// ========================================
export const Basket: React.FC<IconProps & { fillLevel?: number }> = ({ 
  className = '', 
  size = 80, 
  color = '#8B4513',
  fillLevel = 0
}) => {
  return (
    <svg viewBox="0 0 60 50" width={size * 1.2} height={size} className={className}>
      {/* Conteúdo (grãos) */}
      {fillLevel > 0 && (
        <ellipse 
          cx="30" cy={35 - fillLevel * 15} 
          rx={20 + fillLevel * 5} ry={5 + fillLevel * 3} 
          fill="#D4A574"
        />
      )}
      
      {/* Corpo da cesta */}
      <path 
        d="M10 20 L5 45 Q5 48 30 48 Q55 48 55 45 L50 20 Z" 
        fill="none" 
        stroke={color} 
        strokeWidth="2"
      />
      
      {/* Linhas de trançado */}
      <path d="M12 25 L52 25" stroke={color} strokeWidth="1" opacity="0.5" />
      <path d="M10 32 L54 32" stroke={color} strokeWidth="1" opacity="0.5" />
      <path d="M8 39 L56 39" stroke={color} strokeWidth="1" opacity="0.5" />
      
      {/* Alça */}
      <path 
        d="M20 20 Q30 5 40 20" 
        fill="none" 
        stroke={color} 
        strokeWidth="2"
      />
    </svg>
  );
};

// ========================================
// BALANÇA
// ========================================
export const Scale: React.FC<IconProps & { leftWeight?: number; rightWeight?: number }> = ({ 
  className = '', 
  size = 120, 
  color = '#8B4513',
  leftWeight = 1,
  rightWeight = 1
}) => {
  const diff = (rightWeight - leftWeight) / Math.max(leftWeight, rightWeight, 1);
  const tilt = diff * 15; // máximo 15 graus
  
  return (
    <svg viewBox="0 0 120 100" width={size} height={size * 0.83} className={className}>
      {/* Base */}
      <rect x="50" y="85" width="20" height="10" fill={color} />
      <rect x="40" y="95" width="40" height="5" fill={color} rx="2" />
      
      {/* Poste central */}
      <rect x="57" y="30" width="6" height="55" fill={color} />
      
      {/* Braço da balança */}
      <g transform={`rotate(${tilt}, 60, 30)`}>
        <rect x="10" y="28" width="100" height="4" fill={color} rx="2" />
        
        {/* Prato esquerdo */}
        <line x1="20" y1="32" x2="20" y2="50" stroke={color} strokeWidth="2" />
        <ellipse cx="20" cy="55" rx="15" ry="5" fill={color} opacity="0.8" />
        
        {/* Prato direito */}
        <line x1="100" y1="32" x2="100" y2="50" stroke={color} strokeWidth="2" />
        <ellipse cx="100" cy="55" rx="15" ry="5" fill={color} opacity="0.8" />
      </g>
      
      {/* Ponteiro central */}
      <polygon points="60,25 55,35 65,35" fill={color} />
    </svg>
  );
};

// ========================================
// MOEDA (Denário/Siclo)
// ========================================
export const Coin: React.FC<IconProps & { type?: 'denarius' | 'shekel' | 'drachma' }> = ({ 
  className = '', 
  size = 40, 
  color = '#C0A060',
  type = 'denarius'
}) => {
  const symbols: Record<string, string> = {
    denarius: 'D',
    shekel: 'ש',
    drachma: 'Δ',
  };
  
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} className={className}>
      {/* Sombra */}
      <ellipse cx="22" cy="22" rx="16" ry="16" fill="#000" opacity="0.2" />
      
      {/* Moeda */}
      <circle cx="20" cy="20" r="16" fill={color} />
      <circle cx="20" cy="20" r="14" fill="none" stroke="#8B7355" strokeWidth="1" />
      <circle cx="20" cy="20" r="12" fill="none" stroke="#8B7355" strokeWidth="0.5" />
      
      {/* Símbolo */}
      <text 
        x="20" y="25" 
        textAnchor="middle" 
        fontSize="14" 
        fontWeight="bold" 
        fill="#5C4A32"
      >
        {symbols[type]}
      </text>
      
      {/* Brilho */}
      <ellipse cx="14" cy="14" rx="4" ry="3" fill="#FFF" opacity="0.3" />
    </svg>
  );
};

// ========================================
// PILHA DE MOEDAS
// ========================================
export const CoinStack: React.FC<IconProps & { count?: number }> = ({ 
  className = '', 
  size = 60, 
  color = '#C0A060',
  count = 5
}) => {
  const coins = Math.min(count, 10);
  
  return (
    <svg viewBox="0 0 50 80" width={size * 0.625} height={size} className={className}>
      {Array.from({ length: coins }).map((_, i) => (
        <g key={i} transform={`translate(0, ${(coins - 1 - i) * 6})`}>
          {/* Sombra */}
          <ellipse cx="27" cy="72" rx="18" ry="6" fill="#000" opacity="0.1" />
          {/* Borda da moeda */}
          <ellipse cx="25" cy="70" rx="18" ry="6" fill="#8B7355" />
          {/* Face da moeda */}
          <ellipse cx="25" cy="68" rx="18" ry="6" fill={color} />
          {/* Brilho */}
          <ellipse cx="20" cy="66" rx="6" ry="2" fill="#FFF" opacity="0.2" />
        </g>
      ))}
    </svg>
  );
};

// ========================================
// PESO (para balança)
// ========================================
export const Weight: React.FC<IconProps & { label?: string }> = ({ 
  className = '', 
  size = 40, 
  color = '#4A4A4A',
  label = '1'
}) => {
  return (
    <svg viewBox="0 0 40 50" width={size * 0.8} height={size} className={className}>
      {/* Corpo do peso */}
      <path 
        d="M10 45 L10 20 Q10 10 20 10 Q30 10 30 20 L30 45 Z" 
        fill={color}
      />
      
      {/* Alça */}
      <path 
        d="M15 10 Q20 2 25 10" 
        fill="none" 
        stroke={color} 
        strokeWidth="3"
        strokeLinecap="round"
      />
      
      {/* Label */}
      <text 
        x="20" y="35" 
        textAnchor="middle" 
        fontSize="12" 
        fontWeight="bold" 
        fill="#FFF"
      >
        {label}
      </text>
      
      {/* Brilho */}
      <path 
        d="M12 20 L12 40" 
        stroke="#FFF" 
        strokeWidth="2" 
        opacity="0.2"
        strokeLinecap="round"
      />
    </svg>
  );
};

// ========================================
// PERGAMINHO / LEI
// ========================================
export const Scroll: React.FC<IconProps> = ({ 
  className = '', 
  size = 60, 
  color = '#D4B896'
}) => {
  return (
    <svg viewBox="0 0 60 50" width={size} height={size * 0.83} className={className}>
      {/* Rolo esquerdo */}
      <rect x="5" y="5" width="8" height="40" fill="#8B4513" rx="4" />
      
      {/* Rolo direito */}
      <rect x="47" y="5" width="8" height="40" fill="#8B4513" rx="4" />
      
      {/* Pergaminho */}
      <rect x="10" y="8" width="40" height="34" fill={color} />
      
      {/* Linhas de texto */}
      <line x1="15" y1="15" x2="45" y2="15" stroke="#8B7355" strokeWidth="1" />
      <line x1="15" y1="22" x2="45" y2="22" stroke="#8B7355" strokeWidth="1" />
      <line x1="15" y1="29" x2="45" y2="29" stroke="#8B7355" strokeWidth="1" />
      <line x1="15" y1="36" x2="35" y2="36" stroke="#8B7355" strokeWidth="1" />
    </svg>
  );
};

// ========================================
// SACO DE GRÃOS
// ========================================
export const GrainSack: React.FC<IconProps & { fillLevel?: number }> = ({ 
  className = '', 
  size = 60, 
  color = '#C4A77D',
  fillLevel = 1
}) => {
  return (
    <svg viewBox="0 0 50 60" width={size * 0.83} height={size} className={className}>
      {/* Corpo do saco */}
      <path 
        d="M10 55 Q5 55 8 35 L12 20 Q15 15 25 15 Q35 15 38 20 L42 35 Q45 55 40 55 Z" 
        fill={color}
        stroke="#8B7355"
        strokeWidth="1"
      />
      
      {/* Amarração */}
      <path 
        d="M18 18 Q25 12 32 18" 
        fill="none" 
        stroke="#8B4513" 
        strokeWidth="2"
      />
      <circle cx="25" cy="15" r="3" fill="#8B4513" />
      
      {/* Textura */}
      <path d="M15 30 Q25 35 35 30" stroke="#8B7355" strokeWidth="0.5" fill="none" opacity="0.5" />
      <path d="M12 40 Q25 45 38 40" stroke="#8B7355" strokeWidth="0.5" fill="none" opacity="0.5" />
      
      {/* Grãos visíveis no topo */}
      {fillLevel > 0.8 && (
        <>
          <circle cx="22" cy="20" r="2" fill="#D4A574" />
          <circle cx="28" cy="19" r="2" fill="#D4A574" />
          <circle cx="25" cy="22" r="2" fill="#D4A574" />
        </>
      )}
    </svg>
  );
};

// ========================================
// BLOCO DE PEDRA / MADEIRA
// ========================================
export const Block: React.FC<IconProps & { material?: 'stone' | 'wood' }> = ({ 
  className = '', 
  size = 50, 
  material = 'stone'
}) => {
  const colors = {
    stone: { main: '#9E9E9E', dark: '#757575', light: '#BDBDBD' },
    wood: { main: '#8B4513', dark: '#5D2E0C', light: '#A0522D' },
  };
  const c = colors[material];
  
  return (
    <svg viewBox="0 0 50 40" width={size} height={size * 0.8} className={className}>
      {/* Face frontal */}
      <rect x="5" y="15" width="30" height="20" fill={c.main} />
      
      {/* Face superior */}
      <polygon points="5,15 15,5 45,5 35,15" fill={c.light} />
      
      {/* Face lateral */}
      <polygon points="35,15 45,5 45,25 35,35" fill={c.dark} />
      
      {/* Textura */}
      {material === 'wood' && (
        <>
          <line x1="10" y1="18" x2="10" y2="32" stroke={c.dark} strokeWidth="0.5" opacity="0.5" />
          <line x1="20" y1="18" x2="20" y2="32" stroke={c.dark} strokeWidth="0.5" opacity="0.5" />
          <line x1="30" y1="18" x2="30" y2="32" stroke={c.dark} strokeWidth="0.5" opacity="0.5" />
        </>
      )}
    </svg>
  );
};

// ========================================
// ARCA (Noé / Aliança)
// ========================================
export const Ark: React.FC<IconProps & { type?: 'noah' | 'covenant' }> = ({ 
  className = '', 
  size = 100, 
  color = '#8B4513',
  type = 'noah'
}) => {
  if (type === 'covenant') {
    return (
      <svg viewBox="0 0 80 60" width={size} height={size * 0.75} className={className}>
        {/* Base da arca */}
        <rect x="10" y="25" width="60" height="30" fill={color} rx="2" />
        
        {/* Tampa */}
        <rect x="8" y="20" width="64" height="8" fill="#C0A060" rx="2" />
        
        {/* Querubins */}
        <path d="M25 20 Q30 5 35 20" fill="none" stroke="#C0A060" strokeWidth="2" />
        <path d="M45 20 Q50 5 55 20" fill="none" stroke="#C0A060" strokeWidth="2" />
        
        {/* Varas */}
        <rect x="5" y="35" width="70" height="4" fill="#5D2E0C" rx="2" />
        
        {/* Detalhes */}
        <rect x="15" y="30" width="50" height="2" fill="#5D2E0C" />
        <rect x="15" y="45" width="50" height="2" fill="#5D2E0C" />
      </svg>
    );
  }
  
  // Arca de Noé
  return (
    <svg viewBox="0 0 120 60" width={size} height={size * 0.5} className={className}>
      {/* Casco */}
      <path 
        d="M10 45 Q5 35 20 30 L100 30 Q115 35 110 45 Z" 
        fill={color}
      />
      
      {/* Estrutura superior */}
      <rect x="20" y="15" width="80" height="15" fill="#A0522D" />
      
      {/* Telhado */}
      <path d="M15 15 L60 5 L105 15 Z" fill="#5D2E0C" />
      
      {/* Janela */}
      <rect x="55" y="8" width="10" height="5" fill="#F5E6D3" />
      
      {/* Linhas do casco */}
      <path d="M15 40 L105 40" stroke="#5D2E0C" strokeWidth="1" />
      <path d="M18 35 L102 35" stroke="#5D2E0C" strokeWidth="1" />
    </svg>
  );
};

// ========================================
// TEMPLO
// ========================================
export const Temple: React.FC<IconProps> = ({ 
  className = '', 
  size = 100, 
  color = '#D4B896'
}) => {
  return (
    <svg viewBox="0 0 100 80" width={size} height={size * 0.8} className={className}>
      {/* Base */}
      <rect x="10" y="70" width="80" height="5" fill="#8B7355" />
      <rect x="15" y="65" width="70" height="5" fill="#9E8B6E" />
      
      {/* Colunas */}
      <rect x="20" y="30" width="8" height="35" fill={color} />
      <rect x="35" y="30" width="8" height="35" fill={color} />
      <rect x="57" y="30" width="8" height="35" fill={color} />
      <rect x="72" y="30" width="8" height="35" fill={color} />
      
      {/* Capitéis */}
      <rect x="18" y="27" width="12" height="5" fill="#C0A060" />
      <rect x="33" y="27" width="12" height="5" fill="#C0A060" />
      <rect x="55" y="27" width="12" height="5" fill="#C0A060" />
      <rect x="70" y="27" width="12" height="5" fill="#C0A060" />
      
      {/* Arquitrave */}
      <rect x="15" y="22" width="70" height="5" fill="#8B7355" />
      
      {/* Frontão */}
      <polygon points="50,5 15,22 85,22" fill={color} stroke="#8B7355" strokeWidth="1" />
      
      {/* Porta */}
      <rect x="42" y="45" width="16" height="20" fill="#5D2E0C" />
      <circle cx="55" cy="55" r="1.5" fill="#C0A060" />
    </svg>
  );
};

export default {
  HumanFigure,
  RulerScale,
  Amphora,
  Basket,
  Scale,
  Coin,
  CoinStack,
  Weight,
  Scroll,
  GrainSack,
  Block,
  Ark,
  Temple,
};

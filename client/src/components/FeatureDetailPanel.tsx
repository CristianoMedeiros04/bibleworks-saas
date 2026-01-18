import { X, MapPin, Mountain, Waves, Building, BookOpen, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Reference {
  book: string;
  chapter: number;
  verses: string;
}

interface Feature {
  id: string;
  type: 'city' | 'mountain' | 'river' | 'lake' | 'sea' | 'region';
  name: string;
  lat: number;
  lon: number;
  d_km: number;
  elev_m: number;
  info: {
    summary: string;
    sources: string[];
  };
  references: Reference[];
}

interface FeatureDetailPanelProps {
  feature: Feature | null;
  onClose: () => void;
}

export default function FeatureDetailPanel({ feature, onClose }: FeatureDetailPanelProps) {
  if (!feature) return null;

  // Ícone para cada tipo de feature
  const getFeatureIcon = (type: string) => {
    switch (type) {
      case 'city': return <Building className="w-5 h-5" />;
      case 'mountain': return <Mountain className="w-5 h-5" />;
      case 'river': return <Waves className="w-5 h-5" />;
      case 'lake':
      case 'sea': return <Waves className="w-5 h-5" />;
      default: return <MapPin className="w-5 h-5" />;
    }
  };

  // Cor para cada tipo de feature
  const getFeatureColor = (type: string) => {
    switch (type) {
      case 'city': return 'text-red-400 bg-red-500/20';
      case 'mountain': return 'text-purple-400 bg-purple-500/20';
      case 'river':
      case 'lake':
      case 'sea': return 'text-blue-400 bg-blue-500/20';
      default: return 'text-orange-400 bg-orange-500/20';
    }
  };

  // Nome do tipo em português
  const getTypeName = (type: string) => {
    switch (type) {
      case 'city': return 'Cidade';
      case 'mountain': return 'Monte';
      case 'river': return 'Rio';
      case 'lake': return 'Lago';
      case 'sea': return 'Mar';
      case 'region': return 'Região';
      default: return 'Local';
    }
  };

  // Formatar referência bíblica
  const formatReference = (ref: Reference) => {
    return `${ref.book} ${ref.chapter}:${ref.verses}`;
  };

  // Gerar link para Bible Gateway
  const getBibleGatewayLink = (ref: Reference) => {
    const passage = `${ref.book}+${ref.chapter}:${ref.verses}`;
    return `https://www.biblegateway.com/passage/?search=${encodeURIComponent(passage)}&version=ARA`;
  };

  return (
    <div className="bg-slate-900/95 backdrop-blur-sm border border-slate-700 rounded-lg shadow-xl w-80 max-h-[80vh] overflow-hidden flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-slate-700 flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${getFeatureColor(feature.type)}`}>
            {getFeatureIcon(feature.type)}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">{feature.name}</h3>
            <p className="text-sm text-slate-400">{getTypeName(feature.type)}</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="text-slate-400 hover:text-white"
        >
          <X className="w-4 h-4" />
        </Button>
      </div>

      {/* Content */}
      <div className="p-4 overflow-y-auto flex-1">
        {/* Informações geográficas */}
        <div className="grid grid-cols-2 gap-2 mb-4 text-sm">
          <div className="bg-slate-800/50 rounded p-2">
            <span className="text-slate-400">Distância</span>
            <p className="text-white font-medium">{feature.d_km.toFixed(1)} km</p>
          </div>
          <div className="bg-slate-800/50 rounded p-2">
            <span className="text-slate-400">Altitude</span>
            <p className="text-white font-medium">{feature.elev_m}m</p>
          </div>
          <div className="bg-slate-800/50 rounded p-2">
            <span className="text-slate-400">Latitude</span>
            <p className="text-white font-medium">{feature.lat.toFixed(4)}°</p>
          </div>
          <div className="bg-slate-800/50 rounded p-2">
            <span className="text-slate-400">Longitude</span>
            <p className="text-white font-medium">{feature.lon.toFixed(4)}°</p>
          </div>
        </div>

        {/* Resumo */}
        <div className="mb-4">
          <h4 className="text-sm font-medium text-slate-300 mb-2">Sobre</h4>
          <p className="text-sm text-slate-400 leading-relaxed">
            {feature.info.summary}
          </p>
        </div>

        {/* Fontes */}
        {feature.info.sources.length > 0 && (
          <div className="mb-4">
            <h4 className="text-xs font-medium text-slate-500 mb-1">Fontes</h4>
            <p className="text-xs text-slate-500">
              {feature.info.sources.join(', ')}
            </p>
          </div>
        )}

        {/* Referências bíblicas */}
        {feature.references.length > 0 && (
          <div>
            <h4 className="text-sm font-medium text-slate-300 mb-2 flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Referências Bíblicas
            </h4>
            <div className="space-y-2">
              {feature.references.map((ref, index) => (
                <a
                  key={index}
                  href={getBibleGatewayLink(ref)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2 bg-slate-800/50 rounded hover:bg-slate-800 transition-colors group"
                >
                  <span className="text-sm text-amber-400 group-hover:text-amber-300">
                    {formatReference(ref)}
                  </span>
                  <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-slate-400" />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer com link para Google Maps */}
      <div className="p-3 border-t border-slate-700">
        <a
          href={`https://www.google.com/maps?q=${feature.lat},${feature.lon}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
        >
          <MapPin className="w-4 h-4" />
          Ver no Google Maps
        </a>
      </div>
    </div>
  );
}

import { Link } from 'wouter';
import { TopicDetail } from '@/services/sermonIndexApi';

interface TopicCloudProps {
  topics: TopicDetail[];
  maxTopics?: number;
}

export function TopicCloud({ topics, maxTopics = 30 }: TopicCloudProps) {
  // Ordenar por quantidade de sermões e pegar os top N
  const sortedTopics = [...topics]
    .sort((a, b) => b.sermonCount - a.sermonCount)
    .slice(0, maxTopics);

  if (sortedTopics.length === 0) return null;

  // Encontrar min e max para normalização
  const maxCount = sortedTopics[0].sermonCount;
  const minCount = sortedTopics[sortedTopics.length - 1].sermonCount;
  const range = maxCount - minCount || 1;

  // Função para calcular o tamanho do círculo (50px a 130px)
  const getSize = (count: number, isCenter: boolean = false) => {
    if (isCenter) return 180;
    const normalized = (count - minCount) / range;
    return Math.floor(50 + normalized * 80);
  };

  // Função para obter a cor baseada no tamanho (tons de azul)
  const getColor = (count: number, isCenter: boolean = false) => {
    if (isCenter) return 'hsl(220, 70%, 30%)';
    const normalized = (count - minCount) / range;
    // De azul claro a azul médio
    const lightness = Math.floor(65 - normalized * 25); // 65% a 40%
    const saturation = Math.floor(55 + normalized * 20); // 55% a 75%
    return `hsl(220, ${saturation}%, ${lightness}%)`;
  };

  // Função para obter o tamanho da fonte
  const getFontSize = (size: number) => {
    if (size >= 150) return 'text-3xl font-bold';
    if (size >= 120) return 'text-xl font-semibold';
    if (size >= 90) return 'text-base font-medium';
    if (size >= 70) return 'text-sm font-medium';
    return 'text-xs font-medium';
  };

  // Organizar os tópicos: Faith no centro, outros ao redor
  const centerTopic = sortedTopics[0]; // Faith (maior)
  const surroundingTopics = sortedTopics.slice(1);

  // Dividir em camadas para criar efeito de nuvem
  const layer1 = surroundingTopics.slice(0, 6);  // Maiores ao redor do centro
  const layer2 = surroundingTopics.slice(6, 14); // Médios
  const layer3 = surroundingTopics.slice(14);    // Menores nas bordas

  const renderTopic = (topic: TopicDetail, isCenter: boolean = false) => {
    const size = getSize(topic.sermonCount, isCenter);
    const color = getColor(topic.sermonCount, isCenter);
    const fontSize = getFontSize(size);
    
    return (
      <Link
        key={topic.id}
        href={`/library/topic/${topic.slug}`}
        className="group shrink-0"
      >
        <div
          className={`flex items-center justify-center rounded-full text-white transition-all duration-300 hover:scale-110 hover:shadow-xl cursor-pointer ${fontSize}`}
          style={{
            width: `${size}px`,
            height: `${size}px`,
            backgroundColor: color,
          }}
        >
          <span className="text-center leading-tight px-2 break-words">
            {topic.name}
          </span>
        </div>
      </Link>
    );
  };

  return (
    <div className="relative w-full flex items-center justify-center py-6">
      {/* Container da nuvem com layout flexível */}
      <div className="flex flex-wrap items-center justify-center gap-3 max-w-5xl px-4">
        {/* Primeira camada - tópicos médios-grandes */}
        {layer1.slice(0, 3).map(topic => renderTopic(topic))}
        
        {/* Segunda camada com centro */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {layer2.slice(0, 4).map(topic => renderTopic(topic))}
          
          {/* Tópico central (Faith) */}
          {renderTopic(centerTopic, true)}
          
          {layer2.slice(4).map(topic => renderTopic(topic))}
        </div>
        
        {/* Primeira camada - continuação */}
        {layer1.slice(3).map(topic => renderTopic(topic))}
        
        {/* Terceira camada - tópicos menores */}
        {layer3.map(topic => renderTopic(topic))}
      </div>
    </div>
  );
}

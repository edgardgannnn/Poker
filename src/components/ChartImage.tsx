import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import type { ChartEntry } from '../data/charts';

interface ChartImageProps {
  chart: ChartEntry;
  className?: string;
}

export function ChartImage({ chart, className = '' }: ChartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={chart.title}
        className={`flex flex-col items-center justify-center gap-3 rounded-lg border border-line bg-surface-muted px-6 py-16 text-center text-ink-muted ${className}`}
      >
        <ImageOff className="h-8 w-8" aria-hidden="true" />
        <p className="text-sm font-medium text-ink">{chart.title}</p>
        <p className="text-xs">Не удалось загрузить изображение чарта.</p>
      </div>
    );
  }

  const resolvedSrc = chart.src.startsWith('/')
    ? `${import.meta.env.BASE_URL}${chart.src.slice(1)}`
    : chart.src;

  return (
    <img
      src={resolvedSrc}
      alt={chart.title}
      referrerPolicy="no-referrer"
      draggable={false}
      onError={() => setFailed(true)}
      className={`block select-none rounded-lg ${className}`}
    />
  );
}

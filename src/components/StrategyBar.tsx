interface StrategyBarProps {
  allInPct: number;
  callPct: number;
  foldPct: number;
  primaryColorClass?: string;
  heightClass?: string;
  className?: string;
}

export function StrategyBar({
  allInPct,
  callPct,
  foldPct,
  primaryColorClass = 'bg-action-allin',
  heightClass = 'h-1.5',
  className = '',
}: StrategyBarProps) {
  const total = allInPct + callPct + foldPct;
  const safeTotal = total > 0 ? total : 100;

  return (
    <div
      className={`flex w-full overflow-hidden rounded-full bg-surface-muted ${heightClass} ${className}`}
      aria-hidden="true"
    >
      <div
        className={`h-full ${primaryColorClass}`}
        style={{ width: `${(allInPct / safeTotal) * 100}%` }}
      />
      <div
        className="h-full bg-action-call"
        style={{ width: `${(callPct / safeTotal) * 100}%` }}
      />
      <div
        className="h-full bg-action-fold"
        style={{ width: `${(foldPct / safeTotal) * 100}%` }}
      />
    </div>
  );
}

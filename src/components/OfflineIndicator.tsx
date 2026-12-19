import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-lg border border-action-allin/30 bg-surface-elevated px-3.5 py-2 text-xs font-medium text-ink shadow-md"
    >
      <WifiOff className="h-3.5 w-3.5 text-action-allin" aria-hidden="true" />
      <span>Офлайн-режим — все чарты работают из кэша</span>
    </div>
  );
}

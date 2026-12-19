import { useCallback, useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Grid2x2,
  Maximize2,
  Minimize2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { ALL_IN_ACTION, CHART_GROUPS, parsePct } from '../data/charts';
import type { ChartEntry, ChartGroup, ViewMode } from '../data/charts';
import { ChartImage } from './ChartImage';
import { StrategyBar } from './StrategyBar';

interface ChartWindowProps {
  group: ChartGroup | null;
  groups?: ChartGroup[];
  onSelectGroup: (group: ChartGroup) => void;
  onClose: () => void;
  initialView?: ViewMode;
}

const MIN_ZOOM = 0.75;
const MAX_ZOOM = 2.0;
const ZOOM_STEP = 0.25;
const MAXIMIZED_STORAGE_KEY = 'preflop-charts-maximized';

function readInitialMaximized(): boolean {
  try {
    return window.localStorage.getItem(MAXIMIZED_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function ChartWindow({
  group,
  groups = CHART_GROUPS,
  onSelectGroup,
  onClose,
  initialView = 'all',
}: ChartWindowProps) {
  const isOpen = group !== null;
  const charts = group?.charts ?? [];
  const primaryAction = group?.primaryAction ?? ALL_IN_ACTION;
  const allKeyHint = String(charts.length + 1);

  const [view, setView] = useState<ViewMode>(initialView);
  const [zoom, setZoom] = useState<number>(1);
  const [isMaximized, setIsMaximized] = useState<boolean>(readInitialMaximized);
  const [position, setPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragStateRef = useRef<{
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  } | null>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const prevGroupIdRef = useRef<string | null>(null);
  const wasOpenRef = useRef<boolean>(false);

  const activeChart: ChartEntry | null =
    view === 'all' ? null : (charts.find((c) => c.id === view) ?? charts[0] ?? null);

  const toggleMaximize = useCallback(() => {
    setIsMaximized((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(MAXIMIZED_STORAGE_KEY, String(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  const stepChart = useCallback(
    (delta: number) => {
      if (charts.length === 0) return;
      const ids: ViewMode[] = [...charts.map((c) => c.id), 'all'];
      const currentIdx = ids.indexOf(view);
      const nextIdx = (currentIdx + delta + ids.length) % ids.length;
      const next = ids[nextIdx];
      setView(next);
      if (next === 'all') setZoom(1);
    },
    [charts, view],
  );

  const stepGroup = useCallback(
    (delta: number) => {
      if (!group || groups.length <= 1) return;
      const currentIdx = groups.findIndex((g) => g.id === group.id);
      const nextIdx = (currentIdx + delta + groups.length) % groups.length;
      onSelectGroup(groups[nextIdx]);
    },
    [group, groups, onSelectGroup],
  );

  const zoomIn = useCallback(() => {
    setZoom((z) => Math.min(MAX_ZOOM, Math.round((z + ZOOM_STEP) * 100) / 100));
  }, []);

  const zoomOut = useCallback(() => {
    setZoom((z) => Math.max(MIN_ZOOM, Math.round((z - ZOOM_STEP) * 100) / 100));
  }, []);

  const resetZoom = useCallback(() => {
    setZoom(1);
  }, []);

  const toggleDoubleClickZoom = useCallback(() => {
    setZoom((z) => (z === 1 ? 1.4 : 1));
  }, []);

  // Sync view smartly when opening window or switching Hero position inside window
  useEffect(() => {
    if (!group) {
      wasOpenRef.current = false;
      prevGroupIdRef.current = null;
      return;
    }

    if (!wasOpenRef.current) {
      // Fresh open from launcher
      const nextView =
        group.charts.length === 1 ? group.charts[0].id : initialView;
      setView(nextView);
      setZoom(1);
      setPosition({ x: 0, y: 0 });
      windowRef.current?.focus();
    } else if (prevGroupIdRef.current !== group.id) {
      // Switched Hero position inside the already-open window: keep same villain if available
      setView((currentView) => {
        if (group.charts.length === 1) return group.charts[0].id;
        if (currentView === 'all') return 'all';
        const hasSameVillain = group.charts.some((c) => c.id === currentView);
        return hasSameVillain ? currentView : (group.charts[0]?.id ?? 'all');
      });
    }

    wasOpenRef.current = true;
    prevGroupIdRef.current = group.id;
  }, [group, initialView]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (/^[1-9]$/.test(event.key)) {
        const idx = Number(event.key) - 1;
        if (idx < charts.length) {
          setView(charts[idx].id);
        } else if (idx === charts.length) {
          setView('all');
          setZoom(1);
        }
      } else if (event.key.toLowerCase() === 'a') {
        setView('all');
        setZoom(1);
      } else if (event.key.toLowerCase() === 'f') {
        event.preventDefault();
        toggleMaximize();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepChart(1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepChart(-1);
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        stepGroup(1);
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        stepGroup(-1);
      } else if ((event.key === '+' || event.key === '=') && view !== 'all') {
        event.preventDefault();
        zoomIn();
      } else if (event.key === '-' && view !== 'all') {
        event.preventDefault();
        zoomOut();
      } else if (event.key === '0' && view !== 'all') {
        event.preventDefault();
        resetZoom();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    charts,
    isOpen,
    onClose,
    resetZoom,
    stepChart,
    stepGroup,
    toggleMaximize,
    view,
    zoomIn,
    zoomOut,
  ]);

  const handleHeaderPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (isMaximized) return;
    const target = event.target as HTMLElement;
    if (target.closest('button')) return;

    event.currentTarget.setPointerCapture(event.pointerId);
    dragStateRef.current = {
      startX: event.clientX,
      startY: event.clientY,
      originX: position.x,
      originY: position.y,
    };
  };

  const handleHeaderPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current) return;
    const dx = event.clientX - dragStateRef.current.startX;
    const dy = event.clientY - dragStateRef.current.startY;
    const maxX = Math.max(80, window.innerWidth * 0.35);
    const maxY = Math.max(60, window.innerHeight * 0.35);

    setPosition({
      x: Math.max(-maxX, Math.min(maxX, dragStateRef.current.originX + dx)),
      y: Math.max(-maxY, Math.min(maxY, dragStateRef.current.originY + dy)),
    });
  };

  const handleHeaderPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    dragStateRef.current = null;
  };

  if (!group) return null;

  const allGridClass =
    charts.length === 1
      ? 'grid-cols-1 items-center h-full'
      : charts.length === 2
        ? 'grid-cols-1 sm:grid-cols-2 items-center h-full'
        : charts.length === 3
          ? 'grid-cols-1 lg:grid-cols-3 items-center h-full'
          : charts.length === 4
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-rows-2 h-full'
            : charts.length >= 7
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 h-full'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2 h-full';

  const windowClass = isMaximized
    ? 'h-full w-full rounded-none border-0'
    : 'h-[96vh] w-[min(98vw,1600px)] rounded-2xl border border-line';

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-ink/40 backdrop-blur-[3px] ${
        isMaximized ? 'p-0' : 'p-1.5 sm:p-2.5'
      }`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={windowRef}
        role="dialog"
        aria-modal="true"
        aria-label={`Окно чартов ${group.label}`}
        tabIndex={-1}
        style={
          isMaximized
            ? undefined
            : { transform: `translate3d(${position.x}px, ${position.y}px, 0)` }
        }
        className={`flex flex-col overflow-hidden bg-surface shadow-[0_30px_90px_-24px_rgba(27,28,30,0.5)] outline-none transition-[transform,opacity] duration-150 ${windowClass}`}
      >
        {/* Window title bar with built-in Hero position switcher */}
        <div
          onPointerDown={handleHeaderPointerDown}
          onPointerMove={handleHeaderPointerMove}
          onPointerUp={handleHeaderPointerUp}
          onDoubleClick={toggleMaximize}
          className={`flex h-11 shrink-0 items-center justify-between gap-4 border-b border-line bg-surface-muted px-3 sm:px-4 select-none ${
            isMaximized ? '' : 'cursor-grab active:cursor-grabbing'
          }`}
        >
          <div className="flex min-w-0 items-center gap-3 overflow-x-auto">
            <h2 className="shrink-0 text-sm font-bold tracking-tight text-ink whitespace-nowrap">
              {group.label}
            </h2>

            {groups.length > 1 && (
              <>
                <span className="hidden h-4 w-px bg-line sm:block shrink-0" aria-hidden="true" />

                {/* Quick Hero position switcher inside window */}
                <nav
                  aria-label="Переключение позиции Hero"
                  className="flex items-center gap-0.5 rounded-lg bg-canvas/75 p-0.5"
                >
                  {groups.map((g) => {
                    const isHeroActive = g.id === group.id;
                    const shortHero = g.label.replace(/ vs (3bet|rfi)$/i, '');
                    const heroBg = (g.primaryAction ?? ALL_IN_ACTION).bgClass;
                    return (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => onSelectGroup(g)}
                        aria-current={isHeroActive ? 'page' : undefined}
                        className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                          isHeroActive
                            ? `${heroBg} text-white shadow-xs`
                            : 'text-ink-muted hover:bg-surface/80 hover:text-ink'
                        }`}
                      >
                        {shortHero}
                      </button>
                    );
                  })}
                </nav>
              </>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={toggleMaximize}
              aria-label={isMaximized ? 'Восстановить окно' : 'Развернуть окно'}
              title={isMaximized ? 'Восстановить окно (F)' : 'На весь экран (F)'}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted transition-colors duration-150 hover:bg-canvas hover:text-ink"
            >
              {isMaximized ? (
                <Minimize2 className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Закрыть окно"
              title="Закрыть (Esc)"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted transition-colors duration-150 hover:bg-action-allin hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Villain selector + view & zoom toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surface px-3 py-1.5 sm:px-4">
          <div
            role="tablist"
            aria-label="Выбор позиции 3-беттора"
            className="flex max-w-full items-center gap-1 overflow-x-auto rounded-lg bg-surface-muted p-0.5"
          >
            {charts.map((chart, index) => {
              const isActive = view === chart.id;
              return (
                <button
                  key={chart.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setView(chart.id)}
                  className={`flex min-h-[32px] items-center gap-1.5 rounded-md px-3 py-1 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-surface-elevated text-ink shadow-xs'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  <span>vs {chart.shortLabel}</span>
                  <span className="hidden font-mono text-[10px] text-ink-muted/75 lg:inline">
                    {index + 1}
                  </span>
                </button>
              );
            })}

            {charts.length > 1 && (
              <>
                <span className="mx-0.5 h-5 w-px bg-line shrink-0" aria-hidden="true" />

                <button
                  type="button"
                  role="tab"
                  aria-selected={view === 'all'}
                  onClick={() => {
                    setView('all');
                    setZoom(1);
                  }}
                  className={`flex min-h-[32px] items-center gap-1.5 rounded-md px-3 py-1 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    view === 'all'
                      ? 'bg-surface-elevated text-ink shadow-xs'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  <Grid2x2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Все {charts.length}</span>
                </button>
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            {view !== 'all' ? (
              <>
                {charts.length > 1 && (
                  <div className="flex items-center gap-1 border-r border-line pr-2">
                    <button
                      type="button"
                      onClick={() => stepChart(-1)}
                      aria-label="Предыдущий чарт"
                      title="Предыдущий чарт (←)"
                      className="flex h-8 w-8 items-center justify-center rounded-md text-ink-muted transition-colors duration-150 hover:bg-surface-muted hover:text-ink"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepChart(1)}
                      aria-label="Следующий чарт"
                      title="Следующий чарт (→)"
                      className="flex h-8 w-8 items-center justify-center rounded-md text-ink-muted transition-colors duration-150 hover:bg-surface-muted hover:text-ink"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={zoomOut}
                    disabled={zoom <= MIN_ZOOM}
                    aria-label="Уменьшить масштаб"
                    title="Уменьшить (-)"
                    className="flex h-8 w-8 items-center justify-center rounded-md text-ink-muted transition-colors duration-150 hover:bg-surface-muted hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ZoomOut className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={resetZoom}
                    title="Сбросить масштаб до 100% (0)"
                    className="h-8 w-12 rounded-md text-center font-mono text-xs font-medium text-ink tabular-nums transition-colors duration-150 hover:bg-surface-muted"
                  >
                    {Math.round(zoom * 100)}%
                  </button>
                  <button
                    type="button"
                    onClick={zoomIn}
                    disabled={zoom >= MAX_ZOOM}
                    aria-label="Увеличить масштаб"
                    title="Увеличить (+)"
                    className="flex h-8 w-8 items-center justify-center rounded-md text-ink-muted transition-colors duration-150 hover:bg-surface-muted hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ZoomIn className="h-4 w-4" aria-hidden="true" />
                  </button>
                  {zoom !== 1 && (
                    <button
                      type="button"
                      onClick={resetZoom}
                      aria-label="Сбросить масштаб"
                      title="Сбросить масштаб (0)"
                      className="flex h-8 w-8 items-center justify-center rounded-md text-ink-muted transition-colors duration-150 hover:bg-surface-muted hover:text-ink"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </>
            ) : (
              <span className="hidden text-xs text-ink-muted sm:inline">
                Нажмите на чарт, чтобы открыть крупно
              </span>
            )}
          </div>
        </div>

        {/* Chart viewport */}
        <div
          className={`min-h-0 flex-1 bg-canvas p-2.5 sm:p-3 ${
            view === 'all'
              ? 'overflow-y-auto lg:overflow-hidden'
              : zoom > 1
                ? 'overflow-auto'
                : 'overflow-hidden'
          }`}
        >
          {view === 'all' ? (
            <div className={`grid gap-2.5 ${allGridClass}`}>
              {charts.map((chart) => (
                <button
                  key={chart.id}
                  type="button"
                  onClick={() => setView(chart.id)}
                  className={`group flex min-h-0 flex-col overflow-hidden rounded-xl border border-line bg-surface-elevated p-2 text-left transition-[border-color] duration-150 ${primaryAction.hoverBorderClass} lg:h-full`}
                >
                  <div className="mb-1 flex shrink-0 items-baseline justify-between gap-2 px-0.5">
                    <span className="text-xs font-bold text-ink sm:text-sm">
                      vs {chart.shortLabel}
                    </span>
                    <span className="font-mono text-[10px] tabular-nums sm:text-[11px]">
                      <span className={`font-semibold ${primaryAction.textClass}`}>
                        {chart.allInPct}
                      </span>
                      <span className="mx-1 text-ink-muted/50">·</span>
                      <span className="font-medium text-action-call">
                        {chart.callPct}
                      </span>
                      <span className="mx-1 text-ink-muted/50">·</span>
                      <span className="text-ink-muted">{chart.foldPct}</span>
                    </span>
                  </div>
                  <StrategyBar
                    allInPct={parsePct(chart.allInPct)}
                    callPct={parsePct(chart.callPct)}
                    foldPct={parsePct(chart.foldPct)}
                    primaryColorClass={primaryAction.bgClass}
                    heightClass="h-1 shrink-0"
                    className="mb-1.5"
                  />
                  <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-lg bg-canvas">
                    <ChartImage
                      chart={chart}
                      className="max-h-full max-w-full object-contain transition-transform duration-150 group-hover:scale-[1.01]"
                    />
                  </div>
                </button>
              ))}
            </div>
          ) : (
            activeChart && (
              <div
                className={
                  zoom > 1
                    ? 'flex min-h-full items-start justify-center'
                    : 'flex h-full w-full items-center justify-center'
                }
              >
                {zoom > 1 ? (
                  <div
                    style={{ width: `${Math.round(zoom * 100)}%` }}
                    onDoubleClick={toggleDoubleClickZoom}
                    title="Двойной клик для сброса масштаба"
                    className="max-w-none shrink-0 cursor-zoom-out"
                  >
                    <ChartImage
                      chart={activeChart}
                      className="mx-auto h-auto w-full border border-line/80 shadow-xs"
                    />
                  </div>
                ) : (
                  <div
                    onDoubleClick={toggleDoubleClickZoom}
                    title="Двойной клик для увеличения"
                    style={
                      zoom < 1
                        ? { transform: `scale(${zoom})`, transformOrigin: 'center' }
                        : undefined
                    }
                    className="flex h-full w-full cursor-zoom-in items-center justify-center"
                  >
                    <ChartImage
                      chart={activeChart}
                      className="max-h-full max-w-full object-contain border border-line/80 shadow-xs"
                    />
                  </div>
                )}
              </div>
            )
          )}
        </div>

        {/* Strategy summary + keyboard hints footer */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-4 border-t border-line bg-surface px-4 py-1.5 text-xs">
          {activeChart ? (
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <div className="flex items-center gap-2 font-mono tabular-nums">
                <span
                  className={`h-2.5 w-2.5 rounded-[3px] ${primaryAction.bgClass}`}
                  aria-hidden="true"
                />
                <span className="font-semibold text-ink">
                  {primaryAction.label} {activeChart.allInPct}
                </span>
                <span className="text-ink-muted">
                  ({activeChart.allInCombos})
                </span>
              </div>
              <div className="flex items-center gap-2 font-mono tabular-nums">
                <span className="h-2.5 w-2.5 rounded-[3px] bg-action-call" aria-hidden="true" />
                <span className="font-semibold text-ink">
                  Call {activeChart.callPct}
                </span>
                <span className="text-ink-muted">
                  ({activeChart.callCombos})
                </span>
              </div>
              <div className="flex items-center gap-2 font-mono tabular-nums">
                <span className="h-2.5 w-2.5 rounded-[3px] bg-action-fold" aria-hidden="true" />
                <span className="font-semibold text-ink">
                  Fold {activeChart.foldPct}
                </span>
                <span className="text-ink-muted">
                  ({activeChart.foldCombos})
                </span>
              </div>
              <StrategyBar
                allInPct={parsePct(activeChart.allInPct)}
                callPct={parsePct(activeChart.callPct)}
                foldPct={parsePct(activeChart.foldPct)}
                primaryColorClass={primaryAction.bgClass}
                heightClass="h-1.5"
                className="hidden w-28 sm:flex"
              />
            </div>
          ) : (
            <span className="font-medium text-ink">
              {group.label} · {charts.length}{' '}
              {charts.length === 1
                ? 'чарт'
                : charts.length < 5
                  ? 'чарта'
                  : 'чартов'}{' '}
              ({group.positionsSummary})
            </span>
          )}

          <span className="hidden font-sans text-[11px] text-ink-muted xl:inline whitespace-nowrap">
            ↑↓ позиция · ←→ чарт · 1–{allKeyHint} вид · F полный экран · Esc закрыть
          </span>
        </div>
      </div>
    </div>
  );
}

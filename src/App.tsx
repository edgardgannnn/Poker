import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Layers } from 'lucide-react';
import {
  ALL_IN_ACTION,
  CHART_GROUPS,
  COLD_CALL_3BET_GROUPS,
  COLD_CALL_CHARTS_COUNT,
  TOTAL_CHARTS_COUNT,
  formatPct,
  getAllGroupsSummary,
  getGroupSummary,
} from './data/charts';
import type { ChartGroup, ViewMode } from './data/charts';
import { ChartWindow } from './components/ChartWindow';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PWAInstallButton } from './components/PWAInstallButton';
import { StrategyBar } from './components/StrategyBar';

type SectionView = 'home' | 'vs3bet' | 'coldcall3bet';

function getChartsWord(count: number): string {
  if (count >= 5) return 'чартов';
  if (count === 1) return 'чарт';
  return 'чарта';
}

export default function App() {
  const [section, setSection] = useState<SectionView>('home');
  const [activeGroup, setActiveGroup] = useState<ChartGroup | null>(null);
  const [activeGroupList, setActiveGroupList] =
    useState<ChartGroup[]>(CHART_GROUPS);
  const [initialView, setInitialView] = useState<ViewMode>('all');

  const vs3betSummary = getAllGroupsSummary(CHART_GROUPS);
  const coldCallSummary = getAllGroupsSummary(COLD_CALL_3BET_GROUPS);
  const totalAllCharts = TOTAL_CHARTS_COUNT + COLD_CALL_CHARTS_COUNT;

  const openGroup = useCallback(
    (
      group: ChartGroup,
      list: ChartGroup[],
      view: ViewMode = 'all',
    ) => {
      setActiveGroupList(list);
      setInitialView(view);
      setActiveGroup(group);
    },
    [],
  );

  // Launch-screen hotkeys
  useEffect(() => {
    if (activeGroup !== null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      if (section === 'home') {
        if (event.key === '1') {
          event.preventDefault();
          setSection('vs3bet');
        } else if (event.key === '2') {
          event.preventDefault();
          setSection('coldcall3bet');
        }
        return;
      }

      if (event.key === 'Escape') {
        event.preventDefault();
        setSection('home');
        return;
      }

      if (section === 'vs3bet' && /^[1-5]$/.test(event.key)) {
        const target = CHART_GROUPS[Number(event.key) - 1];
        if (target) {
          event.preventDefault();
          openGroup(target, CHART_GROUPS, 'all');
        }
      } else if (section === 'coldcall3bet' && /^[1-9]$/.test(event.key)) {
        const target = COLD_CALL_3BET_GROUPS[Number(event.key) - 1];
        if (target) {
          event.preventDefault();
          openGroup(target, COLD_CALL_3BET_GROUPS, 'all');
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeGroup, openGroup, section]);

  return (
    <div className="flex min-h-screen w-full flex-col bg-canvas text-ink">
      {/* Minimal single-row desktop header */}
      <header className="flex h-14 shrink-0 items-center justify-between gap-8 border-b border-line bg-surface/80 px-6 backdrop-blur-xs">
        <button
          type="button"
          onClick={() => {
            setActiveGroup(null);
            setSection('home');
          }}
          className="text-base font-bold tracking-tight text-ink whitespace-nowrap shrink-0 transition-opacity hover:opacity-75"
        >
          50bb Charts
        </button>
        <div className="flex items-center gap-5 shrink-0">
          <span className="hidden text-xs font-medium text-ink-muted sm:inline whitespace-nowrap">
            2 раздела · {totalAllCharts} чартов · Strategy + EV
          </span>
          <PWAInstallButton />
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-[1220px] flex-1 flex-col justify-center px-5 py-10 sm:px-8 sm:py-12">
        {section === 'home' ? (
          <div className="mx-auto flex w-full max-w-3xl flex-col items-center text-center">
            <h1
              className="text-3xl font-bold tracking-tight text-ink sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Префлоп-чарты 50bb
            </h1>
            <p className="mt-3 text-sm text-ink-muted sm:text-[15px]">
              Откройте раздел, чтобы выбрать позицию и просмотреть нужные чарты.
            </p>

            <div className="mt-8 grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setSection('vs3bet')}
                className="group flex h-full flex-col justify-between rounded-2xl border border-line bg-surface-elevated p-6 text-left shadow-[0_12px_32px_-20px_rgba(27,28,30,0.35)] transition-[border-color,background-color,transform] duration-150 hover:border-action-allin/55 hover:bg-white active:scale-[0.99]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-action-allin text-white">
                      <Layers className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <ArrowUpRight
                      className="h-5 w-5 text-ink-muted/70 transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-action-allin"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="mt-5 text-2xl font-bold tracking-tight text-ink">
                    vs 3 bet
                  </div>
                  <p className="mt-1 text-xs text-ink-muted">
                    UTG · UTG-1 · LJ · HJ · CO ({TOTAL_CHARTS_COUNT}{' '}
                    {getChartsWord(TOTAL_CHARTS_COUNT)})
                  </p>
                </div>

                <div className="mt-5">
                  <div className="mb-1.5 flex items-baseline justify-between font-mono text-[11px] tabular-nums">
                    <span className="font-semibold text-action-allin">
                      All-in {formatPct(vs3betSummary.allInPct)}
                    </span>
                    <span className="font-medium text-action-call">
                      Call {formatPct(vs3betSummary.callPct)}
                    </span>
                    <span className="text-ink-muted">
                      Fold {formatPct(vs3betSummary.foldPct)}
                    </span>
                  </div>
                  <StrategyBar
                    allInPct={vs3betSummary.allInPct}
                    callPct={vs3betSummary.callPct}
                    foldPct={vs3betSummary.foldPct}
                    heightClass="h-1.5"
                  />
                </div>
              </button>

              <button
                type="button"
                onClick={() => setSection('coldcall3bet')}
                className="group flex h-full flex-col justify-between rounded-2xl border border-line bg-surface-elevated p-6 text-left shadow-[0_12px_32px_-20px_rgba(27,28,30,0.35)] transition-[border-color,background-color,transform] duration-150 hover:border-action-raise/55 hover:bg-white active:scale-[0.99]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-action-raise text-white">
                      <Layers className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <ArrowUpRight
                      className="h-5 w-5 text-ink-muted/70 transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-action-raise"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="mt-5 text-2xl font-bold tracking-tight text-ink">
                    cold call &amp; 3bet 50 bb
                  </div>
                  <p className="mt-1 text-xs text-ink-muted">
                    UTG-1 · LJ · HJ · CO · BTN · SB ({COLD_CALL_CHARTS_COUNT}{' '}
                    {getChartsWord(COLD_CALL_CHARTS_COUNT)})
                  </p>
                </div>

                <div className="mt-5">
                  <div className="mb-1.5 flex items-baseline justify-between font-mono text-[11px] tabular-nums">
                    <span className="font-semibold text-action-raise">
                      Raise {formatPct(coldCallSummary.allInPct)}
                    </span>
                    <span className="font-medium text-action-call">
                      Call {formatPct(coldCallSummary.callPct)}
                    </span>
                    <span className="text-ink-muted">
                      Fold {formatPct(coldCallSummary.foldPct)}
                    </span>
                  </div>
                  <StrategyBar
                    allInPct={coldCallSummary.allInPct}
                    callPct={coldCallSummary.callPct}
                    foldPct={coldCallSummary.foldPct}
                    primaryColorClass="bg-action-raise"
                    heightClass="h-1.5"
                  />
                </div>
              </button>
            </div>
          </div>
        ) : section === 'coldcall3bet' ? (
          <>
            <div className="mb-7 flex flex-col gap-3">
              <div>
                <button
                  type="button"
                  onClick={() => setSection('home')}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold text-ink-muted transition-colors duration-150 hover:bg-surface hover:text-ink"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Назад</span>
                </button>
              </div>
              <div className="flex flex-col gap-1.5">
                <h1
                  className="text-3xl font-bold tracking-tight text-ink sm:text-4xl"
                  style={{ textWrap: 'balance' }}
                >
                  cold call &amp; 3bet 50 bb
                </h1>
                <p className="max-w-xl text-sm text-ink-muted sm:text-[15px]">
                  Выберите позицию, чтобы открыть окно со всеми чартами против рейза (RFI).
                </p>
              </div>
            </div>

            <section
              aria-label="Чарты cold call и 3bet против RFI"
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {COLD_CALL_3BET_GROUPS.map((group, index) => {
                const summary = getGroupSummary(group);
                const action = group.primaryAction ?? ALL_IN_ACTION;

                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() =>
                      openGroup(group, COLD_CALL_3BET_GROUPS, 'all')
                    }
                    className={`group flex min-h-[156px] flex-col justify-between rounded-xl border border-line bg-surface-elevated p-4 text-left transition-[border-color,background-color,transform] duration-150 ${action.hoverBorderClass} hover:bg-white active:scale-[0.99]`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-mono text-xs font-medium text-ink-muted tabular-nums">
                          0{index + 1} · {group.charts.length}{' '}
                          {getChartsWord(group.charts.length)}
                        </span>
                        <ArrowUpRight
                          className={`h-4 w-4 shrink-0 text-ink-muted/60 transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${action.textClass}`}
                          aria-hidden="true"
                        />
                      </div>

                      <div className="mt-3 text-lg font-bold tracking-tight text-ink whitespace-nowrap">
                        {group.label}
                      </div>
                      <div className="mt-1 text-xs text-ink-muted">
                        {group.positionsSummary}
                      </div>
                    </div>

                    <div className="mt-5">
                      <div className="mb-1.5 flex items-baseline justify-between font-mono text-[11px] tabular-nums">
                        <span className={`font-semibold ${action.textClass}`}>
                          {action.shortLabel} {formatPct(summary.allInPct)}
                        </span>
                        <span className="font-medium text-action-call">
                          C {formatPct(summary.callPct)}
                        </span>
                        <span className="text-ink-muted">
                          F {formatPct(summary.foldPct)}
                        </span>
                      </div>
                      <StrategyBar
                        allInPct={summary.allInPct}
                        callPct={summary.callPct}
                        foldPct={summary.foldPct}
                        primaryColorClass={action.bgClass}
                        heightClass="h-1.5"
                      />
                    </div>
                  </button>
                );
              })}
            </section>

            <p className="mt-6 text-xs text-ink-muted">
              Горячие клавиши: <span className="font-mono text-ink">1–{COLD_CALL_3BET_GROUPS.length}</span> открывают позиции UTG-1–SB · <span className="font-mono text-ink">Esc</span> возвращает назад.
            </p>
          </>
        ) : (
          <>
            <div className="mb-7 flex flex-col gap-3">
              <div>
                <button
                  type="button"
                  onClick={() => setSection('home')}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold text-ink-muted transition-colors duration-150 hover:bg-surface hover:text-ink"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Назад</span>
                </button>
              </div>
              <div className="flex flex-col gap-1.5">
                <h1
                  className="text-3xl font-bold tracking-tight text-ink sm:text-4xl"
                  style={{ textWrap: 'balance' }}
                >
                  vs 3 bet
                </h1>
                <p className="max-w-xl text-sm text-ink-muted sm:text-[15px]">
                  Выберите позицию открытия, чтобы открыть окно со всеми чартами.
                </p>
              </div>
            </div>

            {/* Primary 5 position launcher buttons */}
            <section
              aria-label="Позиции открытия против 3-бета"
              className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5"
            >
              {CHART_GROUPS.map((group, index) => {
                const summary = getGroupSummary(group);

                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => openGroup(group, CHART_GROUPS, 'all')}
                    className="group flex min-h-[156px] flex-col justify-between rounded-xl border border-line bg-surface-elevated p-4 text-left transition-[border-color,background-color,transform] duration-150 hover:border-action-allin/55 hover:bg-white active:scale-[0.99]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-mono text-xs font-medium text-ink-muted tabular-nums">
                          0{index + 1} · {group.charts.length}{' '}
                          {getChartsWord(group.charts.length)}
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-ink-muted/60 transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-action-allin"
                          aria-hidden="true"
                        />
                      </div>

                      <div className="mt-3 text-lg font-bold tracking-tight text-ink whitespace-nowrap">
                        {group.label}
                      </div>
                      <div className="mt-1 text-xs text-ink-muted">
                        {group.positionsSummary}
                      </div>
                    </div>

                    <div className="mt-5">
                      <div className="mb-1.5 flex items-baseline justify-between font-mono text-[11px] tabular-nums">
                        <span className="font-semibold text-action-allin">
                          AI {formatPct(summary.allInPct)}
                        </span>
                        <span className="text-ink-muted">
                          C {formatPct(summary.callPct)}
                        </span>
                      </div>
                      <StrategyBar
                        allInPct={summary.allInPct}
                        callPct={summary.callPct}
                        foldPct={summary.foldPct}
                        heightClass="h-1.5"
                      />
                    </div>
                  </button>
                );
              })}
            </section>

            <p className="mt-6 text-xs text-ink-muted">
              Горячие клавиши: <span className="font-mono text-ink">1–5</span> открывают позиции UTG–CO · <span className="font-mono text-ink">Esc</span> возвращает назад.
            </p>
          </>
        )}
      </main>

      <ChartWindow
        group={activeGroup}
        groups={activeGroupList}
        onSelectGroup={setActiveGroup}
        onClose={() => setActiveGroup(null)}
        initialView={initialView}
      />

      <OfflineIndicator />
    </div>
  );
}

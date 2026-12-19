import { useEffect, useState } from 'react';
import { Check, Copy, Download, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isInIframe, setIsInIframe] = useState(false);

  useEffect(() => {
    try {
      setIsInIframe(window.self !== window.top);
    } catch {
      setIsInIframe(true);
    }
  }, []);

  useEffect(() => {
    if (!showGuide) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setShowGuide(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showGuide]);

  // Hide completely when already running as an installed desktop/mobile app
  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setCopied(false);
    setShowGuide(true);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        title={
          isInstallable
            ? 'Установить приложение на компьютер'
            : 'Как установить приложение в 1 клик'
        }
        className={`inline-flex min-h-[36px] items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
          isInstallable
            ? 'bg-action-allin text-white shadow-xs hover:bg-action-allin-hover'
            : 'border border-line bg-surface-elevated text-ink hover:border-action-allin/50 hover:bg-white'
        }`}
      >
        <Download
          className={`h-3.5 w-3.5 ${isInstallable ? 'text-white' : 'text-action-allin'}`}
          aria-hidden="true"
        />
        <span>Установить</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-[2px]"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setShowGuide(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Установка приложения"
            className="w-full max-w-md rounded-2xl border border-line bg-surface p-6 shadow-[0_24px_70px_-20px_rgba(27,28,30,0.45)]"
          >
            <div className="flex items-start justify-between gap-4">
              <h2 className="text-base font-bold text-ink">
                {isIOS
                  ? 'Установка на iPhone / iPad'
                  : 'Установка на компьютер'}
              </h2>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Закрыть подсказку"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-ink-muted transition-colors duration-150 hover:bg-surface-muted hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {isIOS ? (
              <ol className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-muted">
                <li>
                  1. Нажмите кнопку <strong className="font-semibold text-ink">«Поделиться»</strong> в панели Safari.
                </li>
                <li>
                  2. Выберите{' '}
                  <strong className="font-semibold text-ink">«На экран “Домой”»</strong>.
                </li>
                <li>
                  3. Подтвердите добавление — все 46 чартов будут доступны офлайн.
                </li>
              </ol>
            ) : isInIframe ? (
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink-muted">
                <p>
                  Браузер блокирует прямую установку внутри встроенного окна предпросмотра.
                </p>
                <p>
                  Откройте опубликованное приложение в отдельной вкладке{' '}
                  <strong className="font-semibold text-ink">Chrome</strong> или{' '}
                  <strong className="font-semibold text-ink">Edge</strong> — там эта же кнопка{' '}
                  <strong className="font-semibold text-ink">«Установить»</strong> сразу запустит установку на компьютер в один клик.
                </p>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-surface-elevated px-4 py-2.5 text-sm font-semibold text-ink transition-colors duration-150 hover:border-action-allin/50 hover:bg-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-action-call" aria-hidden="true" />
                      <span>Ссылка скопирована</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                      <span>Скопировать ссылку</span>
                    </>
                  )}
                </button>
              </div>
            ) : (
              <div className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-muted">
                <p>
                  Этот браузер сейчас не показывает окно прямой установки. Откройте ссылку в{' '}
                  <strong className="font-semibold text-ink">Chrome</strong> или{' '}
                  <strong className="font-semibold text-ink">Edge</strong> — кнопка{' '}
                  <strong className="font-semibold text-ink">«Установить»</strong> сразу установит приложение (или выберите в меню браузера{' '}
                  <strong className="font-semibold text-ink">«Установить как приложение»</strong>).
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-5 w-full rounded-xl bg-action-allin px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-action-allin-hover"
            >
              Понятно
            </button>
          </div>
        </div>
      )}
    </>
  );
}

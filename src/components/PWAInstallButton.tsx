import { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'header' | 'sidebar' | 'mobile-bar';
}

export function PWAInstallButton({ variant = 'header' }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const canShowButton = isInstallable || isIOS;
  if (!canShowButton) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    if (isIOS) {
      setShowIOSGuide(true);
    }
  };

  const buttonClass =
    variant === 'sidebar'
      ? 'flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-[#0F294A] transition-colors hover:bg-slate-100'
      : variant === 'mobile-bar'
      ? 'flex min-h-[36px] w-full items-center justify-center gap-2 border-b border-slate-200 bg-white px-4 text-xs font-semibold text-[#0F294A] transition-colors hover:bg-slate-50 lg:hidden'
      : 'flex min-h-[34px] items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs font-semibold text-[#0F294A] whitespace-nowrap transition-colors hover:bg-slate-100';

  return (
    <>
      <button type="button" onClick={handleClick} className={buttonClass}>
        <Download className="h-3.5 w-3.5 shrink-0" />
        <span>Installer l&apos;application</span>
      </button>

      {showIOSGuide ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#0B1F3A]/50 p-4 sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ios-install-title"
          onClick={() => setShowIOSGuide(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <h3
                id="ios-install-title"
                className="font-display text-base font-bold text-[#0F294A]"
              >
                Installer sur iPhone
              </h3>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                aria-label="Fermer"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-700">
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-100 text-[#0F294A]">
                  <Share className="h-3.5 w-3.5" />
                </span>
                <p>
                  1. Appuyez sur <strong>Partager</strong> dans la barre de Safari.
                </p>
              </div>
              <p className="pl-8">
                2. Faites défiler puis appuyez sur{' '}
                <strong>« Sur l&apos;écran d&apos;accueil »</strong>.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="mt-5 min-h-[44px] w-full rounded-xl bg-[#0F294A] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#163A66]"
            >
              Compris
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}

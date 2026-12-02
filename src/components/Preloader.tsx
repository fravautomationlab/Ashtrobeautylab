import { useEffect, useState } from 'react';
import { STUDIO_INFO } from '../data/studio';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(18);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (params.get('autostart') === '1' || reducedMotion) {
      onComplete();
      return;
    }

    let current = 18;
    const interval = window.setInterval(() => {
      current = Math.min(100, current + 16);
      setProgress(current);
      if (current >= 100) {
        window.clearInterval(interval);
        window.setTimeout(() => {
          setExiting(true);
          window.setTimeout(onComplete, 420);
        }, 120);
      }
    }, 65);

    return () => window.clearInterval(interval);
  }, [onComplete]);

  const handleSkip = () => {
    setExiting(true);
    window.setTimeout(onComplete, 200);
  };

  return (
    <div
      data-testid="studio-preloader"
      aria-label="Loading Ashtro Beauty Lab"
      className={`fixed inset-0 z-50 flex flex-col justify-between bg-[#FAF9F7] text-[#14110F] px-6 py-8 md:px-12 md:py-10 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        exiting ? '-translate-y-full pointer-events-none' : 'translate-y-0'
      }`}
    >
      <div className="flex items-center justify-between text-sm text-[#2E2723]">
        <span>{STUDIO_INFO.addressLine} · {STUDIO_INFO.cityStateZip}</span>
        <button
          type="button"
          onClick={handleSkip}
          className="text-[#14110F] font-semibold hover:text-[#5C3A2E] transition-colors underline underline-offset-4 cursor-pointer whitespace-nowrap"
        >
          Skip intro
        </button>
      </div>

      <div className="my-auto flex flex-col items-center text-center">
        <p className="text-sm font-semibold tracking-[0.2em] uppercase text-[#5C3A2E]">
          Welcome to
        </p>
        <div className="font-display text-5xl sm:text-7xl text-[#14110F] mt-2">
          {STUDIO_INFO.name}
        </div>
        <p className="mt-3 text-base md:text-lg text-[#2E2723]">
          Nails, hair &amp; self-care in Brooklyn, Ohio
        </p>
        <div className="mt-7 w-48 h-[3px] bg-[#14110F]/15 overflow-hidden">
          <div
            className="h-full bg-[#5C3A2E] transition-transform duration-150 origin-left"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>
      </div>

      <div className="flex items-end justify-between text-sm text-[#2E2723]">
        <span className="font-medium">{STUDIO_INFO.bilingualNote}</span>
        <span className="tabular-nums text-base font-semibold text-[#14110F]">
          {String(progress).padStart(2, '0')}%
        </span>
      </div>
    </div>
  );
}

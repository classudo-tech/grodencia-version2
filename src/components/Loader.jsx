import { useEffect, useState } from 'react';

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('loading'); // loading | reveal | done

  useEffect(() => {
    // Animate progress from 0 to 100
    const duration = 2200;
    const interval = 16;
    const steps = duration / interval;
    let current = 0;

    const timer = setInterval(() => {
      current++;
      // Ease-out curve
      const eased = Math.round((1 - Math.pow(1 - current / steps, 3)) * 100);
      setProgress(eased);
      if (current >= steps) {
        clearInterval(timer);
        setProgress(100);
        setTimeout(() => setPhase('reveal'), 200);
        setTimeout(() => {
          setPhase('done');
          onComplete?.();
        }, 1000);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden transition-transform duration-700 ease-in-out ${
        phase === 'reveal' ? '-translate-y-full' : 'translate-y-0'
      }`}
      style={{ background: '#00020d' }}
    >
      {/* Architectural grid background */}
      <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.07 }}>
        {/* Vertical lines */}
        {[...Array(12)].map((_, i) => (
          <div
            key={`v${i}`}
            className="absolute top-0 bottom-0 w-px"
            style={{
              left: `${(i + 1) * (100 / 13)}%`,
              background: 'linear-gradient(to bottom, transparent, #c8a96b, transparent)',
              animationDelay: `${i * 0.08}s`,
            }}
          />
        ))}
        {/* Horizontal lines */}
        {[...Array(8)].map((_, i) => (
          <div
            key={`h${i}`}
            className="absolute left-0 right-0 h-px"
            style={{
              top: `${(i + 1) * (100 / 9)}%`,
              background: 'linear-gradient(to right, transparent, #c8a96b, transparent)',
            }}
          />
        ))}
      </div>

      {/* Corner brackets */}
      <div className="absolute top-8 left-8 w-12 h-12 border-t border-l border-secondary/40" />
      <div className="absolute top-8 right-8 w-12 h-12 border-t border-r border-secondary/40" />
      <div className="absolute bottom-8 left-8 w-12 h-12 border-b border-l border-secondary/40" />
      <div className="absolute bottom-8 right-8 w-12 h-12 border-b border-r border-secondary/40" />

      {/* Rotating outer ring */}
      <div className="absolute w-[340px] h-[340px] rounded-full border border-secondary/10 loader-spin-slow" />
      <div className="absolute w-[280px] h-[280px] rounded-full border border-secondary/15 loader-spin-reverse" />

      {/* Dashed orbit ring */}
      <div
        className="absolute w-[310px] h-[310px] rounded-full loader-spin-slow"
        style={{
          border: '1px dashed rgba(200,169,107,0.2)',
          animationDuration: '12s',
        }}
      />

      {/* Center content */}
      <div className="relative flex flex-col items-center gap-6 z-10">
        {/* Logo */}
        <div className="relative">
          {/* Gold glow behind logo */}
          <div
            className="absolute inset-0 rounded-full blur-2xl"
            style={{ background: 'radial-gradient(circle, rgba(200,169,107,0.25) 0%, transparent 70%)' }}
          />
          <img
            src="/grodencia_logo.JPG"
            alt="Grodencia"
            className="h-20 w-auto object-contain relative z-10"
            style={{ filter: 'drop-shadow(0 0 20px rgba(200,169,107,0.4))' }}
          />
        </div>

        {/* Brand name */}
        <div className="text-center">
          <p
            className="font-label uppercase tracking-[0.5em] text-xs"
            style={{ color: 'rgba(200,169,107,0.6)' }}
          >
            Designing an Era of Royalty
          </p>
        </div>

        {/* Progress bar */}
        <div className="w-56 flex flex-col items-center gap-2 mt-2">
          <div className="w-full h-px bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-100"
              style={{
                width: `${progress}%`,
                background: 'linear-gradient(to right, #876B20, #c8a96b, #e8d5a3)',
                boxShadow: '0 0 8px rgba(200,169,107,0.6)',
              }}
            />
          </div>
          <span
            className="font-label text-[10px] tracking-[0.3em] tabular-nums"
            style={{ color: 'rgba(200,169,107,0.5)' }}
          >
            {String(progress).padStart(3, '0')}%
          </span>
        </div>
      </div>

      {/* Bottom tagline */}
      <div
        className="absolute bottom-12 font-label uppercase tracking-[0.4em] text-[9px]"
        style={{ color: 'rgba(200,169,107,0.3)' }}
      >
        Est. Excellence · Since Legacy
      </div>
    </div>
  );
}

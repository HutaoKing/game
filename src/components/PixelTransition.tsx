import { useEffect, useMemo } from 'react';

type Props = {
  active: boolean;
  onDone?: () => void;
};

const DURATION = 900;

const PixelTransition = ({ active, onDone }: Props) => {
  const cells = useMemo(() => Array.from({ length: 120 }, (_, i) => i), []);

  useEffect(() => {
    if (!active) return;
    const timer = window.setTimeout(() => {
      onDone?.();
    }, DURATION);
    return () => window.clearTimeout(timer);
  }, [active, onDone]);

  if (!active) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 9999,
        background: '#0f172a',
        display: 'grid',
        gridTemplateColumns: 'repeat(12, 1fr)',
        gridTemplateRows: 'repeat(10, 1fr)',
      }}
    >
      {cells.map((i) => (
        <div
          key={i}
          style={{
            animation: `pixelFade ${DURATION}ms ease forwards`,
            animationDelay: `${(i % 12) * 20 + Math.floor(i / 12) * 15}ms`,
            background: '#0f172a',
          }}
        />
      ))}
      <style>{`
        @keyframes pixelFade {
          0% { opacity: 1; transform: scale(1); }
          60% { opacity: 1; transform: scale(1.05); }
          100% { opacity: 0; transform: scale(0.8); }
        }
      `}</style>
    </div>
  );
};

export default PixelTransition;

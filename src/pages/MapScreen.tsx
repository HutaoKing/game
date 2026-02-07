import type { CSSProperties } from 'react';
import { useMemo } from 'react';
import PixelTransition from '../components/PixelTransition';
import useTransitionNav from '../components/useTransitionNav';
import { loadState } from '../game/engine';

const nodes = Array.from({ length: 9 }, (_, i) => i);

const MapScreen = () => {
  const { active, transitionTo, onDone } = useTransitionNav();
  const unlocked = useMemo(() => loadState().unlockedTownCount, []);

  const handleNodeClick = (index: number) => {
    if (index === 0) transitionTo('/level/level1_rain');
  };

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        background: "url('/assets/ui/map_bg.png') center/cover no-repeat",
        overflow: 'hidden',
      }}
    >
      <button style={backBtn} onClick={() => transitionTo('/start')}>
        返回
      </button>

      <div
        style={{
          position: 'absolute',
          top: '40%',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'grid',
          gridTemplateColumns: 'repeat(9, 1fr)',
          gap: 12,
          width: '80%',
        }}
      >
        {nodes.map((i) => {
          const unlockedNode = i < unlocked;
          return (
            <div
              key={i}
              onClick={() => unlockedNode && handleNodeClick(i)}
              style={{
                height: 80,
                borderRadius: 14,
                border: '2px solid rgba(15,23,42,0.15)',
                background: unlockedNode ? 'rgba(59,130,246,0.15)' : 'rgba(148,163,184,0.25)',
                boxShadow: unlockedNode ? '0 12px 28px rgba(59,130,246,0.25)' : 'none',
                position: 'relative',
                cursor: unlockedNode ? 'pointer' : 'not-allowed',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: unlockedNode ? '#0f172a' : '#94a3b8',
                fontWeight: 700,
              }}
            >
              {unlockedNode ? `村庄 ${i + 1}` : (
                <>
                  <img src="/assets/ui/lock.png" alt="锁" style={{ width: 28, height: 28, opacity: 0.8 }} />
                </>
              )}
            </div>
          );
        })}
      </div>

      <PixelTransition active={active} onDone={onDone} />
    </div>
  );
};

const backBtn: CSSProperties = {
  position: 'absolute',
  top: 16,
  left: 16,
  padding: '10px 14px',
  borderRadius: 10,
  border: '1px solid #cbd5e1',
  background: 'rgba(255,255,255,0.9)',
  cursor: 'pointer',
};

export default MapScreen;

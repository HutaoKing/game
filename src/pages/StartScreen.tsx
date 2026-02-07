import type { CSSProperties } from 'react';
import { useEffect, useState } from 'react';
import { resetGame } from '../game/engine';
import DevPanel from '../components/DevPanel';
import PixelTransition from '../components/PixelTransition';
import useTransitionNav from '../components/useTransitionNav';

const StartScreen = () => {
  const { active, transitionTo, onDone } = useTransitionNav();
  const [devOpen, setDevOpen] = useState(false);
  const [hiddenCount, setHiddenCount] = useState(0);

  useEffect(() => {
    if (hiddenCount >= 3) {
      setDevOpen(true);
      setHiddenCount(0);
    }
  }, [hiddenCount]);

  const handleStart = () => transitionTo('/map');
  const handleRestart = () => {
    resetGame();
    transitionTo('/map');
  };

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        background: "url('/assets/ui/start_board.png') center/cover no-repeat",
        overflow: 'hidden',
      }}
    >
      <div
        onClick={() => setHiddenCount((c) => c + 1)}
        style={{ position: 'absolute', top: 8, left: 8, width: 48, height: 48, cursor: 'pointer' }}
      />

      <img
        src="/assets/ui/gear.png"
        alt="设置"
        onClick={() => alert('设置未实现')}
        style={{ position: 'absolute', top: 16, right: 72, width: 40, height: 40, cursor: 'pointer' }}
      />
      <img
        src="/assets/ui/help.png"
        alt="帮助"
        onClick={() => alert('制作组信息（占位）')}
        style={{ position: 'absolute', top: 16, right: 16, width: 40, height: 40, cursor: 'pointer' }}
      />

      <div style={btnRow}>
        <ButtonImg src="/assets/ui/btn_newgame.png" onClick={handleRestart} label="New Game" />
        <ButtonImg src="/assets/ui/btn_continue.png" onClick={handleStart} label="Continue" />
        <ButtonImg
          src="/assets/ui/btn_exit.png"
          onClick={() => alert('好的，这里什么也不会发生')}
          label="Exit"
        />
      </div>

      <DevPanel open={devOpen} onClose={() => setDevOpen(false)} />

      <PixelTransition active={active} onDone={onDone} />
    </div>
  );
};

const btnRow: CSSProperties = {
  position: 'absolute',
  bottom: '25%',
  left: '50%',
  transform: 'translateX(-50%)',
  display: 'flex',
  gap: 0,
};

const btnBase: CSSProperties = {
  width: 360,
  height: 150,
  border: 'none',
  padding: 0,
  background: 'transparent',
  cursor: 'pointer',
  transition: 'transform 160ms ease',
};

const ButtonImg = ({ src, onClick, label }: { src: string; onClick: () => void; label: string }) => (
  <button
    onClick={onClick}
    style={btnBase}
    onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
    onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1.0)')}
  >
    <img src={src} alt={label} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
    <span style={{ position: 'absolute', opacity: 0, pointerEvents: 'none' }}>{label}</span>
  </button>
);

export default StartScreen;

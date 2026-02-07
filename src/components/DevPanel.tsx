import { useNavigate } from 'react-router-dom';
import { resetGame } from '../game/engine';

type Props = {
  open: boolean;
  onClose: () => void;
};

const DevPanel = ({ open, onClose }: Props) => {
  const navigate = useNavigate();

  if (!open) return null;

  const go = (path: string) => {
    navigate(path);
    onClose();
  };

  const handleReset = () => {
    resetGame();
    onClose();
  };

  return (
    <div
      style={{
        position: 'fixed',
        right: 12,
        bottom: 12,
        width: 240,
        padding: 12,
        borderRadius: 10,
        border: '1px solid #cbd5e1',
        background: '#f8fafc',
        boxShadow: '0 12px 32px rgba(15, 23, 42, 0.18)',
        zIndex: 2000,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <strong style={{ color: '#0f172a' }}>调试入口</strong>
        <button
          onClick={onClose}
          style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#64748b' }}
        >
          ×
        </button>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 12 }}>
        <button style={btnStyle} onClick={() => go('/map')}>
          去地图 /map
        </button>
        <button style={btnStyle} onClick={() => go('/level/level1_rain')}>
          去第1关 /level/level1_rain
        </button>
        <button style={btnStyle} onClick={handleReset}>
          重置存档 resetGame()
        </button>
      </div>
    </div>
  );
};

const btnStyle: React.CSSProperties = {
  border: '1px solid #cbd5e1',
  borderRadius: 8,
  background: '#fff',
  padding: '10px 12px',
  cursor: 'pointer',
  textAlign: 'left',
  color: '#0f172a',
};

export default DevPanel;

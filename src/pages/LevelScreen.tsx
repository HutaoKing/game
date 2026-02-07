import { useParams } from 'react-router-dom';
import Level1Rain from './levels/Level1Rain';

const LevelScreen = () => {
  const { id } = useParams<{ id: string }>();

  if (id === 'level1_rain') return <Level1Rain />;

  return <div style={{ padding: 24, color: '#e2e8f0', background: '#0b1220', minHeight: '100vh' }}>关卡未实现</div>;
};

export default LevelScreen;

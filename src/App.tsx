import { Navigate, Route, Routes } from 'react-router-dom';
import './styles/global.css';
import StartScreen from './pages/StartScreen';
import MapScreen from './pages/MapScreen';
import LevelScreen from './pages/LevelScreen';

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/start" replace />} />
      <Route path="/start" element={<StartScreen />} />
      <Route path="/map" element={<MapScreen />} />
      <Route path="/level/:id" element={<LevelScreen />} />
    </Routes>
  );
};

export default App;

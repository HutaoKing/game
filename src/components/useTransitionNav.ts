import { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const TRANSITION_MS = 900;

type UseTransitionNavResult = {
  active: boolean;
  transitionTo: (path: string) => void;
  onDone: () => void;
};

export function useTransitionNav(): UseTransitionNavResult {
  const navigate = useNavigate();
  const [active, setActive] = useState(false);
  const [target, setTarget] = useState<string | null>(null);

  const transitionTo = useCallback((path: string) => {
    setTarget(path);
    setActive(true);
  }, []);

  const onDone = useCallback(() => {
    if (target) {
      navigate(target);
    }
    setActive(false);
    setTimeout(() => setTarget(null), TRANSITION_MS / 2);
  }, [navigate, target]);

  return { active, transitionTo, onDone };
}

export default useTransitionNav;

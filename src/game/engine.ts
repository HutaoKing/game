import { levelById } from './levels';

const STORAGE_KEY = 'lcw_state_v1';

type GameState = {
  completedLevelIds: string[];
  unlockedTownCount: number;
};

const defaultState: GameState = {
  completedLevelIds: [],
  unlockedTownCount: 1,
};

export function loadState(): GameState {
  if (typeof localStorage === 'undefined') return { ...defaultState };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultState };
    const parsed = JSON.parse(raw) as Partial<GameState>;
    return {
      completedLevelIds: Array.isArray(parsed.completedLevelIds)
        ? [...parsed.completedLevelIds]
        : [],
      unlockedTownCount:
        typeof parsed.unlockedTownCount === 'number' && parsed.unlockedTownCount > 0
          ? parsed.unlockedTownCount
          : 1,
    };
  } catch (err) {
    console.warn('Failed to parse game state, fallback to default', err);
    return { ...defaultState };
  }
}

export function saveState(state: GameState): void {
  if (typeof localStorage === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function resetGame(): GameState {
  const next = { ...defaultState };
  saveState(next);
  return next;
}

export function completeLevel(levelId: string): GameState {
  const next = loadState();
  if (!next.completedLevelIds.includes(levelId)) {
    next.completedLevelIds.push(levelId);
  }

  if (levelId === 'level1_rain') {
    next.unlockedTownCount = Math.max(next.unlockedTownCount, 2);
  } else {
    const targetUnlock = Math.max(2, next.completedLevelIds.length + 1);
    next.unlockedTownCount = Math.max(next.unlockedTownCount, targetUnlock);
  }

  if (!levelById[levelId]) {
    console.warn(`Level ${levelId} not found in catalog.`);
  }

  saveState(next);
  return next;
}

export function isTownUnlocked(index: number): boolean {
  const state = loadState();
  return index < state.unlockedTownCount;
}

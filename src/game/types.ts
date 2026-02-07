export type SceneAssets = {
  background: string;
  npc: string;
};

export type CompletionRule =
  | {
      type: 'IFRAME_EVENT';
      eventName: string;
    }
  | {
      type: 'NONE';
    };

export type SuccessEffect = {
  message: string;
  unlockTownCount?: number;
  rewards?: string[];
};

export type LevelConfig = {
  id: string;
  title: string;
  story: string;
  task: string;
  promptMain: string;
  promptFallback: string;
  sidebarExplain: string;
  assets: SceneAssets;
  completion: CompletionRule;
  reward: SuccessEffect;
};

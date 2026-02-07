export type Portrait = {
  name: string;
  role: 'erwin' | 'player' | 'claude' | 'system';
  expression?: 'talk' | 'shock' | 'serious' | 'happy';
  src?: string;
};

export type SoundCue = {
  sfx?: string;
  bgm?: { src: string; loop?: boolean; action: 'play' | 'stop' };
};

export type StoryStep = {
  id: string;
  title?: string;
  text?: string;
  note?: string;
  portrait?: Portrait;
  background?: string;
  overlayRain?: boolean;
  waitMs?: number;
  autoNext?: boolean;
  sound?: SoundCue;
  tag?: string;
  onEnter?: (rt: StoryRuntime) => void;
};

export type StoryRuntime = {
  setBackground: (src: string) => void;
  setOverlayRain: (on: boolean) => void;
  setStage: (stage: string) => void;
  setTask: (task: string) => void;
  setHelp: (help: string) => void;
  setRightTips: (tips: string[]) => void;
  setItemHint: (icon?: string) => void;
  playSfx: (src?: string) => void;
  playBgm: (src?: string, loop?: boolean) => void;
  stopBgm: () => void;
};

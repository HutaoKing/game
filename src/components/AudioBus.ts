type Playing = {
  audio: HTMLAudioElement;
  loop: boolean;
};

let bgm: Playing | null = null;

const safePlay = (src?: string, loop = false) => {
  if (!src) return;
  try {
    const audio = new Audio(src);
    audio.loop = loop;
    void audio.play().catch(() => {});
    return audio;
  } catch {
    return undefined;
  }
};

export const playSfx = (src?: string) => {
  const audio = safePlay(src, false);
  if (audio) {
    audio.volume = 0.9;
  }
};

export const playBgm = (src?: string, loop = true) => {
  stopBgm();
  const audio = safePlay(src, loop);
  if (audio) {
    audio.volume = 0.35;
    bgm = { audio, loop };
  }
};

export const stopBgm = () => {
  if (bgm?.audio) {
    try {
      bgm.audio.pause();
      bgm.audio.currentTime = 0;
    } catch {
      /* noop */
    }
  }
  bgm = null;
};

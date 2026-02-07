const silentAudio = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAIlYAAESsAAACABAAZGF0YQAAAAA=';

export const level1Assets = {
  bg: {
    dead: '/assets/level1/bg_scene_coast_dead.png',
    treeLit: '/assets/level1/bg_scene_coast_tree_lit.png',
    l2MistLight: '/assets/level1/bg_level2_mist_light.png',
    l2MistHeavy: '/assets/level1/bg_level2_mist_heavy.png',
  },
  erwin: {
    talk: '/assets/level1/char_erwin_talk.png',
    shock: '/assets/level1/char_erwin_shock.png',
    serious: '/assets/level1/char_erwin_serious.png',
    happy: '/assets/level1/char_erwin_happy.png',
  },
  claude: {
    talk: '/assets/level1/char_claude_talk.png',
    fallback: '/assets/placeholders/char_placeholder.png',
  },
  icons: {
    gramophone: '/assets/level1/icon_gramophone.png',
  },
  sfx: {
    meow: silentAudio,
    whoosh: silentAudio,
    click: silentAudio,
    successDing: silentAudio,
    levelClear: silentAudio,
    cardPop: silentAudio,
    dataflow: silentAudio,
    getItem: silentAudio,
    levelThanks: silentAudio,
  },
  amb: {
    wind: silentAudio,
    storm: silentAudio,
    rain: silentAudio,
  },
  bgm: {
    commonSoft: silentAudio,
  },
};

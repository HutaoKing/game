import { level1Assets } from './level1_assets';
import { Portrait, StoryRuntime, StoryStep } from '../story/storyTypes';

const erwinPortrait = (expr: 'talk' | 'shock' | 'serious' | 'happy'): Portrait => ({
  name: '埃尔温',
  role: 'erwin',
  expression: expr,
  src: level1Assets.erwin[expr] || level1Assets.erwin.talk,
});

const claudePortrait: Portrait = {
  name: '克劳德',
  role: 'claude',
  expression: 'talk',
  src: level1Assets.claude.talk || level1Assets.claude.fallback,
};

export function createLevel1Steps(rt: StoryRuntime): StoryStep[] {
  const steps: StoryStep[] = [
    // 剧情一
    {
      id: 's1-1',
      background: level1Assets.bg.dead,
      portrait: erwinPortrait('talk'),
      text: '埃尔温： “该死，这里的‘逻各斯（Logos）’*已经完全锈死了，连云都懒得动一下。这所小镇一点声音也没有，寂静得可怕。”',
      onEnter: () => {
        rt.setStage('story1');
        rt.setOverlayRain(false);
      },
    },
    {
      id: 's1-2',
      background: level1Assets.bg.dead,
      portrait: { name: '伊欧', role: 'player' },
      text: '伊欧： “你好？请问这里是布尔镇吗？”',
    },
    {
      id: 's1-3',
      background: level1Assets.bg.dead,
      portrait: erwinPortrait('shock'),
      text: '埃尔温： “喵呜！居然有人能开口说话？你身上带着某种‘活跃的频率’……你就是传说中的‘吟唱者’？”',
      sound: { sfx: level1Assets.sfx.meow },
    },
    {
      id: 's1-4',
      background: level1Assets.bg.dead,
      portrait: erwinPortrait('serious'),
      text: '埃尔温： “听着，这棵许愿神树快渴死了，小镇也得不到庇佑。如果你真的能用语言改变现实，先给它下场雨，我们需要一个能触发降雨的媒介。”',
    },
    {
      id: 's1-5',
      background: level1Assets.bg.dead,
      note: 'Logos源自古希腊语，原意为“话语”、“言语”或“理性”，在哲学和神学中代表支配宇宙的理性原则、规律或逻辑。它不仅指逻辑思考和因果关系，也意指世界的内在秩序和法则，基督教中则指上帝的“圣言”或“道”。在这个世界中指XXX（世界运转的规则云云）。',
    },

    // 剧情二 A
    {
      id: 's2-A',
      tag: 'stageA',
      background: level1Assets.bg.dead,
      waitMs: 1500,
      autoNext: true,
      onEnter: () => {
        rt.setStage('s2-entry');
        rt.setBackground(level1Assets.bg.dead);
        rt.setOverlayRain(false);
        rt.setTask('');
        rt.setHelp('');
        rt.setRightTips([]);
      },
    },
    // B
    {
      id: 's2-B',
      tag: 'stageB',
      background: level1Assets.bg.dead,
      portrait: erwinPortrait('talk'),
      text: '“试试看，用你的语言描绘一个‘降雨按钮’放在画面的左下方。只要描述得清晰，逻各斯就会为你重组。”',
      onEnter: () => {
        rt.setStage('s2-mission');
        rt.setTask('创建一个网页，并在左下角放置一个写着“降雨”的魔法按钮。');
        rt.setHelp('请在画面右下角创造一个灰色的方形按钮，上面写着“降雨”两个字（代码生成）。');
        rt.setRightTips([]);
        rt.playSfx(level1Assets.sfx.whoosh);
      },
    },
    // C
    {
      id: 's2-C',
      tag: 'stageC',
      background: level1Assets.bg.dead,
      portrait: erwinPortrait('happy'),
      text: '埃尔温： “把想法写下来，逻各斯就能听见。”',
      onEnter: () => {
        rt.setStage('s2-input');
        rt.setRightTips([
          '兜底：帮我在网页上增加一个按钮，右下角增加一个方形的灰色按钮，写着“降雨”。',
        ]);
      },
    },
    // D 成功提示
    {
      id: 's2-D-success',
      tag: 'stageD',
      background: level1Assets.bg.treeLit,
      overlayRain: true,
      portrait: erwinPortrait('talk'),
      text: '“下雨了”',
      onEnter: () => {
        rt.setStage('s2-success');
        rt.setBackground(level1Assets.bg.treeLit);
        rt.setOverlayRain(true);
        rt.playSfx(level1Assets.sfx.successDing);
      },
    },
    // D 失败
    {
      id: 's2-D-fail',
      tag: 'stageDfail',
      background: level1Assets.bg.dead,
      portrait: erwinPortrait('talk'),
      text: '埃尔温： “哎呀！很遗憾，你的咒语不太清楚，请再描述一遍。”',
      onEnter: () => {
        rt.setStage('s2-fail');
      },
    },
    // E 结算
    {
      id: 's2-E',
      tag: 'stageE',
      background: level1Assets.bg.treeLit,
      onEnter: () => {
        rt.setStage('s2-settle');
        rt.setBackground(level1Assets.bg.treeLit);
        rt.setOverlayRain(true);
        rt.playSfx(level1Assets.sfx.cardPop);
        rt.playBgm(level1Assets.bgm.commonSoft, true);
      },
    },

    // 剧情三 A
    {
      id: 's3-A',
      tag: 'l2-A',
      background: level1Assets.bg.l2MistLight,
      portrait: erwinPortrait('serious'),
      text: '埃尔温： “新的路口，我们还得让声音回来。”',
      onEnter: () => {
        rt.setStage('l2-entry');
        rt.setBackground(level1Assets.bg.l2MistLight);
        rt.setOverlayRain(false);
        rt.setTask('让降雨按钮同时播放雨声。');
        rt.setHelp('放一个隐藏的雨声音乐，当我点那个“降雨”按钮时，就开始播放这段音乐。');
        rt.playBgm(level1Assets.amb.wind, true);
      },
    },
    // B
    {
      id: 's3-B',
      tag: 'l2-B',
      background: level1Assets.bg.l2MistLight,
      portrait: claudePortrait,
      text: '“降雨不能带来生机，只有声音可以。我们需要‘声音容器’把大自然的声音带回来。我给你一个魔法载体！”',
      onEnter: () => {
        rt.setStage('l2-item');
        rt.setItemHint(level1Assets.icons.gramophone);
        rt.playSfx(level1Assets.sfx.getItem);
      },
    },
    // C
    {
      id: 's3-C',
      tag: 'l2-C',
      background: level1Assets.bg.l2MistLight,
      text: '<audio src="rain.mp3"> 原理：这是你的原始声音文件，就像一个隐形的 CD 机。\n.play() 原理：让 CD 机转动的指令。\nHELP：放一个隐藏的雨声音乐，当我点那个“降雨”按钮时，就开始播放这段音乐。',
      onEnter: () => {
        rt.setStage('l2-input');
        rt.playSfx(level1Assets.amb.storm);
        rt.setRightTips([
          '成功：太棒啦！现在降雨都有了美妙的声音！',
          '失败：魔法咒语有点偏离呢，再试试？',
        ]);
      },
    },
    // D
    {
      id: 's3-D',
      tag: 'l2-D',
      background: level1Assets.bg.l2MistHeavy,
      onEnter: () => {
        rt.setStage('l2-rain');
        rt.setBackground(level1Assets.bg.l2MistHeavy);
        rt.setOverlayRain(true);
        rt.playBgm(level1Assets.amb.rain, true);
      },
    },
    // E
    {
      id: 's3-E',
      tag: 'l2-E',
      background: level1Assets.bg.l2MistHeavy,
      portrait: erwinPortrait('happy'),
      text: '“听到了吗？这是生命的声音！伊欧，你做到了！”',
      note:
        '如何控制声音？ 在 HTML 中，<audio> 标签就像一个隐形的 CD 机：\nsrc：CD 的位置（音频文件的路径）。\n.play()：魔法指令，让 CD 机开始转动。\n通过 onclick 事件，你可以把“点击按钮”和“播放声音”这两个动作像连线题一样连在一起。',
      onEnter: () => {
        rt.setStage('l2-settle');
        rt.playSfx(level1Assets.sfx.levelThanks);
      },
    },
  ];

  return steps;
}

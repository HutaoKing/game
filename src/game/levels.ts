import { LevelConfig } from './types';

export const levels: LevelConfig[] = [
  {
    id: 'level1_rain',
    title: '下雨了',
    story:
      '村口有一棵活了千年的许愿树，它见证了无数人的愿望，但现在它却枯萎了。\n村里的长辈说，这棵树是靠“雨声”滋养的，但这里已经干旱了太久。\n你作为初出茅庐的“代码魔法师”，需要用最基础的咒语，为许愿树唤来第一声春雨。',
    task: '创建一个网页，并在中心放置一个魔法按钮。\n当你点击它时，网页上要出现“下雨了”这行字。',
    promptMain: '主方案提示：\n不需要理解复杂的标签语法，直接描述你想要的网页样子。',
    promptFallback:
      '兜底方案（Help Prompt，可复制）：\n“帮我写一个网页，中间有一个蓝色按钮，写着‘降雨’。”',
    sidebarExplain:
      '什么是 HTML 标签？\n网页就像一块积木，不同的标签代表不同的零件：\n\n<button>：这是“按钮”零件，你可以给它涂颜色（CSS），也可以给它下指令（JS）。\nHello World：这是程序员界的传统，代表你第一次与机器对话。',
    assets: {
      background: '/assets/level1/bg.png',
      npc: '/assets/level1/tree.png',
    },
    completion: {
      type: 'IFRAME_EVENT',
      eventName: 'RAIN_SHOWN',
    },
    reward: {
      message:
        '恭喜你！你完成了人生中第一个网页交互，\n掌握了 HTML 基础标签 (<button>)，\n虽然这只是简单的“Hello World”，\n但你已经成功与机器建立了连接！',
      unlockTownCount: 1,
    },
  },
];

export const levelById = Object.fromEntries(levels.map((level) => [level.id, level]));

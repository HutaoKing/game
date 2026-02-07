import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CodeRunner from '../../components/CodeRunner';
import Modal from '../../components/Modal';
import StoryPlayer from '../../game/story/StoryPlayer';
import { createLevel1Steps } from '../../game/levels/level1_script';
import { level1Assets } from '../../game/levels/level1_assets';
import { StoryRuntime, StoryStep } from '../../game/story/storyTypes';
import { completeLevel } from '../../game/engine';
import { generateHtml } from '../../game/generator';
import { playBgm, playSfx, stopBgm } from '../../components/AudioBus';
import Typewriter from '../../components/Typewriter';
import '../LevelScreen.css';

const Level1Rain = () => {
  const navigate = useNavigate();

  const [background, setBackground] = useState(level1Assets.bg.dead);
  const [overlayRain, setOverlayRain] = useState(false);
  const [stage, setStage] = useState('story1');
  const [task, setTask] = useState('');
  const [help, setHelp] = useState('');
  const [rightTips, setRightTips] = useState<string[]>([]);
  const [itemHint, setItemHint] = useState<string | undefined>();

  const [steps, setSteps] = useState<StoryStep[]>([]);
  const [stepIndex, setStepIndex] = useState(0);

  const [prompt, setPrompt] = useState(
    '帮我在网页上增加一个按钮，右下角增加一个方形的灰色按钮，写着“降雨”。'
  );
  const [code, setCode] = useState('');
  const [codeLoading, setCodeLoading] = useState(false);
  const [typeText, setTypeText] = useState('');
  const [showKnowledge, setShowKnowledge] = useState(false);
  const [knowledgePinned, setKnowledgePinned] = useState(false);
  const [rainButtonReady, setRainButtonReady] = useState(false);

  const [l2RainBtnFlash, setL2RainBtnFlash] = useState(false);
  const [rainSuccessTimer, setRainSuccessTimer] = useState<number | null>(null);

  const rt = useMemo<StoryRuntime>(
    () => ({
      setBackground,
      setOverlayRain,
      setStage,
      setTask,
      setHelp,
      setRightTips,
      setItemHint,
      playSfx: (src?: string) => playSfx(src),
      playBgm: (src?: string, loop?: boolean) => playBgm(src, loop),
      stopBgm: () => stopBgm(),
    }),
    []
  );

  useEffect(() => {
    const data = createLevel1Steps(rt);
    setSteps(data);
    setStepIndex(0);
  }, [rt]);

  const currentStep = steps[stepIndex];

  useEffect(() => {
    if (!currentStep) return;
    currentStep.onEnter?.(rt);
    if (currentStep.sound?.sfx) playSfx(currentStep.sound.sfx);
    if (currentStep.sound?.bgm) {
      const { src, loop, action } = currentStep.sound.bgm;
      if (action === 'play') playBgm(src, loop);
      if (action === 'stop') stopBgm();
    }
    if (currentStep.background) setBackground(currentStep.background);
    if (typeof currentStep.overlayRain === 'boolean') setOverlayRain(currentStep.overlayRain);

    if (currentStep.waitMs && currentStep.autoNext) {
      const t = window.setTimeout(() => handleNext(), currentStep.waitMs);
      return () => window.clearTimeout(t);
    }
    return;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentStep]);

  const handleNext = useCallback(() => {
    setStepIndex((i) => Math.min(i + 1, steps.length - 1));
  }, [steps.length]);

  const handleGenerate = () => {
    setCodeLoading(true);
    setTypeText('正在重组逻辑... / Loading...');
    setRainButtonReady(false);
    playSfx(level1Assets.sfx.dataflow);
    const html = generateHtml('level1_rain', prompt);
    setTimeout(() => {
      setTypeText(html);
      setCode(html);
      setCodeLoading(false);
      setRainButtonReady(true);
    }, 260);
  };

  const jumpToStep = (idJump: string) => {
    const idx = steps.findIndex((s) => s.id === idJump);
    if (idx >= 0) setStepIndex(idx);
  };

  const handleEvent = (name: string) => {
    if (name === 'RAIN_SHOWN') {
      setOverlayRain(true);
      setBackground(level1Assets.bg.treeLit);
      jumpToStep('s2-D-success');
      completeLevel('level1_rain');
      playSfx(level1Assets.sfx.levelClear);
      if (rainSuccessTimer) window.clearTimeout(rainSuccessTimer);
      const tid = window.setTimeout(() => {
        setShowKnowledge(true);
      }, 3000);
      setRainSuccessTimer(tid);
    }
  };

  const backToInput = () => {
    jumpToStep('s2-C');
  };

  const goNextChapter = () => {
    stopBgm();
    jumpToStep('s3-A');
  };

  const showInput = stage === 's2-mission' || stage === 's2-input' || stage.startsWith('l2');
  const showCode = showInput;

  useEffect(() => {
    if (stage.startsWith('l2')) {
      setL2RainBtnFlash(true);
      const t = window.setTimeout(() => setL2RainBtnFlash(false), 1200);
      return () => window.clearTimeout(t);
    }
    return;
  }, [stage]);

  const layoutClass = showCode ? 'level-screen has-console' : 'level-screen no-console';

  return (
    <div className={layoutClass}>
      <div className="level-left">
        <div className="level-bg" style={{ backgroundImage: `url(${background})` }} />
        <div className="level-overlay" />
        {overlayRain && <div className="rain-overlay" />}

        <div className="scene-hud">
          <div className="hud-row">
            <span className="hud-chip">Level 1 · {stage}</span>
            {task && <span className="hud-task">{task}</span>}
          </div>
          {rightTips.length > 0 && (
            <div className="hud-tips">
              {rightTips.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          )}
        </div>

        {stage.startsWith('l2') && (
          <button
            className="fixed-rain-btn"
            style={{ transform: l2RainBtnFlash ? 'scale(1.05)' : 'scale(1)' }}
            onClick={() => playSfx(level1Assets.amb.rain)}
          >
            灯下的“降雨”
          </button>
        )}

        <StoryPlayer steps={steps} index={stepIndex} onNext={handleNext} />
      </div>

      {showCode && (
        <div className="level-right">
          <div className="console-panel">
            <div className="console-header">
              <div>
                <div className="console-title">Logos / 咒语终端</div>
                <div className="console-sub">用语言驱动世界的逻辑，右侧为回应</div>
              </div>
              {help && (
                <button
                  className="ghost-chip"
                  onClick={() => {
                    navigator.clipboard.writeText(help).catch(() => {});
                    playSfx(level1Assets.sfx.click);
                  }}
                >
                  复制 HELP
                </button>
              )}
            </div>

            <div className="console-grid">
              <div className="console-card primary">
                <div className="console-card-title">Prompt · 咒语输入</div>
                <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} />
                <div className="input-actions">
                  <button className="btn-primary" onClick={handleGenerate}>
                    生成代码
                  </button>
                </div>
              </div>

              <div className="console-card">
                <div className="console-card-title">反馈 · Logos 输出</div>
                {codeLoading || typeText ? <Typewriter text={typeText} speed={10} /> : null}
                {code && (
                  <div style={{ marginTop: 10 }}>
                    <CodeRunner code={code} onEvent={handleEvent} />
                  </div>
                )}
                {rainButtonReady && (
                  <div style={{ marginTop: 12, display: 'flex', justifyContent: 'flex-start' }}>
                    <button className="btn-primary" onClick={() => handleEvent('RAIN_SHOWN')}>
                      点击降雨
                    </button>
                  </div>
                )}
                {stage === 's2-fail' && (
                  <div className="fail-box">
                    <div>未检测到降雨事件，请回到输入再试一次。</div>
                    <button className="btn-primary" style={{ marginTop: 8 }} onClick={backToInput}>
                      回到输入
                    </button>
                  </div>
                )}
              </div>

              {(task || help || itemHint) && (
                <div className="console-card subtle">
                  <div className="console-card-title">任务 / 提示 / 道具</div>
                  {task && <div className="task-line">{task}</div>}
                  {help && <div className="help-text">{help}</div>}
                  {itemHint && (
                    <div className="item-hint">
                      <img src={itemHint} alt="item" style={{ width: 32, height: 32 }} />
                      <span>留声机</span>
                    </div>
                  )}
                </div>
              )}

              {knowledgePinned && (
                <div className="console-card subtle">
                  <div className="console-card-title">代码讲解 · 可随时复习</div>
                  <ul style={{ paddingLeft: 18, margin: 0, lineHeight: 1.6 }}>
                    <li>&lt;button&gt;：这是“按钮”零件。</li>
                    <li>Hello World：这是程序员界的传统，代表你第一次与机器对话。</li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <Modal
        open={showKnowledge}
        onClose={() => {
          setShowKnowledge(false);
          setKnowledgePinned(true);
          goNextChapter();
        }}
      >
        <h3 style={{ marginTop: 0 }}>看哪！虽然只是个简陋的按钮，但意图具象化了！看，第一滴雨落下了。</h3>
        <div className="console-card subtle" style={{ marginTop: 12 }}>
          <div className="console-card-title">代码讲解 · 可随时复习</div>
          <ul style={{ paddingLeft: 18, margin: 0, lineHeight: 1.6 }}>
            <li>&lt;button&gt;：这是“按钮”零件。</li>
            <li>Hello World：这是程序员界的传统，代表你第一次与机器对话。</li>
          </ul>
          <div style={{ marginTop: 8, fontSize: 13, color: '#cbd5e1' }}>点击空白处关闭后，讲解会收纳到右侧栏，自动进入剧情三。</div>
        </div>
      </Modal>
    </div>
  );
};

export default Level1Rain;

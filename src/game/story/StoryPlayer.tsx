import { useEffect } from 'react';
import { StoryStep } from './storyTypes';

type Props = {
  steps: StoryStep[];
  index: number;
  onNext: () => void;
};

const StoryPlayer = ({ steps, index, onNext }: Props) => {
  const step = steps[index];

  useEffect(() => {
    if (!step) return;
    if (step.waitMs && step.autoNext) {
      const t = window.setTimeout(() => onNext(), step.waitMs);
      return () => window.clearTimeout(t);
    }
    return;
  }, [step, onNext]);

  if (!step) return null;

  return (
    <div className="story-player">
      <div className="dialog">
        {step.portrait?.src && (
          <div className="dialog-portrait">
            <img src={step.portrait.src} alt={step.portrait.name} />
          </div>
        )}
        <div className="dialog-body">
          <div className="dialog-meta">
            <span className="paper-tag">{step.portrait?.name ?? '...'}</span>
            {step.portrait?.expression && <span className="mood">{step.portrait.expression}</span>}
          </div>
          <div className="dialog-text">{step.text || '...'}</div>
          {step.note && <div className="dialog-note">{step.note}</div>}
          {!step.autoNext && (
            <button className="btn-continue" onClick={onNext}>
              继续
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default StoryPlayer;

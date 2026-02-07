import { useEffect, useMemo, useState } from 'react';

type Props = {
  code: string;
  onEvent: (name: string) => void;
};

const PREVIEW_HEIGHT = 420;

const CodeRunner = ({ code, onEvent }: Props) => {
  const [doc, setDoc] = useState(code);
  const [frameKey, setFrameKey] = useState(0);

  const srcDoc = useMemo(() => doc, [doc]);

  useEffect(() => {
    const handler = (event: MessageEvent) => {
      const data = event.data;
      if (data && typeof data === 'object' && data.type === 'LEVEL_EVENT' && data.name) {
        onEvent(String(data.name));
      }
    };
    window.addEventListener('message', handler);
    return () => window.removeEventListener('message', handler);
  }, [onEvent]);

  const handleRun = () => {
    setDoc(code);
    setFrameKey((v) => v + 1);
  };

  return (
    <div style={{ border: '1px solid #e5e7eb', borderRadius: 8, overflow: 'hidden' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '8px 12px',
          background: '#f8fafc',
          borderBottom: '1px solid #e5e7eb',
        }}
      >
        <span style={{ fontSize: 14, color: '#475569' }}>预览</span>
        <button
          onClick={handleRun}
          style={{
            padding: '6px 12px',
            borderRadius: 6,
            border: '1px solid #cbd5e1',
            background: '#2563eb',
            color: '#fff',
            cursor: 'pointer',
          }}
        >
          运行
        </button>
      </div>
      <iframe
        key={frameKey}
        title="code-preview"
        sandbox="allow-scripts"
        srcDoc={srcDoc}
        style={{ width: '100%', height: PREVIEW_HEIGHT, border: 'none' }}
      />
    </div>
  );
};

export default CodeRunner;

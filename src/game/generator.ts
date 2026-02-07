import { levelById } from './levels';

export function generateHtml(levelId: string, userPrompt: string): string {
  if (levelId === 'level1_rain') {
    return `<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>下雨了</title>
    <style>
      * { box-sizing: border-box; }
      body {
        margin: 0;
        height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        background: radial-gradient(circle at 20% 20%, #eef2ff, #d7deed 45%, #cbd5e1 100%);
        font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
      }
      .container {
        position: relative;
        width: 100%;
        height: 100%;
      }
      .message {
        position: absolute;
        top: 32px;
        left: 50%;
        transform: translateX(-50%);
        font-size: 28px;
        letter-spacing: 2px;
        color: #0f172a;
        opacity: 0;
        transition: opacity 0.9s ease;
      }
      .message.show {
        opacity: 1;
      }
      .button-wrap {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      button {
        padding: 14px 26px;
        font-size: 18px;
        border-radius: 12px;
        border: none;
        background: linear-gradient(135deg, #2563eb, #38bdf8);
        color: white;
        cursor: pointer;
        box-shadow: 0 10px 30px rgba(37, 99, 235, 0.35);
        transition: transform 0.15s ease, box-shadow 0.2s ease, filter 0.2s ease;
      }
      button:hover {
        transform: translateY(-2px);
        box-shadow: 0 14px 34px rgba(37, 99, 235, 0.42);
        filter: brightness(1.03);
      }
      button:active {
        transform: translateY(0);
        box-shadow: 0 10px 24px rgba(37, 99, 235, 0.3);
      }
    </style>
  </head>
  <body>
    <div class="container">
      <div id="rain-message" class="message">下雨了</div>
      <div class="button-wrap">
        <button id="rain-btn">降雨</button>
      </div>
    </div>
    <script>
      const btn = document.getElementById('rain-btn');
      const msg = document.getElementById('rain-message');
      btn?.addEventListener('click', () => {
        msg?.classList.add('show');
        if (window?.parent) {
          window.parent.postMessage({ type: 'LEVEL_EVENT', name: 'RAIN_SHOWN' }, '*');
        }
      });
    </script>
  </body>
</html>`;
  }

  const level = levelById[levelId];
  const title = level ? level.title : '未定义的关卡';
  const safePrompt = userPrompt || '敬请期待';

  return `<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title}</title>
  </head>
  <body>
    <main style="font-family: 'Segoe UI', system-ui, sans-serif; padding: 24px;">
      <h1 style="margin: 0 0 12px;">${title}</h1>
      <p style="color: #475569;">暂未实现此关卡。</p>
      <pre style="margin-top: 16px; padding: 12px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; white-space: pre-wrap;">${safePrompt}</pre>
    </main>
  </body>
</html>`;
}

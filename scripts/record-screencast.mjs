// 通过 Chrome DevTools Protocol 抓取页面连续帧（无鼠标、无浏览器边框）
// 用法：node scripts/record-screencast.mjs <url> <毫秒> <输出目录> [端口]
import fs from 'node:fs';
import path from 'node:path';

const url = process.argv[2];
const durationMs = Number(process.argv[3] || 35000);
const outDir = path.resolve(process.argv[4] || 'screencast-out');
const port = Number(process.argv[5] || 9223);

fs.mkdirSync(outDir, { recursive: true });
for (const f of fs.readdirSync(outDir)) {
  if (f.endsWith('.jpg') || f.endsWith('.json')) fs.unlinkSync(path.join(outDir, f));
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getTarget() {
  for (let i = 0; i < 20; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      const list = await res.json();
      const page = list.find((t) => t.type === 'page');
      if (page && page.webSocketDebuggerUrl) return page;
    } catch {}
    await sleep(300);
  }
  // 没有现成页面时主动新建一个
  try {
    await fetch(`http://127.0.0.1:${port}/json/new?${encodeURIComponent(url)}`, { method: 'PUT' });
  } catch {}
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      const list = await res.json();
      const page = list.find((t) => t.type === 'page');
      if (page && page.webSocketDebuggerUrl) return page;
    } catch {}
    await sleep(500);
  }
  throw new Error('CDP target not found');
}

const target = await getTarget();
const ws = new WebSocket(target.webSocketDebuggerUrl);
let id = 0;
const pending = new Map();
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const mid = ++id;
    pending.set(mid, { resolve, reject });
    ws.send(JSON.stringify({ id: mid, method, params }));
  });

const frames = [];
let startedAt = null;

ws.addEventListener('open', async () => {
  ws.send(JSON.stringify({ id: ++id, method: 'Page.enable' }));
  await send('Emulation.setDeviceMetricsOverride', {
    width: Number(process.env.REC_W || 540),
    height: Number(process.env.REC_H || 960),
    deviceScaleFactor: 1,
    mobile: false
  });
  await send('Page.startScreencast', {
    format: 'jpeg',
    quality: 92,
    maxWidth: 1080,
    maxHeight: 1920,
    everyNthFrame: 1
  });
  setTimeout(async () => {
    try {
      await send('Page.stopScreencast');
    } catch {}
    finish();
  }, durationMs);
});

ws.addEventListener('message', (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result);
    return;
  }
  if (msg.method === 'Page.screencastFrame') {
    const { data, metadata, sessionId } = msg.params;
    if (startedAt === null) startedAt = metadata.timestamp;
    const idx = frames.length;
    const file = `f${String(idx).padStart(5, '0')}.jpg`;
    fs.writeFileSync(path.join(outDir, file), Buffer.from(data, 'base64'));
    frames.push({ file, t: metadata.timestamp - startedAt });
    ws.send(JSON.stringify({ id: ++id, method: 'Page.screencastFrameAck', params: { sessionId } }));
  }
});

function finish() {
  const meta = {
    count: frames.length,
    startTs: startedAt,
    endTs: frames.length ? frames[frames.length - 1].t : 0,
    frames
  };
  fs.writeFileSync(path.join(outDir, 'frames.json'), JSON.stringify(meta));
  console.log(`frames=${frames.length} span=${meta.endTs.toFixed(2)}s`);
  ws.close();
  process.exit(0);
}

ws.addEventListener('error', (e) => {
  console.error('ws error', e.message || e);
  process.exit(1);
});


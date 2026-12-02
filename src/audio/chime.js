// 光环同步钟声：用 Web Audio 合成一声极轻的编钟（青铜钟的非谐分音结构）
// 只在背景音乐开启时发声，音量随主音量比例缩放，不采样、不加载外部音频
import { getAudioState } from './bus.js';

let ctx = null;
let master = null;
let lastAt = 0;

const PARTIALS = [
  // [频率比, 相对振幅, 衰减秒]  参考青铜钟：基音、二倍频近旁、非谐分音
  [1, 0.5, 2.4],
  [2.03, 0.26, 1.9],
  [2.72, 0.13, 1.3],
  [4.12, 0.06, 0.85]
];

function ensureCtx() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 1;
  master.connect(ctx.destination);
  return ctx;
}

// 首次任意点击即可解除浏览器对 AudioContext 的手势限制
if (typeof window !== 'undefined') {
  const unlock = () => {
    const c = ensureCtx();
    if (c && c.state === 'suspended') c.resume().catch(() => {});
  };
  window.addEventListener('pointerdown', unlock, { once: true, passive: true });
}

/**
 * 敲一声钟
 * @param {object} opt
 * @param {number} opt.semitone 相对基音的半音偏移，用来让不同文明的钟声有区分
 * @param {number} opt.scale 额外强度倍数（0–1）
 */
export function playChime({ semitone = 0, scale = 1 } = {}) {
  const { on, volume } = getAudioState();
  if (!on) return false;

  const now = performance.now();
  if (now - lastAt < 320) return false; // 拖时间轴时防止连环炸响
  lastAt = now;

  const c = ensureCtx();
  if (!c) return false;
  if (c.state === 'suspended') c.resume().catch(() => {});

  const base = 196 * Math.pow(2, semitone / 12); // 基音约 G3，偏低沉
  const t0 = c.currentTime + 0.02;

  const out = c.createGain();
  out.gain.value = Math.max(0, Math.min(1, volume)) * 0.3 * scale;
  out.connect(master);

  PARTIALS.forEach(([ratio, amp, decay]) => {
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = 'sine';
    osc.frequency.value = base * ratio;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(amp, t0 + 0.015); // 敲击瞬间
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + decay);
    osc.connect(g).connect(out);
    osc.start(t0);
    osc.stop(t0 + decay + 0.05);
  });

  return true;
}

// 每个文明固定一个音高偏移，同一文明每次响同一个音
export function semitoneForId(id = '') {
  const scale = [-4, -2, 0, 2, 3, 5, 7];
  let hash = 0;
  for (let i = 0; i < id.length; i += 1) hash = (hash * 31 + id.charCodeAt(i)) % 9973;
  return scale[hash % scale.length];
}

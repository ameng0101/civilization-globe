// 极简音频状态总线：背景音乐组件写入，光环钟声读取
const state = { on: false, volume: 0.42 };
const subs = new Set();

export function setAudioState(patch) {
  Object.assign(state, patch);
  subs.forEach((fn) => fn({ ...state }));
}

export function getAudioState() {
  return { ...state };
}

export function onAudioState(fn) {
  subs.add(fn);
  return () => subs.delete(fn);
}

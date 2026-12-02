import { useCallback, useEffect, useRef, useState } from 'react';
import { setAudioState } from '../audio/bus.js';

const TRACK = `${import.meta.env.BASE_URL}audio/civ-theme.mp3`;
const DEFAULT_VOLUME = 0.42; // 约 40–60 dB 听感区间
const FADE_MS = 2600;

export default function BackgroundMusic() {
  const audioRef = useRef(null);
  const rafRef = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [volume, setVolume] = useState(() => {
    const v = Number(window.localStorage.getItem('civ-volume'));
    return Number.isFinite(v) && v > 0 && v <= 1 ? v : DEFAULT_VOLUME;
  });

  useEffect(() => {
    setAudioState({ on: playing, volume });
  }, [playing, volume]);

  // 调试用：?music=on 尝试自动开启（浏览器仍可能拦截，拦截则保持暂停）
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('music') !== 'on') return;
    const el = audioRef.current;
    if (!el) return;
    el.volume = volume;
    el.play().then(() => { setPlaying(true); setBlocked(false); }).catch(() => { setPlaying(false); setBlocked(true); });
  }, []);

  useEffect(() => {
    window.localStorage.setItem('civ-volume', String(volume));
    if (audioRef.current && !playing) audioRef.current.volume = volume;
  }, [volume, playing]);

  const fadeTo = useCallback((target, done) => {
    const el = audioRef.current;
    if (!el) return;
    cancelAnimationFrame(rafRef.current);
    const from = el.volume;
    const start = performance.now();
    const step = (ts) => {
      const k = Math.min(1, (ts - start) / FADE_MS);
      el.volume = Math.max(0, Math.min(1, from + (target - from) * k));
      if (k < 1) rafRef.current = requestAnimationFrame(step);
      else if (done) done();
    };
    rafRef.current = requestAnimationFrame(step);
  }, []);

  const toggle = async () => {
    const el = audioRef.current;
    if (!el) return;
    if (playing) {
      fadeTo(0, () => {
        el.pause();
        el.volume = volume;
      });
      setPlaying(false);
      return;
    }
    el.volume = 0;
    try {
      await el.play();
      setPlaying(true);
      setBlocked(false);
      fadeTo(volume);
    } catch {
      setPlaying(false);
      setBlocked(true);
    }
  };

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  return (
    <div className={`audio-pill ${playing ? 'is-on' : ''}`} title="背景音乐：编钟 · 洞箫 · 雨声 · 弦乐">
      <button
        type="button"
        className={`audio-toggle${blocked && !playing ? ' pulse' : ''}`}
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? '暂停背景音乐' : '播放背景音乐'}
      >
        {playing ? (
          <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
            <rect x="6" y="4" width="4" height="16" rx="1" />
            <rect x="14" y="4" width="4" height="16" rx="1" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
            <path d="M7 4.5 19 12 7 19.5Z" />
          </svg>
        )}
      </button>
      <span className="audio-name">编钟 · 洞箫 · 雨声 · 弦乐</span>
      <input
        type="range"
        className="audio-volume"
        min="0.05"
        max="0.85"
        step="0.01"
        value={volume}
        onChange={(e) => {
          const v = Number(e.target.value);
          setVolume(v);
          if (audioRef.current && playing) audioRef.current.volume = v;
        }}
        aria-label="音量"
      />
      <span className="audio-pct">{Math.round(volume * 100)}%</span>
      <audio ref={audioRef} src={TRACK} loop preload="none" />
    </div>
  );
}


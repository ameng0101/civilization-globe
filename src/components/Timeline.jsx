import { formatYear } from '../App.jsx';

const TICKS = [-3000, -2000, -1000, 1, 1000, 1840];

export default function Timeline({ year, min, max, playing, speed, onYear, onTogglePlay, onSpeed }) {
  const pct = (v) => ((v - min) / (max - min)) * 100;
  const zeroPct = pct(1);

  return (
    <footer className="timeline">
      <div className="tl-row">
        <button className={`play-btn ${playing ? 'playing' : ''}`} onClick={onTogglePlay} aria-label={playing ? '暂停' : '播放'}>
          {playing ? '❚❚' : '▶'}
        </button>

        <div className="tl-year">
          <strong>{formatYear(year)}</strong>
          <span className="tl-era">{year < 0 ? '公元前' : '公元后'}</span>
        </div>

        <div className="tl-track">
          <div className="tl-axis">
            {TICKS.map((t) => (
              <span key={t} className="tl-tick" style={{ left: `${pct(t)}%` }}>
                {t < 0 ? `前${Math.abs(t)}` : t}
              </span>
            ))}
            <span className="tl-zero" style={{ left: `${zeroPct}%` }} />
          </div>
          <input
            className="tl-slider"
            type="range"
            min={min}
            max={max}
            step={1}
            value={year}
            onChange={(e) => onYear(Number(e.target.value))}
            aria-label="年份时间轴"
          />
        </div>

        <div className="tl-speed">
          {[1, 2, 4].map((s) => (
            <button
              key={s}
              className={`speed-btn ${speed === s ? 'active' : ''}`}
              onClick={() => onSpeed(s)}
            >
              {s}×
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}


import { useEffect, useMemo, useRef, useState } from 'react';
import GlobeView from './components/Globe.jsx';
import Timeline from './components/Timeline.jsx';
import CivilizationPanel from './components/CivilizationPanel.jsx';
import CivilizationGroups from './components/CivilizationGroups.jsx';
import BackgroundMusic from './components/BackgroundMusic.jsx';
import { playChime, semitoneForId } from './audio/chime.js';
import { formatYear } from './format.js';

export const MIN_YEAR = -3500;
export const MAX_YEAR = 1840;

export { formatYear };

const GROUPS = [
  { key: '中国', label: '中国' },
  { key: '亚洲', label: '亚洲（中国以外）' },
  { key: '欧洲', label: '欧洲' },
  { key: '非洲', label: '非洲' },
  { key: '美洲', label: '美洲' }
];

function statusOf(civ, year) {
  if (year < civ.startYear || year > civ.endYear) return 'absent';
  if (civ.peakYears && year >= civ.peakYears[0] && year <= civ.peakYears[1]) return 'peak';
  if (civ.peakYears && year > civ.peakYears[1]) return 'decline';
  return 'rise';
}

function hexToRgba(hex, alpha) {
  const h = hex.replace('#', '');
  const bigint = parseInt(h, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

const VISUALS = {
  rise: { alt: 0.008, radius: 1.3, alpha: 0.95 },
  peak: { alt: 0.012, radius: 2.0, alpha: 1 },
  decline: { alt: 0.006, radius: 1.0, alpha: 0.68 }
};

// 同址文明去重叠：不同朝代常共用同一都城坐标（如拜占庭与奥斯曼同用君士坦丁堡），
// 同屏出现时会叠成一个点。此处只在渲染层把同坐标的同时在场条目沿小圆周错开约 0.38°，
// 数据文件中的经纬度保持史学原值不动。
const DECOLLIDE_DEG = 0.38;

function decollide(list) {
  const buckets = new Map();
  list.forEach((p) => {
    const key = `${p.lat.toFixed(2)},${p.lng.toFixed(2)}`;
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(p);
  });
  buckets.forEach((arr) => {
    if (arr.length < 2) return;
    const lngScale = 1 / Math.max(0.25, Math.cos((arr[0].lat * Math.PI) / 180));
    arr.forEach((p, i) => {
      const ang = (2 * Math.PI * i) / arr.length - Math.PI / 2;
      p.lat = Number((p.lat + Math.sin(ang) * DECOLLIDE_DEG).toFixed(3));
      p.lng = Number((p.lng + Math.cos(ang) * DECOLLIDE_DEG * lngScale).toFixed(3));
    });
  });
  return list;
}

export default function App() {
  const initialYear = (() => {
    const q = Number(new URLSearchParams(window.location.search).get('year'));
    return Number.isFinite(q) && q >= MIN_YEAR && q <= MAX_YEAR ? Math.round(q) : -3100;
  })();
  const [civs, setCivs] = useState([]);
  const [loadError, setLoadError] = useState(null);
  const [year, setYear] = useState(initialYear);
  const [playing, setPlaying] = useState(
    () => new URLSearchParams(window.location.search).get('play') === '1'
  );
  const [speed, setSpeed] = useState(() => {
    const s = Number(new URLSearchParams(window.location.search).get('speed'));
    return [1, 2, 4].includes(s) ? s : 1;
  });
  const [selectedId, setSelectedId] = useState(
    new URLSearchParams(window.location.search).get('select') || null
  );
  const [flashId, setFlashId] = useState(null);
  const [focus, setFocus] = useState(null);
  const rafRef = useRef(0);
  const lastTsRef = useRef(0);

  useEffect(() => {
    const url = `${import.meta.env.BASE_URL}data/civilizations.json`;
    fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((d) =>
        setCivs(
          Array.isArray(d)
            ? [...d].sort((a, b) => a.startYear - b.startYear || a.endYear - b.endYear)
            : []
        )
      )
      .catch((e) => setLoadError(e.message));
  }, []);

  useEffect(() => {
    if (!playing) {
      cancelAnimationFrame(rafRef.current);
      lastTsRef.current = 0;
      return;
    }
    const yearsPerSecond = 22;
    const loop = (ts) => {
      if (!lastTsRef.current) lastTsRef.current = ts;
      const dt = (ts - lastTsRef.current) / 1000;
      lastTsRef.current = ts;
      setYear((y) => {
        const next = y + dt * yearsPerSecond * speed;
        if (next >= MAX_YEAR) {
          setPlaying(false);
          return MAX_YEAR;
        }
        return Math.round(next);
      });
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [playing, speed]);

  const points = useMemo(
    () =>
      decollide(
        civs
          .map((c) => {
            const status = statusOf(c, year);
            if (status === 'absent') return null;
            const v = VISUALS[status];
            const legendary = c.certainty === '传说估算';
            const flashing = c.id === flashId;
            return {
              ...c,
              rawColor: c.color,
              status,
              alt: v.alt * (legendary ? 0.85 : 1) * (flashing ? 1.25 : 1),
              radius: v.radius * (legendary ? 0.95 : 1) * (flashing ? 1.55 : 1),
              color: hexToRgba(c.color, legendary ? v.alpha * 0.62 : v.alpha),
              label: `<div class="globe-tip"><b>${c.name}</b><br/>${c.certainty}</div>`
            };
          })
          .filter(Boolean)
      ),
    [civs, year, flashId]
  );

  const rings = useMemo(
    () =>
      points.map((p) => ({
        lat: p.lat,
        lng: p.lng,
        color: hexToRgba(p.rawColor, p.status === 'peak' ? 0.5 : 0.28),
        maxR: p.status === 'peak' ? 3.0 : 2.1
      })),
    [points]
  );

  // 光环同步钟声：某文明首次进入鼎盛期时，敲一声与它固定音高对应的编钟，标记同时亮一下
  const prevStatus = useRef(new Map());
  const chimeCount = useRef(0);
  const flashTimer = useRef(0);

  useEffect(() => {
    if (!civs.length) return;
    const debug = new URLSearchParams(window.location.search).has('chime');
    let fired = 0;
    civs.forEach((c) => {
      const status = statusOf(c, year);
      const prev = prevStatus.current.get(c.id);
      if (status === 'peak' && prev && prev !== 'peak' && fired < 3) {
        if (playChime({ semitone: semitoneForId(c.id) })) {
          fired += 1;
          chimeCount.current += 1;
          if (debug) document.body.dataset.chimes = String(chimeCount.current);
          setFlashId(c.id);
          clearTimeout(flashTimer.current);
          flashTimer.current = setTimeout(() => setFlashId(null), 1600);
        }
      }
      prevStatus.current.set(c.id, status);
    });
  }, [civs, year]);

  useEffect(() => () => clearTimeout(flashTimer.current), []);

  // 分组排序：每组内当年存在的排前面（按起始年），其余按离当年远近排
  const groups = useMemo(() => {
    const present = [];
    const others = [];
    civs.forEach((c) => {
      const item = { civ: c, status: statusOf(c, year) };
      (item.status === 'absent' ? others : present).push(item);
    });
    const byStart = (a, b) => a.civ.startYear - b.civ.startYear;
    return GROUPS.map((g) => {
      const inGroup = (it) => it.civ.continent === g.key;
      const p = present.filter(inGroup).sort(byStart);
      const o = others
        .filter(inGroup)
        .sort(
          (a, b) =>
            Math.abs(a.civ.startYear - year) - Math.abs(b.civ.startYear - year) || byStart(a, b)
        );
      return { ...g, items: [...p, ...o] };
    }).filter((g) => g.items.length);
  }, [civs, year]);

  const [open, setOpen] = useState(true);

  const selected = civs.find((c) => c.id === selectedId) || null;

  const handleSelect = (d) => {
    if (!d || !d.id) return;
    setSelectedId(d.id);
    setFocus({ lat: d.lat, lng: d.lng, id: d.id, ts: Date.now() });
  };

  return (
    <div className="app">
      <GlobeView points={points} rings={rings} onSelect={handleSelect} focus={focus} />

      <header className="hud-top">
        <div className="brand">
          <span className="brand-en">CIVILIZATION TIMELINE GLOBE</span>
          <h1>文明时间轴地球</h1>
          <p className="brand-sub">拖动时间轴，看各文明在地球上的此起彼伏</p>
        </div>
        <div className="legend">
          <div className="legend-row"><i className="dot solid" />考古测年 / 信史纪年</div>
          <div className="legend-row"><i className="dot hollow" />传说估算（半透明标记）</div>
          <div className="legend-row"><i className="dot peak" />鼎盛期（标记更大更亮）</div>
          <div className="legend-row"><i className="dot ring" />扩散光环＝该年份存在</div>
        </div>
      </header>

      <CivilizationGroups
        groups={groups}
        year={year}
        selectedId={selectedId}
        open={open}
        onToggle={() => setOpen((v) => !v)}
        onPick={(c) => {
          setSelectedId(c.id);
          setFocus({ lat: c.lat, lng: c.lng, id: c.id, ts: Date.now() });
        }}
      />
      {loadError && <div className="load-error">数据加载失败：{loadError}</div>}

      {selected && <CivilizationPanel civ={selected} year={year} onClose={() => setSelectedId(null)} />}

      <Timeline
        year={year}
        min={MIN_YEAR}
        max={MAX_YEAR}
        playing={playing}
        speed={speed}
        onYear={setYear}
        onTogglePlay={() => {
          if (year >= MAX_YEAR) setYear(MIN_YEAR);
          setPlaying((p) => !p);
        }}
        onSpeed={setSpeed}
      />

      <BackgroundMusic />

      <div className="disclaimer">
        时间范围多为学术估算或传说推算，各条目附 certainty 与来源，请勿视为精确历史定论。
      </div>
    </div>
  );
}


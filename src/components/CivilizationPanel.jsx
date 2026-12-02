import { formatYear } from '../App.jsx';

export default function CivilizationPanel({ civ, year, onClose }) {
  const inRange = year >= civ.startYear && year <= civ.endYear;
  return (
    <section className="panel">
      <button className="panel-close" onClick={onClose} aria-label="关闭">
        ×
      </button>

      <h2 className="panel-name">{civ.name}</h2>
      <div className={`badge ${civ.certainty === '传说估算' ? 'badge-legend' : 'badge-history'}`}>
        {civ.certainty}
      </div>

      <dl className="panel-meta">
        <dt>时间范围</dt>
        <dd>
          {formatYear(civ.startYear)} — {formatYear(civ.endYear)}
        </dd>
        {civ.peakYears && (
          <>
            <dt>鼎盛期</dt>
            <dd>
              {formatYear(civ.peakYears[0])} — {formatYear(civ.peakYears[1])}
            </dd>
          </>
        )}
        <dt>地理位置</dt>
        <dd>{civ.region}</dd>
        <dt>坐标</dt>
        <dd>
          {civ.lat.toFixed(2)}°, {civ.lng.toFixed(2)}°
        </dd>
      </dl>

      <p className={`panel-state ${inRange ? 'in' : 'out'}`}>
        当前年份 {formatYear(year)}：{inRange ? '该文明已存在' : '该文明尚未出现或已终结'}
      </p>

      <p className="panel-desc">{civ.description}</p>

      <div className="panel-sources">
        <h3>来源</h3>
        <ul>
          {civ.sources.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <p className="panel-note">时间范围为学术估算或传说推算，存在争议。</p>
      </div>
    </section>
  );
}

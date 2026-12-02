import { formatYear } from '../format.js';

const STATUS_TEXT = {
  peak: '鼎盛',
  rise: '兴起',
  decline: '衰落',
  absent: '未出现'
};

export default function CivilizationGroups({ groups, selectedId, onPick, year, open, onToggle }) {
  return (
    <>
      <button className="civ-toggle" onClick={onToggle}>
        {open ? '收起分组' : `文明分组 · ${groups.reduce((n, g) => n + g.items.length, 0)} 项`}
      </button>

      <div className={`civ-groups ${open ? '' : 'hidden'}`}>
        {groups.map((g) => {
          const presentCount = g.items.filter((it) => it.status !== 'absent').length;
          return (
            <section className="civ-group" key={g.key}>
              <div className="civ-group-head">
                <span className="civ-group-name">{g.label}</span>
                <span className="civ-group-count">
                  {year === null ? '' : `${presentCount} 在场 / ${g.items.length}`}
                </span>
              </div>
              <div className="civ-group-list">
                {g.items.map((it) => (
                  <button
                    key={it.civ.id}
                    className={`civ-item ${it.status} ${selectedId === it.civ.id ? 'active' : ''}`}
                    onClick={() => onPick(it.civ)}
                    title={`${it.civ.name}｜${formatYear(it.civ.startYear)}—${formatYear(it.civ.endYear)}`}
                  >
                    <span className="civ-dot" style={{ background: it.civ.color }} />
                    <span className="civ-name">{it.civ.name}</span>
                    <span className="civ-status">{STATUS_TEXT[it.status]}</span>
                  </button>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}

import { useMemo, useState } from 'react';
import { categories, repo } from '../data/site';

export default function ModuleExplorer() {
  const [query, setQuery] = useState('');
  const [onlyComplete, setOnlyComplete] = useState(false);
  const rows = useMemo(
    () =>
      categories.filter((c) => {
        const hay = `${c.name} ${c.examples}`.toLowerCase();
        return hay.includes(query.toLowerCase()) && (!onlyComplete || c.integrated === c.modules);
      }),
    [query, onlyComplete],
  );
  return (
    <div className="explorer">
      <div className="explorer-controls">
        <input
          type="search"
          placeholder="Search modules — try “physics”, “crowd”, “FSR”…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search module categories"
        />
        <label className="check">
          <input type="checkbox" checked={onlyComplete} onChange={(e) => setOnlyComplete(e.target.checked)} />
          Fully integrated only
        </label>
      </div>
      <div className="category-grid">
        {rows.map((c) => (
          <article className="category-card" key={c.name}>
            <header>
              <h3>{c.name}</h3>
              <span className="badge">{c.integrated}/{c.modules} integrated</span>
            </header>
            <div className="meter" aria-hidden="true">
              <span style={{ width: `${(c.integrated / c.modules) * 100}%` }} />
            </div>
            <p>{c.examples}</p>
          </article>
        ))}
        {rows.length === 0 && <p className="empty">No category matches that search yet.</p>}
      </div>
      <p className="explorer-note">
        Full per-module licence, status, toggle tier and default state live in the{' '}
        <a href={`${repo}/blob/main/modules/tork_modules/src/lib.rs`}>module registry</a>.
      </p>
    </div>
  );
}

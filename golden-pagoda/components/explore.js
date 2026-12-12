'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import H from '@/lib/content';
import { I, categoryIcons } from './icons';
import PlaceCard from './place-card';
import DistrictSpot from './district-spot';
const ExploreContext = createContext(null);
export function ExploreProvider({ children }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [district, setDistrict] = useState('');
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setQuery(params.get('q') || '');
    setCategory(params.get('cat') || '');
  }, []);
  return (
    <ExploreContext.Provider
      value={{
        query,
        setQuery,
        category,
        setCategory,
        district,
        setDistrict,
      }}
    >
      {children}
    </ExploreContext.Provider>
  );
}
export function SearchPanel() {
  const { query, setQuery, category, setCategory, district, setDistrict } =
    useContext(ExploreContext);
  return (
    <div className="search-panel">
      <div className="search-input">
        {I.search}
        <input
          type="search"
          placeholder="Search places — e.g. lake, monastery, Pelling…"
          aria-label="Search places in Sikkim"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select
          aria-label="Filter by district"
          value={district}
          onChange={(e) => setDistrict(e.target.value)}
        >
          <option value="">All 6 districts</option>
          {H.districts.map((d) => (
            <option key={d.slug} value={d.slug}>
              {d.name}
            </option>
          ))}
        </select>
      </div>
      <div className="chips" role="group" aria-label="Filter by category">
        <button
          className={`chip${category === '' ? ' active' : ''}`}
          onClick={() => setCategory('')}
        >
          All <span className="n">{H.places.length}</span>
        </button>
        {H.categories.map((c) => (
          <button
            key={c}
            className={`chip${category === c ? ' active' : ''}`}
            onClick={() => setCategory(c)}
          >
            {categoryIcons[c]}
            {c} <span className="n">{H.places.filter((p) => p.cats.includes(c)).length}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
export function SearchResults() {
  const { query, setQuery, category, setCategory, district, setDistrict } =
    useContext(ExploreContext);
  const q = query.trim().toLowerCase();
  const results = H.places.filter(
    (p) =>
      (!category || p.cats.includes(category)) &&
      (!district || p.d === district) &&
      (!q ||
        `${p.name} ${p.desc} ${p.cats.join(' ')} ${H.districts.find((d) => d.slug === p.d).name}`
          .toLowerCase()
          .includes(q)),
  );
  return (
    <>
      <div className="result-meta">
        <span>
          Showing{' '}
          <b
            style={{
              color: 'var(--ink)',
            }}
          >
            {results.length}
          </b>{' '}
          of {H.places.length} places
          {category && (
            <>
              {' '}
              in{' '}
              <b
                style={{
                  color: 'var(--maroon)',
                }}
              >
                {category}
              </b>
            </>
          )}
          {district && ` · ${H.districts.find((d) => d.slug === district).name}`}
        </span>
        {(q || category || district) && (
          <button
            className="chip"
            onClick={() => {
              setQuery('');
              setCategory('');
              setDistrict('');
            }}
          >
            Clear filters ✕
          </button>
        )}
      </div>
      <div className="places">
        {results.length ? (
          results.map((p) => <PlaceCard key={p.name} p={p} q={query.trim()} />)
        ) : (
          <div className="empty">
            {I.search}
            <h3>No places found</h3>
            <p>Try a different keyword or clear the filters.</p>
          </div>
        )}
      </div>
    </>
  );
}
export function DistrictPlaces({ district }) {
  const [category, setCategory] = useState('');
  const places = H.places.filter((p) => p.d === district);
  const categories = [...new Set(places.flatMap((p) => p.cats))];
  const results = places.filter((p) => !category || p.cats.includes(category));
  const d = H.districts.find((d) => d.slug === district);
  return (
    <>
      <div
        className="chips"
        style={{
          margin: '0 0 36px',
        }}
      >
        <button className={`chip${!category ? ' active' : ''}`} onClick={() => setCategory('')}>
          All places <span className="n">{places.length}</span>
        </button>
        {categories.map((c) => (
          <button
            key={c}
            className={`chip${category === c ? ' active' : ''}`}
            onClick={() => setCategory(c)}
          >
            {categoryIcons[c]}
            {c}
          </button>
        ))}
      </div>
      <div>
        {results.map((p, i) => (
          <DistrictSpot key={p.name} p={p} d={d} i={i} total={results.length} />
        ))}
      </div>
    </>
  );
}

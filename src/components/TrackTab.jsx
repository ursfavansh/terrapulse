import React from 'react';
import { CATEGORIES } from '../utils/categories.js';

function SliderRow({ q, value, onChange }) {
  const id = `slider-${q.id}`;
  const hintId = `hint-${q.id}`;

  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4 }}>
        <label
          htmlFor={id}
          style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--mist)', cursor: 'pointer' }}
        >
          {q.label}
        </label>
        <span
          style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 13, color: 'var(--leaf)', minWidth: 60, textAlign: 'right' }}
          aria-live="polite"
          aria-atomic="true"
        >
          {value} {q.unit}
        </span>
      </div>

      <input
        id={id}
        type="range"
        min={q.min}
        max={q.max}
        step={q.step}
        value={value}
        onChange={e => onChange(q.id, Number(e.target.value))}
        aria-describedby={hintId}
        aria-valuetext={`${value} ${q.unit}`}
      />

      <p id={hintId} style={{ fontSize: 11, color: 'var(--sage)', marginTop: 3 }}>
        {q.hint}
      </p>
    </div>
  );
}

export function TrackTab({ values, setSlider }) {
  return (
    <div className="fade-in">
      {CATEGORIES.map(cat => (
        <section
          key={cat.id}
          aria-labelledby={`cat-heading-${cat.id}`}
          style={{
            background: 'var(--moss-mid)',
            border: '1px solid var(--moss)',
            borderRadius: 'var(--radius-md)',
            padding: '18px 20px',
            marginBottom: 14,
          }}
        >
          <h2
            id={`cat-heading-${cat.id}`}
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              fontSize: 15,
              color: cat.color,
              marginBottom: 16,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <span aria-hidden="true">{cat.icon}</span>
            {cat.label}
          </h2>

          {cat.questions.map(q => (
            <SliderRow key={q.id} q={q} value={values[q.id]} onChange={setSlider} />
          ))}
        </section>
      ))}
    </div>
  );
}

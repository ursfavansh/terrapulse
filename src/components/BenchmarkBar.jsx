import React from 'react';
import { BENCHMARKS, toPct, getGrade } from '../utils/carbon.js';

const MARKERS = [
  { key: 'paris', label: 'Paris goal', color: '#82C341' },
  { key: 'world', label: 'World avg',  color: '#E8B84B' },
  { key: 'eu',    label: 'EU avg',     color: '#E8622A' },
];

export function BenchmarkBar({ tonnes }) {
  const grade = getGrade(tonnes);
  const userPct = toPct(tonnes);

  return (
    <div style={{ width: '100%' }}>
      {/* Labels row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
        {MARKERS.map(m => (
          <div key={m.key} style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14, color: m.color }}>
              {BENCHMARKS[m.key]}t
            </div>
            <div style={{ fontSize: 10, color: 'var(--sage)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              {m.label}
            </div>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div
        style={{ height: 8, borderRadius: 'var(--radius-full)', background: 'var(--moss)', position: 'relative', overflow: 'visible' }}
        role="progressbar"
        aria-valuenow={tonnes}
        aria-valuemin={0}
        aria-valuemax={16}
        aria-label={`Your footprint: ${tonnes.toFixed(1)} tonnes`}
      >
        {/* Fill */}
        <div
          style={{
            height: '100%',
            width: `${userPct}%`,
            background: `linear-gradient(90deg, #82C341, ${grade.color})`,
            borderRadius: 'var(--radius-full)',
            transition: 'width 0.5s ease, background 0.4s ease',
            position: 'relative',
          }}
        />

        {/* Marker ticks */}
        {MARKERS.map(m => (
          <div
            key={m.key}
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: -3,
              left: `${toPct(BENCHMARKS[m.key])}%`,
              width: 2,
              height: 14,
              background: m.color,
              borderRadius: 1,
              transform: 'translateX(-50%)',
            }}
          />
        ))}
      </div>

      {/* Status message */}
      <p style={{ marginTop: 8, fontSize: 12, color: 'var(--sage)', textAlign: 'center' }}>
        {tonnes <= BENCHMARKS.paris
          ? '✓ Within the Paris Agreement 2°C target'
          : `${(tonnes - BENCHMARKS.paris).toFixed(1)}t above the Paris goal — keep going`}
      </p>
    </div>
  );
}

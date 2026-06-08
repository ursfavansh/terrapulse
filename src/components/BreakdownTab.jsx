import React from 'react';
import { CATEGORIES } from '../utils/categories.js';

function BarRow({ label, value, total, color, icon }) {
  const pct = total > 0 ? (value / total) * 100 : 0;
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--mist)', display: 'flex', gap: 6, alignItems: 'center' }}>
          <span aria-hidden="true">{icon}</span>{label}
        </span>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 13, color }}>
          {value.toFixed(2)}t
        </span>
      </div>
      <div
        style={{ height: 6, borderRadius: 'var(--radius-full)', background: 'var(--moss)' }}
        role="img"
        aria-label={`${label}: ${value.toFixed(2)} tonnes (${pct.toFixed(0)}% of total)`}
      >
        <div
          style={{
            height: '100%',
            width: `${pct}%`,
            background: color,
            borderRadius: 'var(--radius-full)',
            transition: 'width 0.5s ease',
          }}
        />
      </div>
    </div>
  );
}

function QuickWin({ icon, tip, saving }) {
  return (
    <div
      style={{
        display: 'flex',
        gap: 12,
        padding: '10px 14px',
        background: 'rgba(30,61,47,0.4)',
        border: '1px solid var(--moss)',
        borderRadius: 'var(--radius-sm)',
        marginBottom: 10,
        alignItems: 'flex-start',
      }}
    >
      <span style={{ fontSize: 20, flexShrink: 0, marginTop: 1 }} aria-hidden="true">{icon}</span>
      <div>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--chalk)', marginBottom: 3 }}>{tip}</p>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: 'var(--leaf)' }}>{saving}</p>
      </div>
    </div>
  );
}

/** Derive personalised wins based on user's data */
function getQuickWins(values) {
  const wins = [];

  if (values.meat_days >= 5)
    wins.push({ icon: '🥗', tip: 'Try 2 plant-based days this week', saving: 'Could save ~156 kg CO₂e/yr' });

  if (values.flights >= 4)
    wins.push({ icon: '🚂', tip: 'Consider rail instead of flying for your next trip', saving: 'Rail emits ~90% less than flying' });

  if (values.car_km >= 100)
    wins.push({ icon: '🚲', tip: 'Walk or cycle one short trip this week', saving: 'Each car trip replaced saves ~0.5–2 kg CO₂e' });

  if (values.renewable < 30)
    wins.push({ icon: '⚡', tip: 'Ask your energy supplier about a green tariff', saving: 'Switching can cut home emissions by 30–60%' });

  if (values.new_clothes >= 3)
    wins.push({ icon: '♻️', tip: 'Buy one clothing item second-hand this month', saving: 'Saves ~5–20 kg CO₂e per item avoided' });

  if (values.local_food < 20)
    wins.push({ icon: '🌱', tip: 'Visit a farmers market this weekend', saving: 'Local food cuts transport emissions by up to 11%' });

  // Always include a universal win
  wins.push({ icon: '🫙', tip: 'Meal prep to cut food waste — roughly 30% of food is thrown away', saving: 'Reducing waste saves ~8% of household emissions' });

  return wins.slice(0, 3);
}

export function BreakdownTab({ breakdown, values }) {
  const catBreakdown = [
    { id: 'transport', label: 'Transport', value: breakdown.transport },
    { id: 'food',      label: 'Food',      value: breakdown.food },
    { id: 'home',      label: 'Home energy', value: breakdown.home },
    { id: 'shopping',  label: 'Shopping',  value: breakdown.shopping },
  ];
  const total = breakdown.total || 1;
  const wins = getQuickWins(values);

  return (
    <div className="fade-in">
      {/* Breakdown chart */}
      <section
        aria-labelledby="breakdown-heading"
        style={{
          background: 'var(--moss-mid)',
          border: '1px solid var(--moss)',
          borderRadius: 'var(--radius-md)',
          padding: '20px',
          marginBottom: 14,
        }}
      >
        <h2
          id="breakdown-heading"
          style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 15, color: 'var(--mist)', marginBottom: 20 }}
        >
          Where your footprint comes from
        </h2>
        {catBreakdown.map(row => {
          const cat = CATEGORIES.find(c => c.id === row.id);
          return (
            <BarRow
              key={row.id}
              label={row.label}
              value={row.value}
              total={total}
              color={cat.color}
              icon={cat.icon}
            />
          );
        })}
      </section>

      {/* Quick wins */}
      <section
        aria-labelledby="wins-heading"
        style={{
          background: 'var(--moss-mid)',
          border: '1px solid var(--moss)',
          borderRadius: 'var(--radius-md)',
          padding: '20px',
        }}
      >
        <h2
          id="wins-heading"
          style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 15, color: 'var(--mist)', marginBottom: 16 }}
        >
          Easy wins tailored to you
        </h2>
        {wins.map((w, i) => <QuickWin key={i} {...w} />)}
      </section>
    </div>
  );
}

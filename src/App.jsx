import React, { useState, useCallback } from 'react';
import { BreathOrb }    from './components/BreathOrb.jsx';
import { BenchmarkBar } from './components/BenchmarkBar.jsx';
import { TrackTab }     from './components/TrackTab.jsx';
import { BreakdownTab } from './components/BreakdownTab.jsx';
import { InsightsTab }  from './components/InsightsTab.jsx';
import { useFootprint } from './hooks/useFootprint.js';
import { useAIChat }    from './hooks/useAIChat.js';
import { CATEGORIES }   from './utils/categories.js';

const TABS = [
  { id: 'track',     label: 'Track'     },
  { id: 'breakdown', label: 'Breakdown' },
  { id: 'insights',  label: 'AI Insights' },
];

export default function App() {
  const { values, setSlider, breakdown, reset } = useFootprint();
  const [activeTab, setActiveTab] = useState('track');

  /** Build a plain-text footprint summary for the AI context */
  const buildContext = useCallback(() => {
    const lines = CATEGORIES.map(cat =>
      cat.questions.map(q => `${q.label}: ${values[q.id]} ${q.unit}`).join(', ')
    );
    return [
      `User's annual carbon footprint: ${breakdown.total.toFixed(2)} tonnes CO₂e`,
      `Transport: ${breakdown.transport.toFixed(2)}t | Food: ${breakdown.food.toFixed(2)}t | Home: ${breakdown.home.toFixed(2)}t | Shopping: ${breakdown.shopping.toFixed(2)}t`,
      'Raw inputs:',
      ...CATEGORIES.map((cat, i) => `  ${cat.label} — ${lines[i]}`),
    ].join('\n');
  }, [values, breakdown]);

  const { messages, loading, error, sendMessage, clearChat } = useAIChat(buildContext);

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingBottom: 60,
      }}
    >
      {/* ── Skip to main content (accessibility) ── */}
      <a
        href="#main-content"
        style={{
          position: 'absolute', top: -40, left: 0,
          background: 'var(--leaf)', color: 'var(--forest)',
          padding: '8px 16px', fontFamily: 'var(--font-display)', fontWeight: 700, zIndex: 100,
          transition: 'top 0.2s',
        }}
        onFocus={e => { e.currentTarget.style.top = '0'; }}
        onBlur={e => { e.currentTarget.style.top = '-40px'; }}
      >
        Skip to main content
      </a>

      {/* ── Header ── */}
      <header
        style={{
          width: '100%', maxWidth: 500,
          padding: '28px 24px 0',
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
        }}
      >
        <div>
          <div
            style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 24, letterSpacing: '-0.02em' }}
            aria-label="Terrapulse"
          >
            terra<span style={{ color: 'var(--leaf)' }}>pulse</span>
          </div>
          <div style={{ fontSize: 10, color: 'var(--sage)', letterSpacing: '0.1em', marginTop: 1 }}>
            CARBON FOOTPRINT TRACKER
          </div>
        </div>

        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 10, color: 'var(--sage)', letterSpacing: '0.08em' }}>PARIS GOAL</div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, color: 'var(--leaf)', marginTop: 2 }}>
            2.0 t / person
          </div>
          <button
            onClick={reset}
            aria-label="Reset all values to defaults"
            style={{
              marginTop: 6, fontSize: 11, color: 'var(--sage)', background: 'none', border: 'none',
              cursor: 'pointer', fontFamily: 'var(--font-body)', textDecoration: 'underline', padding: 0,
            }}
          >
            reset
          </button>
        </div>
      </header>

      {/* ── Orb ── */}
      <div style={{ marginTop: 32, marginBottom: 24 }}>
        <BreathOrb tonnes={breakdown.total} />
      </div>

      {/* ── Benchmark bar ── */}
      <div style={{ width: '100%', maxWidth: 500, padding: '0 24px', marginBottom: 28 }}>
        <BenchmarkBar tonnes={breakdown.total} />
      </div>

      {/* ── Tab bar ── */}
      <nav
        role="tablist"
        aria-label="App sections"
        style={{
          width: '100%', maxWidth: 500, padding: '0 24px',
          display: 'flex', gap: 8, marginBottom: 24,
        }}
      >
        {TABS.map(tab => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`panel-${tab.id}`}
            id={`tab-${tab.id}`}
            onClick={() => {
              setActiveTab(tab.id);
              if (tab.id !== 'insights') return;
              // Auto-greet if chat is empty
              if (messages.length === 0 && !loading) {
                sendMessage("Hello! Give me a brief personalised overview of my footprint and one quick win.");
              }
            }}
            style={{
              flex: 1,
              padding: '9px 4px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid',
              borderColor: activeTab === tab.id ? 'var(--leaf)' : 'var(--moss)',
              background: activeTab === tab.id ? 'var(--moss)' : 'transparent',
              color: activeTab === tab.id ? 'var(--leaf)' : 'var(--sage)',
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              fontSize: 13,
              cursor: 'pointer',
              transition: 'all var(--transition)',
              letterSpacing: '0.03em',
            }}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* ── Tab panels ── */}
      <main
        id="main-content"
        style={{ width: '100%', maxWidth: 500, padding: '0 24px' }}
      >
        <div
          role="tabpanel"
          id="panel-track"
          aria-labelledby="tab-track"
          hidden={activeTab !== 'track'}
        >
          {activeTab === 'track' && <TrackTab values={values} setSlider={setSlider} />}
        </div>

        <div
          role="tabpanel"
          id="panel-breakdown"
          aria-labelledby="tab-breakdown"
          hidden={activeTab !== 'breakdown'}
        >
          {activeTab === 'breakdown' && <BreakdownTab breakdown={breakdown} values={values} />}
        </div>

        <div
          role="tabpanel"
          id="panel-insights"
          aria-labelledby="tab-insights"
          hidden={activeTab !== 'insights'}
        >
          {activeTab === 'insights' && (
            <InsightsTab
              messages={messages}
              loading={loading}
              error={error}
              sendMessage={sendMessage}
            />
          )}
        </div>
      </main>

      {/* ── Footer ── */}
      <footer style={{ marginTop: 40, textAlign: 'center' }}>
        <p style={{ fontSize: 11, color: 'var(--sage)', fontFamily: 'var(--font-body)' }}>
          Emission factors: IPCC AR6, Our World in Data, WRAP
        </p>
        <p style={{ fontSize: 11, color: 'var(--sage)', fontFamily: 'var(--font-body)', marginTop: 2 }}>
          Built for Hack2Skill PromptWars — Challenge 3 🌍
        </p>
      </footer>
    </div>
  );
}

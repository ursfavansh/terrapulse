import React, { useRef, useEffect, useState } from 'react';
import { SUGGESTED_QUESTIONS } from '../utils/categories.js';

function ChatBubble({ role, content }) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: role === 'user' ? 'flex-end' : 'flex-start',
        marginBottom: 10,
      }}
    >
      {role === 'assistant' && (
        <div
          aria-hidden="true"
          style={{
            width: 26, height: 26,
            borderRadius: '50%',
            background: 'var(--moss)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 13, marginRight: 7, flexShrink: 0, marginTop: 2,
          }}
        >🌿</div>
      )}
      <div
        role={role === 'assistant' ? 'status' : undefined}
        style={{
          maxWidth: '80%',
          padding: '10px 14px',
          borderRadius: role === 'user' ? '16px 16px 4px 16px' : '4px 16px 16px 16px',
          background: role === 'user' ? 'var(--moss)' : 'var(--moss-mid)',
          border: `1px solid ${role === 'user' ? 'var(--sage)' : 'var(--moss)'}`,
          fontFamily: 'var(--font-body)',
          fontSize: 13,
          lineHeight: 1.65,
          color: role === 'user' ? 'var(--mist)' : 'var(--chalk)',
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-word',
        }}
      >
        {content}
      </div>
    </div>
  );
}

function LoadingBubble() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
      <div style={{ width: 26, height: 26, borderRadius: '50%', background: 'var(--moss)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 }}>🌿</div>
      <div style={{ display: 'flex', gap: 4, padding: '10px 14px', background: 'var(--moss-mid)', border: '1px solid var(--moss)', borderRadius: '4px 16px 16px 16px' }}>
        {[0, 1, 2].map(i => (
          <div
            key={i}
            style={{
              width: 6, height: 6, borderRadius: '50%',
              background: 'var(--sage)',
              animation: `dotPulse 1.4s ease-in-out ${i * 0.16}s infinite`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function InsightsTab({ messages, loading, error, sendMessage }) {
  const [input, setInput] = useState('');
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  function handleSend() {
    const text = input.trim();
    if (!text || loading) return;
    sendMessage(text);
    setInput('');
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  const showSuggestions = messages.length === 0 && !loading;

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {/* Privacy notice */}
      <p
        style={{
          background: 'var(--moss-mid)', border: '1px solid var(--moss)',
          borderRadius: 'var(--radius-sm)', padding: '10px 14px',
          fontSize: 12, color: 'var(--sage)', fontFamily: 'var(--font-body)', lineHeight: 1.5,
        }}
      >
        🔒 Your footprint data is sent with each question so Sage can give personalised advice. No data is stored on our servers.
      </p>

      {/* Chat window */}
      <div
        role="log"
        aria-label="Conversation with Sage, your sustainability coach"
        aria-live="polite"
        style={{
          background: '#0A1A12',
          border: '1px solid var(--moss)',
          borderRadius: 'var(--radius-md)',
          padding: '16px',
          minHeight: 260,
          maxHeight: 360,
          overflowY: 'auto',
        }}
      >
        {showSuggestions && (
          <div style={{ textAlign: 'center', color: 'var(--sage)', fontFamily: 'var(--font-body)', fontSize: 13, paddingTop: 40 }}>
            <p style={{ marginBottom: 6 }}>👋 Hi! I'm Sage, your sustainability coach.</p>
            <p>Ask me anything about your carbon footprint.</p>
          </div>
        )}

        {messages.map((m, i) => (
          <ChatBubble key={i} role={m.role} content={m.content} />
        ))}

        {loading && <LoadingBubble />}

        {error && (
          <p role="alert" style={{ color: 'var(--ember)', fontSize: 12, fontFamily: 'var(--font-body)', textAlign: 'center', marginTop: 8 }}>
            {error}
          </p>
        )}

        <div ref={endRef} />
      </div>

      {/* Suggested questions */}
      {showSuggestions && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }} role="group" aria-label="Suggested questions">
          {SUGGESTED_QUESTIONS.map(q => (
            <button
              key={q}
              onClick={() => sendMessage(q)}
              style={{
                padding: '6px 12px',
                borderRadius: 'var(--radius-full)',
                border: '1px solid var(--sage)',
                background: 'transparent',
                color: 'var(--sage)',
                fontFamily: 'var(--font-body)',
                fontSize: 12,
                cursor: 'pointer',
                transition: 'background var(--transition), color var(--transition)',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--moss)'; e.currentTarget.style.color = 'var(--leaf)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--sage)'; }}
            >
              {q}
            </button>
          ))}
        </div>
      )}

      {/* Input area */}
      <div style={{ display: 'flex', gap: 8 }}>
        <label htmlFor="chat-input" className="sr-only">Ask Sage a question</label>
        <input
          id="chat-input"
          type="text"
          value={input}
          placeholder="Ask about your footprint…"
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          maxLength={500}
          disabled={loading}
          style={{
            flex: 1,
            padding: '10px 14px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--moss)',
            background: 'var(--moss-mid)',
            color: 'var(--chalk)',
            fontFamily: 'var(--font-body)',
            fontSize: 13,
            outline: 'none',
            opacity: loading ? 0.7 : 1,
          }}
        />
        <button
          onClick={handleSend}
          disabled={loading || !input.trim()}
          aria-label="Send message"
          style={{
            padding: '10px 20px',
            borderRadius: 'var(--radius-sm)',
            border: 'none',
            background: loading || !input.trim() ? 'var(--moss)' : 'var(--leaf)',
            color: loading || !input.trim() ? 'var(--sage)' : 'var(--forest)',
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 13,
            cursor: loading || !input.trim() ? 'not-allowed' : 'pointer',
            transition: 'background var(--transition), color var(--transition)',
            flexShrink: 0,
          }}
        >
          Send
        </button>
      </div>

      {/* SR-only utility class */}
      <style>{`.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}`}</style>
    </div>
  );
}

import { useState, useCallback, useRef } from 'react';
import { sanitiseInput } from '../utils/carbon.js';

const API_URL = 'https://api.anthropic.com/v1/messages';
const MODEL   = 'claude-sonnet-4-20250514';

const SYSTEM_PROMPT = `You are Sage, a warm and evidence-based sustainability coach inside the Terrapulse carbon tracker app.

Guidelines:
- Keep responses focused: 2–4 sentences unless the user asks for more detail.
- Use specific numbers from the user's data when relevant.
- Always end with ONE concrete action the user can take this week (not a list — one clear thing).
- Tone: encouraging, science-backed, never preachy or guilt-tripping.
- If asked about a topic unrelated to carbon/environment, gently redirect.
- Never fabricate statistics; stick to IPCC, Our World in Data, and well-known scientific sources.`;

/**
 * Manages the AI chat conversation, including context injection and streaming state.
 * @param {() => string} buildContext - Function returning user's footprint summary as text.
 */
export function useAIChat(buildContext) {
  const [messages, setMessages]     = useState([]);
  const [loading, setLoading]       = useState(false);
  const [error, setError]           = useState(null);
  const abortRef = useRef(null);

  const sendMessage = useCallback(async (rawText) => {
    const text = sanitiseInput(rawText);
    if (!text || loading) return;

    setError(null);
    const userMsg = { role: 'user', content: text };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setLoading(true);

    // Abort previous if still running
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      // Inject footprint context into first message of each API call
      const context = buildContext();
      const apiMessages = nextMessages.map((m, i) =>
        i === 0
          ? { role: m.role, content: `${context}\n\nUser: ${m.content}` }
          : { role: m.role, content: m.content }
      );

      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          model: MODEL,
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: apiMessages,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData?.error?.message || `API error ${res.status}`);
      }

      const data = await res.json();
      const reply = data.content?.map(b => b.text || '').join('') || 'No response received.';

      setMessages(prev => [...prev, { role: 'assistant', content: reply }]);
    } catch (err) {
      if (err.name === 'AbortError') return;
      setError('Could not reach the AI. Please check your connection and try again.');
      // Remove the user message that failed
      setMessages(prev => prev.slice(0, -1));
    } finally {
      setLoading(false);
    }
  }, [messages, loading, buildContext]);

  const clearChat = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  return { messages, loading, error, sendMessage, clearChat };
}

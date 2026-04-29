import { useState, useRef, useEffect } from 'react';
import { Message } from './Message';
import { useChat } from '@/hooks/useChat';

interface Props {
  entity: string;
  apiKey: string;
}

const SUGGESTIONS = [
  'Summarize inventory health',
  'Which items are critical?',
  'Total inventory value?',
  'What needs reordering?',
  'Show items by category',
  'Lowest stock items?',
];

export function ChatPanel({ entity, apiKey }: Props) {
  const [input, setInput] = useState('');
  const { messages, loading, error, sendMessage, clearChat } = useChat({ entity, apiKey });
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (text?: string) => {
    const msg = text ?? input;
    if (!msg.trim()) return;
    setInput('');
    sendMessage(msg);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Top bar */}
      {messages.length > 0 && (
        <div style={{
          padding: '8px 24px', display: 'flex', justifyContent: 'flex-end',
          borderBottom: '1px solid #0f1620',
        }}>
          <button
            onClick={clearChat}
            style={{
              background: 'none', border: '1px solid #1a2a3a', borderRadius: 5,
              color: '#3a5a7a', fontSize: 11, padding: '4px 10px', cursor: 'pointer',
              fontFamily: "'IBM Plex Mono', monospace",
            }}
          >
            ✕ Clear chat
          </button>
        </div>
      )}

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px' }}>
        {messages.length === 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 28 }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 36, marginBottom: 10 }}>⬡</div>
              <div style={{ fontSize: 17, fontWeight: 600, fontFamily: "'Space Grotesk', sans-serif", color: '#6ab0f5' }}>
                Inventory Intelligence
              </div>
              <div style={{ fontSize: 13, color: '#3a5a7a', marginTop: 4 }}>
                Ask anything about <strong style={{ color: '#5a8ab0' }}>{entity}</strong> inventory
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', maxWidth: 480 }}>
              {SUGGESTIONS.map(s => (
                <button
                  key={s}
                  onClick={() => handleSend(s)}
                  style={{
                    padding: '8px 15px', background: '#0a1220', border: '1px solid #1a2a3a',
                    borderRadius: 20, color: '#5a8ab0', fontSize: 12, cursor: 'pointer',
                    fontFamily: "'DM Sans', sans-serif", transition: 'all 0.15s',
                  }}
                  onMouseEnter={e => { (e.target as HTMLButtonElement).style.borderColor = '#2a4a6a'; (e.target as HTMLButtonElement).style.color = '#8ab8e8'; }}
                  onMouseLeave={e => { (e.target as HTMLButtonElement).style.borderColor = '#1a2a3a'; (e.target as HTMLButtonElement).style.color = '#5a8ab0'; }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            {messages.map(msg => <Message key={msg.id} msg={msg} />)}
            <div ref={bottomRef} />
          </>
        )}
      </div>

      {/* Error banner */}
      {error && (
        <div style={{
          margin: '0 24px 8px', padding: '10px 14px',
          background: '#1a0a0a', border: '1px solid #3a1a1a', borderRadius: 8,
          color: '#ef4444', fontSize: 12, fontFamily: "'IBM Plex Mono', monospace",
        }}>
          ⚠ {error}
        </div>
      )}

      {/* Input */}
      <div style={{ padding: '14px 24px 18px', borderTop: '1px solid #0f1620' }}>
        <div style={{
          display: 'flex', gap: 10, alignItems: 'flex-end',
          background: '#0a0f18', border: '1px solid #1a2a3a',
          borderRadius: 12, padding: '10px 12px',
          transition: 'border-color 0.15s',
        }}>
          <textarea
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`Ask about ${entity} inventory…`}
            rows={1}
            disabled={loading}
            style={{
              flex: 1, background: 'transparent', border: 'none',
              color: '#d1dce8', fontSize: 13.5, fontFamily: "'DM Sans', sans-serif",
              resize: 'none', lineHeight: 1.6, paddingTop: 2,
              caretColor: '#4a9eff', outline: 'none',
            }}
          />
          <button
            onClick={() => handleSend()}
            disabled={loading || !input.trim()}
            style={{
              width: 34, height: 34, borderRadius: 8,
              background: loading || !input.trim() ? '#0a1620' : '#0d5aa0',
              border: `1px solid ${loading || !input.trim() ? '#1a2a3a' : '#1a6ab0'}`,
              color: loading || !input.trim() ? '#2a4a6a' : '#e8f4ff',
              fontSize: 15, cursor: loading || !input.trim() ? 'not-allowed' : 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.15s', flexShrink: 0,
            }}
          >
            {loading ? '·' : '↑'}
          </button>
        </div>
        <div style={{ fontSize: 10, color: '#1e3a5a', textAlign: 'center', marginTop: 6, fontFamily: "'IBM Plex Mono', monospace" }}>
          ENTER to send · SHIFT+ENTER for newline
        </div>
      </div>
    </div>
  );
}

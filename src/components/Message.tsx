import { useState } from 'react';
import type { ChatMessage } from '@/types';

interface Props {
  msg: ChatMessage;
}

export function Message({ msg }: Props) {
  const [copied, setCopied] = useState(false);
  const isUser = msg.role === 'user';

  const copy = async () => {
    await navigator.clipboard.writeText(msg.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: isUser ? 'flex-end' : 'flex-start',
        marginBottom: 16,
        gap: 10,
        alignItems: 'flex-start',
        animation: 'fadeSlideIn 0.25s ease',
      }}
    >
      {/* Avatar */}
      {!isUser && (
        <div style={{
          width: 30, height: 30, borderRadius: 6,
          background: 'linear-gradient(135deg, #1a3a5c, #0d4a8a)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 13, flexShrink: 0, border: '1px solid #1e4a7a',
        }}>
          ⬡
        </div>
      )}

      {/* Bubble */}
      <div style={{ maxWidth: '72%', position: 'relative' }} className="msg-bubble">
        <div style={{
          padding: '12px 16px',
          background: isUser ? 'linear-gradient(135deg, #1a2f4a, #1e3a5a)' : '#0d1118',
          border: isUser ? '1px solid #1e4a7a' : '1px solid #1a2228',
          borderRadius: isUser ? '16px 4px 16px 16px' : '4px 16px 16px 16px',
          color: '#d1dce8',
          fontSize: 13.5,
          lineHeight: 1.75,
          fontFamily: "'DM Sans', sans-serif",
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-word',
          boxShadow: isUser ? '0 2px 12px #0d4a8a22' : 'none',
        }}>
          {msg.content || (msg.streaming ? '' : '…')}
          {msg.streaming && (
            <span style={{
              display: 'inline-block', width: 7, height: 14, background: '#4a9eff',
              marginLeft: 3, borderRadius: 1, verticalAlign: 'middle',
              animation: 'blink 0.9s step-end infinite',
            }} />
          )}
        </div>

        {/* Timestamp + copy */}
        {!msg.streaming && msg.content && (
          <div style={{
            display: 'flex', justifyContent: isUser ? 'flex-end' : 'flex-start',
            gap: 8, marginTop: 4, alignItems: 'center',
          }}>
            <span style={{ fontSize: 10, color: '#1e3a5a', fontFamily: "'IBM Plex Mono', monospace" }}>
              {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
            <button
              onClick={copy}
              title="Copy message"
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: copied ? '#22c55e' : '#2a4a6a',
                fontSize: 11, padding: '0 2px',
                fontFamily: "'IBM Plex Mono', monospace",
                transition: 'color 0.2s',
              }}
            >
              {copied ? '✓ copied' : '⎘'}
            </button>
          </div>
        )}
      </div>

      {/* User avatar */}
      {isUser && (
        <div style={{
          width: 30, height: 30, borderRadius: 6, background: '#1a2f4a',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 11, flexShrink: 0, border: '1px solid #1e4a7a', color: '#6ab0f5',
          fontFamily: "'IBM Plex Mono', monospace",
        }}>
          U
        </div>
      )}
    </div>
  );
}

import { useState, useEffect } from 'react';
import type { ActiveTab } from '@/types';
import { Sidebar } from '@/components/Sidebar';
import { ChatPanel } from '@/components/ChatPanel';
import { InventoryTable } from '@/components/InventoryTable';
import { AnalyticsPanel } from '@/components/AnalyticsPanel';
import { INVENTORY_DATA } from '@/data/inventory';

const API_KEY_STORAGE = 'invex_api_key';

function SettingsModal({ onClose, apiKey, onSave }: {
  onClose: () => void;
  apiKey: string;
  onSave: (k: string) => void;
}) {
  const [draft, setDraft] = useState(apiKey);
  return (
    <div style={{
      position: 'fixed', inset: 0, background: '#000000bb', zIndex: 100,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }} onClick={onClose}>
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: '#0a0f18', border: '1px solid #1a2a3a', borderRadius: 12,
          padding: 28, width: 420, maxWidth: '90vw',
        }}
      >
        <div style={{ fontSize: 16, fontWeight: 600, fontFamily: "'Space Grotesk', sans-serif", color: '#e8f0f8', marginBottom: 6 }}>
          API Key Settings
        </div>
        <div style={{ fontSize: 12, color: '#3a5a7a', marginBottom: 18 }}>
          Your key is stored in <code style={{ color: '#6ab0f5', fontFamily: "'IBM Plex Mono', monospace" }}>localStorage</code> and never sent anywhere except Anthropic.
        </div>
        <input
          type="password"
          value={draft}
          onChange={e => setDraft(e.target.value)}
          placeholder="sk-ant-api03-…"
          style={{
            width: '100%', background: '#040810', border: '1px solid #1a2a3a',
            borderRadius: 7, color: '#c8d8e8', padding: '10px 12px',
            fontSize: 13, fontFamily: "'IBM Plex Mono', monospace",
            outline: 'none', marginBottom: 14,
          }}
        />
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <button onClick={onClose} style={{
            background: 'transparent', border: '1px solid #1a2a3a', borderRadius: 6,
            color: '#3a5a7a', padding: '8px 16px', fontSize: 12, cursor: 'pointer',
            fontFamily: "'DM Sans', sans-serif",
          }}>Cancel</button>
          <button onClick={() => { onSave(draft.trim()); onClose(); }} style={{
            background: '#0d5aa0', border: '1px solid #1a6ab0', borderRadius: 6,
            color: '#e8f4ff', padding: '8px 16px', fontSize: 12, cursor: 'pointer',
            fontFamily: "'DM Sans', sans-serif", fontWeight: 500,
          }}>Save Key</button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [entity, setEntity] = useState('All Entities');
  const [activeTab, setActiveTab] = useState<ActiveTab>('chat');
  const [apiKey, setApiKey] = useState(() => localStorage.getItem(API_KEY_STORAGE) ?? '');
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    localStorage.setItem(API_KEY_STORAGE, apiKey);
  }, [apiKey]);

  // Reset chat when entity changes (handled in useChat via key prop)
  const data = INVENTORY_DATA[entity];

  const TABS: { id: ActiveTab; label: string }[] = [
    { id: 'chat',      label: 'CHAT'      },
    { id: 'data',      label: 'DATA'      },
    { id: 'analytics', label: 'ANALYTICS' },
  ];

  return (
    <>
      {showSettings && (
        <SettingsModal
          apiKey={apiKey}
          onSave={setApiKey}
          onClose={() => setShowSettings(false)}
        />
      )}

      <div style={{ display: 'flex', height: '100vh', background: '#070a0e', color: '#d1dce8' }}>
        <Sidebar selected={entity} onSelect={e => { setEntity(e); setActiveTab('chat'); }} />

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>
          {/* Header */}
          <div style={{
            padding: '13px 24px', borderBottom: '1px solid #0f1620',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            background: '#070a0e', flexShrink: 0,
          }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 600, fontFamily: "'Space Grotesk', sans-serif", color: '#e8f0f8' }}>
                {entity}
              </div>
              <div style={{ fontSize: 10, color: '#2a4a6a', fontFamily: "'IBM Plex Mono', monospace" }}>
                {data.items.length} SKUs · {data.lastSync ? new Date(data.lastSync).toLocaleDateString() : 'Q2 2025'}
                {data.lastSync && (
                  <span style={{ marginLeft: 6, color: '#1a3a5a' }}>
                    · synced {new Date(data.lastSync).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                )}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              {/* Tab switcher */}
              <div style={{
                display: 'flex', gap: 2, background: '#0a0f18',
                borderRadius: 8, padding: 3, border: '1px solid #0f1a28',
              }}>
                {TABS.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    style={{
                      padding: '5px 13px', borderRadius: 6, border: 'none', cursor: 'pointer',
                      fontSize: 10, fontFamily: "'IBM Plex Mono', monospace", letterSpacing: 0.5,
                      background: activeTab === tab.id ? '#0d1e30' : 'transparent',
                      color: activeTab === tab.id ? '#6ab0f5' : '#2a4a6a',
                      transition: 'all 0.15s',
                    }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Settings */}
              <button
                onClick={() => setShowSettings(true)}
                title="API Key Settings"
                style={{
                  width: 32, height: 32, borderRadius: 7,
                  background: apiKey ? '#0a1e30' : '#1a0a0a',
                  border: `1px solid ${apiKey ? '#1a3a5a' : '#3a1a1a'}`,
                  color: apiKey ? '#4a8ab0' : '#7a3a3a',
                  fontSize: 14, cursor: 'pointer', display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                }}
              >
                ⚙
              </button>
            </div>
          </div>

          {/* Panels */}
          <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            {activeTab === 'chat' && (
              <ChatPanel key={entity} entity={entity} apiKey={apiKey} />
            )}
            {activeTab === 'data' && (
              <div style={{ flex: 1, overflow: 'hidden', padding: 24, display: 'flex', flexDirection: 'column' }}>
                <InventoryTable items={data.items} entity={entity} />
              </div>
            )}
            {activeTab === 'analytics' && (
              <div style={{ flex: 1, overflow: 'hidden' }}>
                <AnalyticsPanel items={data.items} entity={entity} />
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

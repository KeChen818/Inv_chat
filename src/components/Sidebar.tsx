import { useMemo } from 'react';
import { INVENTORY_DATA, ENTITY_KEYS } from '@/data/inventory';

interface Props {
  selected: string;
  onSelect: (e: string) => void;
}

export function Sidebar({ selected, onSelect }: Props) {
  const snap = useMemo(() => {
    const data = INVENTORY_DATA[selected];
    const totalValue = data.items.reduce((s, i) => s + i.value, 0);
    const critical = data.items.filter(i => i.status === 'Critical').length;
    const low      = data.items.filter(i => i.status === 'Low').length;
    const healthy  = data.items.filter(i => i.status === 'Healthy').length;
    return { totalValue, critical, low, healthy, count: data.items.length };
  }, [selected]);

  return (
    <div style={{
      width: 220, background: '#070a0e', borderRight: '1px solid #0f1620',
      display: 'flex', flexDirection: 'column', flexShrink: 0,
    }}>
      {/* Logo */}
      <div style={{ padding: '20px 16px 16px', borderBottom: '1px solid #0f1620' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            width: 30, height: 30, background: 'linear-gradient(135deg, #0d4a8a, #0a6ac4)',
            borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 15, border: '1px solid #1a5a9a',
          }}>⬡</div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif", color: '#e8f0f8', letterSpacing: 0.5 }}>
              INVEX
            </div>
            <div style={{ fontSize: 9, color: '#2a4a6a', fontFamily: "'IBM Plex Mono', monospace", letterSpacing: 1 }}>
              INTELLIGENCE
            </div>
          </div>
        </div>
      </div>

      {/* Entity list */}
      <div style={{ padding: '14px 12px', flex: 1, overflowY: 'auto' }}>
        <div style={{ fontSize: 9, color: '#2a4a6a', fontFamily: "'IBM Plex Mono', monospace", letterSpacing: 1.5, marginBottom: 8, paddingLeft: 4 }}>
          ENTITIES
        </div>
        {ENTITY_KEYS.map(e => {
          const data = INVENTORY_DATA[e];
          const hasAlert = data.items.some(i => i.status === 'Critical');
          const isActive = selected === e;
          return (
            <button
              key={e}
              onClick={() => onSelect(e)}
              style={{
                width: '100%', textAlign: 'left', padding: '8px 12px',
                background: isActive ? '#0d1e30' : 'transparent',
                border: isActive ? '1px solid #1a4a7a' : '1px solid transparent',
                borderRadius: 7, color: isActive ? '#6ab0f5' : '#4a6a8a',
                fontSize: 12.5, cursor: 'pointer', marginBottom: 2,
                fontFamily: "'DM Sans', sans-serif",
                transition: 'all 0.15s',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              }}
              onMouseEnter={ev => { if (!isActive) (ev.currentTarget as HTMLButtonElement).style.background = '#0a1218'; }}
              onMouseLeave={ev => { if (!isActive) (ev.currentTarget as HTMLButtonElement).style.background = 'transparent'; }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <span style={{ fontSize: 7, color: isActive ? '#4a8ad4' : '#1e3a5a' }}>◆</span>
                {e}
              </span>
              {hasAlert && (
                <span style={{
                  width: 6, height: 6, borderRadius: '50%', background: '#ef4444',
                  boxShadow: '0 0 4px #ef444488', flexShrink: 0,
                }} />
              )}
            </button>
          );
        })}
      </div>

      {/* Snapshot */}
      <div style={{ padding: 12, borderTop: '1px solid #0f1620' }}>
        <div style={{ background: '#0a1220', borderRadius: 8, padding: 13, border: '1px solid #0f1a28' }}>
          <div style={{ fontSize: 9, color: '#2a4a6a', fontFamily: "'IBM Plex Mono', monospace", letterSpacing: 1, marginBottom: 8 }}>
            SNAPSHOT
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, color: '#e8f0f8', fontFamily: "'Space Grotesk', sans-serif" }}>
            ${(snap.totalValue / 1000).toFixed(0)}K
          </div>
          <div style={{ fontSize: 10, color: '#2a4a6a', marginBottom: 10 }}>{snap.count} SKUs</div>
          <div style={{ display: 'flex', gap: 5 }}>
            {[
              { label: 'CRIT', val: snap.critical, color: '#ef4444', bg: '#2b0a0a' },
              { label: 'LOW',  val: snap.low,      color: '#f59e0b', bg: '#2b1f0a' },
              { label: 'OK',   val: snap.healthy,  color: '#22c55e', bg: '#0a2b1a' },
            ].map(({ label, val, color, bg }) => (
              <div key={label} style={{ flex: 1, background: bg, borderRadius: 4, padding: '5px 4px', textAlign: 'center' }}>
                <div style={{ fontSize: 15, fontWeight: 700, color }}>{val}</div>
                <div style={{ fontSize: 8, color: '#3a3a3a', fontFamily: "'IBM Plex Mono', monospace", letterSpacing: 0.5 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

import { useMemo } from 'react';
import type { InventoryItem } from '@/types';
import { StatusBadge } from './StatusBadge';

interface Props {
  items: InventoryItem[];
  entity: string;
}

function StatCard({
  label, value, sub, accent = '#6ab0f5',
}: { label: string; value: string; sub?: string; accent?: string }) {
  return (
    <div style={{
      background: '#0a0f18', border: '1px solid #0f1a28', borderRadius: 8,
      padding: '16px 18px', flex: '1 1 140px',
    }}>
      <div style={{ fontSize: 10, color: '#3a5a7a', fontFamily: "'IBM Plex Mono', monospace", letterSpacing: 1, marginBottom: 6 }}>
        {label}
      </div>
      <div style={{ fontSize: 22, fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif", color: accent }}>
        {value}
      </div>
      {sub && <div style={{ fontSize: 11, color: '#3a5a7a', marginTop: 2 }}>{sub}</div>}
    </div>
  );
}

function HBar({ label, value, max, color }: { label: string; value: number; max: number; color: string }) {
  const pct = max > 0 ? (value / max) * 100 : 0;
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4, fontSize: 12 }}>
        <span style={{ color: '#8a9aaa' }}>{label}</span>
        <span style={{ color: '#6ab0f5', fontFamily: "'IBM Plex Mono', monospace", fontSize: 11 }}>
          ${value.toLocaleString()}
        </span>
      </div>
      <div style={{ height: 6, background: '#0f1620', borderRadius: 3, overflow: 'hidden' }}>
        <div style={{
          height: '100%', width: `${pct}%`, background: color, borderRadius: 3,
          transition: 'width 0.6s ease',
          boxShadow: `0 0 6px ${color}66`,
        }} />
      </div>
    </div>
  );
}

const BAR_COLORS = ['#4a9eff', '#22c55e', '#f59e0b', '#a78bfa', '#fb7185', '#34d399'];

export function AnalyticsPanel({ items, entity }: Props) {
  const stats = useMemo(() => {
    const totalValue = items.reduce((s, i) => s + i.value, 0);
    const totalStock = items.reduce((s, i) => s + i.stock, 0);
    const critical = items.filter(i => i.status === 'Critical');
    const low = items.filter(i => i.status === 'Low');
    const healthy = items.filter(i => i.status === 'Healthy');

    // category breakdown by value
    const catMap: Record<string, number> = {};
    for (const item of items) catMap[item.category] = (catMap[item.category] ?? 0) + item.value;
    const categories = Object.entries(catMap)
      .sort((a, b) => b[1] - a[1])
      .map(([name, val]) => ({ name, val }));

    // top 5 items by value
    const topItems = [...items].sort((a, b) => b.value - a.value).slice(0, 5);

    // items needing reorder
    const reorderItems = items.filter(i => i.stock <= i.reorder);

    return { totalValue, totalStock, critical, low, healthy, categories, topItems, reorderItems };
  }, [items]);

  const maxCatVal = stats.categories[0]?.val ?? 1;

  // Status donut data via conic-gradient
  const total = items.length || 1;
  const hPct = (stats.healthy.length / total) * 100;
  const lPct = (stats.low.length / total) * 100;
  const _cPct = (stats.critical.length / total) * 100; void _cPct;
  const donut = `conic-gradient(
    #22c55e 0% ${hPct}%,
    #f59e0b ${hPct}% ${hPct + lPct}%,
    #ef4444 ${hPct + lPct}% 100%
  )`;

  const sectionTitle = (t: string) => (
    <div style={{ fontSize: 10, color: '#3a5a7a', fontFamily: "'IBM Plex Mono', monospace", letterSpacing: 1.5, marginBottom: 12 }}>
      {t}
    </div>
  );

  return (
    <div style={{ padding: 24, overflowY: 'auto', height: '100%', display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* KPI row */}
      <div>
        {sectionTitle('KEY METRICS')}
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <StatCard label="TOTAL VALUE"    value={`$${(stats.totalValue / 1000).toFixed(1)}K`} sub={`${items.length} SKUs`} accent="#6ab0f5" />
          <StatCard label="TOTAL STOCK"    value={stats.totalStock.toLocaleString()}            sub="units across all SKUs"  accent="#4ade80" />
          <StatCard label="CRITICAL ITEMS" value={String(stats.critical.length)}               sub="requires immediate action" accent="#ef4444" />
          <StatCard label="LOW ITEMS"      value={String(stats.low.length)}                    sub="approaching reorder point" accent="#f59e0b" />
        </div>
      </div>

      <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
        {/* Category breakdown */}
        <div style={{ background: '#0a0f18', border: '1px solid #0f1a28', borderRadius: 8, padding: 18, flex: '2 1 280px' }}>
          {sectionTitle('VALUE BY CATEGORY')}
          {stats.categories.map(({ name, val }, i) => (
            <HBar key={name} label={name} value={val} max={maxCatVal} color={BAR_COLORS[i % BAR_COLORS.length]} />
          ))}
        </div>

        {/* Status distribution */}
        <div style={{ background: '#0a0f18', border: '1px solid #0f1a28', borderRadius: 8, padding: 18, flex: '1 1 180px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          {sectionTitle('STATUS DISTRIBUTION')}
          <div style={{ position: 'relative', width: 110, height: 110, margin: '8px auto 16px' }}>
            <div style={{ width: 110, height: 110, borderRadius: '50%', background: donut }} />
            <div style={{
              position: 'absolute', inset: 18, borderRadius: '50%',
              background: '#0a0f18', display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
            }}>
              <div style={{ fontSize: 18, fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif", color: '#e8f0f8' }}>{items.length}</div>
              <div style={{ fontSize: 9, color: '#3a5a7a', fontFamily: "'IBM Plex Mono', monospace" }}>SKUs</div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, width: '100%' }}>
            {([
              { label: 'Healthy',  count: stats.healthy.length,  color: '#22c55e' },
              { label: 'Low',      count: stats.low.length,      color: '#f59e0b' },
              { label: 'Critical', count: stats.critical.length, color: '#ef4444' },
            ] as const).map(({ label, count, color }) => (
              <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ width: 8, height: 8, borderRadius: 2, background: color, display: 'inline-block' }} />
                  <span style={{ fontSize: 12, color: '#7a9ab8' }}>{label}</span>
                </div>
                <span style={{ fontSize: 12, fontFamily: "'IBM Plex Mono', monospace", color }}>{count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top items */}
      <div style={{ background: '#0a0f18', border: '1px solid #0f1a28', borderRadius: 8, padding: 18 }}>
        {sectionTitle('TOP 5 ITEMS BY VALUE')}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {stats.topItems.map((item, i) => (
            <div key={item.sku} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ fontSize: 10, color: '#2a4a6a', fontFamily: "'IBM Plex Mono', monospace", width: 16 }}>
                {String(i + 1).padStart(2, '0')}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, color: '#c8d8e8', fontWeight: 500, marginBottom: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {item.name}
                </div>
                <div style={{ fontSize: 10, color: '#3a5a7a', fontFamily: "'IBM Plex Mono', monospace" }}>{item.sku}</div>
              </div>
              <StatusBadge status={item.status} />
              <div style={{ fontSize: 13, fontFamily: "'IBM Plex Mono', monospace", color: '#6ab0f5', minWidth: 80, textAlign: 'right' }}>
                ${item.value.toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reorder alert */}
      {stats.reorderItems.length > 0 && (
        <div style={{ background: '#1a0a0a', border: '1px solid #3a1a1a', borderRadius: 8, padding: 18 }}>
          {sectionTitle('⚠ REORDER ALERTS')}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {stats.reorderItems.map(item => (
              <div key={item.sku} style={{ display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'space-between' }}>
                <div>
                  <span style={{ fontSize: 12, color: '#c8d8e8', fontWeight: 500 }}>{item.name} </span>
                  <span style={{ fontSize: 10, color: '#4a5a6a', fontFamily: "'IBM Plex Mono', monospace" }}>{item.sku}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 11, color: '#ef4444', fontFamily: "'IBM Plex Mono', monospace" }}>
                    {item.stock} / {item.reorder} min
                  </span>
                  <StatusBadge status={item.status} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Entity info footer */}
      <div style={{ fontSize: 10, color: '#1e3a5a', fontFamily: "'IBM Plex Mono', monospace", textAlign: 'center', paddingBottom: 8 }}>
        {entity} · Q2 2025 · Data as of {new Date().toLocaleDateString()}
      </div>
    </div>
  );
}

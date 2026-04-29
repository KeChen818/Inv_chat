import { useState, useMemo } from 'react';
import type { InventoryItem, FilterState, StockStatus } from '@/types';
import { StatusBadge } from './StatusBadge';

interface Props {
  items: InventoryItem[];
  entity: string;
}

const INITIAL_FILTER: FilterState = {
  search: '',
  status: 'All',
  category: 'All',
  sortBy: 'sku',
  sortDir: 'asc',
};

function exportCSV(items: InventoryItem[], entity: string) {
  const header = ['SKU', 'Name', 'Category', 'Stock', 'Unit', 'Reorder', 'Value (USD)', 'Status', 'Supplier', 'Last Updated'];
  const rows = items.map(i => [
    i.sku, i.name, i.category, i.stock, i.unit ?? '', i.reorder,
    i.value, i.status, i.supplier ?? '', i.lastUpdated ?? '',
  ]);
  const csv = [header, ...rows].map(r => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `invex-${entity.replace(/\s+/g, '-').toLowerCase()}-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

const COL_HEADERS: { key: keyof InventoryItem; label: string }[] = [
  { key: 'sku',      label: 'SKU'       },
  { key: 'name',     label: 'Name'      },
  { key: 'category', label: 'Category'  },
  { key: 'stock',    label: 'Stock'     },
  { key: 'reorder',  label: 'Reorder'   },
  { key: 'value',    label: 'Value'     },
  { key: 'status',   label: 'Status'    },
  { key: 'supplier', label: 'Supplier'  },
];

export function InventoryTable({ items, entity }: Props) {
  const [filter, setFilter] = useState<FilterState>(INITIAL_FILTER);

  const categories = useMemo(() => ['All', ...new Set(items.map(i => i.category))], [items]);
  const statuses: ('All' | StockStatus)[] = ['All', 'Healthy', 'Low', 'Critical'];

  const filtered = useMemo(() => {
    let out = [...items];
    if (filter.search) {
      const q = filter.search.toLowerCase();
      out = out.filter(i =>
        i.sku.toLowerCase().includes(q) ||
        i.name.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q) ||
        (i.supplier ?? '').toLowerCase().includes(q)
      );
    }
    if (filter.status !== 'All') out = out.filter(i => i.status === filter.status);
    if (filter.category !== 'All') out = out.filter(i => i.category === filter.category);

    out.sort((a, b) => {
      const av = a[filter.sortBy] ?? '';
      const bv = b[filter.sortBy] ?? '';
      const cmp = av < bv ? -1 : av > bv ? 1 : 0;
      return filter.sortDir === 'asc' ? cmp : -cmp;
    });
    return out;
  }, [items, filter]);

  const toggleSort = (key: keyof InventoryItem) => {
    setFilter(f => ({
      ...f,
      sortBy: key,
      sortDir: f.sortBy === key && f.sortDir === 'asc' ? 'desc' : 'asc',
    }));
  };

  const inputStyle = {
    background: '#0a0f18',
    border: '1px solid #1a2a3a',
    borderRadius: 6,
    color: '#c8d8e8',
    padding: '6px 10px',
    fontSize: 12,
    fontFamily: "'DM Sans', sans-serif",
    outline: 'none',
  } as React.CSSProperties;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, height: '100%' }}>
      {/* Toolbar */}
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="Search SKU, name, supplier…"
          value={filter.search}
          onChange={e => setFilter(f => ({ ...f, search: e.target.value }))}
          style={{ ...inputStyle, flex: '1 1 180px', minWidth: 140 }}
        />
        <select
          value={filter.status}
          onChange={e => setFilter(f => ({ ...f, status: e.target.value as FilterState['status'] }))}
          style={{ ...inputStyle, cursor: 'pointer' }}
        >
          {statuses.map(s => <option key={s} value={s}>{s === 'All' ? 'All Statuses' : s}</option>)}
        </select>
        <select
          value={filter.category}
          onChange={e => setFilter(f => ({ ...f, category: e.target.value }))}
          style={{ ...inputStyle, cursor: 'pointer' }}
        >
          {categories.map(c => <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>)}
        </select>
        <button
          onClick={() => setFilter(INITIAL_FILTER)}
          style={{
            ...inputStyle, cursor: 'pointer', color: '#4a7a9a', background: 'transparent',
            border: '1px solid #1a2a3a',
          }}
        >
          Reset
        </button>
        <button
          onClick={() => exportCSV(filtered, entity)}
          style={{
            ...inputStyle, cursor: 'pointer',
            background: '#0a1e30', border: '1px solid #1a4a6a', color: '#6ab0f5',
            fontWeight: 500, marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6,
          }}
        >
          ↓ Export CSV
        </button>
      </div>

      {/* Row count */}
      <div style={{ fontSize: 11, color: '#3a5a7a', fontFamily: "'IBM Plex Mono', monospace" }}>
        {filtered.length} of {items.length} items
      </div>

      {/* Table */}
      <div style={{ overflowX: 'auto', flex: 1 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #1a2a3a' }}>
              {COL_HEADERS.map(({ key, label }) => (
                <th
                  key={key}
                  onClick={() => toggleSort(key)}
                  style={{
                    textAlign: 'left', padding: '8px 12px',
                    color: filter.sortBy === key ? '#6ab0f5' : '#3a5a7a',
                    fontWeight: 500, whiteSpace: 'nowrap', cursor: 'pointer',
                    fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, letterSpacing: 0.5,
                    userSelect: 'none',
                  }}
                >
                  {label} {filter.sortBy === key ? (filter.sortDir === 'asc' ? '↑' : '↓') : ''}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((item, i) => (
              <tr
                key={item.sku}
                style={{
                  borderBottom: '1px solid #0f1620',
                  background: i % 2 ? '#080b10' : 'transparent',
                  transition: 'background 0.1s',
                }}
                onMouseEnter={e => (e.currentTarget.style.background = '#0d1a28')}
                onMouseLeave={e => (e.currentTarget.style.background = i % 2 ? '#080b10' : 'transparent')}
              >
                <td style={{ padding: '9px 12px', color: '#4a7a9a', fontFamily: "'IBM Plex Mono', monospace", fontSize: 11 }}>{item.sku}</td>
                <td style={{ padding: '9px 12px', color: '#d1dce8', fontWeight: 500 }}>{item.name}</td>
                <td style={{ padding: '9px 12px', color: '#6a8aaa' }}>{item.category}</td>
                <td style={{
                  padding: '9px 12px', fontWeight: 600,
                  color: item.stock <= item.reorder ? '#ef4444' : '#e2e8f0',
                  fontFamily: "'IBM Plex Mono', monospace",
                }}>
                  {item.stock.toLocaleString()}
                  {item.unit ? <span style={{ color: '#3a5a7a', fontWeight: 400, marginLeft: 3 }}>{item.unit}</span> : null}
                </td>
                <td style={{ padding: '9px 12px', color: '#3a5a7a', fontFamily: "'IBM Plex Mono', monospace" }}>{item.reorder}</td>
                <td style={{ padding: '9px 12px', color: '#8ab0d0', fontFamily: "'IBM Plex Mono', monospace" }}>${item.value.toLocaleString()}</td>
                <td style={{ padding: '9px 12px' }}><StatusBadge status={item.status} /></td>
                <td style={{ padding: '9px 12px', color: '#3a5a7a', fontSize: 11 }}>{item.supplier ?? '—'}</td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={8} style={{ padding: '32px', textAlign: 'center', color: '#2a4a6a', fontFamily: "'IBM Plex Mono', monospace", fontSize: 12 }}>
                  No items match your filters
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

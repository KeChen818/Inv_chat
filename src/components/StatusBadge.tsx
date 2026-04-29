import type { StockStatus } from '@/types';

interface Props {
  status: StockStatus;
  size?: 'sm' | 'md';
}

const CONFIG: Record<StockStatus, { bg: string; text: string; dot: string }> = {
  Healthy:  { bg: '#0d2b1a', text: '#22c55e', dot: '#22c55e' },
  Low:      { bg: '#2b1f0a', text: '#f59e0b', dot: '#f59e0b' },
  Critical: { bg: '#2b0a0a', text: '#ef4444', dot: '#ef4444' },
};

export function StatusBadge({ status, size = 'sm' }: Props) {
  const c = CONFIG[status];
  const isSmall = size === 'sm';
  return (
    <span
      style={{
        background: c.bg,
        color: c.text,
        border: `1px solid ${c.dot}33`,
        fontSize: isSmall ? 10 : 11,
        fontFamily: "'IBM Plex Mono', monospace",
        padding: isSmall ? '2px 7px' : '3px 9px',
        borderRadius: 3,
        letterSpacing: 1,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4,
        whiteSpace: 'nowrap',
      }}
    >
      <span
        style={{
          width: isSmall ? 5 : 6,
          height: isSmall ? 5 : 6,
          borderRadius: '50%',
          background: c.dot,
          flexShrink: 0,
          boxShadow: `0 0 4px ${c.dot}88`,
        }}
      />
      {status.toUpperCase()}
    </span>
  );
}

import type { ReactNode } from 'react';

export interface StatItem {
  label: string;
  value: string | number;
  sub?: string;
  trend?: ReactNode;
}

interface StatGridProps {
  items: StatItem[];
  columns?: number;
  className?: string;
}

export function StatGrid({ items, columns = 4, className = '' }: StatGridProps) {
  return (
    <div className={className} style={{ display: 'grid', gridTemplateColumns: `repeat(${columns}, 1fr)`, gap: 12 }}>
      {items.map((s, i) => (
        <div key={i} className="stat">
          <div className="stat-label">{s.label}</div>
          <div className="stat-value">{s.value}</div>
          {(s.sub || s.trend) && (
            <div className="stat-sub" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              {s.sub && <span>{s.sub}</span>}
              {s.trend}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

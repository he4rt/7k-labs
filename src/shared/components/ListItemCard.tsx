import type { ReactNode, CSSProperties } from 'react';

export interface MetaItem {
  icon?: ReactNode;
  text: string;
}

export interface ChipItem {
  label: string;
  variant?: string;
}

interface ListItemCardProps {
  left?: ReactNode;
  title: string;
  subtitle?: string;
  meta?: MetaItem[];
  chips?: ChipItem[];
  right?: ReactNode;
  footer?: ReactNode;
  onClick?: () => void;
  bordered?: boolean;
  className?: string;
  style?: CSSProperties;
}

export function ListItemCard({
  left, title, subtitle, meta, chips, right, footer,
  onClick, bordered = true, className = '', style,
}: ListItemCardProps) {
  return (
    <div
      className={`row ${bordered ? 'bordered' : ''} ${className}`}
      onClick={onClick}
      style={{ cursor: onClick ? 'pointer' : undefined, marginBottom: 6, ...style }}
    >
      {left}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="font-semibold text-sm truncate">{title}</div>
        {subtitle && <div className="text-xs text-muted">{subtitle}</div>}
        {meta && meta.length > 0 && (
          <div className="meta mt-1">
            {meta.map((m, i) => (
              <span key={i}>{m.icon}{m.text}</span>
            ))}
          </div>
        )}
        {chips && chips.length > 0 && (
          <div className="flex gap-1 mt-1" style={{ flexWrap: 'wrap' }}>
            {chips.map((c, i) => (
              <span key={i} className={`chip ${c.variant && c.variant !== 'default' ? c.variant : ''}`}>{c.label}</span>
            ))}
          </div>
        )}
        {footer}
      </div>
      {right}
    </div>
  );
}

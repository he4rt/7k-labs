import type { ReactNode } from 'react';
import { Button } from '../ui/primitives';
import { Chip } from '../ui/primitives';

export interface TimelineAction {
  label: string;
  variant: string;
  icon?: ReactNode;
}

interface TimelineCardProps {
  color: string;
  title: string;
  subtitle?: string;
  status?: { label: string; variant: string };
  description?: string;
  descriptionBg?: string;
  descriptionFg?: string;
  actions?: TimelineAction[];
  left?: ReactNode;
  className?: string;
}

export function TimelineCard({
  color, title, subtitle, status, description, descriptionBg, descriptionFg,
  actions, left, className = '',
}: TimelineCardProps) {
  return (
    <div className={`card ${className}`} style={{ borderLeft: `3px solid ${color}` }}>
      <div className="flex items-center gap-3 mb-3">
        {left}
        <div style={{ flex: 1 }}>
          <div className="flex items-center gap-2 mb-1">
            <span className="font-semibold">{title}</span>
            {status && <Chip variant={status.variant}>{status.label}</Chip>}
          </div>
          {subtitle && <div className="text-sm text-muted">{subtitle}</div>}
        </div>
      </div>
      {description && (
        <div style={{
          padding: '10px 14px',
          background: descriptionBg || 'var(--surface-2)',
          borderRadius: 'var(--r-md)',
          marginBottom: 12,
        }}>
          <div className="text-xs" style={{ color: descriptionFg || 'var(--fg-muted)', lineHeight: 1.6 }}>{description}</div>
        </div>
      )}
      {actions && actions.length > 0 && (
        <div className="flex gap-2">
          {actions.map((act, i) => (
            <Button key={i} variant={act.variant} size="sm" icon={act.icon}>{act.label}</Button>
          ))}
        </div>
      )}
    </div>
  );
}

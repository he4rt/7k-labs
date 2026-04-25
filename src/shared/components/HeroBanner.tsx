import type { ReactNode, CSSProperties } from 'react';

interface HeroBannerProps {
  title: string;
  description?: string;
  actions?: ReactNode;
  gradient?: { from: string; to: string };
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export function HeroBanner({ title, description, actions, gradient, children, className = '', style }: HeroBannerProps) {
  const bg = gradient
    ? `linear-gradient(135deg, ${gradient.from}, ${gradient.to})`
    : 'linear-gradient(135deg, oklch(0.22 0.10 295), oklch(0.18 0.06 260))';
  return (
    <div className={className} style={{ background: bg, borderRadius: 'var(--r-lg)', padding: '32px 36px', position: 'relative', overflow: 'hidden', ...style }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 80% 30%, oklch(0.35 0.16 295 / 0.4), transparent 50%), radial-gradient(circle at 20% 80%, oklch(0.30 0.12 235 / 0.3), transparent 50%)' }} />
      <div style={{ position: 'relative' }}>
        <div className="font-heading font-bold text-2xl" style={{ color: 'white', marginBottom: 6 }}>{title}</div>
        {description && <div style={{ color: 'oklch(0.75 0.03 264)', fontSize: 13, lineHeight: 1.5, maxWidth: 500, marginBottom: 16 }}>{description}</div>}
        {actions}
        {children}
      </div>
    </div>
  );
}

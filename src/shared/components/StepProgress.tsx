import { I } from '../ui/icons';

interface StepProgressProps {
  steps: string[];
  current: number;
  className?: string;
}

export function StepProgress({ steps, current, className = '' }: StepProgressProps) {
  return (
    <div className={className} style={{ position: 'relative', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
      <div style={{ position: 'absolute', top: 12, left: '10%', right: '10%', height: 3, background: 'var(--border)', borderRadius: 999, zIndex: 0 }} />
      <div style={{ position: 'absolute', top: 12, left: '10%', height: 3, background: 'var(--primary)', borderRadius: 999, zIndex: 1, width: `${Math.min(100, (current / (steps.length - 1)) * 80)}%`, transition: 'width .4s' }} />
      {steps.map((step, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: `${100 / steps.length}%`, position: 'relative', zIndex: 2 }}>
            <div style={{
              width: active ? 26 : 22, height: active ? 26 : 22,
              borderRadius: '50%',
              background: done ? 'var(--primary)' : 'var(--surface)',
              border: active ? '3px solid var(--primary)' : done ? 'none' : '2px solid var(--border)',
              display: 'grid', placeItems: 'center',
              boxShadow: active ? '0 0 0 4px var(--primary-soft)' : 'none',
            }}>
              {done && <I.Check size={12} style={{ color: 'white' }} />}
              {active && <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--primary)' }} />}
            </div>
            <div className={`text-xs mt-2 ${active ? 'font-semibold' : done ? 'text-muted' : 'text-subtle'}`} style={{ textAlign: 'center', lineHeight: 1.3, maxWidth: 90 }}>
              {step}
            </div>
          </div>
        );
      })}
    </div>
  );
}
